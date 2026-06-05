"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";

function AnimatedCounter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (!isInView) return;

    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [isInView, value]);

  return (
      <div
      ref={ref}
      className="h-full rounded-3xl bg-white/5 p-4 shadow-[0_0_0_1px_rgba(255,255,255,.12)] backdrop-blur-xl"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs font-semibold tracking-wide text-white/65">{label}</div>
          <div className="mt-2 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-red-500/70 shadow-[0_0_0_1px_rgba(255,255,255,.12)]" />
            <div className="text-[11px] font-bold text-white/70">Real-time</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-black tracking-tight text-white">{display.toLocaleString("id-ID")}</div>
          <div className="text-sm font-extrabold text-red-300">{suffix ?? ""}</div>
        </div>
      </div>
    </div>

  );
}


export function Statistics() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 -mt-6 pb-10 sm:px-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { value: 125000, label: "User Aktif" },
          { value: 98, suffix: "%", label: "Kecepatan Akses" },
          { value: 24, label: "Jam Dukungan" },
          { value: 520, label: "Promo Mingguan" },
        ].map((s, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
          >
            <AnimatedCounter value={s.value} suffix={s.suffix} label={s.label} />
          </motion.div>
        ))}
      </div>
    </section>

  );
}

