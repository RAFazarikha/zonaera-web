import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { TechStack } from "@/components/sections/TechStack";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";

export const metadata = pageMetadata({
  title: "ZONAERA | Jasa Web untuk Bisnis & Mahasiswa",
  absoluteTitle: true,
  description: "Jasa pembuatan website UMKM dan jasa company profile untuk bisnis, serta pendampingan koding skripsi untuk mahasiswa.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <div className="flex flex-col gap-32 md:gap-40 pb-32 md:pb-40">
        <WhyUs />
        <Process />
        <TechStack />
        <FAQ />
      </div>
      <CTA />
    </>
  );
}
