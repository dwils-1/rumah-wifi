"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

type SearchParams = {
  lokasi?: string;
  wilayah_id?: string;
  provinsi?: string;
};

const providers = [
  {
    name: "IndiHome",
    initial: "I",
    logo: "/logos/indihome.svg",
    category: "Internet rumah",
    description: "Pilihan layanan internet rumah dari IndiHome.",
    color: "isp-indihome",
  },
  {
    name: "MyRepublic",
    initial: "M",
    logo: "/logos/myrepublic.svg",
    category: "Internet fiber",
    description: "Pilihan layanan internet fiber MyRepublic.",
    color: "isp-myrepublic",
  },
  {
    name: "Biznet",
    initial: "B",
    logo: "/logos/biznet.svg",
    category: "Internet fiber",
    description: "Pilihan layanan internet rumah dari Biznet.",
    color: "isp-biznet",
  },
  {
    name: "CBN",
    initial: "C",
    logo: "/logos/cbn.svg",
    category: "Internet rumah",
    description: "Pilihan layanan internet dari CBN.",
    color: "isp-cbn",
  },
  {
    name: "HiFi",
    initial: "H",
    logo: "/logos/hifi.svg",
    category: "Internet rumah",
    description: "Pilihan layanan internet dari HiFi.",
    color: "isp-hifi",
  },
  {
    name: "XL HOME",
    initial: "X",
    logo: "/logos/xlhome.svg",
    category: "Internet rumah",
    description: "Pilihan layanan internet rumah XL HOME.",
    color: "isp-xlsatu",
  },
];

function CatalogContent() {
  const params = useSearchParams();
  const lokasi = params.get("lokasi") || "";
  const wilayahId = params.get("wilayah_id") || "";
  const provinsi = params.get("provinsi") || "";
  const valid = Boolean(lokasi && wilayahId && provinsi);

  return (
    <main className="catalog-page">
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
          ← Ganti wilayah
        </Link>
      </header>

      <section className="catalog-container">
        {valid ? (
          <>
            <div className="catalog-eyebrow">KATALOG INTERNET WiFi</div>
            <h1>Pilih provider internet</h1>
            <p className="catalog-intro">
              Temukan pilihan layanan internet dari berbagai provider.
            </p>

            <div className="catalog-location">
              <span>Lokasi pencarian</span>
              <strong>{lokasi}</strong>
              <small>{provinsi} · Kode wilayah {wilayahId}</small>
            </div>

            <div className="catalog-heading">
              <div>
                <h2>Daftar provider</h2>
                <p>{providers.length} provider tersedia dalam katalog</p>
              </div>
            </div>

            <div className="catalog-grid">
              {providers.map((provider) => (
                <article className="catalog-card" key={provider.name}>
                  <div className={`catalog-icon ${provider.color}`}>
                    {provider.logo ? (
                      <img src={`/rumah-wifi${provider.logo}`} alt={`Logo ${provider.name}`} />
                    ) : (
                      <span>{provider.initial}</span>
                    )}
                  </div>
                  <div className="catalog-card-content">
                    <span className="catalog-category">
                      {provider.category}
                    </span>
                    <h3>{provider.name}</h3>
                    <p>{provider.description}</p>
                    <a
                      className="catalog-button"
                      href={`https://wa.me/6281908999242?text=${encodeURIComponent(
                        `Halo, saya ingin bertanya tentang paket ${provider.name} untuk wilayah ${lokasi}, ${provinsi}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Tanya paket <span>↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="catalog-disclaimer">
              <strong>Informasi katalog</strong>
              <p>
                Katalog ini menampilkan pilihan nama provider, bukan jaminan
                bahwa jaringan tersedia di alamat Anda. Harga, kecepatan,
                promo, dan cakupan layanan harus dikonfirmasi kepada sales
                masing-masing provider.
              </p>
            </div>
          </>
        ) : (
          <div className="catalog-empty">
            <h1>Wilayah belum dipilih</h1>
            <p>Silakan pilih kota atau kabupaten terlebih dahulu.</p>
            <Link href="/#cari-sales" className="catalog-button">
              Cari wilayah
            </Link>
          </div>
        )}
      </section>

      <footer className="catalog-footer">
        © {new Date().getFullYear()} Rumah WiFi · Portal independen
      </footer>
    </main>
  );
}

export default function WilayahPage() {
  return (
    <Suspense fallback={
      <main className="catalog-page">
        <section className="catalog-container">
          <p>Memuat katalog wilayah...</p>
        </section>
      </main>
    }>
      <CatalogContent />
    </Suspense>
  );
}
