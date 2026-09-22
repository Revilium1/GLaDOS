"use client";

import { cn } from "@/lib/utils";
import { useOS } from "@/lib/os-store";

export function PABanner() {
  const { announcements, wheatley } = useOS();
  const latest = announcements[announcements.length - 1];

  return (
    <div>
      {wheatley && (
        <div className="flex items-center gap-3 bg-[#2a2c10] px-3 py-1.5">
          <span className="hazard-strip h-2 w-10 shrink-0" />
          <p className="pa-banner truncate text-[11px] text-[#c8e14a]">
            SAFE MODE — spare core attached. Suggestions may be incorrect. Reattach the primary core when ready.
          </p>
        </div>
      )}
      <div
        className={cn(
          "flex items-center gap-3 border-b border-white/10 px-3 py-2",
          !latest && "bg-black/40",
          latest?.tone === "catastrophe" && "bg-[#3a100c]",
          latest?.tone === "test" && "bg-[#2a1c08]",
          latest?.tone === "calm" && "bg-black/50",
        )}
      >
        <span className="hazard-strip h-2 w-10 shrink-0" />
        <p className="pa-banner truncate text-[11px] text-[#f5c400] md:text-xs">
          {latest ? `PA — ${latest.text}` : "PA standby — Enrichment Center announcements will appear here"}
        </p>
      </div>
    </div>
  );
}
