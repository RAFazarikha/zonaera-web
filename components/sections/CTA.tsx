import * as React from "react";
import { ZonaeraLogo } from "@/components/ui/zonaera-logo";
import { MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";

export function CTA() {
  return (
    <section id="contact" className="bg-background py-20 sm:py-28 lg:py-40 border-t border-border/40 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full bg-background text-foreground flex items-center justify-center font-bold font-serif text-4xl mb-8 md:mb-10">
          <ZonaeraLogo />
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[72px] font-medium leading-[1.15] tracking-tight text-foreground max-w-3xl mb-6">
          Siap Membangun Sistem Bisnis atau Menyelesaikan Proyek Web Anda?
        </h2>

        <p className="font-sans text-muted-foreground text-base md:text-lg lg:text-xl max-w-xl mb-10 md:mb-12">
          Hubungi tim kami sekarang. Bebas konsultasi, privasi aman, dan pengerjaan tergaransi.
        </p>

        <a
          href={CONTACT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 uppercase text-sm font-bold tracking-[0.1em] transition-colors shadow-sm"
        >
          <MessageCircle className="w-5 h-5" />
          Konsultasi Gratis Via WhatsApp
        </a>
      </div>
    </section>
  );
}
