import type { Metadata } from "next";
import { Services } from "@/components/sections/Services";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Pendampingan Web untuk Tugas & Skripsi",
  description: "Bantuan teknis pembuatan website tugas kuliah, mini project, dan skripsi untuk mahasiswa.",
};

export default function AkademikPage() {
  return (
    <>
      <div className="flex flex-col gap-32 md:gap-40 pt-32 pb-32 md:pb-40">
        <Services segment="akademik" />
        <Pricing segment="akademik" />
        <FAQ />
      </div>
      <CTA />
    </>
  );
}
