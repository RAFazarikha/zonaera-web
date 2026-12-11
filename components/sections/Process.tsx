import * as React from "react";
import { Separator } from "@/components/ui/separator";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Konsultasi & Briefing Kebutuhan",
    desc: "Mengerti target bisnis atau tujuan akademik, serta alur kerja yang diperlukan. Untuk akademik, Anda yang mengerjakan dan kami membimbing.",
  },
  {
    num: "02",
    title: "Perancangan UI/UX & Arsitektur Database",
    desc: "Bisnis kami rancang, akademik kami dampingi: wireframing, desain antarmuka, dan perencanaan struktur data yang skalabel.",
  },
  {
    num: "03",
    title: "Development & Integrasi Sistem / AI",
    desc: "Pengembangan frontend/backend, integrasi API, dan AI bila diperlukan. Untuk akademik, Anda yang menulis kode dengan bimbingan kami.",
  },
  {
    num: "04",
    title: "Pengujian & Revisi",
    desc: "Pengujian fungsional, performa, keamanan, serta revisi berdasarkan umpan balik.",
  },
  {
    num: "05",
    title: "Serah Terima, Deployment & Pendampingan",
    desc: "Bisnis: penyerahan kode, peluncuran ke produksi, dan panduan penggunaan. Akademik: sesi review akhir dan pendampingan deployment.",
  },
];

export function Process() {
  return (
    <section id="process" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 scroll-mt-32">
      <div className="text-center mb-12 md:mb-20 flex flex-col items-center">
        <span className="inline-block font-sans text-xs font-bold tracking-[0.1em] uppercase text-primary mb-4">
          Proses Kerja
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-medium leading-[1.1] tracking-tight text-foreground">
          Dari Ide Hingga Siap Pakai.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10 lg:gap-12 relative">
        {/* Garis penghubung background untuk desktop */}
        <div className="hidden lg:block absolute top-6 left-8 right-8 h-px bg-border/50 -z-10" />

        {PROCESS_STEPS.map((step, index) => (
          <div key={index} className="flex flex-col gap-6 group">
            <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center font-sans text-sm font-bold text-muted-foreground group-hover:bg-brand group-hover:text-primary-foreground group-hover:border-primary transition-colors duration-300"
            >
              {step.num}
            </div>

            <Separator className="lg:hidden" />

            <div className="text-center lg:text-left">
              <h3 className="font-sans font-bold text-sm uppercase tracking-wider mb-2 text-foreground">
                {step.title}
              </h3>
              <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
