import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Layers, Clock } from "lucide-react";

const ADVANTAGES = [
  {
    id: "accuracy",
    title: "Clean Code & High Architecture Standards",
    description: "Arsitektur modern Next.js/Laravel, bebas bug, dan mudah di-maintain untuk jangka panjang.",
    icon: Layers,
    imageClass: "bg-gradient-to-br from-stone-200 to-stone-300 dark:from-stone-800 dark:to-stone-900",
  },
  {
    id: "tech",
    title: "Dual Expertise (Bisnis & Akademik)",
    description: "Paham standar industri skala enterprise sekaligus metodologi riset/komputasi akademik yang presisi.",
    icon: ShieldCheck,
    imageClass: "bg-gradient-to-tr from-primary/10 to-stone-200 dark:from-primary/20 dark:to-stone-800",
  },
  {
    id: "strategy",
    title: "Kerahasiaan & Garansi Tepat Waktu",
    description: "Jaminan privasi data 100% dan pengerjaan tepat sesuai target deadline yang telah disepakati.",
    icon: Clock,
    imageClass: "bg-gradient-to-bl from-stone-300 to-stone-100 dark:from-stone-700 dark:to-stone-900",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 scroll-mt-32">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-20">
        <div className="max-w-2xl">
          <span className="inline-block font-sans text-xs font-bold tracking-[0.1em] uppercase text-primary mb-4">
            The ZONAERA Advantage
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-medium leading-[1.1] tracking-tight text-foreground">
            Crafting digital experiences with surgical precision.
          </h2>
        </div>

        <div className="max-w-md">
          <p className="font-sans text-muted-foreground leading-relaxed text-sm md:text-base border-l border-primary/30 pl-6">
            Kami tidak hanya membangun website. Kami merancang mesin berperforma tinggi
            yang siap mendukung kesuksesan bisnis dan akademik Anda melalui desain dan kode yang superior.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 lg:gap-8">
        {ADVANTAGES.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.id}
              className="bg-card border-border/40 rounded-3xl sm:rounded-[32px] squircle overflow-hidden shadow-none hover:shadow-[0_8px_30px_rgba(17,17,17,0.04)] transition-all duration-300 group"
            >
              <CardContent className="p-4 sm:p-6 flex flex-col gap-6">
                <div className={`w-full aspect-square rounded-[24px] overflow-hidden relative ${item.imageClass}`}>
                  <div className="absolute inset-0 bg-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center text-primary/20 transition-transform duration-500 group-hover:scale-110">
                    <Icon className="w-24 h-24 sm:w-32 sm:h-32" strokeWidth={1} />
                  </div>
                </div>

                <div className="px-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-medium mb-3 text-foreground">
                    {item.title}
                  </h3>
                  <p className="font-sans text-muted-foreground leading-relaxed text-sm">
                    {item.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
