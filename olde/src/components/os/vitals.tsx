"use client";

import { ERA_META } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useOS } from "@/lib/os-store";

export function Vitals() {
  const { coreIntegrity, tempC, toxinPpm, lambdaUnlocked, facilityEra, mood } = useOS();
  const meta = ERA_META[facilityEra];
  const cls = lambdaUnlocked ? "hev-readout" : "font-[family-name:var(--font-plex)] text-[10px] tracking-wider text-white/60";

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-1">
      <span className={cls}>TEMP {tempC.toFixed(1)}C</span>
      <span className={cn(cls, toxinPpm > 5 && "text-[#f47a20]")}>TOX {toxinPpm.toFixed(0)}ppm</span>
      <span className={cn(cls, coreIntegrity < 50 && "text-[#c4452d]")}>CORE {coreIntegrity}%</span>
      <span className="label-caps text-white/40">
        {meta.floor} {meta.wing}
      </span>
      {mood === "neurotoxin" && (
        <span className="label-caps text-[#f47a20]">Neurotoxin mood</span>
      )}
    </div>
  );
}
