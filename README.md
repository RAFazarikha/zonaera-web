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
Untuk dev, isi di `.env.local`. Di produksi, secret ada di `.env.production` di server (contoh: `deploy/env.production.example`). Tanpa token Telegram form tetap jalan, tetapi lead hanya diarahkan ke WhatsApp.

| Variabel | Fungsi | Sumber di produksi |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | Token bot dari @BotFather | `.env.production` (runtime) |
| `TELEGRAM_CHAT_ID` | Chat ID penerima notifikasi brief | `.env.production` (runtime) |
| `NEXT_PUBLIC_SITE_URL` | URL situs (default `https://zonaera.web.id`), di-inline saat **build** | GitHub variable (build arg) |

## CI/CD & Deploy
Server Action butuh Node, jadi tidak bisa static export. Aplikasi jalan sebagai container Docker di belakang nginx.

```
.github/workflows/ci-deploy.yml
  check  (PR dan push main): bun install --frozen-lockfile, lint, test, build
  deploy (push/manual di main, setelah check hijau, hanya jika DEPLOY_ENABLED=true)
    SSH ke server: git pull --ff-only, lalu deploy/deploy.sh
      cek ruang disk >= 3 GB
      tag image lama sebagai zonaera:previous
      docker compose build, docker compose up -d
      tunggu health check "/" (gagal: rollback otomatis ke zonaera:previous)
      prune image berlabel app=zonaera
nginx (443, certbot) -> 127.0.0.1:3102 -> container zonaera (port 3000)
```

### GitHub Secrets dan Variables
Secrets (Settings -> Environments -> `production`, batasi *Deployment branches* ke `main`):

| Nama | Fungsi |
|---|---|
| `VM_HOST` | alamat server |
| `VM_PORT` | port SSH |
| `VM_USERNAME` | `zonaera` |
| `VM_SSH_KEY` | private key SSH khusus deploy zonaera |
| `ZONAERA_PROJECT_PATH` | `/srv/zonaera-web` |

Variables (Settings -> Secrets and variables -> Actions -> Variables -> **Repository variables**):

| Nama | Isi |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://zonaera.web.id` |
| `DEPLOY_ENABLED` | `true` untuk mengaktifkan job deploy. Harus repository variable karena dibaca di `if` level job. |

Token Telegram **tidak** dibuat di GitHub.

### Setup satu kali di server

> **Peringatan:** anggota grup `docker` setara dengan root di server. Siapa pun yang memegang `VM_SSH_KEY` (atau bisa mengubah `main`) dapat menguasai seluruh server, termasuk aplikasi lain. Lindungi branch `main` dan jangan pakai key ini untuk hal lain. Build image juga memakai RAM, CPU, dan disk server yang dipakai bersama.

1. **User deploy**
   ```bash
   sudo adduser --disabled-password --gecos "" zonaera
   sudo usermod -aG docker zonaera
   ```
2. **SSH key khusus**: buat di komputer lokal, jangan di repo.
   ```bash
   ssh-keygen -t ed25519 -f ~/.ssh/zonaera_deploy -N "" -C zonaera-deploy
   ```
   Pasang public key di server (ganti `<PUBLIC_KEY>` dengan isi `zonaera_deploy.pub`), lalu isi secret `VM_SSH_KEY` dengan isi file private key.
   ```bash
   sudo install -d -m 700 -o zonaera -g zonaera /home/zonaera/.ssh
   echo '<PUBLIC_KEY>' | sudo tee -a /home/zonaera/.ssh/authorized_keys >/dev/null
   sudo chown zonaera:zonaera /home/zonaera/.ssh/authorized_keys
   sudo chmod 600 /home/zonaera/.ssh/authorized_keys
   ```
