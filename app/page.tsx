import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { WhyUs } from "@/components/sections/WhyUs";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { TechStack } from "@/components/sections/TechStack";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";

export const metadata = pageMetadata({
  title: "Jasa Pembuatan Website Surabaya & Lamongan | ZONAERA",
  absoluteTitle: true,
  description: "Website dan sistem untuk bisnis di Surabaya, Lamongan, dan secara online, serta pendampingan koding untuk mahasiswa. Konsultasi lewat WhatsApp.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <div className="flex flex-col gap-32 md:gap-40 pb-32 md:pb-40">
        <WhyUs />
        <Portfolio />
        <Process />
        <TechStack />
        <FAQ page="home" />
      </div>
      <CTA />
    </>
  );
}
