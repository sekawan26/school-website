import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MTsM 1 Banjaranyar",
    template: "%s | MTsM 1 Banjaranyar",
  },
  description:
    "Website resmi MTsM 1 Banjaranyar — Madrasah Tsanawiyah Muhammadiyah yang berkomitmen mencetak generasi berakhlak mulia, berprestasi, dan berwawasan global.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
