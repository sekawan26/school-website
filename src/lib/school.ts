import { prisma } from "./prisma";

export const DEFAULT_SCHOOL_NAME = "MTsM 1 Banjaranyar";

export async function getSchoolProfile() {
  let profile = await prisma.schoolProfile.findUnique({ where: { id: 1 } });
  if (!profile) {
    profile = await prisma.schoolProfile.create({
      data: {
        id: 1,
        name: DEFAULT_SCHOOL_NAME,
        tagline: "Berakhlak Mulia, Berprestasi, dan Berwawasan Global",
        vision:
          "Terwujudnya generasi muslim yang berakhlak mulia, cerdas, terampil, dan kompetitif di era global.",
        mission:
          "1. Menyelenggarakan pendidikan Islam yang berkualitas.\n2. Membentuk karakter siswa yang religius dan berakhlak mulia.\n3. Mengembangkan potensi akademik dan non-akademik siswa.\n4. Menjalin kerjasama dengan masyarakat dan stakeholder pendidikan.",
        history:
          "MTsM 1 Banjaranyar adalah Madrasah Tsanawiyah Muhammadiyah yang berlokasi di Banjaranyar. Madrasah ini berdiri untuk memberikan pendidikan Islam berkualitas yang memadukan ilmu pengetahuan umum dan ilmu agama.",
        address: "Jl. Raya Banjaranyar, Kecamatan Banjaranyar",
        phone: "(021) 1234-5678",
        email: "info@mtsm1banjaranyar.sch.id",
      },
    });
  }
  return profile;
}
