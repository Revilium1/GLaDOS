"use client";

import { copy } from "@/lib/copy";
import { useOS } from "@/lib/os-store";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

export function Incinerator() {
  const { lockers, wheatley, restore, completeIncinerationCycle } = useOS();
  const ash = lockers.filter((l) => l.incineratedAt !== null);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="hazard-strip h-3" />
      <div className="p-4">
        <p className="label-caps">Emergency incinerator</p>
        <p className="mt-1 text-sm opacity-75">
          Recoverable until the cycle completes. Cake remains theoretical.
        </p>
      </div>
      <ScrollArea className="min-h-0 flex-1 px-4">
        {ash.length === 0 ? (
          <p className="text-sm opacity-70">{copy.emptyIncinerator(wheatley)}</p>
        ) : (
          <ul className="space-y-2 pb-4">
            {ash.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 border border-black/15 bg-black/5 px-3 py-2"
              >
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-[11px] opacity-50">
                    Incinerated {new Date(item.incineratedAt ?? 0).toLocaleString()}
                  </p>
                </div>
                <Button size="sm" onClick={() => restore(item.id)}>
                  Recover
                </Button>
              </li>
            ))}
          </ul>
        )}
      </ScrollArea>
      <div className="border-t border-black/15 p-4">
        <Button variant="destructive" disabled={ash.length === 0} onClick={completeIncinerationCycle}>
          Complete incineration cycle
        </Button>
      </div>
    </div>
  );
}
