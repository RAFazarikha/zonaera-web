import { PLANS, type Segment } from "@/lib/plans";
import { waLink } from "@/lib/constants";

export type Brief = {
  nama: string;
  wa: string;
  segmen: Segment;
  paket: string;
  deskripsi: string;
  deadline: string;
  budget: string;
};

const MIN_FILL_MS = 3000;
const MAX_FILL_MS = 6 * 60 * 60 * 1000;

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

// Validasi + anti-spam (honeypot "website" dan waktu isi "ts"). Return error atau data bersih.
export function parseBrief(f: FormData, now = Date.now()): { error: string; field?: "nama" | "wa" | "deskripsi" } | { data: Brief } {
  if (str(f, "website")) return { error: "Permintaan ditolak." };
  const elapsed = now - Number(str(f, "ts"));
  if (!(elapsed >= MIN_FILL_MS && elapsed <= MAX_FILL_MS)) {
    return { error: "Formulir terlalu cepat atau kedaluwarsa. Muat ulang halaman lalu coba lagi." };
  }

  const segmen = str(f, "segmen") as Segment;
  if (!Object.hasOwn(PLANS, segmen)) return { error: "Segmen tidak valid." };
  const paket = str(f, "paket");
  if (paket && !PLANS[segmen].some((p) => p.id === paket)) return { error: "Paket tidak valid." };

  const data: Brief = {
    nama: str(f, "nama"),
    wa: str(f, "wa").replace(/[\s.\-()]/g, ""),
    segmen,
    paket,
    deskripsi: str(f, "deskripsi"),
    deadline: str(f, "deadline").slice(0, 60),
    budget: str(f, "budget").slice(0, 60),
  };
  if (data.nama.length < 2 || data.nama.length > 80) return { error: "Nama wajib diisi (2-80 karakter).", field: "nama" };
  if (!/^(\+62|62|0)8\d{7,12}$/.test(data.wa)) return { error: "Nomor WhatsApp tidak valid (contoh 0812xxxxxxx).", field: "wa" };
  if (data.deskripsi.length < 20 || data.deskripsi.length > 2000) {
    return { error: "Deskripsi kebutuhan 20-2000 karakter.", field: "deskripsi" };
  }
  return { data };
}

export function briefSummary(b: Brief) {
  const plan = PLANS[b.segmen].find((p) => p.id === b.paket)?.name ?? "-";
  return [
    `Halo ZONAERA, saya sudah mengisi brief.`,
    `Nama: ${b.nama}`,
    `Segmen: ${b.segmen}`,
    `Paket: ${plan}`,
    `Kebutuhan: ${b.deskripsi}`,
    `Deadline: ${b.deadline || "-"}`,
    `Budget: ${b.budget || "-"}`,
  ].join("\n");
}

export const briefWaUrl = (b: Brief) => waLink(briefSummary(b));
