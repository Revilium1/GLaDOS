"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { useOS } from "@/lib/os-store";
import { ScrollArea } from "@/components/ui/scroll-area";

export function Transcript() {
  const { transcript } = useOS();
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcript.length]);

  return (
    <ScrollArea className="h-full min-h-0">
      <ol className="space-y-3 p-3">
        {transcript.length === 0 && (
          <li className="text-sm text-white/40">
            Captions are the menu. Address the core when you are ready to begin testing.
          </li>
        )}
        {transcript.map((line) => (
          <li key={line.id} className="text-sm leading-relaxed">
            <span className="label-caps mr-2 text-white/35">
              {line.speaker === "glados"
                ? "GLaDOS"
                : line.speaker === "wheatley"
                  ? "Spare core"
                  : line.speaker === "pa"
                    ? "PA"
                    : line.speaker === "cave"
                      ? "Cave"
                      : "Subject"}
            </span>
            <span
              className={cn(
                line.speaker === "glados" && "transcript-glados",
                line.speaker === "wheatley" && "transcript-wheatley",
                line.speaker === "subject" && "transcript-subject",
                line.speaker === "pa" && "text-[#f5c400]/80",
                line.speaker === "cave" && "text-[#c4a15a]",
              )}
            >
              {line.text}
            </span>
          </li>
        ))}
        <div ref={endRef} />
      </ol>
    </ScrollArea>
  );
}
