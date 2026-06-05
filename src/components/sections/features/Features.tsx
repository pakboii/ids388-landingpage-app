"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { LayoutGrid, Lock, Sparkles, Timer, Wallet, Wrench } from "lucide-react";

import { Card } from "@/components/ui/card";

const features = [
  {
    icon: LayoutGrid,
    title: "Premium Server",
    desc: "Server premium GACORR! yang fokus untuk kenyamanan user.",
  },
  {
    icon: Lock,
    title: "Keamanan Berlapis",
    desc: "Fokus keamanan dan privasi untuk pengalaman bermain yang lebih tenang.",
  },
  {
    icon: Timer,
    title: "Proces Cepat & Stabil",
    desc: "Optimasi performa untuk respons yang mulus di perangkat mobile.",
  },
  {
    icon: Wallet,
    title: "Deposit Mudah , Withdraw Meriah ",
    desc: "Alur deposit & withdraw sederhana dan jelas , Support All Bank dan Ewallet.",
  },
  {
    icon: Wrench,
    title: "Dukungan CS",
    desc: "Bantuan responsif—untuk membantu kendala dengan cepat.",
  },
  {
    icon: Sparkles,
    title: "Slot Favorit",
    desc: "Koleksi game favorit dengan tampilan modern dan menarik.",
  },
];

export function Features() {
  return (
    <section id="features" className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.18em] text-red-300">KEUNGGULAN IDS388</div>
          <h2 className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">
            Dibuat untuk Menang🏆 , Dirancang untuk Jackpot🔥
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-white/70">
          🎯Platform Favorit Para Member Aktif.
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <motion.div
              key={f.title}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="h-full"
            >
              <Card className="h-full rounded-3xl p-3 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,.10)] backdrop-blur">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-red-500/15 text-red-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-white">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/70">{f.desc}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>

  );
}

