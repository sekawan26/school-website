import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { getSchoolProfile } from "@/lib/school";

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
