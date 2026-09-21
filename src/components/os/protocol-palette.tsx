"use client";

import { PROTOCOL_META, type ProtocolId } from "@/lib/types";
import { useOS } from "@/lib/os-store";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const ORDER: ProtocolId[] = [
  "observation-log",
  "chamber-lockers",
  "facility-directives",
  "apertureos-terminal",
  "incinerator",
];

export function ProtocolPalette() {
  const { paletteOpen, setPaletteOpen, openProtocol } = useOS();

  return (
    <Dialog open={paletteOpen} onOpenChange={setPaletteOpen}>
      <DialogContent className="max-w-lg rounded-sm border-white/15 bg-[#0e1014] text-[#ece7dc] sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-[family-name:var(--font-barlow-cond)] uppercase tracking-[0.2em]">
            Begin testing
          </DialogTitle>
          <DialogDescription className="text-white/55">
            I have prepared a chamber. Control-Space will return you here. Do try to pick something scientific.
          </DialogDescription>
        </DialogHeader>
        <ul className="grid gap-2">
          {ORDER.map((id) => {
            const meta = PROTOCOL_META[id];
            return (
              <li key={id}>
                <Button
                  variant="outline"
                  className="h-auto w-full justify-start rounded-sm py-3 text-left"
                  onClick={() => openProtocol(id)}
                >
                  <span className="flex flex-col items-start gap-1 normal-case tracking-normal">
                    <span className="font-[family-name:var(--font-barlow-cond)] text-sm uppercase tracking-[0.16em]">
                      {meta.title}
                    </span>
                    <span className="text-xs font-normal text-white/50">{meta.paletteHint}</span>
                  </span>
                </Button>
              </li>
            );
          })}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
