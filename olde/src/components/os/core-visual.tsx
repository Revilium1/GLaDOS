"use client";

import { cn } from "@/lib/utils";
import type { Era } from "@/lib/types";

export function CoreVisual({
  era,
  wheatley,
  size = "lg",
}: {
  era: Era;
  wheatley: boolean;
  size?: "sm" | "lg";
}) {
  const dim = size === "lg" ? "h-44 w-44 md:h-56 md:w-56" : "h-20 w-20";

  if (era === "1950s") {
    return (
      <div className={cn("relative mx-auto", dim)} aria-hidden>
        <div className="absolute inset-x-[18%] top-0 h-10 bg-gradient-to-b from-[#c4a15a] to-[#8a6a30] rounded-b-md" />
        <div className="absolute inset-[12%] rounded-full border-8 border-[#3d2414] bg-[radial-gradient(circle,#2a1a10,#120a06)] shadow-[inset_0_0_30px_#000,0_0_24px_#c4a15a80]">
          <div className="absolute inset-[18%] rounded-full border border-[#c4a15a]/50 [background:repeating-radial-gradient(circle,#c4a15a_0_1px,transparent_1px_8px)] opacity-70" />
          <div
            className={cn(
              "core-optic absolute left-1/2 top-1/2 h-5 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full optic-glow",
              wheatley ? "bg-[#c8e14a]" : "bg-[var(--optic)]",
            )}
          />
        </div>
      </div>
    );
  }

  if (era === "1980s") {
    return (
      <div className={cn("relative mx-auto crt-screen overflow-hidden border-8 border-[#8a7a62]", dim)} aria-hidden>
        <div className="absolute inset-0 opacity-20 [background:repeating-linear-gradient(0deg,#000_0_1px,transparent_1px_3px)]" />
        <svg viewBox="0 0 100 100" className="h-full w-full p-3">
          <circle cx="50" cy="52" r="28" fill="none" stroke="#ffb000" strokeWidth="1.2" />
          <circle cx="50" cy="52" r="18" fill="none" stroke="#ffb000" strokeWidth="0.8" className="core-rings origin-center" />
          <ellipse cx="50" cy="52" rx="10" ry="4" fill="#ffb000" />
          <line x1="50" y1="8" x2="50" y2="24" stroke="#ffb000" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  return (
    <div className={cn("relative mx-auto", dim)} aria-hidden>
      <div className="absolute left-1/2 top-0 h-[18%] w-2 -translate-x-1/2 bg-gradient-to-b from-[#555] to-[#222]" />
      <div className="absolute left-[46%] top-0 h-[22%] w-[2px] bg-[#666]" />
      <div className="absolute right-[46%] top-0 h-[20%] w-[2px] bg-[#444]" />
      <div
        className={cn(
          "absolute inset-[8%] rounded-full",
          era === "1970s"
            ? "bg-[radial-gradient(circle_at_35%_30%,#7a6a48,#2a2418_58%,#0c0a06)] border-4 border-[#5a4a28]"
            : wheatley
              ? "bg-[radial-gradient(circle_at_38%_28%,#9aa070,#2a2c18_60%,#070806)] border-4 border-[#5a5c30]"
              : "bg-[radial-gradient(circle_at_35%_30%,#5c6168,#1a1c20_55%,#050506)] border-4 border-[#2c3036]",
        )}
      >
        <div className="core-rings absolute inset-[-6%] rounded-full border border-white/10" />
        <div className="absolute inset-[12%] rounded-full border border-white/15" />
        <div
          className={cn(
            "core-optic absolute left-1/2 top-[46%] h-[18%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] optic-glow",
            wheatley ? "bg-[#c8e14a]" : "bg-[var(--optic)]",
          )}
        />
        {era === "1970s" && (
          <div className="absolute inset-x-6 bottom-5 h-2 bg-[#6b7c3a]/50 blur-[1px]" />
        )}
      </div>
    </div>
  );
}
