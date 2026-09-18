"use client";

import * as React from "react";
import { Check, GraduationCap, Briefcase, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { CONTACT_INFO } from "@/lib/constants";

type Plan = {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular: boolean;
  buttonText: string;
};

const ACADEMIC_PLANS: Plan[] = [
  {
    id: "task",
    name: "Paket Task & Mini Project",
    price: "Mulai dari Rp 75.000",
    period: " / tugas",
    description: "Untuk tugas kuliah, praktikum, atau mini project. Cepat, rapi, dan revisi terjamin.",
    features: [
      "Kode bersih & terdokumentasi",
      "Revisi gratis hingga puas",
      "Estimasi waktu cepat (1-3 hari)",
      "Asistensi singkat via chat",
    ],
    isPopular: false,
    buttonText: "WhatsApp",
  },
  {
    id: "skripsi",
    name: "Paket Skripsi & Tugas Akhir Full",
    price: "Mulai dari Rp 1.200.000",
    period: " / proyek",
    description: "Sistem lengkap — dari riset hingga deployment. Termasuk arsitektur DB, dokumentasi, & asistensi koding.",
    features: [
      "Analisis kebutuhan & alur sistem",
      "Desain database & API",
      "Implementasi full-stack (Next.js / Laravel)",
      "Dokumentasi alur, kode, & user guide",
      "Sesi asistensi koding hingga sidang",
    ],
    isPopular: true,
    buttonText: "WhatsApp",
  },
];

const BUSINESS_PLANS: Plan[] = [
  {
    id: "company",
    name: "Company Profile & Landing Page",
    price: "Mulai dari Rp 5.000.000",
    period: " / proyek",
    description: "Siap pakai, SEO friendly, domain/hosting integration, dan responsif di semua perangkat.",
    features: [
      "Desain modern & mobile-responsive",
      "Optimasi SEO dasar (meta, sitemap, schema)",
      "Integrasi domain & hosting",
      "Analytics & performance tuning",
    ],
    isPopular: false,
    buttonText: "WhatsApp",
  },
  {
    id: "custom",
    name: "Custom ERP & AI Integration",
    price: "Kontak kami",
    period: "",
    description: "Modul bisnis kompleks, integrasi database, otomasi bot AI, dan support prioritas 24/7.",
    features: [
      "Arsitektur mikroservis / monolitik",
      "Integrasi database & API eksternal",
      "AI bot WhatsApp / Telegram",
      "Dokumentasi lengkap & training tim",
      "Support prioritas & maintenance",
    ],
    isPopular: true,
    buttonText: "WhatsApp",
  },
];

const TABS = [
  { id: "akademik", label: "Solusi Akademik & Mahasiswa", icon: GraduationCap, plans: ACADEMIC_PLANS },
  { id: "bisnis", label: "Solusi Enterprise & Bisnis", icon: Briefcase, plans: BUSINESS_PLANS },
] as const;

export function Pricing() {
    const [activeTab, setActiveTab] = React.useState<(typeof TABS)[number]["id"]>("akademik");

  const activeTabData = TABS.find((t) => t.id === activeTab)!;

  return (
    <section id="pricing" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 scroll-mt-32">
      <div className="text-center mb-12 md:mb-20 flex flex-col items-center">
        <span className="inline-block font-sans text-xs font-bold tracking-[0.1em] uppercase text-primary mb-4">
          Investment
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-medium leading-[1.1] tracking-tight text-foreground">
          Pilih Paket yang Tepat untuk Anda
        </h2>
      </div>

      {/* Tab Toggle */}
      <div className="flex justify-center mb-10 md:mb-16">
        <div role="tablist" aria-label="Pilih segmen paket" className="inline-flex items-center gap-2 rounded-full bg-muted/50 p-2 border border-border/40">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 rounded-full font-sans font-bold text-xs uppercase tracking-[0.1em] transition-all duration-300 ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={2} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start max-w-4xl mx-auto">
        {activeTabData.plans.map((plan) => (
          <Card
            key={plan.id}
            className={`relative rounded-3xl sm:rounded-[32px] squircle overflow-hidden transition-all duration-300 ${
              plan.isPopular
                ? "bg-[#111111] text-white shadow-2xl scale-100 md:scale-105 z-10 border-none"
                : "bg-card border-border/40 shadow-[0_4px_20px_rgba(17,17,17,0.02)]"
            }`}
          >
            {plan.isPopular && (
              <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-widest py-1.5 px-4 rounded-full">
                Most Popular
              </div>
            )}

            <CardContent className={`p-6 md:p-10 ${plan.isPopular ? "pt-12 md:pt-14" : ""}`}>
              <div className="mb-8 border-b border-current/10 pb-8">
                <h3 className="font-sans text-sm font-bold uppercase tracking-wider mb-4 opacity-80">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium">
                    {plan.price}
                  </span>
                  <span className="font-sans text-sm opacity-60 font-medium">
                    {plan.period}
                  </span>
                </div>
                <p className="font-sans text-sm leading-relaxed opacity-70">
                  {plan.description}
                </p>
              </div>

              <ul className="flex flex-col gap-4 mb-10">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      plan.isPopular ? "bg-white/10 text-white" : "bg-primary/10 text-primary"
                    }`}>
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </div>
                    <span className="font-sans text-sm font-medium opacity-80">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full inline-flex items-center justify-center gap-2 rounded-full h-14 md:h-12 uppercase text-xs font-bold tracking-[0.1em] transition-colors ${
                  plan.isPopular
                    ? "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                <MessageCircle className="w-4 h-4" />
                {plan.buttonText}
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
