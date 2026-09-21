"use client";

import { useState } from "react";
import { copy } from "@/lib/copy";
import { useOS } from "@/lib/os-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";

export function ObservationLog() {
  const {
    notes,
    lastNoteId,
    wheatley,
    takeNote,
    updateNote,
    deleteNote,
    fileNoteToLocker,
    speak,
    assembling,
  } = useOS();
  const [draft, setDraft] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = notes.find((n) => n.id === (selectedId ?? lastNoteId)) ?? notes[0];

  if (assembling) {
    return <p className="p-6 text-sm opacity-70">{copy.loadingNotes}</p>;
  }

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[14rem_1fr]">
      <aside className="border-b border-black/15 md:border-r md:border-b-0">
        <div className="flex items-center justify-between p-3">
          <p className="label-caps">Entries</p>
          <Button
            size="xs"
            onClick={() => {
              const note = takeNote("");
              setSelectedId(note.id);
              setDraft("");
              speak(wheatley ? "Blank page. Terrifying." : "A blank observation. Bold.");
            }}
          >
            New
          </Button>
        </div>
        <ScrollArea className="h-40 md:h-[calc(100%-3rem)]">
          {notes.length === 0 ? (
            <p className="px-3 pb-4 text-sm opacity-70">{copy.emptyNotes(wheatley)}</p>
          ) : (
            <ul>
              {notes.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(n.id)}
                    className={`w-full px-3 py-2 text-left text-sm ${selected?.id === n.id ? "bg-black/10" : ""}`}
                  >
                    <span className="block truncate font-medium">{n.title || "Untitled"}</span>
                    <span className="block text-[10px] opacity-50">
                      {new Date(n.updatedAt).toLocaleString()}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </ScrollArea>
      </aside>
      <div className="flex min-h-0 flex-col p-4">
        {!selected ? (
          <div className="flex flex-1 flex-col gap-3">
            <p className="text-sm opacity-70">{copy.emptyNotes(wheatley)}</p>
            <Textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Observe something. GLaDOS is already watching."
              className="min-h-32 bg-white/40"
            />
            <Button
              onClick={() => {
                if (!draft.trim()) return;
                const note = takeNote(draft.trim());
                setSelectedId(note.id);
                setDraft("");
                speak(copy.noteTaken(note.title, wheatley));
              }}
            >
              Commit observation
            </Button>
          </div>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col gap-3">
            <Input
              value={selected.title}
              onChange={(e) => updateNote(selected.id, { title: e.target.value })}
              className="bg-white/50"
            />
            <Textarea
              value={selected.body}
              onChange={(e) => updateNote(selected.id, { body: e.target.value })}
              className="min-h-32 flex-1 bg-white/40"
            />
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={() => {
                  const item = fileNoteToLocker(selected.id);
                  if (item) speak(copy.filed(item.name, wheatley));
                }}
              >
                File in locker
              </Button>
              <Button variant="outline" onClick={() => deleteNote(selected.id)}>
                Discard
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
