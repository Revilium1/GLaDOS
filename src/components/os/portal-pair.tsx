"use client";

import { useOS } from "@/lib/os-store";

export function PortalPair() {
  const { portalJump, protocols, sendFocusedThroughPortal } = useOS();
  return (
    <div className="flex items-center justify-center gap-4">
      <button
        type="button"
        onClick={() => portalJump("orange")}
        className="portal-orb h-12 w-12 text-[var(--portal-orange)]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #f4d0a8 0 18%, #f47a20 38%, #7a3208 72%, #1a0a02 100%)",
          boxShadow: "0 0 18px #f47a2088",
        }}
        aria-label={protocols.length >= 2 ? "Jump to first test" : "Portal to older wing"}
        title={protocols.length >= 2 ? "Orange portal — first test" : "Older facility era"}
      />
      <button
        type="button"
        onClick={sendFocusedThroughPortal}
        className="label-caps text-white/40 hover:text-white"
        title="Send focused protocol through a portal into this era"
      >
        Send through
      </button>
      <button
        type="button"
        onClick={() => portalJump("blue")}
        className="portal-orb h-12 w-12 text-[var(--portal-blue)]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #dff6ff 0 18%, #2ec4f0 38%, #0a4a62 72%, #021018 100%)",
          boxShadow: "0 0 18px #2ec4f088",
        }}
        aria-label={protocols.length >= 2 ? "Jump to second test" : "Portal to newer wing"}
        title={protocols.length >= 2 ? "Blue portal — second test" : "Newer facility era"}
      />
    </div>
  );
}
