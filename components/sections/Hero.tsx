import * as React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative pt-16 sm:pt-24 lg:pt-32 pb-16 sm:pb-20 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Kiri: Tipografi dan Copywriting */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-bold text-primary mb-6 w-fit">
              <Sparkles className="w-4 h-4" />
              Premium Digital Agency & Academic Web Solution
            </div>

            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-[1.15] font-semibold text-foreground tracking-tight mb-6">
              Engineering Digital <br className="hidden sm:block" />
              Excellence for Business <br className="hidden sm:block" />
              <span className="text-primary italic font-light font-serif">& Academic</span> Success.
            </h1>

            <p className="font-sans text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl mb-8">
              Dari sistem ERP kustom, landing page tinggi konversi, integrasi AI cerdas,
              hingga asistensi & pembuatan website skripsi/tugas akhir dengan kode rapi dan tergaransi.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch gap-4">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 uppercase text-xs font-bold tracking-[0.1em] transition-colors shadow-sm"
              >
                Konsultasi Gratis via WA
              </a>
              <Link
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border-foreground/20 text-foreground hover:bg-foreground/5 h-14 px-8 uppercase text-xs font-bold tracking-[0.1em] transition-colors group"
              >
                Lihat Layanan & Paket
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Kanan: Visual Mockup */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-150 aspect-4/3 rounded-[32px] squircle overflow-hidden bg-muted/20 border border-border/50 shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground font-sans">
                [Hero Mockup Image Placeholder]
              </div>
            </div>

      <div className="absolute -top-6 -left-6 md:top-10 md:left-0 bg-background rounded-3xl squircle p-6 shadow-[0_4px_20px_rgba(17,17,17,0.08)] border border-border/50 animate-bounce-slow">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <ArrowRight className="h-5 w-5 -rotate-45" />
                </div>
                <div>
                  <p className="font-serif font-bold text-xl">124%</p>
                  <p className="font-sans text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Growth Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}