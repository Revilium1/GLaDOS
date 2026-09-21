"use client";

import { useState } from "react";
import { copy } from "@/lib/copy";
import { useOS } from "@/lib/os-store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function AddressGLaDOS() {
  const { address, facilityEra, wheatley, setPaletteOpen } = useOS();
  const [value, setValue] = useState("");

  function submit() {
    address(value);
    setValue("");
  }

  return (
    <form
      className="flex gap-2 p-3"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={copy.addressPlaceholder(facilityEra, wheatley)}
        className="os-input h-10 rounded-sm"
        aria-label="Address GLaDOS"
        autoComplete="off"
      />
      <Button type="submit">Speak</Button>
      <Button type="button" variant="outline" onClick={() => setPaletteOpen(true)}>
        Tests
      </Button>
    </form>
  );
}
