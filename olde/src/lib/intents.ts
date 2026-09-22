import { ERA_IDS, type Era, type ProtocolId } from "@/lib/types";

export type Intent =
  | { type: "open"; protocol: ProtocolId }
  | { type: "note"; body: string }
  | { type: "file-last" }
  | { type: "file-named"; name: string }
  | { type: "era"; era: Era }
  | { type: "elevator" }
  | { type: "incinerate"; name?: string }
  | { type: "restore"; name?: string }
  | { type: "crash" }
  | { type: "help" }
  | { type: "greet" }
  | { type: "stasis" }
  | { type: "shutdown" }
  | { type: "lambda" }
  | { type: "caroline" }
  | { type: "desk" }
  | { type: "core-view" }
  | { type: "palette" }
  | { type: "list-lockers" }
  | { type: "whoami" }
  | { type: "pin"; name: string }
  | { type: "unknown"; raw: string };

const PROTOCOL_ALIASES: { keys: string[]; protocol: ProtocolId }[] = [
  {
    keys: ["observation", "notes", "note log", "journal"],
    protocol: "observation-log",
  },
  {
    keys: ["locker", "belongings", "files", "file system", "storage"],
    protocol: "chamber-lockers",
  },
  {
    keys: ["directive", "settings", "preferences", "options"],
    protocol: "facility-directives",
  },
  {
    keys: ["terminal", "console", "apertureos", "command line", "shell"],
    protocol: "apertureos-terminal",
  },
  {
    keys: ["incinerat", "trash", "waste", "ash"],
    protocol: "incinerator",
  },
];

function includesAny(hay: string, needles: string[]) {
  return needles.some((n) => hay.includes(n));
}

export function parseIntent(raw: string): Intent {
  const text = raw.trim();
  const lower = text.toLowerCase().replace(/['’]/g, "");

  if (!lower) return { type: "unknown", raw: text };

  if (includesAny(lower, ["help", "what can you", "protocols"])) {
    return { type: "help" };
  }
  if (includesAny(lower, ["hello", "hi glados", "good morning", "hey"])) {
    return { type: "greet" };
  }
  if (includesAny(lower, ["who am i", "whoami", "identify"])) {
    return { type: "whoami" };
  }
  if (includesAny(lower, ["stasis", "lock screen", "sleep", "relaxation vault"])) {
    return { type: "stasis" };
  }
  if (includesAny(lower, ["shut down", "shutdown", "power off", "goodbye", "good bye"])) {
    return { type: "shutdown" };
  }
  if (includesAny(lower, ["crash", "safe mode", "wheatley", "catastrophic", "spare core"])) {
    return { type: "crash" };
  }
  if (includesAny(lower, ["lambda", "hev", "crowbar"])) {
    return { type: "lambda" };
  }
  if (lower.includes("caroline")) {
    return { type: "caroline" };
  }
  if (includesAny(lower, ["observation lounge", "science collaboration", "desk"])) {
    return { type: "desk" };
  }
  if (includesAny(lower, ["central chamber", "back to the core", "hanging core"])) {
    return { type: "core-view" };
  }
  if (includesAny(lower, ["begin testing", "palette", "open protocols"])) {
    return { type: "palette" };
  }
  if (includesAny(lower, ["elevator", "facility era", "change decade", "change era"])) {
    return { type: "elevator" };
  }

  for (const era of ERA_IDS) {
    const aliases: Record<Era, string[]> = {
      "1950s": ["1950", "fifties", "50s", "glamour", "cave johnson", "lunar", "brass"],
      "1970s": ["1970", "seventies", "70s", "decay", "asbestos", "harvest", "maintenance wing"],
      "1980s": ["1980", "eighties", "80s", "beige", "mainframe wing"],
      modern: ["modern", "enrichment", "present", "central ai", "today"],
    };
    if (includesAny(lower, aliases[era]) && includesAny(lower, ["go", "ride", "take me", "elevator", "era", "wing", "to the", "to 1", "to 2"])) {
      return { type: "era", era };
    }
    if (lower === era.toLowerCase() || aliases[era].some((a) => lower === a || lower === `go ${a}`)) {
      return { type: "era", era };
    }
  }
  if (includesAny(lower, ["1950", "fifties", "glamour shaft"])) return { type: "era", era: "1950s" };
  if (includesAny(lower, ["1970", "seventies", "harvest gold"])) return { type: "era", era: "1970s" };
  if (includesAny(lower, ["1980", "eighties", "beige decade"])) return { type: "era", era: "1980s" };
  if (includesAny(lower, ["modern chamber", "enrichment center"])) return { type: "era", era: "modern" };

  const noteMatch = lower.match(
    /^(?:take a note|log|note|observe|write(?: a)?(?:n observation)?(?: log)?|remember)(?: that| about|[:\s]+)(.+)$/i,
  );
  if (noteMatch?.[1] && !includesAny(lower, ["open the note", "observation log"])) {
    const body = text.replace(/^(take a note|log|note|observe|write(?: a)?(?:n observation)?(?: log)?|remember)(?: that| about)?[:\s]*/i, "").trim();
    if (body && !["please", "now", "for me"].includes(body.toLowerCase())) {
      return { type: "note", body };
    }
  }
  if (includesAny(lower, ["take a note", "new note", "write a note", "observation log", "open the log"])) {
    return { type: "open", protocol: "observation-log" };
  }

  if (includesAny(lower, ["file it", "file that", "put it in a locker", "save it", "save that", "file this"])) {
    return { type: "file-last" };
  }
  const fileNamed = lower.match(/file (.+) in (?:a )?locker/);
  if (fileNamed?.[1]) {
    return { type: "file-named", name: fileNamed[1].trim() };
  }

  const pin = lower.match(/^(?:pin|companion(?: cube)?)[:\s]+(.+)$/);
  if (pin?.[1]) return { type: "pin", name: pin[1] };

  const incinerate = lower.match(/^(?:incinerate|burn|delete|rm)[:\s]+(.+)$/);
  if (incinerate?.[1]) return { type: "incinerate", name: incinerate[1] };
  if (includesAny(lower, ["incinerate", "open incinerator", "trash"])) {
    return { type: "open", protocol: "incinerator" };
  }

  const restore = lower.match(/^(?:restore|recover|retrieve)[:\s]+(.+)$/);
  if (restore?.[1]) return { type: "restore", name: restore[1] };

  if (includesAny(lower, ["list locker", "list files", "what's in my locker", "show lockers"])) {
    return { type: "list-lockers" };
  }

  for (const entry of PROTOCOL_ALIASES) {
    if (includesAny(lower, entry.keys)) {
      return { type: "open", protocol: entry.protocol };
    }
  }

  return { type: "unknown", raw: text };
}
