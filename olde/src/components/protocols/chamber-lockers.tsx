"use client";

import { useMemo, useState } from "react";
import { copy } from "@/lib/copy";
import { useOS } from "@/lib/os-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";

export function ChamberLockers() {
  const {
    lockers,
    wheatley,
    createLocker,
    updateLocker,
    incinerate,
    togglePin,
    speak,
    assembling,
  } = useOS();
  const live = useMemo(() => lockers.filter((l) => l.incineratedAt === null), [lockers]);
  const [selectedId, setSelectedId] = useState<string | null>(live[0]?.id ?? null);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const selected = live.find((l) => l.id === selectedId) ?? live[0];

  if (assembling) {
    return <p className="p-6 text-sm opacity-70">{copy.loadingLockers}</p>;
  }

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[15rem_1fr]">
      <aside className="border-b border-black/15 md:border-r md:border-b-0">
        <p className="label-caps p-3">Lockers</p>
        <ScrollArea className="h-40 md:h-[calc(100%-2.5rem)]">
          {live.length === 0 ? (
            <p className="px-3 pb-4 text-sm opacity-70">{copy.emptyLockers(wheatley)}</p>
          ) : (
            <ul>
              {live.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(l.id)}
                    className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm ${selected?.id === l.id ? "bg-black/10" : ""}`}
                  >
                    {l.pinned && (
                      <span className="inline-block size-3 rounded-sm bg-[#c4a070] shadow-inner" title="Companion storage" />
                    )}
                    <span className="truncate">{l.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </ScrollArea>
      </aside>
      <div className="flex min-h-0 flex-col gap-3 p-4">
        {selected ? (
          <>
            <Input
              value={selected.name}
              onChange={(e) => updateLocker(selected.id, { name: e.target.value })}
              className="bg-white/50"
            />
            <Textarea
              value={selected.body}
              onChange={(e) => updateLocker(selected.id, { body: e.target.value })}
              className="min-h-28 flex-1 bg-white/40"
            />
            <p className="text-[11px] opacity-50">
              Origin: {selected.originEra} · Updated {new Date(selected.updatedAt).toLocaleString()}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => togglePin(selected.id)}>
                {selected.pinned ? "Unpin cube" : "Companion pin"}
              </Button>
              <Button variant="destructive" onClick={() => incinerate(selected.id)}>
                Incinerate
              </Button>
            </div>
          </>
        ) : (
          <p className="text-sm opacity-70">{copy.emptyLockers(wheatley)}</p>
        )}
        <div className="mt-auto border-t border-black/10 pt-3">
          <p className="label-caps mb-2">New locker</p>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className="mb-2 bg-white/50"
          />
          <Textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Contents"
            className="mb-2 min-h-16 bg-white/40"
          />
          <Button
            onClick={() => {
              if (!name.trim()) {
                speak(wheatley ? "Needs a name. Any name. 'Bob' even." : "A locker without a name is just a hole.");
                return;
              }
              const item = createLocker(name.trim(), body);
              setSelectedId(item.id);
              setName("");
              setBody("");
              speak(copy.filed(item.name, wheatley));
            }}
          >
            Store belongings
          </Button>
        </div>
      </div>
    </div>
  );
}
