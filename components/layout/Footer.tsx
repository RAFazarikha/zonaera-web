import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Mail } from "lucide-react";
import { ZonaeraNama } from "@/components/ui/zonaera-nama";
import { CONTACT_INFO, DEFAULT_WA_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground rounded-t-[2.5rem] md:rounded-t-[4rem] pt-16 sm:pt-20 overflow-hidden relative border-t border-border/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[1fr_auto_auto_auto] gap-10 md:gap-8 lg:gap-12 mb-10 md:mb-22">
          {/* Main Intro */}
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-1">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-5xl leading-[1.15] font-medium mb-6 max-w-md text-muted">
              Solusi Web untuk Bisnis &amp; Mahasiswa.
            </h2>
            <p className="font-sans text-secondary-foreground/80 text-sm md:text-base max-w-sm leading-relaxed">
              Meluncurkan sistem bisnis baru atau butuh pendampingan koding skripsi dan tugas? ZONAERA siap membantu.
            </p>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="font-serif text-lg md:text-2xl mb-5 md:mb-6 text-muted">Layanan</h3>
            <ul className="flex flex-col gap-1 md:gap-4 -mx-2 md:mx-0">
              {[
                { label: "Layanan Bisnis", href: "/bisnis" },
                { label: "Layanan Akademik", href: "/akademik" },
                { label: "Portofolio", href: "/bisnis#portfolio" },
                { label: "Isi Brief", href: "/brief" },
                { label: "Kebijakan Privasi", href: "/privasi" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="font-sans text-secondary-foreground/80 hover:text-secondary-foreground hover:underline transition-colors text-sm md:text-base inline-flex items-center min-h-11 md:min-h-0 px-2 md:px-0 rounded-full hover:bg-foreground/5 md:hover:bg-none"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg md:text-2xl mb-5 md:mb-6 text-muted">Kontak</h3>
            <ul className="flex flex-col gap-1 md:gap-4 -mx-2 md:mx-0">
              <li>
                <a
                  href={DEFAULT_WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-secondary-foreground/80 hover:text-secondary-foreground hover:underline transition-colors text-sm md:text-base flex items-center gap-2 min-h-11 md:min-h-0 px-2 md:px-0 rounded-lg md:rounded-none hover:bg-foreground/5 md:hover:bg-none"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  WhatsApp Admin
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-sans text-secondary-foreground/80 hover:text-secondary-foreground hover:underline transition-colors text-sm md:text-base flex items-center gap-2 min-h-11 md:min-h-0 px-2 md:px-0 rounded-lg md:rounded-none hover:bg-foreground/5 md:hover:bg-none"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="sm:col-span-2 md:col-span-1">
            <h3 className="font-serif text-lg md:text-2xl mb-5 md:mb-6 text-muted">Punya Proyek?</h3>
            <a
              href={DEFAULT_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 font-sans text-secondary-foreground/80 hover:text-secondary-foreground hover:underline transition-colors text-sm md:text-base w-fit min-h-11 md:min-h-0"
            >
              Konsultasi Sekarang
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-foreground text-background group-hover:bg-brand transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Massive Brand Name Bottom */}
      <div className="w-full flex justify-center items-end mt-auto px-2">
        <div className="font-sans font-black text-[25vw] leading-[0.7] tracking-tighter text-muted text-center w-full flex justify-center">
          <ZonaeraNama className="w-full h-auto max-w-360" />
        </div>
      </div>
    </footer>
  );
}
