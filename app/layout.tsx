import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nyingkat – Memperpendek LINK & URL Website Secara Instan",
  description:
    "Nyingkat adalah platform untuk mempersingkat link atau URL halaman website dengan mudah, cepat, dan gratis.",
  metadataBase: new URL("https://nyi.my.id"),

  openGraph: {
    title: "Nyingkat – Memperpendek URL Website dengan Mudah",
    description:
      "Gunakan Nyingkat untuk membuat link yang pendek dan mudah dibagikan. Cocok untuk media sosial, presentasi, dan lainnya.",
    url: "https://nyi.my.id",
    siteName: "Nyingkat",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Nyingkat - Shorten your links",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nyingkat – Website untuk Memperpendek LINK",
    description:
      "Cukup masukkan URL panjangmu, dan dapatkan link pendek siap pakai.",
    images: ["/og.png"],
    creator: "@koreoxy",
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
