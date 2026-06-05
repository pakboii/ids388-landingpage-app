import * as React from "react";

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white/10 focus:px-4 focus:py-3 focus:text-white focus:shadow-[0_0_0_1px_rgba(255,255,255,.12)]"
    >
      Skip to content
    </a>
  );
}

