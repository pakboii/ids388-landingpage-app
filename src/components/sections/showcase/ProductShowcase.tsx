
"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Star } from "lucide-react";

import Image from "next/image";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Category = "Semua" | "Slot" | "Arcade" | "Instant";

type Product = {
  id: string;
  title: string;
  category: Exclude<Category, "Semua">;
  badge?: string;
  image: string;
};

const products: Product[] = [
  {
    id: "gates",
    title: "Gates of Olympus",
    category: "Slot",
    badge: "Hot",
    image: "/images/games/gates-of-olympus.webp",
  },
  {
    id: "mahjong",
    title: "Mahjong Ways",
    category: "Slot",
    image: "/images/games/mahjong-ways.webp",
  },
  {
    id: "spaceman",
    title: "Spaceman",
    category: "Slot",
    image: "/images/games/spaceman.webp",
  },
  {
    id: "starlight",
    title: "Starlight Princess",
    category: "Slot",
    badge: "Top RTP",
    image: "/images/games/starlight-princess.webp",
  },
  {
    id: "arc1",
    title: "Red Arcade Rush",
    category: "Arcade",
    image: "/images/games/gates-of-olympus.webp",
  },
  {
    id: "arc2",
    title: "Crimson Coin Frenzy",
    category: "Arcade",
    image: "/images/games/mahjong-ways.webp",
  },
  {
    id: "inst1",
    title: "Instant Spin King",
    category: "Instant",
    image: "/images/games/spaceman.webp",
  },
  {
    id: "inst2",
    title: "Lucky Red Wheel",
    category: "Instant",
    image: "/images/games/starlight-princess.webp",
  },
];

const categories: Category[] = ["Semua", "Slot", "Arcade", "Instant"];

export function ProductShowcase() {
  const [category, setCategory] = React.useState<Category>("Semua");
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const byCat = category === "Semua" ? true : p.category === category;
      const byQuery = q.length === 0 ? true : p.title.toLowerCase().includes(q);
      return byCat && byQuery;
    });
  }, [category, query]);

  return (
    <section id="showcase" className="mx-auto w-full max-w-[1280px] px-4 pt-7 pb-8 sm:px-6 sm:pt-9 sm:pb-10">


      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">

        <div>
          <div className="text-xs font-semibold tracking-widest text-red-300">PRODUK UNGGULAN</div>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Pilih Game Favorit Anda
          </h2>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-white/5 p-3 shadow-[0_0_0_1px_rgba(255,255,255,.12)] backdrop-blur-xl w-full min-w-0 overflow-hidden">
          <Search className="h-5 w-5 text-white/70" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Cari game"
            placeholder="Cari game..."
            className="w-44 bg-transparent text-sm text-white placeholder:text-white/45 outline-none"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">

        {categories.map((c) => (
          <Button
            key={c}
            variant={c === category ? "primary" : "ghost"}
            size="sm"
            className="h-10 px-4"
            onClick={() => setCategory(c)}
          >
            {c}
          </Button>
        ))}
      </div>

      <div className="mt-6 grid gap-2.5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-fr">

        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 240, damping: 20 }}
            >
              <Card className="p-4 h-full">

                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-600/25 via-white/5 to-black p-3 h-full">

                  <div className="relative h-28 w-full overflow-hidden rounded-xl bg-black/20">
                    <Image
                      src={p.image}
                      alt={`${p.title} thumbnail`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                      loading="lazy"
                      priority={false}
                    />
                  </div>

                  <div className="mt-3 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold tracking-wider text-white/60">{p.category}</div>
                      <h3 className="mt-1 text-base font-bold text-white">{p.title}</h3>
                    </div>

                    {p.badge ? (
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-red-200 shadow-[0_0_0_1px_rgba(255,255,255,.10)]">
                        {p.badge}
                      </span>
                    ) : (
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white/70">
                        <Star className="inline h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="mt-3 rounded-xl bg-black/30 p-2.5"
                  >
                    <div className="text-xs font-semibold text-white/70">Preview</div>
                    <div className="mt-1 text-xs leading-relaxed text-white/60">
                      Nikmati gameplay cepat dengan tampilan premium dan kontrol yang nyaman.
                    </div>
                  </motion.div>

                  <div className="mt-4">
                    <Button href="#register" variant="secondary" size="sm" className="w-full">
                      Main Sekarang
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-3xl bg-white/5 p-6 text-sm text-white/70 shadow-[0_0_0_1px_rgba(255,255,255,.12)] backdrop-blur-xl">
          Tidak ada game yang cocok dengan pencarian.
        </div>
      ) : null}
    </section>
  );
}

