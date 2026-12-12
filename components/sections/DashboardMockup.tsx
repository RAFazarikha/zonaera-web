const STATS = [
  { label: "Pesanan hari ini", value: "24" },
  { label: "Stok menipis", value: "3" },
  { label: "Belum lunas", value: "5" },
];

const BARS = [
  { day: "Sen", height: "h-[45%]" },
  { day: "Sel", height: "h-[60%]" },
  { day: "Rab", height: "h-[40%]" },
  { day: "Kam", height: "h-[75%]" },
  { day: "Jum", height: "h-[65%]" },
  { day: "Sab", height: "h-full" },
  { day: "Min", height: "h-[30%]" },
];

const ORDERS = [
  { item: "Pesanan #103", status: "Diproses" },
  { item: "Pesanan #102", status: "Dikirim" },
  { item: "Pesanan #101", status: "Selesai" },
];

// Ilustrasi dengan data fiktif; keterangan "data contoh" wajib tetap tampil.
export function DashboardMockup({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <div
        role="img"
        aria-label="Ilustrasi dashboard usaha: ringkasan pesanan, grafik mingguan, dan daftar pesanan"
        className="rounded-3xl border border-border/60 bg-card p-6 shadow-sm flex flex-col gap-6"
      >
        <p className="text-sm font-semibold text-foreground">Dashboard Toko</p>

        <div className="grid grid-cols-3 gap-3">
          {STATS.map((s) => (
            <div key={s.label} className="rounded-2xl border border-border/60 p-3">
              <p className="text-2xl font-semibold text-foreground tabular-nums">{s.value}</p>
              <p className="text-xs text-muted-foreground leading-snug">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="flex items-end gap-2 h-32">
          {BARS.map((b) => (
            <div key={b.day} className="flex-1 h-full flex flex-col justify-end items-center gap-2">
              <div className="w-full flex-1 flex items-end">
                <div className={`w-full rounded-t-md bg-brand ${b.height}`} />
              </div>
              <span className="text-xs text-muted-foreground">{b.day}</span>
            </div>
          ))}
        </div>

        <ul className="flex flex-col divide-y divide-border/60 text-sm">
          {ORDERS.map((o) => (
            <li key={o.item} className="flex justify-between py-2">
              <span className="text-foreground">{o.item}</span>
              <span className="text-muted-foreground">{o.status}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-xs text-muted-foreground text-center">
        Ilustrasi dengan data contoh, bukan data klien.
      </figcaption>
    </figure>
  );
}
