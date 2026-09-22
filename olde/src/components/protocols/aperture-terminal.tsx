"use client";

import { useEffect, useRef, useState } from "react";
import { useOS } from "@/lib/os-store";

export function ApertureTerminal() {
  const { runTerminal, directives } = useOS();
  const [lines, setLines] = useState<string[]>([
    "ApertureOS 1.82  Bring-Your-Daughter Mainframe",
    "Type help. Do not type anything sentimental.",
    "",
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const histIdx = useRef(-1);
  const scroller = useRef<HTMLDivElement>(null);
  const prompt = `${(directives.subjectId || "SUBJECT").slice(0, 12).toUpperCase()}>`;

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [lines.length]);

  function run() {
    const input = value;
    setValue("");
    if (!input.trim()) return;
    if (input.trim().toLowerCase() === "clear") {
      setLines([]);
      return;
    }
    setHistory((h) => [input, ...h].slice(0, 50));
    histIdx.current = -1;
    const out = runTerminal(input);
    setLines((prev) => [...prev, `${prompt} ${input}`, ...out, ""]);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#c9b896] p-2">
      <div className="mb-1 flex items-center justify-between bg-[#6a5e48] px-2 py-1 text-[11px] text-[#f3ead2]">
        <span>ApertureOS Console</span>
        <span>80×25 · phosphor amber</span>
      </div>
      <div
        ref={scroller}
        className="crt-screen min-h-0 flex-1 overflow-auto p-3 text-[13px] leading-6"
        onClick={() => scroller.current?.parentElement?.querySelector("input")?.focus()}
      >
        {lines.map((line, i) => (
          <pre key={`${i}-${line.slice(0, 12)}`} className="whitespace-pre-wrap font-[family-name:var(--font-plex)]">
            {line}
          </pre>
        ))}
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            run();
          }}
        >
          <span>{prompt}</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp") {
                e.preventDefault();
                histIdx.current = Math.min(history.length - 1, histIdx.current + 1);
                const item = history[histIdx.current];
                if (item) setValue(item);
              }
              if (e.key === "ArrowDown") {
                e.preventDefault();
                histIdx.current = Math.max(-1, histIdx.current - 1);
                setValue(histIdx.current === -1 ? "" : history[histIdx.current] || "");
              }
            }}
            className="min-w-0 flex-1 bg-transparent outline-none"
            autoComplete="off"
            spellCheck={false}
            aria-label="ApertureOS command"
          />
        </form>
      </div>
    </div>
  );
}
