import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  await prisma.user.upsert({
    where: { email: "admin@mam2banjaranyar.sch.id" },
    update: {},
    create: {
      email: "admin@mam2banjaranyar.sch.id",
      name: "Administrator",
      passwordHash: await bcrypt.hash("admin123", 10),
      role: "admin",
    },
  });

  await prisma.schoolProfile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: "MAM 2 Banjaranyar",
      tagline: "Berakhlak Mulia, Berprestasi, dan Berwawasan Global",
      vision:
        "Terwujudnya generasi muslim yang berakhlak mulia, cerdas, terampil, dan kompetitif di era global.",
      mission:
        "1. Menyelenggarakan pendidikan Islam yang berkualitas.\n2. Membentuk karakter siswa yang religius dan berakhlak mulia.\n3. Mengembangkan potensi akademik dan non-akademik siswa.\n4. Menjalin kerjasama dengan masyarakat dan stakeholder pendidikan.",
      history:
        "MAM 2 Banjaranyar (Madrasah Aliyah Muhammadiyah 2 Banjaranyar) berdiri sebagai lembaga pendidikan Islam tingkat menengah atas yang memadukan kurikulum nasional dengan pendidikan agama Islam. Madrasah ini berkomitmen untuk mencetak generasi yang unggul dalam ilmu pengetahuan dan teguh dalam keimanan.",
      address: "Jl. Raya Banjaranyar, Kecamatan Banjaranyar",
      phone: "(0265) 123-4567",
      email: "info@mam2banjaranyar.sch.id",
      facebookUrl: "https://facebook.com/mam2banjaranyar",
      instagramUrl: "https://instagram.com/mam2banjaranyar",
      youtubeUrl: "https://youtube.com/@mam2banjaranyar",
    },
  });

  const programs = [
    {
      name: "Tahfidz Al-Qur'an",
      slug: "tahfidz",
      description:
        "Program unggulan menghafal Al-Qur'an dengan target hafalan minimal 5 juz selama 3 tahun pendidikan di jenjang Aliyah.",
      icon: "BookOpen",
      order: 1,
    },
    {
      name: "Sains & Teknologi",
      slug: "sains-teknologi",
      description:
        "Pengembangan kompetensi sains, matematika, dan literasi teknologi melalui laboratorium dan ekstrakurikuler untuk siswa peminatan MIPA.",
      icon: "FlaskConical",
      order: 2,
    },
    {
      name: "Bahasa Asing",
      slug: "bahasa-asing",
      description:
        "Pembelajaran Bahasa Arab dan Bahasa Inggris intensif untuk komunikasi global dan studi keagamaan lanjut.",
      icon: "Languages",
      order: 3,
    },
    {
      name: "Seni & Budaya",
      slug: "seni-budaya",
      description:
        "Mengembangkan bakat seni Islami, kaligrafi, hadrah, dan kebudayaan lokal sebagai wadah ekspresi siswa.",
      icon: "Palette",
      order: 4,
    },
  ];
  for (const p of programs) {
    await prisma.program.upsert({ where: { slug: p.slug }, update: {}, create: p });
  }

  const teachers = [
    { nip: "T-001", name: "Drs. H. Ahmad Fauzi, M.Pd.", position: "Kepala Madrasah", subject: "Bahasa Arab", order: 1 },
    { nip: "T-002", name: "Siti Aminah, S.Pd.", position: "Wakil Kepala Bid. Kurikulum", subject: "Matematika", order: 2 },
    { nip: "T-003", name: "Muhammad Yusuf, S.Pd.I.", position: "Guru", subject: "Al-Qur'an Hadits", order: 3 },
    { nip: "T-004", name: "Fatimah Zahra, S.Pd.", position: "Guru", subject: "Bahasa Inggris", order: 4 },
    { nip: "T-005", name: "Abdul Rahman, S.Pd.", position: "Guru", subject: "Fisika", order: 5 },
    { nip: "T-006", name: "Khadijah, S.Pd.", position: "Guru", subject: "Sosiologi", order: 6 },
  ];
  for (const t of teachers) {
    await prisma.teacher.upsert({ where: { nip: t.nip }, update: {}, create: t });
  }

  const staff = [
    { nip: "S-001", name: "Hasan Basri", position: "Kepala Tata Usaha", order: 1 },
    { nip: "S-002", name: "Maryam", position: "Bendahara", order: 2 },
    { nip: "S-003", name: "Umar Said", position: "Pustakawan", order: 3 },
    { nip: "S-004", name: "Aisyah Putri", position: "Staf Tata Usaha", order: 4 },
  ];
  for (const s of staff) {
    await prisma.staff.upsert({ where: { nip: s.nip }, update: {}, create: s });
  }

  const subjects = [
    { code: "QH", name: "Al-Qur'an Hadits", grade: "X-XII", teacherName: "Muhammad Yusuf, S.Pd.I." },
    { code: "AKD", name: "Akidah Akhlak", grade: "X-XII", teacherName: "Drs. H. Ahmad Fauzi, M.Pd." },
    { code: "FIQ", name: "Fiqih", grade: "X-XII", teacherName: "Drs. H. Ahmad Fauzi, M.Pd." },
    { code: "SKI", name: "Sejarah Kebudayaan Islam", grade: "X-XII", teacherName: "Muhammad Yusuf, S.Pd.I." },
    { code: "BAR", name: "Bahasa Arab", grade: "X-XII", teacherName: "Drs. H. Ahmad Fauzi, M.Pd." },
    { code: "MAT", name: "Matematika", grade: "X-XII", teacherName: "Siti Aminah, S.Pd." },
    { code: "FIS", name: "Fisika", grade: "X-XII (MIPA)", teacherName: "Abdul Rahman, S.Pd." },
    { code: "KIM", name: "Kimia", grade: "X-XII (MIPA)" },
    { code: "BIO", name: "Biologi", grade: "X-XII (MIPA)" },
    { code: "EKO", name: "Ekonomi", grade: "X-XII (IPS)" },
    { code: "GEO", name: "Geografi", grade: "X-XII (IPS)" },
    { code: "SOS", name: "Sosiologi", grade: "X-XII (IPS)", teacherName: "Khadijah, S.Pd." },
    { code: "BIN", name: "Bahasa Indonesia", grade: "X-XII" },
    { code: "BIG", name: "Bahasa Inggris", grade: "X-XII", teacherName: "Fatimah Zahra, S.Pd." },
    { code: "PKN", name: "Pendidikan Kewarganegaraan", grade: "X-XII" },
    { code: "PJK", name: "Penjaskes", grade: "X-XII" },
    { code: "SBK", name: "Seni Budaya", grade: "X-XII" },
    { code: "INF", name: "Informatika", grade: "X-XII" },
  ];
  for (const s of subjects) {
    await prisma.subject.upsert({ where: { code: s.code }, update: {}, create: s });
  }

  const students = [
    { nis: "23001", name: "Ahmad Zaki", gender: "L", className: "X-MIPA", parentName: "Bapak Zainal" },
    { nis: "23002", name: "Aisyah Nur", gender: "P", className: "X-MIPA", parentName: "Bapak Nurdin" },
    { nis: "23003", name: "Bilal Ramadhan", gender: "L", className: "X-IPS", parentName: "Bapak Ramadhan" },
    { nis: "22001", name: "Fatima Hasna", gender: "P", className: "XI-MIPA", parentName: "Bapak Hasan" },
    { nis: "22002", name: "Hamzah Yusuf", gender: "L", className: "XI-IPS", parentName: "Bapak Yusuf" },
    { nis: "21001", name: "Khadijah Salma", gender: "P", className: "XII-MIPA", parentName: "Bapak Salim" },
    { nis: "21002", name: "Umar Faruq", gender: "L", className: "XII-IPS", parentName: "Bapak Faruq" },
  ];
  for (const s of students) {
    await prisma.student.upsert({ where: { nis: s.nis }, update: {}, create: s });
  }

  const news = [
    {
      title: "Penerimaan Peserta Didik Baru Tahun Ajaran 2025/2026 Resmi Dibuka",
      slug: "ppdb-2025-2026-dibuka",
      excerpt:
        "MAM 2 Banjaranyar membuka pendaftaran siswa baru untuk tahun ajaran 2025/2026 dengan kuota terbatas.",
      content:
        "MAM 2 Banjaranyar dengan resmi membuka pendaftaran Penerimaan Peserta Didik Baru (PPDB) untuk tahun ajaran 2025/2026. Pendaftaran dapat dilakukan secara online melalui website ini pada menu PPDB.\n\nKuota terbatas, pendaftaran dilakukan secara berjenjang. Calon peserta didik diharapkan menyiapkan dokumen-dokumen yang diperlukan.",
    },
    {
      title: "Prestasi Gemilang di Olimpiade Sains Madrasah Tingkat Kabupaten",
      slug: "prestasi-osn-2025",
      excerpt:
        "Tim olimpiade sains madrasah meraih juara umum dalam ajang OSN tingkat kabupaten tahun ini.",
      content:
        "Alhamdulillah, kontingen MAM 2 Banjaranyar berhasil meraih beberapa medali emas dan perak di ajang Olimpiade Sains Madrasah (OSN) tingkat kabupaten. Prestasi ini adalah hasil kerja keras siswa, guru pembimbing, dan dukungan orang tua.",
    },
    {
      title: "Pelaksanaan Kegiatan Pesantren Ramadhan 1446 H",
      slug: "pesantren-ramadhan-1446",
      excerpt:
        "Madrasah menggelar pesantren Ramadhan untuk meningkatkan pemahaman keagamaan siswa.",
      content:
        "Selama bulan suci Ramadhan, madrasah mengadakan kegiatan pesantren Ramadhan yang diikuti seluruh siswa. Kegiatan meliputi tadarus Al-Qur'an, kajian fikih, kultum, dan buka puasa bersama.",
    },
  ];
  for (const n of news) {
    await prisma.news.upsert({ where: { slug: n.slug }, update: {}, create: n });
  }

  const gallery = [
    { title: "Upacara Bendera Hari Senin", imageUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800", caption: "Kegiatan upacara setiap Senin" },
    { title: "Praktikum Laboratorium IPA", imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800", caption: "Siswa kelas XII MIPA melakukan praktikum" },
    { title: "Lomba Tahfidz Antar Kelas", imageUrl: "https://images.unsplash.com/photo-1564769625392-651b2c1cc7e3?w=800", caption: "Lomba hafalan Al-Qur'an" },
    { title: "Kegiatan Ekstrakurikuler Pramuka", imageUrl: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800", caption: "Pramuka setiap Sabtu" },
    { title: "Perpustakaan Madrasah", imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800", caption: "Suasana perpustakaan" },
    { title: "Wisuda Tahfidz", imageUrl: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=800", caption: "Acara wisuda tahfidz tahunan" },
  ];
  for (const g of gallery) {
    const existing = await prisma.galleryItem.findFirst({ where: { title: g.title } });
    if (!existing) await prisma.galleryItem.create({ data: g });
  }

  console.log("Seed selesai.");
  console.log("Login admin: admin@mam2banjaranyar.sch.id / admin123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