3. **Clone** (setelah perubahan CI/CD ini sudah ada di `main`):
   ```bash
   sudo install -d -o zonaera -g zonaera /srv/zonaera-web
   sudo -u zonaera git clone https://github.com/<owner>/<repo>.git /srv/zonaera-web
   ```
   Jika repo **privat**, clone HTTPS butuh kredensial dan `git pull` di workflow tidak bisa mengetik password. Pilih salah satu:
   - Deploy key read-only (disarankan): `sudo -u zonaera ssh-keygen -t ed25519 -f /home/zonaera/.ssh/id_ed25519 -N ""`, daftarkan `.pub`-nya di Settings -> Deploy keys (tanpa write access), lalu clone dengan `git@github.com:<owner>/<repo>.git`.
   - Fine-grained token khusus repo ini dengan izin *Contents: read*, disimpan lewat git credential helper milik user `zonaera` (tersimpan sebagai teks biasa). Jangan menaruh token di URL remote.
4. **`.env.production`**
   ```bash
   cd /srv/zonaera-web
   sudo -u zonaera install -m 600 deploy/env.production.example .env.production
   sudo -u zonaera nano .env.production
   ```
5. **DNS**: A record `@` dan `www` ke IP server. Jangan mengubah record email (MX, SPF, DKIM, DMARC). Jika ada record AAAA untuk `@`/`www`, pastikan mengarah ke server ini atau hapus.
6. **nginx** (jika konfigurasi lama `/etc/nginx/conf.d/zonaera.conf` pernah dipasang, nonaktifkan dulu agar tidak bentrok):
   ```bash
   sudo cp /srv/zonaera-web/deploy/nginx/zonaera.web.id.conf /etc/nginx/sites-available/
   sudo ln -s /etc/nginx/sites-available/zonaera.web.id.conf /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   ```
   Jangan reload jika `nginx -t` gagal; hapus symlink-nya lalu perbaiki.
7. **certbot** (setelah DNS menyebar):
   ```bash
   sudo certbot --nginx -d zonaera.web.id -d www.zonaera.web.id --redirect
   ```
   Certbot mengubah file di `sites-available`. Karena itu, jangan menimpanya dengan versi repo setelah ini tanpa menjalankan certbot lagi.
8. Buat secrets dan variables di GitHub (tabel di atas), set `DEPLOY_ENABLED=true`, lalu jalankan deploy pertama.

### Operasi
- **Deploy manual**: Actions -> *CI/CD* -> *Run workflow* (branch `main`), atau di server:
  ```bash
  sudo -iu zonaera
  cd /srv/zonaera-web && git pull --ff-only origin main
  NEXT_PUBLIC_SITE_URL=https://zonaera.web.id bash deploy/deploy.sh
  ```
- **Rollback manual**: `cd /srv/zonaera-web && bash deploy/rollback.sh` (sebagai `zonaera`). Hanya satu langkah ke belakang (`zonaera:previous`). Deploy berikutnya membangun ulang dari `main`, jadi revert juga commit yang bermasalah.
- **Mematikan deploy**: ubah repository variable `DEPLOY_ENABLED` menjadi selain `true`. Job `check` tetap jalan.
- **Mematikan aplikasi**: `cd /srv/zonaera-web && NEXT_PUBLIC_SITE_URL=unused docker compose down`.
- **Log dan status**: `docker logs --tail 100 zonaera`; `docker inspect --format '{{.State.Health.Status}}' zonaera`; `curl -sI http://127.0.0.1:3102/`.
- **Disk**: script hanya membersihkan image berlabel `app=zonaera`. Build cache Docker dipakai bersama aplikasi lain dan terus bertambah; pantau dengan `docker system df`.
- Rate limit: nginx membatasi POST (Server Action `/brief`) 5 per menit per IP dengan burst 5; kelebihannya dibalas 429. Port 3102 hanya di loopback, jangan dibuka ke publik.

## Data
- Paket & harga: `lib/plans.ts`
- Nomor WA & helper `waLink`: `lib/constants.ts`
- Validasi brief + anti-spam: `lib/brief.ts`
