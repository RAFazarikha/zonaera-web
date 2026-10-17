import { ImageResponse } from "next/og";

export const alt = "ZONAERA — Jasa Web untuk Bisnis & Mahasiswa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
        ZONAERA
        <div style={{ fontSize: 28, fontWeight: 400, marginTop: 16, color: "#9CA3AF" }}>
          Jasa Web untuk Bisnis & Mahasiswa
        </div>
      </div>
    ),
    { ...size }
  );
}
