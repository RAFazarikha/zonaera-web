import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { Services } from "@/components/sections/Services";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";

const description = "Pendampingan koding skripsi, tugas kuliah, dan mini project: Anda yang mengerjakan, kami membimbing lewat penjelasan, review kode, dan debugging bersama.";

export const metadata = pageMetadata({ title: "Pendampingan Koding Skripsi & Tugas Kuliah", description, path: "/akademik" });

export default function AkademikPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("Pendampingan Koding Skripsi & Tugas Kuliah", description, "/akademik")} />
      <JsonLd data={breadcrumbJsonLd("Akademik", "/akademik")} />
      <div className="flex flex-col gap-32 md:gap-40 pt-32 pb-32 md:pb-40">
        <Services segment="akademik" />
        <Pricing segment="akademik" />
        <FAQ />
      </div>
      <CTA />
    </>
  );
}
