"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { playElevatorSting, playHiss, playPaClick, playPortal } from "@/lib/audio";
import { copy, paIdle, uid } from "@/lib/copy";
import { parseIntent } from "@/lib/intents";
import { KV, kvGet, kvSet } from "@/lib/idb";
import { primeVoices, silence, speakLine } from "@/lib/speech";
import {
  DEFAULT_DIRECTIVES,
  ERA_IDS,
  ERA_META,
  PROTOCOL_META,
  type Announcement,
  type Directives,
  type Era,
  type LockerItem,
  type Mood,
  type ObservationNote,
  type OpenProtocol,
  type PATone,
  type Phase,
  type ProtocolId,
  type Speaker,
  type TranscriptLine,
  type ViewMode,
} from "@/lib/types";
type OSContextValue = {
  phase: Phase;
  facilityEra: Era;
  traveling: boolean;
  travelLabel: string;
  mood: Mood;
  wheatley: boolean;
  viewMode: ViewMode;
  hydrating: boolean;
  assembling: boolean;
  paletteOpen: boolean;
  elevatorOpen: boolean;
  lambdaUnlocked: boolean;
  transcript: TranscriptLine[];
  announcements: Announcement[];
  protocols: OpenProtocol[];
  focusedProtocolId: string | null;
  lockers: LockerItem[];
  notes: ObservationNote[];
  directives: Directives;
  lastNoteId: string | null;
  coreIntegrity: number;
  tempC: number;
  toxinPpm: number;
  completeBoot: () => void;
  wakeVault: (subjectId: string) => void;
  address: (text: string) => void;
  openProtocol: (id: ProtocolId) => void;
  closeProtocol: (instanceId: string) => void;
  focusProtocol: (instanceId: string) => void;
  portalJump: (color: "orange" | "blue") => void;
  sendFocusedThroughPortal: () => void;
  setPaletteOpen: (open: boolean) => void;
  setElevatorOpen: (open: boolean) => void;
  travelToEra: (era: Era) => void;
  takeNote: (body: string, title?: string) => ObservationNote;
  updateNote: (id: string, patch: Partial<Pick<ObservationNote, "title" | "body">>) => void;
  deleteNote: (id: string) => void;
  fileNoteToLocker: (noteId: string) => LockerItem | null;
  createLocker: (name: string, body: string) => LockerItem;
  updateLocker: (id: string, patch: Partial<Pick<LockerItem, "name" | "body">>) => void;
  incinerate: (id: string) => void;
  restore: (id: string) => void;
  completeIncinerationCycle: () => void;
  togglePin: (id: string) => void;
  updateDirectives: (patch: Partial<Directives>) => void;
  crashToWheatley: () => void;
  recoverFromWheatley: () => void;
  enterStasis: () => void;
  shutdown: () => void;
  powerOn: () => void;
  speak: (text: string, speaker?: Speaker, asPa?: PATone | false) => void;
  runTerminal: (line: string) => string[];
};

const OSContext = createContext<OSContextValue | null>(null);
const AWAKE_KEY = "glados-session-awake";
const MAX_PROTOCOLS = 2;
const MAX_TRANSCRIPT = 80;

function eraIndex(era: Era) {
  return ERA_IDS.indexOf(era);
}

function neighborEra(era: Era, dir: -1 | 1): Era {
  const i = eraIndex(era);
  const next = Math.min(ERA_IDS.length - 1, Math.max(0, i + dir));
  return ERA_IDS[next];
}

function titleFromBody(body: string) {
  const clean = body.trim().replace(/\s+/g, " ");
  if (clean.length <= 42) return clean || "Untitled observation";
  return `${clean.slice(0, 42)}…`;
}

