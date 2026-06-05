"use client";

import * as React from "react";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { socials } from "./social";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">

        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-lg font-black text-white">IDS388</div>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Landing page premium dengan tema merah-putih khas Indonesia. Glassmorphism,
              animasi halus, dan layout konversi.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="rounded-full bg-white/5 p-3 text-white/70 shadow-[0_0_0_1px_rgba(255,255,255,.12)] backdrop-blur-xl hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:col-span-2 md:justify-self-end">
            <div>
              <div className="text-sm font-bold text-white">Menu</div>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                {[
                  { label: "Features", href: "#features" },
                  { label: "Showcase", href: "#showcase" },
                  { label: "Testimoni", href: "#testimonials" },
                  { label: "FAQ", href: "#faq" },
                ].map((l) => (
                  <li key={l.href}>
                    <a className="hover:text-white" href={l.href}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-sm font-bold text-white">Newsletter</div>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Dapatkan update promo dan pengalaman premium.
              </p>

              <form
                className="mt-4 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <label className="sr-only" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="email@domain.com"
                  className="h-12 flex-1 rounded-full bg-white/5 px-4 text-sm text-white placeholder:text-white/40 outline-none shadow-[0_0_0_1px_rgba(255,255,255,.12)] backdrop-blur-xl"
                />
                <Button type="submit" variant="primary" className="h-12 px-5">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Kirim
                </Button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-white/60">
            © {new Date().getFullYear()} IDS388. All rights reserved.
          </div>
          <div className="text-xs text-white/60">
            Dibuat dengan tema merah-putih, glassmorphism, dan animasi Framer Motion.
          </div>
        </div>
      </div>
    </footer>
  );
}

