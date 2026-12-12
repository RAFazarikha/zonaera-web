import * as React from "react";
import { ShieldCheck, Layers, Clock } from "lucide-react";

const ADVANTAGES = [
  {
    id: "accuracy",
    title: "Kode Rapi & Arsitektur Modern",
    description: "Arsitektur modern Next.js/Laravel, teruji, dan mudah di-maintain untuk jangka panjang.",
    icon: Layers,
  },
  {
    id: "tech",
    title: "Paham Bisnis dan Akademik",
    description: "Pengalaman membangun sistem untuk perusahaan, ditambah pemahaman kebutuhan tugas dan skripsi.",
    icon: ShieldCheck,
  },
  {
    id: "strategy",
    title: "Kerahasiaan & Komitmen Jadwal",
    description: "Data Anda dijaga kerahasiaannya dan jadwal mengikuti tenggat yang disepakati di awal.",
    icon: Clock,
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 scroll-mt-32">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-20">
        <div className="max-w-2xl">
          <span className="inline-block font-sans text-xs font-bold tracking-[0.1em] uppercase text-primary mb-4">
            Kenapa ZONAERA
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-medium leading-[1.1] tracking-tight text-foreground">
            Dibangun dengan teliti, dirawat dengan mudah.
          </h2>
        </div>

        <div className="max-w-md">
          <p className="font-sans text-muted-foreground leading-relaxed text-sm md:text-base border-l border-primary/30 pl-6">
            Kami tidak hanya membangun website, tetapi sistem yang cepat, aman, dan mudah dikembangkan untuk kebutuhan bisnis maupun akademik Anda.
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {ADVANTAGES.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id} className="border-t border-border pt-6">
              <Icon className="w-6 h-6 mb-4 text-primary" strokeWidth={1.5} />
              <h3 className="font-serif text-xl sm:text-2xl font-medium mb-3 text-foreground">
                {item.title}
              </h3>
              <p className="font-sans text-muted-foreground leading-relaxed text-sm">
                {item.description}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
