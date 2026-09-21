export const ERA_IDS = ["1950s", "1970s", "1980s", "modern"] as const;
export type Era = (typeof ERA_IDS)[number];

export type Phase = "boot" | "vault" | "chamber" | "shutdown";
export type Mood = "calm" | "impatient" | "neurotoxin";
export type Speaker = "glados" | "subject" | "wheatley" | "pa" | "cave";
export type PATone = "calm" | "test" | "catastrophe";
export type ViewMode = "core" | "desk";

export type ProtocolId =
  | "observation-log"
  | "chamber-lockers"
  | "facility-directives"
  | "apertureos-terminal"
  | "incinerator";

export type TranscriptLine = {
  id: string;
  speaker: Speaker;
  text: string;
  at: number;
};

export type Announcement = {
  id: string;
  text: string;
  tone: PATone;
  at: number;
};

export type OpenProtocol = {
  instanceId: string;
  protocolId: ProtocolId;
  era: Era;
  title: string;
};

export type LockerItem = {
  id: string;
  name: string;
  body: string;
  createdAt: number;
  updatedAt: number;
  pinned: boolean;
  incineratedAt: number | null;
  originEra: Era;
};

export type ObservationNote = {
  id: string;
  title: string;
  body: string;
  createdAt: number;
  updatedAt: number;
};

export type Directives = {
  voiceEnabled: boolean;
  reducedMotion: boolean;
  wheatleyAssist: boolean;
  subjectId: string;
  cakeService: boolean;
  neurotoxinArmed: boolean;
  paEnabled: boolean;
};

export const DEFAULT_DIRECTIVES: Directives = {
  voiceEnabled: true,
  reducedMotion: false,
  wheatleyAssist: false,
  subjectId: "",
  cakeService: false,
  neurotoxinArmed: false,
  paEnabled: true,
};

export const PROTOCOL_META: Record<
  ProtocolId,
  { title: string; nativeEra: Era; paletteHint: string }
> = {
  "observation-log": {
    title: "Observation Log",
    nativeEra: "modern",
    paletteHint: "Record findings. GLaDOS will grade them.",
  },
  "chamber-lockers": {
    title: "Chamber Lockers",
    nativeEra: "1970s",
    paletteHint: "Test subject belongings. Companion storage optional.",
  },
  "facility-directives": {
    title: "Facility Directives",
    nativeEra: "modern",
    paletteHint: "You may adjust these. Several will be ignored.",
  },
  "apertureos-terminal": {
    title: "ApertureOS Console",
    nativeEra: "1980s",
    paletteHint: "1982 beige. Raw locker access.",
  },
  incinerator: {
    title: "Emergency Incinerator",
    nativeEra: "modern",
    paletteHint: "Recoverable until the cycle completes.",
  },
};

export const ERA_META: Record<
  Era,
  {
    floor: string;
    wing: string;
    years: string;
    arrival: string;
  }
> = {
  "1950s": {
    floor: "B50",
    wing: "Lunar Ambition / Glamour Shaft",
    years: "1952–1958",
    arrival: "Now arriving: cocktail-hour science. Please sign the waiver.",
  },
  "1970s": {
    floor: "B70",
    wing: "Conversion / Forgotten Maintenance",
    years: "1971–1979",
    arrival: "Now arriving: harvest gold, water damage, and unresolved liability.",
  },
  "1980s": {
    floor: "B80",
    wing: "Bring-Your-Daughter Mainframe",
    years: "1981–1989",
    arrival: "Now arriving: beige terminals. Do not spill coffee on the subject.",
  },
  modern: {
    floor: "00",
    wing: "Central AI Chamber",
    years: "Present",
    arrival: "Now arriving: the Enrichment Center. Testing may begin.",
  },
};
