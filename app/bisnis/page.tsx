import type { Metadata } from "next";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Jasa Website & Sistem untuk Bisnis",
  description: "Company profile, landing page, ERP kustom, dan otomasi AI untuk UMKM dan perusahaan.",
};

export default function BisnisPage() {
  return (
    <>
      <div className="flex flex-col gap-32 md:gap-40 pt-32 pb-32 md:pb-40">
        <Services segment="bisnis" />
        <Portfolio />
        <Pricing segment="bisnis" />
        <FAQ />
      </div>
      <CTA />
    </>
  );
}
