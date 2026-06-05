"use client";

import * as React from "react";
import { motion, useMotionTemplate, useSpring } from "framer-motion";

function useMouseGlow() {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = React.useState({ x: 50, y: 30 });

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setPos({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
    };

    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  return { ref, pos };
}

export function CasinoBackground() {
  const { ref, pos } = useMouseGlow();

  const sx = useSpring(pos.x, { stiffness: 120, damping: 20 });
  const sy = useSpring(pos.y, { stiffness: 120, damping: 20 });

  const glow = useMotionTemplate`radial-gradient(700px circle at ${sx}% ${sy}%, rgba(239,68,68,.28), transparent 55%)`;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(220,38,38,.18),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,.10),transparent_45%)]" />
      <motion.div
        style={{ backgroundImage: glow }}
        className="absolute inset-0 opacity-90"
      />

      {/* Floating casino shards */}
      <div className="absolute inset-0">
        {Array.from({ length: 18 }).map((_, i) => {
          const left = (i * 7 + 12) % 100;
          const top = (i * 11 + 8) % 100;
          const size = 24 + (i % 6) * 10;
          const delay = i * 0.15;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: -20, scale: 1 }}
              transition={{ duration: 4.8 + (i % 3) * 1.2, delay, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
              className="absolute rounded-2xl bg-gradient-to-br from-white/15 via-red-500/10 to-transparent shadow-[0_0_0_1px_rgba(255,255,255,.08)] backdrop-blur"
              style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, transform: "rotate(18deg)" }}
            />
          );
        })}
      </div>

      {/* Top light streak */}
      <motion.div
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 60, opacity: 0.9 }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 left-1/2 h-[220px] w-[520px] -translate-x-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,.55)_100%)]" />

      {/* grid */}
      <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(to_right,rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:54px_54px]" />
    </div>
  );
}

