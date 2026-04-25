import Link from "next/link";

type Props = {
  schoolName: string;
  address: string;
  phone: string;
  email: string;
  facebookUrl?: string | null;
  instagramUrl?: string | null;
  youtubeUrl?: string | null;
};

export function PublicFooter(props: Props) {
  return (
    <footer className="mt-auto bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-full bg-green-600 text-white grid place-items-center font-bold">
              M
            </div>
            <div className="font-bold text-white">{props.schoolName}</div>
          </div>
          <p className="text-sm text-slate-400">
            Madrasah Tsanawiyah Muhammadiyah berkomitmen mencetak generasi
            berakhlak mulia, berprestasi, dan berwawasan global.
          </p>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Tautan</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/profil" className="hover:text-white">Profil Sekolah</Link></li>
            <li><Link href="/program" className="hover:text-white">Program Unggulan</Link></li>
            <li><Link href="/berita" className="hover:text-white">Berita Terbaru</Link></li>
            <li><Link href="/ppdb" className="hover:text-white">PPDB Online</Link></li>
            <li><Link href="/kontak" className="hover:text-white">Kontak</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-4">Kontak</h3>
          <ul className="space-y-2 text-sm">
            <li>{props.address}</li>
            <li>Telp: {props.phone}</li>
            <li>Email: {props.email}</li>
          </ul>
          <div className="flex gap-3 mt-4">
            {props.facebookUrl && (
              <a href={props.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white" aria-label="Facebook">FB</a>
            )}
            {props.instagramUrl && (
              <a href={props.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white" aria-label="Instagram">IG</a>
            )}
            {props.youtubeUrl && (
              <a href={props.youtubeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white" aria-label="YouTube">YT</a>
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-sm text-slate-500 text-center">
          © {new Date().getFullYear()} {props.schoolName}. Hak Cipta Dilindungi.
        </div>
      </div>
    </footer>
  );
}
