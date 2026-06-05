"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

import { Card } from "@/components/ui/card";

type Testimonial = {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  avatarUrl: string;
};

const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Nabila",
    role: "Pemain Slot",
    rating: 5,
    quote:
      "Tampilan premium dan prosesnya terasa cepat. Saya daftar dan langsung bisa mulai. Recommended!",
    avatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80",
  },
  {
    id: "t2",
    name: "Bima",
    role: "Member Baru",
    rating: 5,
    quote:
      "Glassmorphism-nya keren banget. Mobile-friendly, dan layout-nya enak dibaca. Auto betah.",
    avatarUrl:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=256&q=80",
  },
  {
    id: "t3",
    name: "Nadia",
    role: "CS Support",
    rating: 4,
    quote:
      "Respon cepat saat ada kendala. UI jelas, tombol konversinya juga terlihat.",
    avatarUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=256&q=80",
  },
];

export function Testimonials() {
  const [index, setIndex] = React.useState(0);
  const active = testimonials[index];

  React.useEffect(() => {
    const t = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5200);
    return () => window.clearInterval(t);
  }, []);

  return (
    <section id="testimonials" className="mx-auto w-full max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-12 sm:pb-14">

      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-xs font-semibold tracking-widest text-red-300">TESTIMONI</div>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Kata Mereka tentang IDS388
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            className="rounded-full bg-white/5 p-3 text-white shadow-[0_0_0_1px_rgba(255,255,255,.12)] backdrop-blur-xl hover:bg-white/10"
            aria-label="Sebelumnya"
            onClick={() => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            className="rounded-full bg-white/5 p-3 text-white shadow-[0_0_0_1px_rgba(255,255,255,.12)] backdrop-blur-xl hover:bg-white/10"
            aria-label="Berikutnya"
            onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Card className="p-7">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <img
                    src={active.avatarUrl}
                    alt={`${active.name} avatar`}
                    className="h-14 w-14 rounded-full object-cover shadow-[0_0_0_1px_rgba(255,255,255,.14)]"
                    loading="lazy"
                  />
                  <div>
                    <div className="text-lg font-black text-white">{active.name}</div>
                    <div className="text-sm font-semibold text-white/70">{active.role}</div>
                    <div
                      className="mt-2 flex items-center gap-1 text-red-300"
                      aria-label={`Rating ${active.rating} dari 5`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className={i < active.rating ? "opacity-100" : "opacity-25"}>
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 text-red-300">
                    <Quote className="h-5 w-5" aria-hidden="true" />
                    <span className="text-sm font-semibold text-white/70">Review</span>
                  </div>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-white/80">
                    {active.quote}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Cepat", "Premium", "Mudah dipakai"].map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-white/70 shadow-[0_0_0_1px_rgba(255,255,255,.10)] backdrop-blur"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2">
        {testimonials.map((t, i) => (
          <button
            key={t.id}
            className={
              i === index
                ? "h-2.5 w-8 rounded-full bg-red-400"
                : "h-2.5 w-2.5 rounded-full bg-white/20 hover:bg-white/35"
            }
            aria-label={`Pilih testimonial ${i + 1}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}

