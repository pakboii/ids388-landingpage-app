import * as React from "react";

import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-3xl bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,.12),0_30px_90px_rgba(0,0,0,.35)] backdrop-blur-xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

