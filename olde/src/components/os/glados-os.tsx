"use client";

import { useEffect } from "react";
import { useOS } from "@/lib/os-store";
import { BootSequence } from "@/components/os/boot-sequence";
import { RelaxationVault } from "@/components/os/relaxation-vault";
import { CoreChamber, FacilityFrame, HintBar } from "@/components/os/core-chamber";
import { PABanner } from "@/components/os/pa-banner";
import { ProtocolPalette } from "@/components/os/protocol-palette";
import { EraElevator } from "@/components/os/era-elevator";
import { Button } from "@/components/ui/button";

function ShutdownScreen() {
  const { powerOn } = useOS();
  return (
    <button
      type="button"
      className="flex min-h-dvh w-full flex-col items-center justify-center bg-black text-[#f5c400]"
      onClick={powerOn}
    >
      <p className="label-caps">The facility is now safe.</p>
      <p className="mt-4 text-sm text-white/40">Click to restore BIOS.</p>
    </button>
  );
}

function KeyboardBridge() {
  const { setPaletteOpen, openProtocol, setElevatorOpen, closeProtocol, focusedProtocolId } =
    useOS();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const meta = e.metaKey || e.ctrlKey;
      if (meta && e.code === "Space") {
        e.preventDefault();
        setPaletteOpen(true);
      }
      if (meta && e.key === "`") {
        e.preventDefault();
        openProtocol("apertureos-terminal");
      }
      if (e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
        e.preventDefault();
        setElevatorOpen(true);
      }
      if ((e.ctrlKey || e.metaKey) && e.altKey && e.key.toLowerCase() === "x") {
        e.preventDefault();
        if (focusedProtocolId) closeProtocol(focusedProtocolId);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setPaletteOpen, openProtocol, setElevatorOpen, closeProtocol, focusedProtocolId]);

  return null;
}

export function GLaDOSOS() {
  const { phase, hydrating } = useOS();

  if (hydrating) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-black text-[#f5c400]">
        <p className="label-caps">Mounting disk operating core…</p>
      </div>
    );
  }

  if (phase === "boot") return <BootSequence />;
  if (phase === "vault") return <RelaxationVault />;
  if (phase === "shutdown") return <ShutdownScreen />;

  return (
    <FacilityFrame>
      <KeyboardBridge />
      <PABanner />
      <CoreChamber />
      <HintBar />
      <ProtocolPalette />
      <EraElevator />
      <noscript>
        <Button>This facility requires a browser that can run scripts.</Button>
      </noscript>
    </FacilityFrame>
  );
}
