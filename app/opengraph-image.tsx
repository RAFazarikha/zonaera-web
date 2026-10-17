import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "ZONAERA — Jasa Web untuk Bisnis & Mahasiswa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  // Logo hitam di-recolor putih agar terbaca di latar gelap.
  const svg = (await readFile(join(process.cwd(), "public/zonaera-logo.svg"), "utf8")).replaceAll("#000", "#fff");
  const logo = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#0D1117",
          color: "#fff",
          fontSize: 96,
          fontWeight: 700,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={200} height={200} alt="" style={{ marginBottom: 24 }} />
        ZONAERA
        <div style={{ fontSize: 28, fontWeight: 400, marginTop: 16, color: "#9CA3AF" }}>
          Jasa Web untuk Bisnis & Mahasiswa
        </div>
      </div>
    ),
    { ...size }
  );
}
