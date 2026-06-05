"use client";

import * as React from "react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import { IDS388_PRIMARY_DESTINATION } from "@/lib/links";

export function RegisterSection() {
  return (
    <section
      id="register"
      className="mx-auto w-full max-w-[1280px] px-4 pb-6 pt-1 sm:px-6 sm:pb-8"

      aria-label="Register"
    >

      <div className="grid gap-4 lg:grid-cols-2 lg:items-stretch">
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(239,68,68,.25),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,.12),transparent_50%)]" />
          <div className="relative">
            <div className="text-xs font-semibold tracking-widest text-red-300">LANGKAH CEPAT</div>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Daftar & Mulai Main
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              UI conversion-focused: Anda langsung diarahkan ke action utama.
              Tombol di bawah siap digunakan sesuai kebutuhan brand.
            </p>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">

                <Button
                href={IDS388_PRIMARY_DESTINATION}
                rel="nofollow"
                variant="primary"
                size="lg"
                aria-label="Daftar Sekarang"
              >
                Daftar Sekarang
              </Button>

              <Button href="#showcase" variant="secondary" size="lg">
                Pilih Game
              </Button>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">

              {["Proses ringkas", "Mobile optimized", "Desain premium", "Interaksi halus"].map((t) => (
                <motion.div key={t} whileHover={{ y: -2 }} className="rounded-2xl bg-white/5 p-3 shadow-[0_0_0_1px_rgba(255,255,255,.10)] backdrop-blur-xl">
                  <div className="text-sm font-bold text-white">{t}</div>
                  <div className="mt-0.5 text-xs text-white/60">Siap untuk pengalaman terbaik.</div>

                </motion.div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="p-0 overflow-hidden">
          <div className="p-6">
            <div className="text-xs font-semibold tracking-widest text-red-300">KENAPA MEMILIH IDS388</div>
            <h3 className="mt-2 text-xl font-black text-white">Optimasi untuk rasa premium</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Glassmorphism, animasi halus, dan struktur marketing yang terukur.
              Komponen disusun agar mudah dipahami dan mendorong aksi.
            </p>
          </div>

          <div className="grid gap-0 border-t border-white/10 md:grid-cols-2">
            {[{ k: "Kecepatan", v: "Optimasi UI & loading" }, { k: "Aksesibilitas", v: "Keyboard & ARIA" }, { k: "SEO", v: "Metadata & struktur" }, { k: "Performa", v: "Lazy motion & client boundaries" }].map((row) => (
              <div key={row.k} className="p-5">
                <div className="text-sm font-bold text-white">{row.k}</div>
                <div className="mt-2 text-sm text-white/65 leading-relaxed">{row.v}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}

