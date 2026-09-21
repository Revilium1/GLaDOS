"use client";

import type { ReactNode } from "react";
import { copy } from "@/lib/copy";
import { ERA_META } from "@/lib/types";
import { useOS } from "@/lib/os-store";
import { CoreVisual } from "@/components/os/core-visual";
import { Transcript } from "@/components/os/transcript";
import { AddressGLaDOS } from "@/components/os/address-glados";
import { PortalPair } from "@/components/os/portal-pair";
import { ProtocolChamber } from "@/components/os/protocol-chamber";
import { Vitals } from "@/components/os/vitals";
import { Button } from "@/components/ui/button";

export function CoreChamber() {
  const {
    facilityEra,
    wheatley,
    viewMode,
    protocols,
    assembling,
    setElevatorOpen,
    setPaletteOpen,
    recoverFromWheatley,
    enterStasis,
  } = useOS();
  const meta = ERA_META[facilityEra];

  const coreColumn = (
    <div className="flex flex-col items-center gap-4 p-4">
      <CoreVisual era={facilityEra} wheatley={wheatley} size="lg" />
      <p className="label-caps text-center text-white/50">
        {wheatley ? "Spare core" : "Primary core"} · {meta.floor}
      </p>
      <PortalPair />
      {wheatley && (
        <Button size="sm" onClick={recoverFromWheatley}>
          Reattach primary core
        </Button>
      )}
    </div>
  );

  const chambers =
    protocols.length === 0 ? (
      <div className="relative flex min-h-[220px] flex-1 flex-col items-center justify-center p-6">
        {assembling ? (
          <p className="max-w-md text-center text-sm text-white/70">{copy.assembling(wheatley)}</p>
        ) : (
          <>
            <p className="max-w-md text-center font-[family-name:var(--font-barlow)] text-lg text-white/80">
              {wheatley
                ? "No tests running. You could ask me to take a note. I am excellent at notes. Ish."
                : "No chamber is assembled. Address me, or press Control-Space to begin testing."}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Button onClick={() => setPaletteOpen(true)}>Begin testing</Button>
              <Button variant="outline" onClick={() => setElevatorOpen(true)}>
                Facility elevator
              </Button>
            </div>
          </>
        )}
      </div>
    ) : (
      <div className="relative flex min-h-0 min-w-0 flex-1 flex-col gap-3 p-3 md:flex-row">
        {assembling && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 text-sm text-[#f5c400]">
            {copy.assembling(wheatley)}
          </div>
        )}
        {protocols.map((p) => (
          <ProtocolChamber key={p.instanceId} protocol={p} />
        ))}
      </div>
    );

  if (viewMode === "desk") {
    return (
      <div className="flex min-h-0 flex-1 flex-col bg-[#12100c]">
        <div className="flex items-center justify-between border-b border-[#c4a15a]/30 px-4 py-2">
          <p className="font-[family-name:var(--font-cormorant)] text-[#c4a15a]">
            Science collaboration lounge
          </p>
          <Vitals />
        </div>
        <div className="grid min-h-0 flex-1 grid-rows-[1fr_14rem] md:grid-cols-[18rem_1fr] md:grid-rows-1">
          <aside className="border-b border-white/10 bg-black/40 md:border-r md:border-b-0">
            <CoreVisual era={facilityEra} wheatley={wheatley} size="sm" />
            <div className="h-40">
              <Transcript />
            </div>
            <AddressGLaDOS />
          </aside>
          <div className="relative min-h-0 bg-[#0b0d10]">{chambers}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="hidden min-h-0 flex-1 md:grid md:grid-cols-[16.5rem_minmax(0,1fr)_22rem]">
        <aside className="flex min-h-0 flex-col border-r border-white/10 bg-black/25">
          {coreColumn}
          <div className="mt-auto space-y-2 p-3">
            <Button className="w-full" variant="outline" onClick={() => setElevatorOpen(true)}>
              Elevator
            </Button>
            <Button className="w-full" variant="ghost" onClick={enterStasis}>
              Stasis
            </Button>
          </div>
        </aside>
        <main className="relative flex min-h-0 min-w-0 flex-col">{chambers}</main>
        <aside className="flex min-h-0 flex-col border-l border-white/10 bg-black/35">
          <p className="label-caps px-3 pt-3 text-white/40">Transcript</p>
          <div className="min-h-0 flex-1">
            <Transcript />
          </div>
          <AddressGLaDOS />
        </aside>
      </div>

      <div className="flex min-h-0 flex-1 flex-col md:hidden">
        <div className="flex items-center gap-3 border-b border-white/10 p-2">
          <CoreVisual era={facilityEra} wheatley={wheatley} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="label-caps text-white/50">{wheatley ? "Spare core" : "GLaDOS"}</p>
            <PortalPair />
          </div>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden">{chambers}</div>
        <div className="max-h-40 overflow-hidden border-t border-white/10">
          <Transcript />
        </div>
        <AddressGLaDOS />
      </div>
    </div>
  );
}

export function HintBar() {
  const { setPaletteOpen, setElevatorOpen, wheatley } = useOS();
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/40 px-3 py-2 text-[10px] tracking-[0.14em] text-white/40 uppercase">
      <Vitals />
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setPaletteOpen(true)} className="hover:text-white">
          Ctrl+Space tests
        </button>
        <button type="button" onClick={() => setElevatorOpen(true)} className="hover:text-white">
          Elevator
        </button>
        <span>{wheatley ? "Spare core online" : "Ctrl+` terminal"}</span>
      </div>
    </div>
  );
}

export function FacilityFrame({ children }: { children: ReactNode }) {
  const { facilityEra } = useOS();
  return (
    <div
      data-era={facilityEra}
      className="facility-grain facility-scanlines facility-flicker relative flex min-h-dvh flex-col bg-[var(--facility-void)]"
    >
      {children}
    </div>
  );
}
