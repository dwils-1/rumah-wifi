import type { Metadata } from "next";
import Link from "next/link";
import wilayahData from "../../../../data/wilayah-indonesia.json";

type Wilayah = {
  id: string;
  name: string;
  province_id: string;
  province: string;
};

const semuaWilayah = wilayahData as Wilayah[];
const siteUrl = "https://dwils-1.github.io/rumah-wifi";
const whatsapp = "https://wa.me/6281908999242";

function slugify(value: string) {
  const match = value.match(
    /^(Kabupaten Administrasi|Kabupaten|Kota Administrasi|Kota)\s+/i,
  );

  const prefix = match
    ? match[1].toLowerCase().replace(/\s+/g, "-")
    : "";

  const nama = value
    .replace(/^(Kabupaten Administrasi|Kabupaten|Kota Administrasi|Kota)\s+/i, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return [prefix, nama].filter(Boolean).join("-");
}

function namaSingkat(value: string) {
  return value.replace(
    /^(Kabupaten Administrasi|Kabupaten|Kota Administrasi|Kota)\s+/i,
    "",
  );
}

function cariWilayah(provinsiSlug: string, wilayahSlug: string) {
  return semuaWilayah.find(
    (item) =>
      slugify(item.province) === provinsiSlug &&
      slugify(item.name) === wilayahSlug,
  );
}

export function generateStaticParams() {
  return semuaWilayah
    .filter((item) => item.province === "Jawa Tengah")
    .map((item) => ({
      provinsi: slugify(item.province),
      wilayah: slugify(item.name),
    }));
}

type Props = {
  params: Promise<{
    provinsi: string;
    wilayah: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { provinsi, wilayah } = await params;
  const data = cariWilayah(provinsi, wilayah);

  if (!data) {
    return {
      title: "Wilayah tidak ditemukan",
      robots: { index: false, follow: true },
    };
  }

  const nama = namaSingkat(data.name);
  const title = `Pilihan Internet Rumah di ${nama}, ${data.province}`;
  const description =
    `Cari pilihan provider internet rumah di ${nama}, ${data.province}. ` +
    "Bandingkan pilihan IndiHome, MyRepublic, Biznet, CBN, HiFi, dan XL HOME. " +
    "Konfirmasi cakupan jaringan berdasarkan alamat pemasangan.";

  const canonical = `/internet/${provinsi}/${wilayah}/`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: `${siteUrl}${canonical}`,
      siteName: "Rumah WiFi",
      locale: "id_ID",
      type: "website",
    },
  };
}

export default async function HalamanWilayah({ params }: Props) {
  const { provinsi, wilayah } = await params;
  const data = cariWilayah(provinsi, wilayah);

  if (!data) {
    return (
      <main className="catalog-page">
        <section className="catalog-container">
          <h1>Wilayah tidak ditemukan</h1>
          <p>Silakan kembali ke halaman utama untuk mencari wilayah.</p>
          <Link href="/">Kembali ke Rumah WiFi</Link>
        </section>
      </main>
    );
  }

  const nama = namaSingkat(data.name);
  const buatPesan = (provider: string) =>
    encodeURIComponent(
      `Halo, saya ingin bertanya paket ${provider} untuk wilayah ${data.name}, ${data.province}. Mohon bantu cek ketersediaan jaringan berdasarkan alamat saya.`,
    );

  const providers = [
    "IndiHome",
    "MyRepublic",
    "Biznet",
    "CBN",
    "HiFi",
    "XL HOME",
  ];

  const url = `${siteUrl}/internet/${provinsi}/${wilayah}/`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Pilihan Internet Rumah di ${nama}, ${data.province}`,
    description: `Informasi pilihan provider internet rumah untuk wilayah ${nama}, ${data.province}.`,
    url,
    inLanguage: "id-ID",
    isPartOf: {
      "@type": "WebSite",
      name: "Rumah WiFi",
      url: siteUrl,
    },
    about: {
      "@type": "AdministrativeArea",
      name: data.name,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: data.province,
      },
    },
  };

  return (
    <main className="catalog-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <header className="catalog-header">
        <Link href="/" className="catalog-brand">
          <span className="catalog-logo wifi-brand">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path d="M5 17.5C16 7.5 32 7.5 43 17.5" />
              <path d="M11 24C18.5 17.5 29.5 17.5 37 24" />
              <path d="M17 30C21 26.5 27 26.5 31 30" />
              <circle cx="24" cy="36" r="2.8" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <span>
            <strong>RUMAH</strong>
            <small>WiFi</small>
          </span>
        </Link>
        <Link href="/#cari-sales" className="catalog-back">
          Cari wilayah lain
        </Link>
      </header>

      <section className="catalog-container">
        <div className="catalog-eyebrow">INFORMASI INTERNET BERDASARKAN WILAYAH</div>

        <h1>Pilihan Internet Rumah di {nama}</h1>

        <p className="catalog-intro">
          Sedang mencari layanan internet rumah di {nama}, {data.province}?
          Rumah WiFi membantu Anda mengenali pilihan penyedia layanan internet
          dan menghubungi sales untuk menanyakan paket yang sesuai kebutuhan.
        </p>

        <div className="catalog-location">
          <span>Wilayah pencarian</span>
          <strong>{data.name}</strong>
          <small>{data.province} · Kode wilayah {data.id}</small>
        </div>

        <div className="catalog-heading">
          <div>
            <h2>Pilihan penyedia internet</h2>
            <p>Hubungi sales untuk menanyakan informasi paket.</p>
          </div>
        </div>

        <div className="catalog-grid">
          {providers.map((provider) => (
            <article className="catalog-card" key={provider}>
              <div className="catalog-card-content">
                <span className="catalog-category">Pilihan provider</span>
                <h3>{provider}</h3>
                <p>
                  Tanyakan pilihan paket, biaya, promo, dan pemeriksaan
                  ketersediaan jaringan {provider} di alamat Anda di wilayah
                  {` ${nama}`}.
                </p>
                <a
                  className="catalog-button"
                  href={`${whatsapp}?text=${buatPesan(provider)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Tanya melalui WhatsApp <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <section className="catalog-disclaimer">
          <strong>Periksa ketersediaan jaringan terlebih dahulu</strong>
          <p>
            Nama provider yang tercantum merupakan pilihan informasi, bukan
            jaminan bahwa jaringan tersedia di seluruh wilayah {nama}.
            Ketersediaan layanan, harga, kecepatan, promo, dan biaya pemasangan
            dapat berbeda berdasarkan alamat serta ketentuan provider.
            Pastikan informasi terbaru sebelum melakukan pendaftaran.
          </p>
        </section>

        <section className="catalog-disclaimer">
          <strong>Tentang Rumah WiFi</strong>
          <p>
            Rumah WiFi merupakan portal informasi independen untuk membantu
            masyarakat menemukan pilihan layanan internet rumah. Rumah WiFi
            bukan situs resmi seluruh provider yang tercantum dan tidak
            menggantikan pemeriksaan cakupan jaringan dari masing-masing
            penyedia layanan.
          </p>
        </section>

        <p>
          <Link href="/">Kembali ke halaman utama Rumah WiFi</Link>
        </p>
      </section>

      <footer className="catalog-footer">
        © {new Date().getFullYear()} Rumah WiFi · Portal informasi independen
      </footer>
    </main>
  );
}
