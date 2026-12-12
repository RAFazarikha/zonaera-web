const BENEFITS = [
  {
    title: "Nyaman dibuka di ponsel",
    description: "Tampilan menyesuaikan layar HP, tablet, dan laptop, karena banyak pelanggan datang dari ponsel.",
  },
  {
    title: "Data tersimpan terstruktur",
    description: "Pada sistem atau aplikasi, data usaha disimpan di database, bukan tercecer di chat dan catatan terpisah.",
  },
  {
    title: "Bisa dikembangkan bertahap",
    description: "Mulai dari kebutuhan paling penting dulu, fitur lain menyusul saat usaha bertambah besar.",
  },
  {
    title: "Teknologi yang umum dipakai",
    description: "Perawatan tidak bergantung pada alat khusus yang hanya dipahami pembuatnya.",
  },
];

export function TechStack() {
  return (
    <section className="container mx-auto px-6 max-w-360">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
        <div className="lg:w-1/3">
          <h2 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-foreground mb-6">
            Manfaatnya untuk bisnis Anda.
          </h2>
          <p className="font-sans text-muted-foreground text-sm leading-relaxed">
            Kami memakai Next.js, React, Node.js, Laravel, PostgreSQL, MySQL, dan Docker. Pilihan disesuaikan dengan kebutuhan proyek.
          </p>
        </div>

        <ul className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
          {BENEFITS.map((b) => (
            <li key={b.title} className="border-t border-border pt-5">
              <h3 className="font-serif text-xl font-medium mb-3 text-foreground">{b.title}</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">{b.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
