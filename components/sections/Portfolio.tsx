import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CONTACT_INFO } from "@/lib/constants";

const PROJECTS = [
  {
    id: "erp",
    title: "Enterprise ERP & Inventory Dashboard",
    category: "Sistem Informasi Bisnis",
    year: "2025",
    imageClass: "bg-zinc-800",
  },
  {
    id: "ai-chatbot",
    title: "AI Chatbot Customer Service",
    category: "Integrasi AI & Company Profile",
    year: "2024",
    imageClass: "bg-zinc-800",
  },
  {
    id: "gis",
    title: "Spatial Data & GIS Web Clustering",
    category: "Web Riset Akademik / Skripsi",
    year: "2025",
    imageClass: "bg-zinc-800",
  },
  {
    id: "saas",
    title: "SaaS Product Landing Page",
    category: "Landing Page Tinggi Konversi",
    year: "2026",
    imageClass: "bg-zinc-800",
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="bg-[#111111] text-white py-16 sm:py-24 lg:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header Portfolio */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 md:mb-20 border-b border-white/10 pb-8 md:pb-12">
          <div>
            <span className="inline-block font-sans text-xs font-bold tracking-[0.1em] uppercase text-primary mb-4">
              Our Work
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-medium leading-[1.1] tracking-tight">
              Proyek Terpilih Bisnis &amp; Akademik
            </h2>
          </div>

          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.1em] text-white/70 hover:text-white transition-colors group min-h-11 md:min-h-0 w-fit"
          >
            Diskusikan Proyek Serupa
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>

        {/* Grid Portfolio */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 md:gap-y-24">
          {PROJECTS.map((project, index) => (
            <div key={project.id} className={`group ${index % 2 !== 0 ? 'md:mt-16' : ''}`}>
              <div className={`w-full aspect-4/3 rounded-[32px] squircle overflow-hidden mb-6 relative ${project.imageClass}`}>
                <div className="absolute inset-0 flex items-center justify-center text-white/30 font-sans text-sm px-6 text-center">
                  [Portfolio Image: {project.title}]
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-sans text-white/60 text-sm">
                    {project.category}
                  </p>
                </div>

                <Badge variant="outline" className="border-white/20 text-white/60 rounded-full font-sans text-xs px-3 font-normal shrink-0">
                  {project.year}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
