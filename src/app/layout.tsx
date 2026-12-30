import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://dwils-1.github.io/rumah-wifi";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rumah WiFi | Pilihan Internet Rumah Indonesia",
    template: "%s | Rumah WiFi",
  },
  description:
    "Cari pilihan internet rumah dari IndiHome, MyRepublic, Biznet, CBN, HiFi, dan XL HOME berdasarkan kota atau kabupaten. Tanyakan ketersediaan layanan melalui sales.",
  applicationName: "Rumah WiFi",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Rumah WiFi",
    title: "Rumah WiFi | Pilihan Internet Rumah Indonesia",
    description:
      "Temukan pilihan provider internet rumah berdasarkan wilayah Anda.",
  },
  twitter: {
    card: "summary",
    title: "Rumah WiFi | Pilihan Internet Rumah Indonesia",
    description:
      "Cari pilihan provider internet rumah berdasarkan kota dan kabupaten.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Rumah WiFi",
    url: siteUrl,
    description:
      "Portal informasi dan pencarian pilihan layanan internet rumah dari berbagai penyedia.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+62-819-0899-9242",
      contactType: "customer service",
      availableLanguage: "Indonesian",
    },
  };

  return (
    <html lang="id">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        {children}
      </body>
    </html>
  );
}
