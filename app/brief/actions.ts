"use server";

import { parseBrief, briefWaUrl, briefSummary } from "@/lib/brief";

export type BriefState = { error?: string; field?: "nama" | "wa" | "deskripsi"; waUrl?: string; sent?: boolean };

// Input publik: matikan markdown Discord (termasuk link tersamar [teks](url)).
const md = (s: string) => s.replace(/[\\`*_~|>#[\]()]/g, "\\$&");
// Field satu baris tidak boleh menyisipkan baris palsu.
const line = (s: string) => md(s.replace(/\s+/g, " "));

export async function submitBrief(_prev: BriefState, formData: FormData): Promise<BriefState> {
  const r = parseBrief(formData);
  if ("error" in r) return r;
  const { data } = r;

  let sent = false;
  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (webhook) {
    const safe = { ...data, nama: line(data.nama), deskripsi: md(data.deskripsi), deadline: line(data.deadline), budget: line(data.budget) };
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // Embed menampung 4096 karakter (content hanya 2000) dan mention di dalamnya tidak memicu ping.
          embeds: [{ title: "📝 Brief baru", description: `WA: ${data.wa}\n${briefSummary(safe)}`.slice(0, 4096) }],
          allowed_mentions: { parse: [] },
        }),
        signal: AbortSignal.timeout(8000),
      });
      sent = res.ok;
      if (!res.ok) console.error(`[brief] Discord membalas ${res.status}`);
    } catch {
      sent = false;
    }
  }
  if (!sent) console.error("[brief] Discord gagal/tidak dikonfigurasi; lead diarahkan ke WA");
  // Lead tidak hilang: selalu beri link WA berisi ringkasan, walau Discord gagal.
  return { sent, waUrl: briefWaUrl(data) };
}
