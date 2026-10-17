"use server";

import { parseBrief, briefWaUrl, briefSummary } from "@/lib/brief";

export type BriefState = { error?: string; waUrl?: string; sent?: boolean };

export async function submitBrief(_prev: BriefState, formData: FormData): Promise<BriefState> {
  const r = parseBrief(formData);
  if ("error" in r) return { error: r.error };
  const { data } = r;

  let sent = false;
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (token && chat) {
    try {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chat,
          text: `WA: ${data.wa}\n📝 Brief baru\n${briefSummary(data)}`,
        }),
        signal: AbortSignal.timeout(8000),
      });
      sent = res.ok;
    } catch {
      sent = false;
    }
  }
  if (!sent) console.error("[brief] Telegram gagal/tidak dikonfigurasi; lead diarahkan ke WA");
  // Lead tidak hilang: selalu beri link WA berisi ringkasan, walau Telegram gagal.
  return { sent, waUrl: briefWaUrl(data) };
}
