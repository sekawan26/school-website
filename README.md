# MTsM 1 Banjaranyar – Website Sekolah

Website resmi dan admin dashboard untuk **MTsM 1 Banjaranyar** (Madrasah Tsanawiyah Muhammadiyah 1 Banjaranyar). Dibangun dengan Next.js 16, TypeScript, Tailwind CSS, dan Prisma + SQLite.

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
- **Database**: SQLite (cocok untuk dev & deploy ringan; bisa diganti Postgres)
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
├── migrations/
└── seed.ts
```

## Menjalankan Lokal

```bash
# 1. Install dependencies
npm install

# 2. Setup .env
cp .env.example .env
# atau pastikan file .env memuat:
#   DATABASE_URL="file:./dev.db"
#   SESSION_SECRET="your-long-random-secret"

# 3. Migrasi & seed database
npm run db:migrate
npm run db:seed

# 4. Jalankan server dev
npm run dev
```

Buka http://localhost:3000

### Login Admin Default

Setelah seeding, gunakan kredensial berikut di halaman `/admin/login`:

| Email                              | Password   |
| ---------------------------------- | ---------- |
| `admin@mtsm1banjaranyar.sch.id`    | `admin123` |

**Wajib diganti di production.** Update password admin lewat database (Prisma Studio: `npx prisma studio`) atau jalankan ulang seed dengan perubahan.

## Skrip NPM

| Skrip               | Deskripsi                                |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Jalankan server dev (Turbopack)          |
| `npm run build`     | Build produksi                           |
| `npm run start`     | Jalankan build hasil produksi            |
| `npm run lint`      | Jalankan ESLint                          |
| `npm run db:migrate`| Buat & terapkan migrasi Prisma           |
| `npm run db:seed`   | Isi database dengan data contoh          |
| `npm run db:reset`  | Reset database (hapus & re-migrate)      |

## Deployment

Aplikasi siap dideploy ke Vercel. Variabel environment yang dibutuhkan:

- `DATABASE_URL` — string koneksi database (SQLite/Postgres)
- `SESSION_SECRET` — secret minimal 32 karakter untuk JWT

Untuk produksi, disarankan menggunakan PostgreSQL (Vercel Postgres / Neon / Supabase) dan ubah `provider` di `prisma/schema.prisma` menjadi `postgresql`.

## Lisensi

© MTsM 1 Banjaranyar. Hak Cipta Dilindungi.
