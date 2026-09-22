"use client";

import { ERA_IDS, ERA_META, type Era } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useOS } from "@/lib/os-store";
import { Button } from "@/components/ui/button";

export function EraElevator() {
  const { elevatorOpen, setElevatorOpen, travelToEra, traveling, travelLabel, facilityEra } =
    useOS();

  if (!elevatorOpen && !traveling) return null;

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/80">
      <div className="relative flex h-full w-full max-w-3xl">
        <div className={cn("w-10 shrink-0 opacity-70 shaft-lights", traveling && "shaft-travel")} />
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-10">
          <p className="label-caps text-[#f5c400]">Facility elevator — decades stacked</p>
          <p className="mt-3 max-w-md text-center font-[family-name:var(--font-barlow)] text-lg text-[#ece7dc]">
            {traveling ? travelLabel : "Select a wing. Time in this facility is vertical."}
          </p>
          <ul className="mt-8 grid w-full max-w-md gap-2">
            {ERA_IDS.map((era: Era) => {
              const meta = ERA_META[era];
              const active = era === facilityEra;
              return (
                <li key={era}>
                  <Button
                    variant={active ? "default" : "outline"}
                    className="h-auto w-full justify-between rounded-sm py-3"
                    disabled={traveling}
                    onClick={() => travelToEra(era)}
                  >
                    <span className="text-left">
                      <span className="block font-[family-name:var(--font-barlow-cond)] uppercase tracking-[0.16em]">
                        {era} · {meta.floor}
                      </span>
                      <span className="mt-1 block text-xs font-normal normal-case tracking-normal opacity-70">
                        {meta.wing}
                      </span>
                    </span>
                    <span className="text-xs opacity-60">{meta.years}</span>
                  </Button>
                </li>
              );
            })}
          </ul>
          {!traveling && (
            <Button variant="ghost" className="mt-6" onClick={() => setElevatorOpen(false)}>
              Remain on this floor
            </Button>
          )}
        </div>
        <div className={cn("w-10 shrink-0 opacity-70 shaft-lights", traveling && "shaft-travel")} />
      </div>
    </div>
  );
}
