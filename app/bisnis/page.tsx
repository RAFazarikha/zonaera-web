import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";

const description = "Jasa pembuatan website UMKM, company profile, landing page, ERP kustom, serta otomasi AI untuk bisnis.";

export const metadata = pageMetadata({ title: "Jasa Pembuatan Website UMKM & Company Profile", description, path: "/bisnis" });

export default function BisnisPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("Jasa Pembuatan Website UMKM & Company Profile", description, "/bisnis")} />
      <JsonLd data={breadcrumbJsonLd("Bisnis", "/bisnis")} />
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
