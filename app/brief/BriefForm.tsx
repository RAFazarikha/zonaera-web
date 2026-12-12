"use client";

import Link from "next/link";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { submitBrief, type BriefState } from "./actions";
import { PLANS, type Segment } from "@/lib/plans";

const field =
  "w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary aria-invalid:border-red-600";
const label = "flex flex-col gap-2 text-sm font-medium";

export function BriefForm({ segmen, paket }: { segmen: Segment; paket: string }) {
  const [state, action, pending] = useActionState<BriefState, FormData>(submitBrief, {});
  const [seg, setSeg] = useState<Segment>(segmen);
  const [ts] = useState(() => String(Date.now()));

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.field) formRef.current?.querySelector<HTMLElement>(`[name="${state.field}"]`)?.focus();
  }, [state]);

  const invalid = (name: BriefState["field"]) =>
    state.field === name ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {};
  const fieldError = (name: BriefState["field"]) =>
    state.field === name && (
      <span id={`${name}-error`} className="text-sm font-normal text-red-600">{state.error}</span>
    );

  if (state.waUrl) {
    return (
      <div className="rounded-3xl border border-border/40 bg-card p-8 flex flex-col gap-4" role="status">
        <h2 className="font-serif text-2xl">Brief diterima</h2>
        <p className="text-sm text-muted-foreground">
          {state.sent
            ? "Terima kasih, brief Anda sudah kami terima."
            : "Brief belum tersimpan di sistem kami. Kirim lewat WhatsApp agar tidak hilang."}{" "}
          Lanjutkan ke WhatsApp untuk diskusi lebih lanjut.
        </p>
        <a
          href={state.waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brand text-primary-foreground h-12 px-8 uppercase text-xs font-bold tracking-[0.1em]"
        >
          <MessageCircle className="w-4 h-4" /> Lanjut ke WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={action}
      // React 19 mengosongkan form setelah `action`; submit manual agar isian tetap ada saat validasi gagal.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      className="flex flex-col gap-5"
    >
      <input type="hidden" name="ts" value={ts} />
      {/* Honeypot: disembunyikan dari pengguna, bot biasanya mengisi */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className={label}>
        <label className={label}>
          Nama
          <input name="nama" required minLength={2} maxLength={80} autoComplete="name" className={field} {...invalid("nama")} />
        </label>
        {fieldError("nama")}
      </div>
      <div className={label}>
        <label className={label}>
          Nomor WhatsApp
          <input name="wa" required type="tel" inputMode="tel" placeholder="0812xxxxxxx" autoComplete="tel" className={field} {...invalid("wa")} />
        </label>
        {fieldError("wa")}
      </div>
      <label className={label}>
        Segmen
        <select name="segmen" value={seg} onChange={(e) => setSeg(e.target.value as Segment)} className={field}>
          <option value="bisnis">Bisnis</option>
          <option value="akademik">Akademik / Mahasiswa</option>
        </select>
      </label>
      <label className={label}>
        Paket
        <select key={seg} name="paket" defaultValue={seg === segmen ? paket : ""} className={field}>
          <option value="">Belum tahu / konsultasi dulu</option>
          {PLANS[seg].map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </label>
      <div className={label}>
        <label className={label}>
          Kebutuhan
          <textarea name="deskripsi" required minLength={20} maxLength={2000} rows={5} className={field} {...invalid("deskripsi")} />
        </label>
        {fieldError("deskripsi")}
      </div>
      <label className={label}>
        Deadline (opsional)
        <input name="deadline" maxLength={60} placeholder="mis. 2 minggu lagi" className={field} />
      </label>
      <label className={label}>
        Budget (opsional)
        <input name="budget" maxLength={60} placeholder="mis. Rp 5 juta" className={field} />
      </label>

      {state.error && !state.field && <p role="alert" className="text-sm text-red-600">{state.error}</p>}

      <p className="text-xs text-muted-foreground">
        Dengan mengirim, Anda setuju data dipakai sesuai <Link href="/privasi" className="underline">Kebijakan Privasi</Link>.
      </p>

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-brand text-primary-foreground h-12 uppercase text-xs font-bold tracking-[0.1em] disabled:opacity-60"
      >
        {pending ? "Mengirim..." : "Kirim Brief"}
      </button>
    </form>
  );
}
