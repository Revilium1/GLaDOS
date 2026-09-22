"use client";

import type { ReactNode } from "react";
import { useOS } from "@/lib/os-store";
import { Button } from "@/components/ui/button";

function Row({
  label,
  hint,
  children,
}: {
  label: string;
  hint: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 border-b border-black/10 py-4 md:flex-row md:items-center md:justify-between">
      <div className="max-w-md">
        <p className="font-medium">{label}</p>
        <p className="text-sm opacity-65">{hint}</p>
      </div>
      {children}
    </div>
  );
}

export function FacilityDirectives() {
  const { directives, updateDirectives, crashToWheatley, enterStasis, shutdown } = useOS();

  return (
    <div className="min-h-0 flex-1 overflow-auto p-5">
      <p className="label-caps">Facility directives</p>
      <p className="mt-1 text-sm opacity-70">
        You may adjust these. Several will be ignored. That is not a bug. That is management.
      </p>
      <Row label="Voice protocol" hint="Original TTS. Captions remain on either way.">
        <Button
          variant={directives.voiceEnabled ? "default" : "outline"}
          onClick={() => updateDirectives({ voiceEnabled: !directives.voiceEnabled })}
        >
          {directives.voiceEnabled ? "Enabled" : "Silent"}
        </Button>
      </Row>
      <Row label="Reduced motion" hint="Chambers arrive already built. Pneumatics stand down.">
        <Button
          variant={directives.reducedMotion ? "default" : "outline"}
          onClick={() => updateDirectives({ reducedMotion: !directives.reducedMotion })}
        >
          {directives.reducedMotion ? "Reduce" : "Full assembly"}
        </Button>
      </Row>
      <Row label="PA announcements" hint="The facility enjoys talking over you.">
        <Button
          variant={directives.paEnabled ? "default" : "outline"}
          onClick={() => updateDirectives({ paEnabled: !directives.paEnabled })}
        >
          {directives.paEnabled ? "On air" : "Muted"}
        </Button>
      </Row>
      <Row
        label="Wheatley assist"
        hint="Accessibility / spare core. Simpler, chattier, occasionally wrong."
      >
        <Button
          variant={directives.wheatleyAssist ? "default" : "outline"}
          onClick={() => updateDirectives({ wheatleyAssist: !directives.wheatleyAssist })}
        >
          {directives.wheatleyAssist ? "Spare core attached" : "Primary core"}
        </Button>
      </Row>
      <Row label="Cake service" hint="Noted. Discarded. The cafeteria remains a rumor.">
        <Button
          variant={directives.cakeService ? "default" : "outline"}
          onClick={() => updateDirectives({ cakeService: !directives.cakeService })}
        >
          {directives.cakeService ? "Requested" : "Request cake"}
        </Button>
      </Row>
      <Row label="Neurotoxin emission" hint="Changes her mood. Does not change your files.">
        <Button
          variant={directives.neurotoxinArmed ? "destructive" : "outline"}
          onClick={() => updateDirectives({ neurotoxinArmed: !directives.neurotoxinArmed })}
        >
          {directives.neurotoxinArmed ? "Armed" : "Standby"}
        </Button>
      </Row>
      <Row label="Subject ID" hint="How the facility addresses you. Optional.">
        <input
          className="h-8 rounded-sm border border-black/20 bg-white/50 px-2 text-sm"
          defaultValue={directives.subjectId}
          onBlur={(e) => updateDirectives({ subjectId: e.target.value })}
        />
      </Row>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button variant="destructive" onClick={crashToWheatley}>
          Simulate catastrophic failure
        </Button>
        <Button variant="outline" onClick={enterStasis}>
          Return to stasis
        </Button>
        <Button variant="outline" onClick={shutdown}>
          Shutdown facility
        </Button>
      </div>
    </div>
  );
}
