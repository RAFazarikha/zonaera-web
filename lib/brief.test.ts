import { test, expect } from "bun:test";
import { parseBrief } from "./brief";

const NOW = 1_000_000_000_000;
const form = (o: Record<string, string> = {}) => {
  const f = new FormData();
  const base = {
    nama: "Budi", wa: "0812-3456-7890", segmen: "bisnis", paket: "company",
    deskripsi: "Butuh company profile untuk toko kopi kami.", ts: String(NOW - 5000), website: "",
  };
  for (const [k, v] of Object.entries({ ...base, ...o })) f.set(k, v);
  return f;
};

test("valid", () => {
  const r = parseBrief(form(), NOW);
  expect("data" in r && r.data.wa).toBe("081234567890");
});
test("error validasi menunjuk field-nya", () => {
  for (const [field, value] of [["nama", "a"], ["wa", "123"], ["deskripsi", "halo"]]) {
    expect(parseBrief(form({ [field]: value }), NOW)).toMatchObject({ field });
  }
});
test("honeypot terisi ditolak", () => expect("error" in parseBrief(form({ website: "x" }), NOW)).toBe(true));
test("terlalu cepat ditolak", () => expect("error" in parseBrief(form({ ts: String(NOW - 1000) }), NOW)).toBe(true));
test("ts hilang ditolak", () => expect("error" in parseBrief(form({ ts: "" }), NOW)).toBe(true));
test("paket asing ditolak", () => expect("error" in parseBrief(form({ paket: "x" }), NOW)).toBe(true));
test("WA tidak valid ditolak", () => expect("error" in parseBrief(form({ wa: "123" }), NOW)).toBe(true));
test("deskripsi pendek ditolak", () => expect("error" in parseBrief(form({ deskripsi: "halo" }), NOW)).toBe(true));
test("segmen prototype ditolak", () => {
  for (const s of ["constructor", "toString", "__proto__"]) expect("error" in parseBrief(form({ segmen: s, paket: "" }), NOW)).toBe(true);
});
