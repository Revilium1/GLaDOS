"use client";

import { useState } from "react";
import { useOS } from "@/lib/os-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function RelaxationVault() {
  const { wakeVault, directives, transcript } = useOS();
  const last = [...transcript].reverse().find((l) => l.speaker !== "subject");
  const [subjectId, setSubjectId] = useState(directives.subjectId);

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#07080a] px-5 py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#1c2028_0%,#07080a_62%)]" />
      <div className="pointer-events-none absolute inset-x-[8%] top-[12%] h-[70%] rounded-[50%] border border-white/10" />
      <div className="relative w-full max-w-lg panel-assemble chamber-panel p-8 md:p-10">
        <p className="label-caps text-[var(--panel-frame)]">Relaxation Vault 04</p>
        <h1 className="mt-2 font-[family-name:var(--font-barlow-cond)] text-3xl uppercase tracking-[0.18em] text-[var(--panel-ink)] md:text-4xl">
          Stasis complete
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--panel-ink)]/80 md:text-base">
          {last?.text ||
            "Good morning. You have been in stasis slightly longer than the brochure promised."}
        </p>
        <label className="mt-8 block">
          <span className="label-caps text-[var(--panel-ink)]/70">Optional subject ID</span>
          <Input
            className="mt-2 rounded-sm bg-white/70 text-[var(--panel-ink)]"
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            placeholder="e.g. Chell, or a number"
            onKeyDown={(e) => {
              if (e.key === "Enter") wakeVault(subjectId);
            }}
          />
        </label>
        <Button className="mt-6 w-full" size="lg" onClick={() => wakeVault(subjectId)}>
          Disengage stasis
        </Button>
        <p className="mt-4 text-xs text-[var(--panel-ink)]/55">
          Unofficial fan work. Not affiliated with Valve Corporation.
        </p>
      </div>
    </div>
  );
}
