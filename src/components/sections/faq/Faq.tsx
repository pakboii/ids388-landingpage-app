"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";

import { ChevronDown } from "lucide-react";

type FaqItem = { q: string; a: string };

const items: FaqItem[] = [
  {
    q: "Apa itu IDS388?",
    a: "IDS388 adalah brand landing page dengan pengalaman premium untuk membantu pengguna mendaftar dan mulai bermain dengan cepat.",
  },
  {
    q: "Apakah layout-nya mobile-friendly?",
    a: "Ya. Desain mobile-first dengan spacing, tipografi, dan komponen responsif agar tetap nyaman di layar kecil.",
  },
  {
    q: "Bagaimana cara mulai bermain?",
    a: "Gunakan tombol CTA di Hero untuk menuju bagian pendaftaran. Setelah itu, ikuti alur yang tersedia sesuai arahan brand.",
  },
  {
    q: "Apakah ada dukungan untuk pertanyaan pengguna?",
    a: "Tentu. FAQ ini dirancang untuk menjawab kebutuhan umum, dan bagian footer menyediakan kanal informasi.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto w-full max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-12 sm:pb-14">

      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-xs font-semibold tracking-widest text-red-300">FAQ</div>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Pertanyaan yang Sering Ditanyakan
          </h2>
        </div>
      </div>

      <div className="mt-10 space-y-3">
        {items.map((it, idx) => {
          const open = openIndex === idx;
          return (
            <div
              key={it.q}
              className="rounded-3xl bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,.12)] backdrop-blur-xl"
            >
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : idx)}
              >
                <span className="text-sm font-bold text-white">{it.q}</span>
                <motion.span
                  animate={{ rotate: open ? 180 : 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="text-white/70"
                >
                  <ChevronDown className="h-5 w-5" aria-hidden="true" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {open ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <div className="px-5 pb-5 text-sm leading-relaxed text-white/75">
                      {it.a}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

