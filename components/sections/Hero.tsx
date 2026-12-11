import * as React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative pt-16 sm:pt-24 lg:pt-32 pb-16 sm:pb-20 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Kiri: Tipografi dan Copywriting */}
          <div className="lg:col-span-12 flex flex-col justify-center max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-xs font-bold text-primary-foreground mb-6 w-fit">
              <Sparkles className="w-4 h-4" />
              Jasa Web untuk Bisnis & Mahasiswa
            </div>

            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-[1.15] font-semibold text-foreground tracking-tight mb-6">
              Jasa Pembuatan Website yang <span className="text-primary italic font-light font-serif">Rapi</span> untuk Bisnis, Pendampingan Koding untuk Kuliah.
            </h1>

            <p className="font-sans text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl mb-8">
              Website dan sistem kustom untuk bisnis, serta pendampingan koding untuk mahasiswa. Melayani Surabaya dan Lamongan, juga secara online.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch gap-4">
              <Link
                href="/bisnis"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-brand text-primary-foreground hover:bg-brand/90 h-14 px-8 uppercase text-xs font-bold tracking-[0.1em] transition-colors shadow-sm"
              >
                Untuk Bisnis
              </Link>
              <Link
                href="/akademik"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-foreground/20 text-foreground hover:bg-foreground/5 h-14 px-8 uppercase text-xs font-bold tracking-[0.1em] transition-colors group"
              >
                Untuk Mahasiswa
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}