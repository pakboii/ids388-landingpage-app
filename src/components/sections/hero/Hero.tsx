"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Zap, ShieldCheck, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { CasinoBackground } from "./CasinoBackground";


export function Hero() {
  return (
    <section
      id="home"
      className="relative h-[75dvh] min-h-[620px] overflow-hidden bg-black md:overflow-hidden"

      aria-label="Hero"
    >
      <CasinoBackground />

      <div className="mx-auto w-full max-w-[1280px] px-4 pb-10 pt-14 sm:px-6 sm:pt-16 md:pb-12">
        <div className="grid items-start gap-6 lg:grid-cols-[55fr_45fr]">
          {/* Left: copy + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,.12)]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Premium Red • Glassmorphism • IDS388
              </Badge>
            </div>

            <h1 className="text-balance text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-4xl">
              IDS388 <span className="text-red-400">Game Slot</span>
              <span className="text-white/70"> • Link Slot Gacor Terbaik</span>
            </h1>

            <p className="max-w-[52ch] text-pretty text-sm leading-relaxed text-white/80 sm:text-base">
              ⭐ IDS388 — Sensasi Gacor Setiap Hari
              🚀 Bergabung Sekarang, Rasakan Pengalaman Terbaik
              🎁 Bonus Spesial untuk Member Baru
              🔥 Event Menarik Hadir Setiap Hari
            </p>

            {/* Primary CTA visible above the fold */}
            <div className="mt-1 relative z-20 flex flex-col gap-2 sm:flex-row sm:items-center">
             <Button
  href="https://dub.sh/sipitcoba2"
  variant="primary"
  size="lg"
  className="group relative z-30"
>
  <Zap className="h-5 w-5" aria-hidden="true" />
  Mulai Sekarang
  <motion.span
    aria-hidden="true"
    className="h-1.5 w-1.5 rounded-full bg-white/90"
    initial={{ opacity: 0, x: -6 }}
    animate={{ opacity: 1, x: 8 }}
    transition={{
      duration: 1.2,
      repeat: Infinity,
      repeatType: "reverse",
      delay: 0.4,
    }}
  />
</Button>
              <Button href="#features" variant="secondary" size="lg" className="gap-2">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                Keunggulan
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              {[
                { k: "Transaksi", v: "Cepat" },
                { k: "Slot", v: "RTP Tinggi" },
                { k: "Dukungan", v: "CS 24/7" },
              ].map((item) => (
                <motion.div
                  key={item.k}
                  whileHover={{ y: -2 }}
                  className="rounded-2xl bg-white/5 px-3 py-2 text-left shadow-[0_0_0_1px_rgba(255,255,255,.10)] backdrop-blur"
                >
                  <div className="text-[11px] font-semibold text-white/60">{item.k}</div>
                  <div className="text-sm font-bold text-white">{item.v}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: premium showcase card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,.08)] backdrop-blur-xl pointer-events-none">

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(239,68,68,.35),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,.12),transparent_50%)]" />
      <div className="relative p-4 sm:p-5 w-full min-w-0">

                <div className="flex items-center justify-between gap-3">
                  <div className="rounded-2xl bg-black/30 px-3 py-1.5 text-xs font-semibold text-white/80">
                    Live Premium Slots
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] font-semibold text-white/60">RTP</div>
                    <div className="text-sm font-black text-white">95%–98%</div>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    { title: "Gates of Olympus", tag: "Top RTP" },
                    { title: "Mahjong Ways", tag: "Hot" },
                    { title: "Spaceman", tag: "Cepat" },
                    { title: "Starlight Princess", tag: "Favorit" },
                  ].map((g) => (
                    <motion.div
                      key={g.title}
                      whileHover={{ y: -3 }}
                      className="rounded-2xl bg-black/25 p-3 shadow-[0_0_0_1px_rgba(255,255,255,.08)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-xs font-bold text-white/90">{g.title}</div>
                        <div className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-bold text-red-200">
                          {g.tag}
                        </div>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-red-500/70 to-white/30" />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Floating feature chips */}
                <div className="absolute -left-2 -top-2 hidden rotate-[-8deg] rounded-2xl bg-red-500/15 px-3 py-2 text-xs font-bold text-red-200 backdrop-blur pointer-events-none md:block">

                  Premium Glass UI
                </div>

                <div className="absolute -bottom-3 -right-3 hidden rounded-2xl bg-white/5 px-3 py-2 text-xs font-bold text-white/80 backdrop-blur md:block">
                  Instant Spin • Fast Deposit
                </div>
              </div>
            </div>

            {/* Decorative floating gradients */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="absolute -right-12 top-10 hidden h-[190px] w-[190px] rounded-full bg-red-500/10 blur-2xl md:block pointer-events-none"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="absolute -left-12 bottom-0 hidden h-[170px] w-[170px] rounded-full bg-white/10 blur-2xl md:block pointer-events-none"
            />
          </motion.div>
        </div>
      </div>


      {/* Decorative floating elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="absolute right-[-120px] top-[20%] hidden h-[280px] w-[280px] rounded-full bg-red-500/10 blur-2xl shadow-[0_0_0_1px_rgba(255,255,255,.10)] md:block pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.35 }}
        className="absolute left-[-120px] bottom-[10%] hidden h-[260px] w-[260px] rounded-full bg-white/10 blur-2xl shadow-[0_0_0_1px_rgba(255,255,255,.10)] md:block pointer-events-none"
      />
    </section>
  );
}

