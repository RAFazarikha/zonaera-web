import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { CONTACT_INFO } from "@/lib/constants";

const description = "Data apa yang kami kumpulkan lewat formulir brief ZONAERA, untuk apa dipakai, ke mana dikirim, dan hak Anda atas data itu.";

export const metadata = pageMetadata({ title: "Kebijakan Privasi", description, path: "/privasi" });

export default function PrivasiPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 pt-32 pb-32 text-sm md:text-base leading-relaxed">
      <JsonLd data={breadcrumbJsonLd("Kebijakan Privasi", "/privasi")} />
      <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.1] mb-8">Kebijakan Privasi</h1>
      <div className="flex flex-col gap-6 text-muted-foreground">
        <section>
          <h2 className="font-serif text-xl text-foreground mb-2">Data yang kami kumpulkan</h2>
          <p>
            Hanya yang Anda isi di formulir <a className="underline" href="/brief">brief</a>: nama, nomor WhatsApp,
            segmen, paket, deskripsi kebutuhan, tenggat, dan anggaran (opsional). Server web kami juga mencatat
            alamat IP dan waktu akses pada log standar. Kami tidak memasang cookie, pelacak, atau analytics. Situs hanya
            menyimpan pilihan tema terang/gelap di browser Anda.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-xl text-foreground mb-2">Tujuan penggunaan</h2>
          <p>Menghubungi Anda lewat WhatsApp untuk membahas proyek, membuat penawaran, dan mencegah spam pada formulir. Tidak dipakai untuk iklan.</p>
        </section>
        <section>
          <h2 className="font-serif text-xl text-foreground mb-2">Ke mana data dikirim</h2>
          <p>
            Isi brief dikirim ke pemilik ZONAERA melalui Discord (layanan pihak ketiga, servernya bisa berada di luar
            Indonesia). Jika Anda menekan &ldquo;Lanjut ke WhatsApp&rdquo;, ringkasan brief dikirim lewat WhatsApp.
            Kami tidak menjual atau membagikan data Anda ke pihak lain.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-xl text-foreground mb-2">Penyimpanan dan hak Anda</h2>
          <p>
            Brief tidak disimpan di database situs; ia hanya ada di riwayat chat Discord/WhatsApp kami dan kami
            hapus bila proyek tidak dilanjutkan; data brief dihapus maksimal 12 bulan setelah proyek selesai atau dibatalkan. Anda dapat meminta akses, koreksi, atau penghapusan data kapan saja
            lewat <a className="underline" href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>.
          </p>
        </section>
        <p className="text-xs">Terakhir diperbarui: 11 Desember 2026.</p>
      </div>
    </div>
  );
}
