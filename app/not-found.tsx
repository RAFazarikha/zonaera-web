import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-6 pt-40 pb-40 text-center">
      <h1 className="font-serif text-4xl md:text-5xl font-medium mb-4">Halaman tidak ditemukan</h1>
      <p className="text-muted-foreground mb-8">Alamat yang Anda buka tidak ada atau sudah dipindahkan.</p>
      <Link href="/" className="inline-flex items-center rounded-full bg-primary text-primary-foreground h-12 px-8 uppercase text-xs font-bold tracking-[0.1em]">
        Kembali ke Beranda
      </Link>
    </div>
  );
}
