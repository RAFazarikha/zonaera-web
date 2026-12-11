# ZONAERA Web

Website jasa ZONAERA untuk bisnis dan mahasiswa. Next.js (App Router), React 19, Tailwind v4, bun.

## Halaman
`/` beranda · `/bisnis` · `/akademik` · `/brief` (form brief) · `/sitemap.xml` · `/robots.txt`

## Menjalankan
```bash
bun install
bun run dev          # http://localhost:3000
bun run lint && bun test
bun run build && bun run start
```

## Environment
Salin ke `.env.local` (dev) atau env server (produksi). Tanpanya form tetap jalan, tetapi lead hanya diarahkan ke WhatsApp.

| Variabel | Fungsi |
|---|---|
| `TELEGRAM_BOT_TOKEN` | Token bot dari @BotFather |
| `TELEGRAM_CHAT_ID` | Chat ID penerima notifikasi brief |
| `NEXT_PUBLIC_SITE_URL` | URL situs (default `https://zonaera.web.id`). Dibaca saat **build**: isi di `.env.production.local` sebelum `bun run build`, bukan di `/etc/zonaera/env`. |

## Deploy (VPS)
Server Action butuh Node, jadi tidak bisa static export. Berkas siap pakai ada di `deploy/`.
```bash
bun install --frozen-lockfile && bun run build
sudo cp deploy/zonaera.service /etc/systemd/system/ && sudo systemctl enable --now zonaera
sudo certbot certonly --nginx -d zonaera.web.id -d www.zonaera.web.id   # DNS harus sudah mengarah ke VPS
sudo cp deploy/nginx.conf /etc/nginx/conf.d/zonaera.conf && sudo nginx -t && sudo systemctl reload nginx
sudo mkdir -p /etc/zonaera && sudo cp deploy/.env.example /etc/zonaera/env   # isi token Telegram
```
Rate limit `/brief` (5 req/menit/IP) sudah ada di `deploy/nginx.conf`. Sesuaikan `User`/`WorkingDirectory` di service.

## Data
- Paket & harga: `lib/plans.ts`
- Nomor WA & helper `waLink`: `lib/constants.ts`
- Validasi brief + anti-spam: `lib/brief.ts`