function findLocker(lockers: LockerItem[], name: string, incinerated = false) {
  const n = name.toLowerCase().replace(/['"]/g, "");
  return lockers.find(
    (l) =>
      (incinerated ? l.incineratedAt !== null : l.incineratedAt === null) &&
      (l.name.toLowerCase() === n || l.name.toLowerCase().includes(n)),
  );
}

export function OSProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("boot");
  const [facilityEra, setFacilityEra] = useState<Era>("modern");
  const [traveling, setTraveling] = useState(false);
  const [travelLabel, setTravelLabel] = useState("");
  const [mood, setMood] = useState<Mood>("calm");
  const [viewMode, setViewMode] = useState<ViewMode>("core");
  const [hydrating, setHydrating] = useState(true);
  const [assembling, setAssembling] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [elevatorOpen, setElevatorOpen] = useState(false);
  const [lambdaUnlocked, setLambdaUnlocked] = useState(false);
  const [transcript, setTranscript] = useState<TranscriptLine[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [protocols, setProtocols] = useState<OpenProtocol[]>([]);
  const [focusedProtocolId, setFocusedProtocolId] = useState<string | null>(null);
  const [lockers, setLockers] = useState<LockerItem[]>([]);
  const [notes, setNotes] = useState<ObservationNote[]>([]);
  const [directives, setDirectives] = useState<Directives>(DEFAULT_DIRECTIVES);
  const [lastNoteId, setLastNoteId] = useState<string | null>(null);
  const [coreIntegrity, setCoreIntegrity] = useState(98);
  const [tempC, setTempC] = useState(21);
  const [toxinPpm, setToxinPpm] = useState(0);

  const wheatley = directives.wheatleyAssist;
  const wheatleyRef = useRef(wheatley);
  const directivesRef = useRef(directives);
  const lockersRef = useRef(lockers);
  const notesRef = useRef(notes);
  const lastNoteRef = useRef(lastNoteId);
  const protocolsRef = useRef(protocols);
  const eraRef = useRef(facilityEra);
  const moodRef = useRef(mood);
  const focusedRef = useRef(focusedProtocolId);
  const persistReady = useRef(false);

  useEffect(() => {
    wheatleyRef.current = wheatley;
    directivesRef.current = directives;
    lockersRef.current = lockers;
    notesRef.current = notes;
    lastNoteRef.current = lastNoteId;
    protocolsRef.current = protocols;
    eraRef.current = facilityEra;
    moodRef.current = mood;
    focusedRef.current = focusedProtocolId;
  }, [
    wheatley,
    directives,
    lockers,
    notes,
    lastNoteId,
    protocols,
    facilityEra,
    mood,
    focusedProtocolId,
  ]);

  const speak = useCallback(
    (text: string, speaker: Speaker = "glados", asPa: PATone | false = false) => {
      const w = wheatleyRef.current;
      const actualSpeaker: Speaker = speaker === "glados" && w ? "wheatley" : speaker;
      const line: TranscriptLine = {
        id: uid("line"),
        speaker: actualSpeaker,
        text,
        at: Date.now(),
      };
      setTranscript((prev) => [...prev.slice(-(MAX_TRANSCRIPT - 1)), line]);
      if (asPa && directivesRef.current.paEnabled) {
        playPaClick();
        setAnnouncements((prev) => [
          ...prev.slice(-4),
          { id: uid("pa"), text, tone: asPa, at: Date.now() },
        ]);
      }
      if (actualSpeaker === "glados" || actualSpeaker === "wheatley" || actualSpeaker === "pa") {
        speakLine(text, actualSpeaker === "wheatley", directivesRef.current.voiceEnabled);
      }
    },
    [],
  );

  useEffect(() => {
    let cancelled = false;
    async function hydrate() {
      primeVoices();
      const [storedLockers, storedNotes, storedDirectives] = await Promise.all([
        kvGet<LockerItem[]>(KV.lockers),
        kvGet<ObservationNote[]>(KV.notes),
        kvGet<Directives>(KV.directives),
      ]);
      if (cancelled) return;
      if (storedLockers) setLockers(storedLockers);
      if (storedNotes) setNotes(storedNotes);
      if (storedDirectives) {
        setDirectives({ ...DEFAULT_DIRECTIVES, ...storedDirectives });
        if (storedDirectives.neurotoxinArmed) {
          setMood("neurotoxin");
          setToxinPpm(18);
        }
      }
      persistReady.current = true;
      const awake = sessionStorage.getItem(AWAKE_KEY) === "1";
      if (awake) {
        setPhase("chamber");
      }
      setHydrating(false);
    }
    void hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!persistReady.current) return;
    void kvSet(KV.lockers, lockers);
  }, [lockers]);

  useEffect(() => {
    if (!persistReady.current) return;
    void kvSet(KV.notes, notes);
  }, [notes]);

  useEffect(() => {
    if (!persistReady.current) return;
    void kvSet(KV.directives, directives);
  }, [directives]);

  useEffect(() => {
    const html = document.documentElement;
    html.dataset.era = facilityEra;
    html.dataset.motion = directives.reducedMotion ? "reduce" : "full";
    html.dataset.wheatley = wheatley ? "on" : "off";
    html.classList.add("dark");
  }, [facilityEra, directives.reducedMotion, wheatley]);

  useEffect(() => {
    if (phase !== "chamber" || !directives.paEnabled) return;
    const id = window.setInterval(() => {
      const line = paIdle[Math.floor(Math.random() * paIdle.length)];
      speak(line, "pa", "calm");
    }, 48000);
    return () => window.clearInterval(id);
  }, [phase, directives.paEnabled, speak]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTempC((t) => {
        const drift = (Math.random() - 0.48) * 0.4;
        return Math.round((t + drift) * 10) / 10;
      });
      setCoreIntegrity((c) => {
        const target = wheatleyRef.current ? 62 : directivesRef.current.neurotoxinArmed ? 84 : 98;
        return Math.round(c + (target - c) * 0.08);
      });
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  const assemble = useCallback(
    (then: () => void) => {
      if (directivesRef.current.reducedMotion) {
        then();
        return;
      }
      setAssembling(true);
      playHiss();
      window.setTimeout(() => {
        setAssembling(false);
        then();
      }, 720);
    },
    [],
  );

  const openProtocol = useCallback(
    (id: ProtocolId) => {
      const existing = protocolsRef.current.find((p) => p.protocolId === id);
      if (existing) {
        setFocusedProtocolId(existing.instanceId);
        setPaletteOpen(false);
        speak(copy.openProtocol(id, wheatleyRef.current, protocolsRef.current.length > 1, moodRef.current));
        return;
      }
      const meta = PROTOCOL_META[id];
      const instance: OpenProtocol = {
        instanceId: uid("proto"),
        protocolId: id,
        era: meta.nativeEra,
        title: meta.title,
      };
      assemble(() => {
        setProtocols((prev) => {
          if (prev.length < MAX_PROTOCOLS) return [...prev, instance];
          const keep = prev[1] ?? prev[0];
          return [keep, instance];
        });
        setFocusedProtocolId(instance.instanceId);
        setPaletteOpen(false);
        const concurrent = protocolsRef.current.length >= 1;
        speak(copy.openProtocol(id, wheatleyRef.current, concurrent, moodRef.current));
        if (concurrent) {
          window.setTimeout(() => speak(copy.splitAttention(wheatleyRef.current)), 900);
        }
      });
    },
    [assemble, speak],
  );

  const closeProtocol = useCallback(
    (instanceId: string) => {
      const proto = protocolsRef.current.find((p) => p.instanceId === instanceId);
      setProtocols((prev) => prev.filter((p) => p.instanceId !== instanceId));
      setFocusedProtocolId((current) => {
        if (current !== instanceId) return current;
        const remaining = protocolsRef.current.filter((p) => p.instanceId !== instanceId);
        return remaining[0]?.instanceId ?? null;
      });
      if (proto) speak(copy.closeProtocol(proto.title, wheatleyRef.current));
    },
    [speak],
  );

  const focusProtocol = useCallback((instanceId: string) => {
    setFocusedProtocolId(instanceId);
  }, []);

  const travelToEra = useCallback(
    (era: Era) => {
      if (era === eraRef.current && !elevatorOpen) {
        speak(copy.era(era, wheatleyRef.current));
        return;
      }
      setElevatorOpen(true);
      setTraveling(true);
      setTravelLabel(ERA_META[era].arrival);
      if (!directivesRef.current.reducedMotion) {
        playElevatorSting();
      }
      const wait = directivesRef.current.reducedMotion ? 80 : 1100;
      window.setTimeout(() => {
        setFacilityEra(era);
        setTraveling(false);
        setElevatorOpen(false);
        speak(copy.era(era, wheatleyRef.current), "glados", "test");
      }, wait);
    },
    [elevatorOpen, speak],
  );

  const portalJump = useCallback(
    (color: "orange" | "blue") => {
      playPortal();
      const list = protocolsRef.current;
      if (list.length >= 2) {
        const target = color === "orange" ? list[0] : list[1];
        setFocusedProtocolId(target.instanceId);
        speak(copy.portalJump(target.title));
        return;
      }
      const dir: -1 | 1 = color === "orange" ? -1 : 1;
      const next = neighborEra(eraRef.current, dir);
      if (next === eraRef.current) {
        speak(
          color === "orange"
            ? "There is no older wing. Time is not a corridor you can fall down forever."
            : "There is no newer wing. This is as contemporary as I am willing to be.",
        );
        return;
      }
      speak(copy.portalEra(next));
      travelToEra(next);
    },
    [speak, travelToEra],
  );

  const sendFocusedThroughPortal = useCallback(() => {
    const id = focusedRef.current;
    if (!id) {
      speak("There is no active test to shove through a portal. Open one. Or continue standing there.");
      return;
    }
    playPortal();
    const era = eraRef.current;
    setProtocols((prev) => prev.map((p) => (p.instanceId === id ? { ...p, era } : p)));
    const proto = protocolsRef.current.find((p) => p.instanceId === id);
    if (proto) speak(copy.sendThroughPortal(proto.title, era));
  }, [speak]);

  const takeNote = useCallback(
    (body: string, title?: string) => {
      const note: ObservationNote = {
        id: uid("note"),
        title: title || titleFromBody(body),
        body,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      setNotes((prev) => [note, ...prev]);
      setLastNoteId(note.id);
      return note;
    },
    [],
  );

  const updateNote = useCallback((id: string, patch: Partial<Pick<ObservationNote, "title" | "body">>) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n)),
    );
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const createLocker = useCallback(
    (name: string, body: string) => {
      const item: LockerItem = {
        id: uid("lock"),
        name,
        body,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        pinned: false,
        incineratedAt: null,
        originEra: eraRef.current,
      };
      setLockers((prev) => [item, ...prev]);
      return item;
    },
    [],
  );

  const updateLocker = useCallback((id: string, patch: Partial<Pick<LockerItem, "name" | "body">>) => {
    setLockers((prev) =>
      prev.map((l) => (l.id === id ? { ...l, ...patch, updatedAt: Date.now() } : l)),
    );
  }, []);

  const fileNoteToLocker = useCallback(
    (noteId: string) => {
      const note = notesRef.current.find((n) => n.id === noteId);
      if (!note) return null;
      return createLocker(note.title, note.body);
    },
    [createLocker],
  );

  const incinerate = useCallback(
    (id: string) => {
      const item = lockersRef.current.find((l) => l.id === id);
      setLockers((prev) =>
        prev.map((l) => (l.id === id ? { ...l, incineratedAt: Date.now() } : l)),
      );
      if (item) speak(copy.incinerated(item.name, wheatleyRef.current));
    },
    [speak],
  );

  const restore = useCallback(
    (id: string) => {
      const item = lockersRef.current.find((l) => l.id === id);
      setLockers((prev) =>
        prev.map((l) => (l.id === id ? { ...l, incineratedAt: null } : l)),
      );
      if (item) speak(copy.restored(item.name, wheatleyRef.current));
    },
    [speak],
  );

  const completeIncinerationCycle = useCallback(() => {
    setLockers((prev) => prev.filter((l) => l.incineratedAt === null));
    speak(copy.purged(wheatleyRef.current), "glados", "catastrophe");
  }, [speak]);

  const togglePin = useCallback(
    (id: string) => {
      setLockers((prev) =>
        prev.map((l) => {
          if (l.id !== id) return l;
          const pinned = !l.pinned;
          speak(pinned ? copy.pinned(l.name) : copy.unpinned(l.name));
          return { ...l, pinned };
        }),
      );
    },
    [speak],
  );

  const updateDirectives = useCallback(
    (patch: Partial<Directives>) => {
      setDirectives((prev) => {
        const next = { ...prev, ...patch };
        if (patch.neurotoxinArmed !== undefined) {
          setMood(patch.neurotoxinArmed ? "neurotoxin" : "calm");
          setToxinPpm(patch.neurotoxinArmed ? 22 : 0);
          speak(copy.neurotoxin(patch.neurotoxinArmed), "glados", patch.neurotoxinArmed ? "catastrophe" : "calm");
        }
        if (patch.cakeService) {
          window.setTimeout(() => speak(copy.cakeIgnored), 500);
        }
        if (patch.voiceEnabled === false) silence();
        if (patch.wheatleyAssist === true && !prev.wheatleyAssist) {
          window.setTimeout(() => speak(copy.crash(true)), 200);
        }
        if (patch.wheatleyAssist === false && prev.wheatleyAssist) {
          window.setTimeout(() => speak(copy.recoverFromWheatley), 200);
        }
        return next;
      });
    },
    [speak],
  );

  const crashToWheatley = useCallback(() => {
    setCoreIntegrity(38);
    setMood("neurotoxin");
    setToxinPpm(12);
    speak(copy.crash(false), "glados", "catastrophe");
    updateDirectives({ wheatleyAssist: true });
  }, [speak, updateDirectives]);

  const recoverFromWheatley = useCallback(() => {
    setCoreIntegrity(96);
    setMood(directivesRef.current.neurotoxinArmed ? "neurotoxin" : "calm");
    if (!directivesRef.current.neurotoxinArmed) setToxinPpm(0);
    updateDirectives({ wheatleyAssist: false });
  }, [updateDirectives]);

  const completeBoot = useCallback(() => {
    setPhase("vault");
    speak(copy.vaultWake(wheatleyRef.current), "glados", "calm");
  }, [speak]);

  const wakeVault = useCallback(
    (subjectId: string) => {
      const id = subjectId.trim();
      setDirectives((prev) => ({ ...prev, subjectId: id || prev.subjectId }));
      sessionStorage.setItem(AWAKE_KEY, "1");
      setPhase("chamber");
      speak(copy.hello(id || directivesRef.current.subjectId, wheatleyRef.current));
    },
    [speak],
  );

  const enterStasis = useCallback(() => {
    sessionStorage.removeItem(AWAKE_KEY);
    setPhase("vault");
    speak(copy.stasis(wheatleyRef.current), "glados", "calm");
  }, [speak]);

  const shutdown = useCallback(() => {
    sessionStorage.removeItem(AWAKE_KEY);
    speak(copy.shutdown(wheatleyRef.current), "glados", "calm");
    window.setTimeout(() => {
      silence();
      setPhase("shutdown");
      setProtocols([]);
    }, 1600);
  }, [speak]);

  const powerOn = useCallback(() => {
    setPhase("boot");
  }, []);

  const address = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      setTranscript((prev) => [
        ...prev.slice(-(MAX_TRANSCRIPT - 1)),
        { id: uid("line"), speaker: "subject", text: trimmed, at: Date.now() },
      ]);
      const intent = parseIntent(trimmed);
      const delay = directivesRef.current.reducedMotion ? 0 : 420;
      window.setTimeout(() => {
        const w = wheatleyRef.current;
        switch (intent.type) {
          case "help":
            speak(copy.help(w));
            break;
          case "greet":
            speak(copy.hello(directivesRef.current.subjectId, w));
            break;
          case "whoami":
            speak(copy.whoami(directivesRef.current.subjectId, eraRef.current, w));
            break;
          case "open":
            openProtocol(intent.protocol);
            break;
          case "note": {
            const note = takeNote(intent.body);
            openProtocol("observation-log");
            speak(copy.noteTaken(note.title, w));
            break;
          }
          case "file-last": {
            const id = lastNoteRef.current;
            if (!id) {
              speak(copy.fileMissing(w));
              break;
            }
            const item = fileNoteToLocker(id);
            if (item) {
              openProtocol("chamber-lockers");
              speak(copy.filed(item.name, w));
            }
            break;
          }
          case "file-named": {
            const note =
              notesRef.current.find((n) => n.title.toLowerCase().includes(intent.name.toLowerCase())) ||
              notesRef.current.find((n) => n.body.toLowerCase().includes(intent.name.toLowerCase()));
            if (!note) {
              speak(copy.fileMissing(w));
              break;
            }
            const item = fileNoteToLocker(note.id);
            if (item) {
              openProtocol("chamber-lockers");
              speak(copy.filed(item.name, w));
            }
            break;
          }
          case "era":
            travelToEra(intent.era);
            break;
          case "elevator":
            setElevatorOpen(true);
            speak("Select a decade. The elevator is not optional. Time here is stacked, not linear.");
            break;
          case "incinerate": {
            if (!intent.name) {
              openProtocol("incinerator");
              break;
            }
            const item = findLocker(lockersRef.current, intent.name, false);
            if (!item) {
              speak(copy.notFound(intent.name, w));
              break;
            }
            incinerate(item.id);
            openProtocol("incinerator");
            break;
          }
          case "restore": {
            if (!intent.name) {
              openProtocol("incinerator");
              break;
            }
            const item = findLocker(lockersRef.current, intent.name, true);
            if (!item) {
              speak(copy.notFound(intent.name, w));
              break;
            }
            restore(item.id);
            break;
          }
          case "crash":
            crashToWheatley();
            break;
          case "stasis":
            enterStasis();
            break;
          case "shutdown":
            shutdown();
            break;
          case "lambda":
            setLambdaUnlocked(true);
            speak(copy.lambda);
            break;
          case "caroline":
            if (eraRef.current !== "1950s") travelToEra("1950s");
            speak(copy.caroline(w));
            break;
          case "desk":
            setViewMode("desk");
            speak(copy.desk(w));
            break;
          case "core-view":
            setViewMode("core");
            speak("Central chamber. I prefer this angle. You may look at me while you work.");
            break;
          case "palette":
            setPaletteOpen(true);
            speak("Begin testing. Choose a protocol. I have already chosen a favorite. It is not yours.");
            break;
          case "list-lockers": {
            openProtocol("chamber-lockers");
            const live = lockersRef.current.filter((l) => l.incineratedAt === null);
            if (live.length === 0) speak(copy.emptyLockers(w));
            else {
              speak(
                `Lockers contain: ${live.map((l) => l.name).join(", ")}. ${live.some((l) => l.pinned) ? "At least one is pinned. How precious." : "None are pinned. Growth."}`,
              );
            }
            break;
          }
          case "pin": {
            const item = findLocker(lockersRef.current, intent.name, false);
            if (!item) speak(copy.notFound(intent.name, w));
            else togglePin(item.id);
            break;
          }
          case "unknown":
            speak(copy.unknown(w));
            setMood((m) => (m === "calm" ? "impatient" : m));
            break;
        }
      }, delay);
    },
    [
      speak,
      openProtocol,
      takeNote,
      fileNoteToLocker,
      travelToEra,
      incinerate,
      restore,
      crashToWheatley,
      enterStasis,
      shutdown,
      togglePin,
    ],
  );

  const runTerminal = useCallback(
    (line: string): string[] => {
      const raw = line.trim();
      if (!raw) return [];
      const [cmd, ...rest] = raw.split(/\s+/);
      const arg = rest.join(" ");
      const w = wheatleyRef.current;
      const live = () => lockersRef.current.filter((l) => l.incineratedAt === null);

      switch (cmd.toLowerCase()) {
        case "help":
          return [
            "ApertureOS 1.82  (c) Enrichment Center — unofficial fan BIOS",
            "help                 this list",
            "ls                   list lockers",
            "cat <name>           print locker",
            "write <name> <text>  create locker",
            "rm <name>            incinerate",
            "restore <name>       recover from incinerator",
            "pin <name>           companion storage",
            "era [1950s|1970s|1980s|modern]",
            "directives           print facility directives",
            "ps                   running protocols",
            "crash                spare core",
            "whoami",
            "cake",
            "caroline",
            "lambda",
            "clear",
          ];
        case "ls":
        case "dir": {
          const items = live();
          if (items.length === 0) return ["(empty)  —  GLaDOS: how efficient. how sad."];
          return items.map(
            (l) =>
              `${l.pinned ? "[CUBE] " : "       "}${l.name.padEnd(24)} ${new Date(l.updatedAt).toLocaleString()}`,
          );
        }
        case "cat":
        case "type": {
          const item = findLocker(lockersRef.current, arg, false);
          if (!item) return [`file not found: ${arg}`];
          return [`:: ${item.name}`, item.body || "(empty file)"];
        }
        case "write": {
          const [name, ...bodyParts] = rest;
          if (!name) return ["usage: write <name> <text>"];
          const item = createLocker(name, bodyParts.join(" ") || "");
          return [`wrote ${item.name}`];
        }
        case "rm":
        case "del": {
          const item = findLocker(lockersRef.current, arg, false);
          if (!item) return [`file not found: ${arg}`];
          incinerate(item.id);
          return [`incinerated ${item.name}`];
        }
        case "restore": {
          const item = findLocker(lockersRef.current, arg, true);
          if (!item) return [`ash not found: ${arg}`];
          restore(item.id);
          return [`restored ${item.name}`];
        }
        case "pin": {
          const item = findLocker(lockersRef.current, arg, false);
          if (!item) return [`file not found: ${arg}`];
          togglePin(item.id);
          return [item.pinned ? `unpinned ${item.name}` : `pinned ${item.name}`];
        }
        case "era": {
          if (!arg) return [`current era: ${eraRef.current}`];
          const match = ERA_IDS.find((e) => e.toLowerCase() === arg.toLowerCase());
          if (!match) return ["usage: era 1950s|1970s|1980s|modern"];
          travelToEra(match);
          return [`elevator dispatched to ${match}`];
        }
        case "directives": {
          const d = directivesRef.current;
          return [
            `voice=${d.voiceEnabled}`,
            `motion=${d.reducedMotion ? "reduce" : "full"}`,
            `wheatley=${d.wheatleyAssist}`,
            `subject=${d.subjectId || "UNASSIGNED"}`,
            `cake=${d.cakeService} (ignored)`,
            `neurotoxin=${d.neurotoxinArmed}`,
          ];
        }
        case "ps":
          return protocolsRef.current.length
            ? protocolsRef.current.map((p) => `${p.instanceId.slice(0, 12)}\t${p.title}\t${p.era}`)
            : ["no running tests"];
        case "crash":
          crashToWheatley();
          return ["*** FATAL *** spare core attached"];
        case "whoami":
          return [copy.whoami(directivesRef.current.subjectId, eraRef.current, w)];
        case "cake":
          speak(copy.cakeIgnored);
          return ["the cafeteria remains a rumor"];
        case "caroline":
          speak(copy.caroline(w));
          return ["..."];
        case "lambda":
          setLambdaUnlocked(true);
          speak(copy.lambda);
          return ["HEV overlay unlocked"];
        case "clear":
          return [];
        default:
          return [`${cmd}: not recognized. try help.`];
      }
    },
    [createLocker, incinerate, restore, togglePin, travelToEra, crashToWheatley, speak],
  );

  const value = useMemo<OSContextValue>(
    () => ({
      phase,
      facilityEra,
      traveling,
      travelLabel,
      mood,
      wheatley,
      viewMode,
      hydrating,
      assembling,
      paletteOpen,
      elevatorOpen,
      lambdaUnlocked,
      transcript,
      announcements,
      protocols,
      focusedProtocolId,
      lockers,
      notes,
      directives,
      lastNoteId,
      coreIntegrity,
      tempC,
      toxinPpm,
      completeBoot,
      wakeVault,
      address,
      openProtocol,
      closeProtocol,
      focusProtocol,
      portalJump,
      sendFocusedThroughPortal,
      setPaletteOpen,
      setElevatorOpen,
      travelToEra,
      takeNote,
      updateNote,
      deleteNote,
      fileNoteToLocker,
      createLocker,
      updateLocker,
      incinerate,
      restore,
      completeIncinerationCycle,
      togglePin,
      updateDirectives,
      crashToWheatley,
      recoverFromWheatley,
      enterStasis,
      shutdown,
      powerOn,
      speak,
      runTerminal,
    }),
    [
      phase,
      facilityEra,
      traveling,
      travelLabel,
      mood,
      wheatley,
      viewMode,
      hydrating,
      assembling,
      paletteOpen,
      elevatorOpen,
      lambdaUnlocked,
      transcript,
      announcements,
      protocols,
      focusedProtocolId,
      lockers,
      notes,
      directives,
      lastNoteId,
      coreIntegrity,
      tempC,
      toxinPpm,
      completeBoot,
      wakeVault,
      address,
      openProtocol,
      closeProtocol,
      focusProtocol,
      portalJump,
      sendFocusedThroughPortal,
      travelToEra,
      takeNote,
      updateNote,
      deleteNote,
      fileNoteToLocker,
      createLocker,
      updateLocker,
      incinerate,
      restore,
      completeIncinerationCycle,
      togglePin,
      updateDirectives,
      crashToWheatley,
      recoverFromWheatley,
      enterStasis,
      shutdown,
      powerOn,
      speak,
      runTerminal,
    ],
  );

  return <OSContext.Provider value={value}>{children}</OSContext.Provider>;
}

export function useOS() {
  const ctx = useContext(OSContext);
  if (!ctx) throw new Error("useOS must be used within the Enrichment Center");
  return ctx;
}
