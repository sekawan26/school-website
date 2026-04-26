# Panduan Deploy ke Rumahweb (cPanel Node.js Selector)

Panduan ini untuk men-deploy website **MAM 2 Banjaranyar** ke shared hosting **Rumahweb** dengan paket yang menyediakan **"Setup Node.js App"** di cPanel + **MySQL**.

> Target stack: Node.js **22.22.0**, Next.js 16, Prisma + MySQL, Passenger (cPanel).

---

## Ringkasan alur

1. Buat **MySQL Database** + user di cPanel.
2. (Opsional, direkomendasikan) Tambahkan domain di **Domains / Addon Domains**.
3. Upload kode ke server (lewat SSH `git clone`, atau lewat File Manager).
4. **Build** aplikasi di server (atau di laptop lalu upload `.next/`).
5. Buat **Node.js App** di cPanel dan jalankan.
6. Sinkronkan schema ke MySQL & seed data awal.
7. Restart aplikasi → test.

Estimasi waktu: 30–45 menit kalau lancar.

---

## Prasyarat

- Akses **cPanel Rumahweb** dengan paket Node.js Selector (sudah dikonfirmasi tersedia).
- Akses **SSH** (sudah dikonfirmasi tersedia di "SSH Access" cPanel).
- Domain `mam2banjaranyar.sch.id` sudah terdaftar / mengarah ke server (atau gunakan subdomain dulu untuk testing).
- Local terminal dengan `ssh` (Linux/Mac) atau **PuTTY** (Windows).

---

## Langkah 1 — Buat Database MySQL

Di cPanel:

1. Buka **MySQL Databases**.
2. Pada "Create New Database" — ketik `mam2web` → klik **Create Database**.
   cPanel akan menambahkan prefix akun, jadi namanya jadi sesuatu seperti `cpaneluser_mam2web`. **Catat nama lengkap ini.**
3. Scroll ke "MySQL Users → Add New User":
   - Username: `mam2admin` (akan jadi `cpaneluser_mam2admin`)
   - Password: klik **"Password Generator"** → simpan password yang di-generate di tempat aman (mis. password manager). **JANGAN screenshot ke chat.**
   - Klik **Create User**.
4. Scroll ke "Add User to Database":
   - Pilih user `cpaneluser_mam2admin` + database `cpaneluser_mam2web` → klik **Add**.
   - Di halaman privilege, centang **ALL PRIVILEGES** → klik **Make Changes**.

Catat informasi ini untuk `DATABASE_URL` nanti:
```
DB Name : cpaneluser_mam2web
DB User : cpaneluser_mam2admin
DB Pass : (password yang di-generate)
DB Host : localhost
DB Port : 3306
```

---

## Langkah 2 — Siapkan SSH

Di cPanel:

1. Buka **SSH Access** → **Manage SSH Keys**.
2. Klik **"Generate a New Key"** (jika belum punya):
   - Key name: `devin-deploy` (bebas)
   - Password: kosongkan atau isi sesuai preferensi
   - Key Type: RSA, Size: 2048
3. Klik **"Manage"** pada key yang baru dibuat → **Authorize**.
4. Klik **"View / Download"** pada key, **download Private Key** ke laptop Anda.
5. Connect dari laptop:
   ```bash
   chmod 600 ~/Downloads/devin-deploy
   ssh -i ~/Downloads/devin-deploy -p 22 cpaneluser@server.rumahweb.net
   ```
   Ganti `cpaneluser` dengan username cPanel Anda dan `server.rumahweb.net` dengan hostname server Anda (lihat di sidebar cPanel atau email aktivasi). Port SSH Rumahweb biasanya **22** atau **2222** — cek di "SSH Access".

Alternatif: gunakan menu **Terminal** di cPanel langsung di browser kalau tersedia.

---

## Langkah 3 — Clone Kode dari GitHub via SSH

Di terminal SSH (sudah masuk ke server):

```bash
cd ~
git clone https://github.com/sekawan26/school-website.git mam2-web
cd mam2-web
```

Jika repo private, pakai HTTPS dengan personal access token atau SSH key GitHub.

---

## Langkah 4 — Buat Node.js App di cPanel

Di cPanel **sebelum** install dependencies (penting!), buat aplikasi Node.js dulu supaya `npm` & `node` aktif di shell.

1. Buka **Setup Node.js App** → tab **CREATE APPLICATION**.
2. Isi:
   - **Node.js version**: `22.22.0`
   - **Application mode**: `Production`
   - **Application root**: `mam2-web` (sesuai folder hasil git clone)
   - **Application URL**: pilih domain `mam2banjaranyar.sch.id` (atau subdomain testing). **Kosongkan path** kalau mau di root domain.
   - **Application startup file**: `server.js`
