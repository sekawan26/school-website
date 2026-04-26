import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { getSchoolProfile } from "@/lib/school";

// Konten halaman publik diambil dari database (CMS), jadi render dinamis
// supaya konten selalu up-to-date dan build tidak butuh akses DB.
export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await getSchoolProfile();
  return (
    <>
      <PublicHeader schoolName={profile.name} />
      <main className="flex-1">{children}</main>
      <PublicFooter
        schoolName={profile.name}
        address={profile.address}
        phone={profile.phone}
        email={profile.email}
        facebookUrl={profile.facebookUrl}
        instagramUrl={profile.instagramUrl}
        youtubeUrl={profile.youtubeUrl}
      />
    </>
  );
}
