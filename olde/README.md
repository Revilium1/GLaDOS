# GLaDOS — Enrichment Center OS

Unofficial fan homage to Portal / Half-Life. **Not affiliated with Valve Corporation.** Original copy, type, motion, and voice treatment. No official logos, samples, or ripped game assets.

GLaDOS is the operating system. You are a test subject. The Enrichment Center is the computer. Desktop chrome only appears when she assembles a chamber for a protocol.

## What this is

A GLaDOS-first web OS:

- Boot → Relaxation Vault → central AI chamber
- Address GLaDOS in plain language (captions are the menu)
- Protocol palette (`Ctrl+Space`) for Observation Log, Chamber Lockers, Facility Directives, 1980s ApertureOS terminal, Incinerator
- Facility **elevator through time**: 1950s glamour, 1970s decay, 1980s beige terminals, modern Enrichment Center
- Orange / blue portals jump between two live tests, or between neighboring eras
- PA announcements, Wheatley safe mode, recoverable incinerator
- Lockers and notes persist in IndexedDB

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:4765](http://127.0.0.1:4765).

Voice uses the browser's speech synthesis (a processed generic voice, not a cloned performance). Captions always stay on. Disable voice under Facility Directives if you prefer silence.

## Try this path

1. Disengage the morality lock, then stasis.
2. Tell her: `take a note that the companion cube is still in the locker`
3. Then: `file it in a locker`
4. `ride to 1980s`
5. Open the beige terminal (`Ctrl+\``) and run `ls`, then `rm` the file.
6. Ask her to `restore` it, or recover it from the incinerator.

Other phrases she understands: `help`, `begin testing`, `elevator`, `crash`, `caroline`, `lambda`, `observation lounge`, `stasis`, `shutdown`.

## Keyboard

| Shortcut | Action |
| --- | --- |
| `Ctrl+Space` | Begin testing (protocol palette) |
| `Ctrl+\`` | ApertureOS console |
| `Alt+↑` / `Alt+↓` | Facility elevator |
| `Ctrl+Alt+X` | Crowbar — force-quit focused protocol |
| `Enter` on BIOS | Skip remaining boot lines |

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui primitives restyled per facility era.

This is a living prototype of a GLaDOS-first shell. It is not a Linux distro or a custom kernel — a path a future compositor wrap could take, not this slice.
