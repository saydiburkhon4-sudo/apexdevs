"use client";

import { useState } from "react";

export function ColorField({ name, defaultValue }: { name: string; defaultValue: string }) {
  const [value, setValue] = useState(defaultValue);
  return (
    <div className="flex items-center gap-3">
      <input
        type="color"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="h-10 w-16 cursor-pointer rounded border border-zinc-800 bg-zinc-950"
        aria-label={`${name} picker`}
      />
      <input
        type="text"
        name={name}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="flex-1 rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2.5 font-mono text-sm text-white outline-none focus:border-[#01fefa]"
      />
    </div>
  );
}
