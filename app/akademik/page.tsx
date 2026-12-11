import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { Services } from "@/components/sections/Services";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";

const description = "Pendampingan skripsi informatika dan bimbingan project web: bantuan debugging, konsultasi GIS, clustering, dan SPK. Anda yang mengerjakan.";

export const metadata = pageMetadata({ title: "Pendampingan Skripsi Informatika & Mentor Coding", description, path: "/akademik" });

export default function AkademikPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("Pendampingan Skripsi Informatika & Mentor Coding", description, "/akademik")} />
      <JsonLd data={breadcrumbJsonLd("Akademik", "/akademik")} />
      <div className="flex flex-col gap-32 md:gap-40 pt-32 pb-32 md:pb-40">
        <Services segment="akademik" />
        <Pricing segment="akademik" />
        <FAQ page="akademik" />
      </div>
      <CTA />
    </>
  );
}
