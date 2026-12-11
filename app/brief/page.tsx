import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { BriefForm } from "./BriefForm";
import type { Segment } from "@/lib/plans";

const description = "Isi brief singkat tentang website, sistem, atau pendampingan koding yang Anda butuhkan. Kami balas lewat WhatsApp.";

export const metadata = pageMetadata({ title: "Isi Brief Proyek", description, path: "/brief" });

export default async function BriefPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const q = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const segmen: Segment = one(q.segmen) === "akademik" ? "akademik" : "bisnis";

  return (
    <div className="max-w-2xl mx-auto px-6 pt-32 pb-32">
      <JsonLd data={breadcrumbJsonLd("Isi Brief", "/brief")} />
      <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.1] mb-4">Isi Brief Proyek</h1>
      <p className="text-muted-foreground text-sm md:text-base mb-10">
        Ceritakan kebutuhan Anda. Kami balas lewat WhatsApp.
      </p>
      <BriefForm segmen={segmen} paket={one(q.paket)} />
    </div>
  );
}
