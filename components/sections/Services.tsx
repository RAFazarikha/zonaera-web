import * as React from "react";
import { GraduationCap, LayoutDashboard, Globe, Bot, Bug, Presentation } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type ServiceCategory = "bisnis" | "akademik";

const SERVICES_DATA: {
  id: string;
  category: ServiceCategory;
  title: string;
  description: string;
  icon: React.ComponentType<{ strokeWidth?: number; className?: string }>;
}[] = [
  // Bisnis
  {
    id: "erp",
    category: "bisnis",
    title: "Pembuatan ERP & Sistem Manajemen",
    description: "Sistem inventaris, payroll, dan dashboard operasional yang dibangun khusus sesuai alur kerja bisnis Anda.",
    icon: LayoutDashboard,
  },
  {
    id: "landing",
    category: "bisnis",
    title: "Company Profile & Landing Page",
    description: "Desain modern, SEO dasar, dan performa cepat agar pengunjung menjadi pelanggan.",
    icon: Globe,
  },
  {
    id: "ai",
    category: "bisnis",
    title: "Bot WhatsApp & Otomasi AI",
    description: "Bot untuk membalas dan meneruskan pesan pelanggan, integrasi LLM, dan koneksi ke API internal agar operasional lebih cepat.",
    icon: Bot,
  },
  // Akademik & Mahasiswa
  {
    id: "skripsi",
    category: "akademik",
    title: "Pendampingan Skripsi: GIS, Clustering, SPK",
    description: "Anda yang membangun aplikasinya, kami memberi konsultasi GIS, clustering, atau sistem pendukung keputusan: alur sistem, arsitektur, dan review kode.",
    icon: GraduationCap,
  },
  {
    id: "fullstack",
    category: "akademik",
    title: "Bantuan Debugging & Review Kode",
    description: "Kita telusuri bug, refactoring, migrasi database, dan performa bersama, dengan penjelasan agar Anda paham perbaikannya.",
    icon: Bug,
  },
  {
    id: "konsultasi",
    category: "akademik",
    title: "Bimbingan Project Web",
    description: "Untuk tugas kuliah dan mini project: penjelasan logika program, rancangan database, serta persiapan presentasi dan demo.",
    icon: Presentation,
  },
];

const CATEGORY_META: Record<ServiceCategory, { id: string; label: string; badge: string }> = {
  bisnis: {
    id: "services-bisnis",
    label: "Solusi Bisnis",
    badge: "Bisnis",
  },
  akademik: {
    id: "services-akademik",
    label: "Solusi Akademik & Mahasiswa",
    badge: "Akademik & Mahasiswa",
  },
};

function ServiceGrid({ category }: { category: ServiceCategory }) {
  return (
    <div id={CATEGORY_META[category].id} className="scroll-mt-32">
      <div className="flex items-center gap-4 mb-8">
        <Badge variant="secondary" className="font-sans font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider">
          {CATEGORY_META[category].badge}
        </Badge>
        <div className="h-px flex-1 bg-border/50" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8 mb-10 md:mb-24">
        {SERVICES_DATA.filter((s) => s.category === category).map((service) => {
          const Icon = service.icon;
          return (
            <Card
              key={service.id}
              className="bg-card border-border/40 rounded-3xl sm:rounded-[32px] squircle shadow-[0_4px_20px_rgba(17,17,17,0.02)] hover:shadow-[0_8px_30px_rgba(17,17,17,0.06)] overflow-hidden transition-all duration-300 group"
            >
            <CardContent className="p-6 md:p-8 flex flex-col gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary"
                >
                  <Icon strokeWidth={1.5} className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-serif text-xl md:text-2xl font-medium mb-2 text-foreground">
                    {service.title}
                  </h2>
                  <p className="font-sans text-muted-foreground leading-relaxed text-sm md:text-base"
                  >
                    {service.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function Services({ segment }: { segment: ServiceCategory }) {
  const isBisnis = segment === "bisnis";
  return (
    <section id="services" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 scroll-mt-32">
      <div className="mb-12 md:mb-16">
        <span className="inline-block font-sans text-xs font-bold tracking-[0.1em] uppercase text-primary mb-4">
          Layanan
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-medium leading-[1.1] tracking-tight text-foreground max-w-2xl">
          {isBisnis ? "Jasa Website UMKM, Company Profile, dan Sistem Bisnis." : "Pendampingan Skripsi Informatika dan Mentor Coding."}
        </h1>
        <p className="font-sans text-muted-foreground leading-relaxed text-sm md:text-base max-w-xl mt-6">
          {isBisnis
            ? "Dari landing page sampai pembuatan ERP dan bot WhatsApp, dikerjakan dengan kode rapi dan mudah dirawat. Melayani Surabaya dan Lamongan, juga secara online."
            : "Anda yang mengerjakan, kami membimbing: penjelasan konsep, review kode, debugging bersama, dan arahan arsitektur untuk skripsi maupun tugas kuliah."}
        </p>
      </div>

      <ServiceGrid category={segment} />
    </section>
  );
}
