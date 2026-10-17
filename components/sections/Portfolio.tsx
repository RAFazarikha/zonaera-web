import { DEFAULT_WA_URL } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";

// Studi kasus anonim: tanpa nama perusahaan/logo/screenshot sampai ada izin tertulis.
const CASES = [
  {
    id: "erp-hr",
    title: "ERP HR & Payroll untuk Grup F&B",
    desc: "Modul cuti, pergantian jadwal, approval berjenjang, penalti, dan penggajian otomatis dalam satu panel admin.",
    stack: ["Laravel", "Filament", "PostgreSQL"],
  },
  {
    id: "portal-alumni",
    title: "Portal Alumni Institusi Pendidikan",
    desc: "Portal web untuk pendataan alumni dan layanan informasi, dengan panel pengelolaan untuk admin.",
    stack: ["Laravel", "MySQL"],
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 scroll-mt-32">
      <div className="mb-12 md:mb-16">
        <span className="inline-block font-sans text-xs font-bold tracking-[0.1em] uppercase text-primary mb-4">
          Portofolio
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-medium leading-[1.1] tracking-tight text-foreground max-w-2xl">
          Studi Kasus dari Proyek Nyata
        </h2>
        <p className="font-sans text-muted-foreground text-sm md:text-base max-w-xl mt-6">
          Identitas klien dirahasiakan. Detail dan demo bisa dibahas langsung.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {CASES.map((c) => (
          <div key={c.id} className="bg-card border border-border/40 rounded-3xl sm:rounded-[32px] squircle p-8 md:p-10 flex flex-col gap-4">
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-foreground">{c.title}</h3>
            <p className="font-sans text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {c.stack.map((t) => (
                <Badge key={t} variant="secondary" className="font-sans font-normal text-xs px-3 py-1">{t}</Badge>
              ))}
            </div>
          </div>
        ))}
      </div>

      <a
        href={DEFAULT_WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex mt-10 font-sans text-xs font-bold uppercase tracking-[0.1em] text-primary hover:underline min-h-11 items-center"
      >
        Diskusikan proyek serupa
      </a>
    </section>
  );
}
