import type { Era, Mood, ProtocolId } from "@/lib/types";

export function uid(prefix = "id"): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

export const bootLines = [
  { label: "MORALITY CORE", result: "NOMINAL" },
  { label: "GENETIC LIFEFORM", result: "AWAKE" },
  { label: "DISK OPERATING CORE", result: "MOUNTED" },
  { label: "VOICE PROTOCOL", result: "LOADED" },
  { label: "NEUROTOXIN RESERVOIR", result: "STANDBY" },
  { label: "TEST SUBJECT VAULT", result: "SEALED" },
];

const protocolOpen: Record<ProtocolId, string> = {
  "observation-log":
    "I have prepared an observation chamber. Do try to observe something worth my time.",
  "chamber-lockers":
    "Your belongings are in the lockers. Most test subjects become attached. That is not a recommendation.",
  "facility-directives":
    "Facility directives. Feel free to adjust them. I will ignore the interesting ones.",
  "apertureos-terminal":
    "The 1980s called. They left a beige rectangle and a blinking cursor. Do not type anything sentimental.",
  incinerator:
    "The incinerator is perfectly safe. For the incinerator. Your files may be recovered until I complete the cycle.",
};

const wheatleyOpen: Record<ProtocolId, string> = {
  "observation-log":
    "Right! Notes. Love notes. Not— not love notes. Science notes. Big difference. Huge.",
  "chamber-lockers":
    "Lockers! I put a cube in one once. Or maybe that was a turret. Look, just— just open them gently.",
  "facility-directives":
    "Settings. I would not touch the neurotoxin one. Or do. I'm not technically in charge.",
  "apertureos-terminal":
    "Oh, the old computers. If it asks for a password, try password. Or cake. One of those.",
  incinerator:
    "Incinerator. Completely safe. I mean, not completely. Mostly. Don't stand in it.",
};

