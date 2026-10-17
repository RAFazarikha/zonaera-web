"use client";

import { waLink } from "@/lib/constants";

export default function Error({ unstable_retry }: { error: Error & { digest?: string }; unstable_retry: () => void }) {
  return (
    <div className="max-w-2xl mx-auto px-6 pt-40 pb-40 text-center">
      <h1 className="font-serif text-4xl md:text-5xl font-medium mb-4">Terjadi kesalahan</h1>
      <p className="text-muted-foreground mb-8">
        Maaf, ada yang tidak beres. Coba lagi, atau hubungi kami langsung lewat{" "}
        <a className="underline" href={waLink("Halo ZONAERA, situs error saat saya buka.")}>WhatsApp</a>.
      </p>
      <button onClick={() => unstable_retry()} className="rounded-full bg-primary text-primary-foreground h-12 px-8 uppercase text-xs font-bold tracking-[0.1em]">
        Coba Lagi
      </button>
    </div>
  );
}
