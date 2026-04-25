"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/berita", label: "Berita" },
  { href: "/admin/program", label: "Program" },
  { href: "/admin/guru", label: "Guru" },
  { href: "/admin/karyawan", label: "Karyawan" },
  { href: "/admin/siswa", label: "Siswa" },
  { href: "/admin/mata-pelajaran", label: "Mata Pelajaran" },
  { href: "/admin/galeri", label: "Galeri" },
  { href: "/admin/ppdb", label: "PPDB" },
  { href: "/admin/pesan", label: "Pesan Masuk" },
  { href: "/admin/profil", label: "Profil Sekolah" },
];

export function AdminSidebar({
  userName,
  userEmail,
}: {
  userName: string;
  userEmail: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="lg:hidden sticky top-0 z-30 bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
        <div className="font-semibold">Admin Panel</div>
        <button
          onClick={() => setOpen(true)}
          className="p-1"
          aria-label="Open menu"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      {open && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setOpen(false)} />
      )}

      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-slate-900 text-slate-200 z-50 flex flex-col transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-5 py-5 border-b border-slate-800">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-green-600 text-white grid place-items-center font-bold">M</div>
            <div className="leading-tight">
              <div className="font-bold text-white text-sm">MTsM 1 Banjaranyar</div>
              <div className="text-xs text-slate-400">Admin Panel</div>
            </div>
          </Link>
        </div>
        <nav className="flex-1 overflow-y-auto py-3 text-sm">
          {NAV.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-5 py-2 ${
                  active
                    ? "bg-slate-800 text-white border-l-4 border-green-500"
                    : "text-slate-300 hover:bg-slate-800/60"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-slate-800 p-4">
          <div className="text-sm font-semibold text-white">{userName}</div>
          <div className="text-xs text-slate-400 truncate">{userEmail}</div>
          <form action="/admin/logout" method="POST" className="mt-3">
            <button
              type="submit"
              className="w-full text-left text-sm text-red-300 hover:text-red-200"
            >
              ↪ Keluar
            </button>
          </form>
          <Link
            href="/"
            target="_blank"
            className="block mt-2 text-xs text-slate-400 hover:text-white"
          >
            ↗ Lihat website
          </Link>
        </div>
      </aside>
    </>
  );
}