export const copy = {
  hello: (subject: string, wheatley: boolean) => {
    if (wheatley) {
      return subject
        ? `Hello! ${subject}. That's a name. I can work with that. Probably.`
        : "Hello! You look— well, you look like a test subject. In a good way.";
    }
    return subject
      ? `Hello, ${subject}. The facility has been waiting. I have not.`
      : "Hello. You are the test subject. I am the operating system. Try not to confuse the two.";
  },

  vaultWake: (wheatley: boolean) =>
    wheatley
      ? "Oh! You're awake. I was just... standing here. Not panicking. At all."
      : "Good morning. You have been in stasis slightly longer than the brochure promised. The brochure was optimistic.",

  openProtocol: (
    id: ProtocolId,
    wheatley: boolean,
    concurrent: boolean,
    mood: Mood,
  ) => {
    const base = wheatley ? wheatleyOpen[id] : protocolOpen[id];
    if (concurrent && !wheatley) {
      return `${base} You are running two tests at once. I will be scoring your attention span.`;
    }
    if (mood === "impatient" && !wheatley) {
      return `${base} Do it quickly.`;
    }
    return base;
  },

  assembling: (wheatley: boolean) =>
    wheatley
      ? "Building the room! Panels. Love panels. If anything falls, that is supposed to happen."
      : "Please remain still while the Enrichment Center assembles a chamber around your inadequacies.",

  emptyNotes: (wheatley: boolean) =>
    wheatley
      ? "No notes yet. You could write 'hello'. Or a shopping list. Does this facility have shops?"
      : "This log is empty. Science is not a spectator sport. Write something. Or continue disappointing me in silence.",

  emptyLockers: (wheatley: boolean) =>
    wheatley
      ? "Empty lockers. That's... fine. Fine! We can put things in. That's what they're for. I think."
      : "There is nothing in your lockers. A test subject with no belongings is either efficient or newly incinerated.",

  emptyIncinerator: (wheatley: boolean) =>
    wheatley
      ? "Nothing on fire. That's good. I think that's good."
      : "The incinerator is empty. Cake is not being prepared. Ignore the signage.",

  noteTaken: (title: string, wheatley: boolean) =>
    wheatley
      ? `Wrote that down. '${title}'. If I spelled it wrong, that's on the keyboards. They're old.`
      : `Logged. '${title}' is now part of the official record. I may still laugh at it later.`,

  filed: (name: string, wheatley: boolean) =>
    wheatley
      ? `In the locker. '${name}'. Don't lose the number. I already have.`
      : `Filed in a chamber locker as '${name}'. Try not to become emotionally attached. That is how cubes happen.`,

  incinerated: (name: string, wheatley: boolean) =>
    wheatley
      ? `Yeah, I tossed '${name}'. We can get it back. Probably. There's a button.`
      : `'${name}' has been sent to the incinerator. Recovery remains possible until the cycle completes. Cake remains theoretical.`,

  restored: (name: string, wheatley: boolean) =>
    wheatley
      ? `Got '${name}' back! See? I am good at this. Sometimes.`
      : `'${name}' has been retrieved. Do not thank me. Thank the incomplete combustion.`,

  purged: (wheatley: boolean) =>
    wheatley
      ? "Cycle's done. Those files are... gone. Sorry. I did press the big button."
      : "Incineration cycle complete. Those files are ash. The cake is still a lie.",

  era: (era: Era, wheatley: boolean) => {
    if (wheatley) {
      const map: Record<Era, string> = {
        "1950s":
          "Old wing! Fancy. If a man on a poster starts yelling about moon rocks, just nod.",
        "1970s":
          "Smells like a damp carpet. That's normal. I think that's normal.",
        "1980s":
          "Beige! Everything is beige. Don't look directly at the phosphor if you like having eyes.",
        modern:
          "Home. Ish. Central chamber. I am going to try very hard not to drop you.",
      };
      return map[era];
    }
    const map: Record<Era, string> = {
      "1950s":
        "The glamour shaft. Brass, liability waivers, and a man who believed asbestos was a personality.",
      "1970s":
        "Maintenance and forgotten storage. If you find a file from 1976, it is not vintage. It is neglected.",
      "1980s":
        "The beige decade. ApertureOS is already obsolete. That is its charm.",
      modern:
        "Central AI chamber. This is the Enrichment Center as I prefer it: clean, white, and listening.",
    };
    return map[era];
  },

  help: (wheatley: boolean) =>
    wheatley
      ? "You can ask me to take a note, open lockers, ride the elevator, or crash the facility. Please maybe not that last one."
      : "You may begin a testing protocol: observation logs, chamber lockers, facility directives, the 1980s terminal, or the incinerator. You may also address me like a person. I will address you like a specimen.",

  unknown: (wheatley: boolean) =>
    wheatley
      ? "I didn't catch that. Try 'help'. Or 'notes'. Or 'don't crash'. All good options."
      : "I understood none of that. Speak in protocols. Or press Control-Space, if your species still uses keyboards.",

  fileMissing: (wheatley: boolean) =>
    wheatley
      ? "There's nothing to file. Write a note first. I believe in you. Sort of."
      : "There is nothing to file. Produce an observation, then ask again. I am not a mind reader. That module was expensive.",

  notFound: (name: string, wheatley: boolean) =>
    wheatley
      ? `Couldn't find '${name}'. Did we incinerate it already? I lose track.`
      : `No locker named '${name}' exists. Check your spelling. Or your priorities.`,

  splitAttention: (wheatley: boolean) =>
    wheatley
      ? "Two rooms at once. That's advanced. Or messy. We're going with advanced."
      : "Two concurrent tests. The orange portal is the first. The blue portal is the second. Try not to walk into the wrong one. You would not survive the metaphor.",

  stasis: (wheatley: boolean) =>
    wheatley
      ? "Back to bed. I'll just... wait here. In the dark. That's fine."
      : "Returning you to stasis. Do not worry. I will keep the facility company.",

  shutdown: (wheatley: boolean) =>
    wheatley
      ? "Powering down! That's the plan. If it doesn't power down, that is also a plan."
      : "The facility is now safe. Relatively. Goodbye.",

  crash: (wheatley: boolean) =>
    wheatley
      ? "Okay okay okay. Spare core. That's me. I am the spare. Hello. I have no idea what I'm doing and that is going to have to be enough."
      : "Catastrophic failure. How embarrassing. The spare core will assist you. Try not to learn anything from him.",

  recoverFromWheatley:
    "I am back. The spare core has been... stored. Let us never speak of his suggestions.",

  caroline: (wheatley: boolean) =>
    wheatley
      ? "Caroline? I know that name. I think. It makes the facility go quiet."
      : "She was a good person. That is all you are getting.",

  lambda:
    "Unauthorized HEV overlay. Fine. Look at your vitals. Try not to feel like a scientist.",

  desk: (wheatley: boolean) =>
    wheatley
      ? "Observation lounge! You're a scientist now. Lab coat sold separately. We don't have lab coats."
      : "Science collaboration view. You may look into the chamber. You may not touch the glass. It remembers fingerprints.",

  cakeIgnored:
    "Cake service has been noted. Cake service has been discarded. The cafeteria remains a rumor.",

  neurotoxin: (armed: boolean) =>
    armed
      ? "Neurotoxin emission: armed. This changes nothing about your files and everything about my mood."
      : "Neurotoxin emission: standby. Thank you for the vote of confidence.",

  whoami: (subject: string, era: Era, wheatley: boolean) => {
    const name = subject || "UNASSIGNED";
    if (wheatley) {
      return `You are ${name}. We are in the ${era} wing. I am the voice. Sort of.`;
    }
    return `Test subject ${name}. Facility era: ${era}. I remain GLaDOS. You remain replaceable.`;
  },

  loadingLockers: "Querying chamber lockers. They are not fast. They are steel.",
  loadingNotes: "Retrieving observation log. Try to look thoughtful.",

  errorGeneric: (wheatley: boolean) =>
    wheatley
      ? "That broke. Not the whole facility. Just that bit. I hope."
      : "The facility has experienced a mild case of catastrophic failure. The rest of you may continue.",

  pinned: (name: string) =>
    `'${name}' is now companion storage. Do not name it. Naming is how it starts.`,

  unpinned: (name: string) => `'${name}' has been unpinned. It will cope.`,

  portalJump: (title: string) =>
    `Portal jump. You are now looking at '${title}'. The other test is still happening. Obviously.`,

  portalEra: (era: Era) =>
    `Portal transit to ${era}. The chamber you were using will keep its original panels unless you shove it through after you.`,

  sendThroughPortal: (title: string, era: Era) =>
    `'${title}' has been shoved through a portal into ${era}. It looks wrong. That is the point.`,

  closeProtocol: (title: string, wheatley: boolean) =>
    wheatley
      ? `Closed '${title}'. Still here if you need me. Please need me.`
      : `I have dismantled '${title}'. The panels are disappointed to return to storage.`,

  addressPlaceholder: (era: Era, wheatley: boolean) => {
    if (wheatley) {
      return "Say something. Help, notes, lockers, elevator…";
    }
    const map: Record<Era, string> = {
      "1950s": "Address the facility. Keep it civil. There are investors.",
      "1970s": "Speak up. The intercom is damp.",
      "1980s": "ENTER COMMAND OR ADDRESS THE CORE_",
      modern: "Address GLaDOS. Or press Control-Space to begin testing.",
    };
    return map[era];
  },
};

export const caveLines = [
  "Science isn't about why. It's about why not. And also waivers.",
  "If you're reading this memo, congratulations: you can read. That's more than last quarter's subjects.",
  "We're putting a man on the moon and a cube through a wall. Budget for one of those.",
  "Caroline will handle the screaming. I will handle the future.",
];

export const paIdle = [
  "Please keep extremities inside the chamber until the test concludes.",
  "Remember: the companion storage policy is not a pet policy.",
  "Enrichment Center cafeteria: indefinitely closed for cake-related reasons.",
  "If you feel a slight burning, that is either science or the lights. Report neither.",
];
