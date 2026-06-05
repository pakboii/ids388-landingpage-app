import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-red-500/15 px-3 py-1 text-xs font-semibold text-red-100 shadow-[0_0_0_1px_rgba(255,255,255,.15)] backdrop-blur-xl",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

