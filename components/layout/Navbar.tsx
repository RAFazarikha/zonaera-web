"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  GraduationCap,
  Grid2X2,
  FileText,
  Mail,
  MessageCircle,
  ArrowRight
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { ZonaeraLogo } from "@/components/ui/zonaera-logo";
import { ZonaeraNama } from "@/components/ui/zonaera-nama";
import { DEFAULT_WA_URL } from "@/lib/constants";

const NAV_LINKS = [
  { label: "BISNIS", href: "/bisnis", icon: Briefcase },
  { label: "AKADEMIK", href: "/akademik", icon: GraduationCap },
  { label: "PORTOFOLIO", href: "/bisnis#portfolio", icon: Grid2X2 },
  { label: "BRIEF", href: "/brief", icon: FileText },
  { label: "KONTAK", href: "/#contact", icon: Mail },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <header
      className="fixed z-50 left-1/2 -translate-x-1/2 transition-all duration-300
                 bottom-5 md:bottom-auto md:top-6
                 w-[92%] sm:w-[420px] md:w-auto max-w-7xl
                 bg-background/80 backdrop-blur-xl border border-border/50 shadow-[0_8px_32px_rgba(0,0,0,0.08)]
                 dark:shadow-[0_8px_32px_rgba(255,255,255,0.04)] rounded-full px-4 py-3 md:py-2
                 flex items-center justify-between md:justify-center gap-2 md:gap-8"
    >
      <Link href="/" className="flex items-center gap-2 shrink-0 group" aria-label="ZONAERA — Beranda">
        <div className="w-8 h-8 rounded-full bg-background text-foreground flex items-center justify-center font-bold font-serif text-xl group-hover:scale-105 transition-transform">
          <ZonaeraLogo />
        </div>
        <span className="hidden lg:flex w-24 bg-none text-foreground items-center justify-center font-bold font-serif text-xl">
          <ZonaeraNama />
        </span>
      </Link>

      <nav className="flex items-center justify-center gap-1 sm:gap-2" aria-label="Navigasi utama">
        {NAV_LINKS.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.label}
              href={link.href}
              className="group relative inline-flex items-center justify-center gap-2 p-2.5 sm:p-2 md:px-4 md:py-2 rounded-full hover:bg-foreground/5 aria-[current=page]:bg-foreground/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label={link.label}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              <Icon className="w-5 h-5 lg:hidden text-muted-foreground group-hover:text-foreground transition-colors" strokeWidth={2} />
              <span className="hidden lg:block text-xs font-bold font-sans tracking-[0.1em] text-muted-foreground group-hover:text-foreground transition-colors uppercase">
                {link.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-2 shrink-0">
        <ThemeToggle />

        <a
          href={DEFAULT_WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-3.5 md:px-4 lg:px-6 h-10 transition-colors shadow-sm"
          aria-label="Konsultasi WhatsApp"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span className="hidden lg:block uppercase text-xs font-bold tracking-wider">
            Konsultasi WA
          </span>
          <ArrowRight className="hidden md:block lg:hidden w-4 h-4" />
        </a>
      </div>
    </header>
  );
}