3. Scroll ke **Environment variables**, klik **+ ADD VARIABLE** lalu tambahkan satu per satu:
   - `NODE_ENV` = `production`
   - `DATABASE_URL` = `mysql://cpaneluser_mam2admin:PASSWORD@localhost:3306/cpaneluser_mam2web`
     (URL-encode password kalau ada karakter spesial seperti `@`, `:`, `/`, `#` — gunakan https://www.urlencoder.org/)
   - `SESSION_SECRET` = string acak min 32 karakter. Generate di laptop:
     ```bash
     openssl rand -base64 48
     ```
4. Klik **CREATE**. cPanel akan menyiapkan virtualenv Node + folder `~/nodevenv/mam2-web/22/`.
5. Setelah ter-create, di halaman aplikasi klik **"Stop App"** dulu — kita install dependency dulu.

---

## Langkah 5 — Install Dependencies + Build di Server

cPanel memberi script aktivasi virtualenv. Di SSH:

```bash
# Aktifkan environment Node 22 milik aplikasi
source ~/nodevenv/mam2-web/22/bin/activate
cd ~/mam2-web

# Install dependencies (production-only akan menghemat memory)
npm install --omit=dev || npm install

# Generate Prisma Client
npx prisma generate

# Build Next.js
npm run build
```

> **Kalau `npm run build` kena out-of-memory** (paket Rumahweb shared dengan RAM kecil): build di laptop dulu, lalu upload folder `.next/` ke server lewat SCP / File Manager. Lihat bagian "Build di Laptop" di bawah.

---

## Langkah 6 — Sinkronkan Schema MySQL + Seed

Masih di SSH dengan virtualenv aktif:

```bash
cd ~/mam2-web
# Sinkronkan schema ke MySQL (membuat semua tabel)
npx prisma db push

# Isi data awal (admin user + profil + program + dummy data)
npm run db:seed
```

Output yang diharapkan:
```
Seed selesai.
Login admin: admin@mam2banjaranyar.sch.id / admin123
```

---

## Langkah 7 — Start Aplikasi

Kembali ke cPanel **Setup Node.js App**:

1. Buka aplikasi `mam2-web`.
2. Klik **"Start App"** (atau **"Restart"**).
3. Buka domain `https://mam2banjaranyar.sch.id` di browser → seharusnya muncul Beranda.
4. Login admin di `https://mam2banjaranyar.sch.id/admin/login` dengan kredensial default.

> SSL/HTTPS biasanya otomatis di-provision Rumahweb via AutoSSL (Let's Encrypt). Cek di cPanel **SSL/TLS Status** kalau belum aktif → klik **"Run AutoSSL"**.

---

## Langkah 8 — Wajib Setelah Live

1. **Ganti password admin default** lewat `/admin/profil` (kalau sudah ada UI ganti password) atau langsung di phpMyAdmin:
   ```sql
   -- generate hash di laptop:
   -- node -e "require('bcryptjs').hash('PASSWORD_BARU', 10).then(console.log)"
   UPDATE User SET passwordHash = '$2a$10$....' WHERE email = 'admin@mam2banjaranyar.sch.id';
   ```
2. **Update Profil Sekolah** lewat `/admin/profil` — sesuaikan alamat, telp, sosmed asli.
3. **Backup database** rutin via **phpMyAdmin → Export** (mingguan) atau dengan cron job + `mysqldump`.
4. **Pantau log error** di cPanel → **Errors** atau lewat aplikasi Node.js → "Show Log".

---

## Update Versi Selanjutnya

Setiap kali ada perubahan kode di GitHub:

```bash
ssh -i ~/Downloads/devin-deploy cpaneluser@server.rumahweb.net
source ~/nodevenv/mam2-web/22/bin/activate
cd ~/mam2-web
git pull
npm install --omit=dev
npx prisma generate
npx prisma db push           # hanya jika ada perubahan schema
npm run build
# kembali ke cPanel → Restart App
```

---

## Build di Laptop (Fallback kalau RAM Server Kurang)

Di laptop:

```bash
cd /path/to/local/clone
npm install
DATABASE_URL="..." npx prisma generate
npm run build

# zip hasil build
tar czf next-build.tgz .next public node_modules/.prisma
```

Upload `next-build.tgz` ke server lewat SCP / File Manager, lalu di server:

```bash
cd ~/mam2-web
tar xzf ~/next-build.tgz
# kembali ke cPanel → Restart App
```

---

## Troubleshooting

| Gejala | Kemungkinan Penyebab | Solusi |
|---|---|---|
| Halaman 503 / "Application failed to start" | server.js error / port conflict | Cek log di cPanel Node.js App → "Show Log" |
| `PrismaClientInitializationError: Can't reach database server` | DATABASE_URL salah / DB belum dibuat | Verify env vars + coba `mysql -u USER -p DB` di SSH |
| `Module not found: '@prisma/client'` | `npx prisma generate` belum jalan | Jalankan `npx prisma generate` lalu Restart App |
| Halaman publik OK tapi `/admin/login` gagal | `SESSION_SECRET` < 32 char atau tidak ter-set | Pastikan env var SESSION_SECRET ≥ 32 char, Restart App |
| Out of memory saat `npm run build` | RAM server kecil | Build di laptop & upload `.next/` |
| Domain belum mengarah ke hosting | DNS belum propagate | Cek `nslookup mam2banjaranyar.sch.id` — minimal A record ke IP server |

---

## Checklist Akhir

- [ ] Database MySQL & user dibuat dengan ALL PRIVILEGES
- [ ] Node.js App terdaftar dengan version 22.22.0 + startup `server.js`
- [ ] Environment vars: `NODE_ENV`, `DATABASE_URL`, `SESSION_SECRET` sudah di-set
- [ ] `npx prisma db push` sukses (tabel ter-create)
- [ ] `npm run db:seed` sukses (admin user dibuat)
- [ ] App di-Start, Beranda terbuka di `https://mam2banjaranyar.sch.id`
- [ ] Login admin OK
- [ ] **Password default sudah diganti**
- [ ] HTTPS aktif (AutoSSL)
- [ ] Profil sekolah di `/admin/profil` di-update dengan info asli
- [ ] Backup MySQL terjadwal
