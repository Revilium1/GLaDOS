"use client";

import { OSProvider } from "@/lib/os-store";
import { GLaDOSOS } from "@/components/os/glados-os";

export default function Home() {
  return (
    <OSProvider>
      <GLaDOSOS />
    </OSProvider>
  );
}
