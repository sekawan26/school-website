# MAM 2 Banjaranyar – Website Sekolah

Website resmi dan admin dashboard untuk **MAM 2 Banjaranyar** (Madrasah Aliyah Muhammadiyah 2 Banjaranyar). Dibangun dengan Next.js 16, TypeScript, Tailwind CSS, dan Prisma + MySQL.

## Fitur

### Halaman Publik
- **Beranda** dengan hero, statistik, program unggulan, berita terbaru, dan CTA PPDB
- **Profil Sekolah** (sejarah, visi, misi, kontak)
- **Program Unggulan**
- **Guru & Karyawan**
- **Berita & Pengumuman** (list + detail)
- **Galeri** foto kegiatan
- **PPDB Online** dengan formulir pendaftaran dan nomor registrasi otomatis
- **Kontak** dengan formulir pesan

### Admin Dashboard (`/admin`)
Login terproteksi dengan session JWT (cookie `httpOnly`). Setelah login, admin dapat mengelola:

- **Dashboard** dengan statistik real-time
- **Berita** — CRUD lengkap, draft/terbit
- **Program** — CRUD program unggulan
- **Guru** — data tenaga pendidik
- **Karyawan** — data tenaga kependidikan
- **Siswa** — data siswa per kelas
- **Mata Pelajaran** — daftar mapel dan pengampu
- **Galeri** — foto kegiatan
- **PPDB** — kelola pendaftar dengan ubah status (Menunggu / Diterima / Ditolak)
- **Pesan Masuk** — pesan dari form kontak (read/unread, hapus)
- **Profil Sekolah** — atur identitas sekolah (visi, misi, kontak, sosmed)

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router) + Turbopack
- **Bahasa**: TypeScript
- **Styling**: Tailwind CSS v4
- **ORM**: Prisma 6
- **Database**: MySQL / MariaDB (cocok untuk shared hosting cPanel)
- **Auth**: JWT (jose) + bcrypt + cookie session
- **Validasi**: Zod
- **Mutasi**: React Server Actions

## Struktur

```
src/
├── app/
│   ├── (public)/         # Layout & halaman publik
│   │   ├── page.tsx      # Beranda
│   │   ├── profil/
│   │   ├── program/
│   │   ├── guru-karyawan/
│   │   ├── berita/[slug]/
│   │   ├── galeri/
│   │   ├── ppdb/
│   │   └── kontak/
│   ├── admin/            # Admin dashboard (autentikasi wajib)
│   │   ├── login/
│   │   ├── berita/, program/, guru/, karyawan/
│   │   ├── siswa/, mata-pelajaran/, galeri/
│   │   ├── ppdb/, pesan/, profil/
│   │   └── logout/
│   └── layout.tsx
├── components/           # Komponen UI dipakai bersama
├── lib/                  # prisma client, auth, utils
└── proxy.ts              # Next.js proxy (header injection)
prisma/
├── schema.prisma
└── seed.ts
```

## Menjalankan Lokal

Prasyarat: Node.js ≥ 20.18 (ideal 22), MySQL/MariaDB lokal (atau Docker).

```bash
# 1. Install dependencies
npm install

# 2. Buat database lokal
mysql -uroot -p -e "CREATE DATABASE mam2_web CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 3. Setup .env
cp .env.example .env
# edit DATABASE_URL & SESSION_SECRET sesuai lokal

# 4. Sinkronkan schema & seed database
npx prisma db push
npm run db:seed

# 5. Jalankan server dev
npm run dev
```

Buka http://localhost:3000

### Login Admin Default

Setelah seeding, gunakan kredensial berikut di halaman `/admin/login`:

| Email                              | Password   |
| ---------------------------------- | ---------- |
| `admin@mam2banjaranyar.sch.id`     | `admin123` |

**Wajib diganti di production.** Update password admin lewat database (Prisma Studio: `npx prisma studio`) atau jalankan ulang seed dengan perubahan.

## Skrip NPM

| Skrip               | Deskripsi                                |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Jalankan server dev (Turbopack)          |
| `npm run build`     | Build produksi                           |
| `npm run start`     | Jalankan build hasil produksi            |
| `npm run lint`      | Jalankan ESLint                          |
| `npm run db:push`   | Sinkronkan schema Prisma ke database     |
| `npm run db:seed`   | Isi database dengan data contoh          |

## Deployment

Lihat **[DEPLOY-RUMAHWEB.md](./DEPLOY-RUMAHWEB.md)** untuk panduan deploy step-by-step ke shared hosting cPanel Rumahweb (Node.js Selector + MySQL).

Variabel environment yang dibutuhkan di production:

- `DATABASE_URL` — string koneksi MySQL: `mysql://USER:PASSWORD@HOST:3306/DBNAME`
- `SESSION_SECRET` — secret minimal 32 karakter untuk JWT (gunakan `openssl rand -base64 48`)

## Lisensi

© MAM 2 Banjaranyar. Hak Cipta Dilindungi.
