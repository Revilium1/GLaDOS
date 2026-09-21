"use client";

import { useEffect, useState } from "react";
import { bootLines } from "@/lib/copy";
import { useOS } from "@/lib/os-store";
import { Button } from "@/components/ui/button";

export function BootSequence() {
  const { completeBoot, directives } = useOS();
  const reduced = directives.reducedMotion;
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers: number[] = [];
    const count = bootLines.length + 2;
    if (reduced) {
      timers.push(window.setTimeout(() => setStep(count), 0));
      return () => timers.forEach((t) => window.clearTimeout(t));
    }
    for (let i = 0; i <= bootLines.length + 1; i += 1) {
      timers.push(window.setTimeout(() => setStep(i + 1), 380 * (i + 1)));
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "Escape") completeBoot();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [completeBoot]);

  const showHello = step > bootLines.length;

  return (
    <div className="relative flex min-h-dvh flex-col bg-black px-6 py-10 text-[#f5c400] md:px-16">
      <div className="hazard-strip h-2 w-full" />
      <p className="label-caps mt-8 text-[#f47a20]">Enrichment Center BIOS  —  unofficial fan firmware</p>
      <h1 className="mt-3 font-[family-name:var(--font-barlow-cond)] text-4xl tracking-[0.28em] text-[#ece7dc] uppercase md:text-6xl">
        Genetic Lifeform
      </h1>
      <p className="mt-1 font-[family-name:var(--font-barlow)] text-sm tracking-[0.4em] text-[#9a958c] uppercase">
        Disk Operating System
      </p>
      <ul className="mt-10 max-w-xl space-y-2 font-[family-name:var(--font-plex)] text-sm md:text-base">
        {bootLines.slice(0, Math.max(0, step)).map((line) => (
          <li key={line.label} className="flex justify-between gap-6 border-b border-[#f5c400]/20 pb-1">
            <span>{line.label}</span>
            <span className="text-[#33ff33]">{line.result}</span>
          </li>
        ))}
      </ul>
      {showHello && (
        <p className="mt-12 font-[family-name:var(--font-barlow)] text-2xl text-[#ece7dc] md:text-4xl">
          Hello.
        </p>
      )}
      <div className="mt-auto flex items-end justify-between gap-4 pt-10">
        <p className="text-xs tracking-[0.2em] text-[#9a958c] uppercase">Press Enter to continue</p>
        <Button onClick={completeBoot}>Disengage morality lock</Button>
      </div>
    </div>
  );
}
