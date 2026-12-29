import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rumah WiFi | Pilihan Internet Rumah dan Bisnis",
  description:
    "Temukan berbagai pilihan provider internet rumah dan bisnis di Indonesia. Cari layanan berdasarkan wilayah dan hubungi sales yang sesuai.",
  applicationName: "Rumah WiFi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
