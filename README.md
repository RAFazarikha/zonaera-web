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

## Deploy (VPS)
Server Action butuh Node, jadi tidak bisa static export.
```bash
bun install --frozen-lockfile
bun run build
bun run start        # jalankan di balik Nginx/Caddy, kelola dengan pm2 atau systemd
```

### Rate limit (Nginx)
Server Action mengirim POST ke `/brief`; batasi di Nginx:
```nginx
limit_req_zone $binary_remote_addr zone=brief:1m rate=5r/m;
location = /brief { limit_req zone=brief burst=5 nodelay; proxy_pass http://127.0.0.1:3000; }
```

## Data
- Paket & harga: `lib/plans.ts`
- Nomor WA & helper `waLink`: `lib/constants.ts`
- Validasi brief + anti-spam: `lib/brief.ts`
