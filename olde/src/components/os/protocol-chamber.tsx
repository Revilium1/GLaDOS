"use client";

import type { OpenProtocol } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useOS } from "@/lib/os-store";
import { ObservationLog } from "@/components/protocols/observation-log";
import { ChamberLockers } from "@/components/protocols/chamber-lockers";
import { FacilityDirectives } from "@/components/protocols/facility-directives";
import { ApertureTerminal } from "@/components/protocols/aperture-terminal";
import { Incinerator } from "@/components/protocols/incinerator";
import { Button } from "@/components/ui/button";

function Body({ id }: { id: OpenProtocol["protocolId"] }) {
  switch (id) {
    case "observation-log":
      return <ObservationLog />;
    case "chamber-lockers":
      return <ChamberLockers />;
    case "facility-directives":
      return <FacilityDirectives />;
    case "apertureos-terminal":
      return <ApertureTerminal />;
    case "incinerator":
      return <Incinerator />;
  }
}

export function ProtocolChamber({ protocol }: { protocol: OpenProtocol }) {
  const { focusedProtocolId, focusProtocol, closeProtocol } = useOS();
  const focused = focusedProtocolId === protocol.instanceId;

  return (
    <section
      data-protocol-era={protocol.era}
      onClick={() => focusProtocol(protocol.instanceId)}
      className={cn(
        "chamber-panel panel-assemble relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden",
        focused ? "ring-2 ring-[var(--optic)]" : "opacity-90",
      )}
    >
      <header className="flex items-center justify-between gap-2 border-b border-black/15 bg-black/5 px-3 py-2">
        <div>
          <p className="label-caps text-[var(--panel-ink)]">{protocol.title}</p>
          <p className="text-[10px] opacity-50">Home era {protocol.era}</p>
        </div>
        <Button
          size="xs"
          variant="outline"
          onClick={(e) => {
            e.stopPropagation();
            closeProtocol(protocol.instanceId);
          }}
        >
          Dismantle
        </Button>
      </header>
      <div className="flex min-h-0 flex-1 flex-col">
        <Body id={protocol.protocolId} />
      </div>
    </section>
  );
}
