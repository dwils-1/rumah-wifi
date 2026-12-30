"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import paketInternetData from "../../data/paket-internet.json";

type PaketInternet = {
  id: string;
  nama: string;
  kecepatan: string;
  promo: string;
  kategori?: string;
  harga: number;
  aktif: boolean;
};

type ProviderPaket = {
  nama: string;
  logo: string;
  biaya_pasang: number | null;
  paket: PaketInternet[];
};

const katalogPaket = paketInternetData as Record<string, ProviderPaket>;

const providerInfo: Record<string, { kategori: string; deskripsi: string }> = {
  indihome: {
    kategori: "Internet rumah",
    deskripsi: "Pilihan layanan internet rumah IndiHome.",
  },
  myrepublic: {
    kategori: "Internet fiber",
    deskripsi: "Pilihan layanan internet fiber MyRepublic.",
  },
  biznet: {
    kategori: "Internet fiber",
    deskripsi: "Pilihan layanan internet rumah Biznet.",
  },
  cbn: {
    kategori: "Internet rumah",
    deskripsi: "Pilihan layanan internet CBN.",
  },
  hifi: {
    kategori: "Internet rumah",
    deskripsi: "Pilihan layanan internet Indosat HiFi.",
  },
  "xl-satu": {
    kategori: "Internet rumah",
    deskripsi: "Pilihan layanan internet XL HOME.",
  },
};

const formatRupiah = (harga: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(harga);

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
            <h1>Pilihan paket internet</h1>
            <p className="catalog-intro">
              Bandingkan pilihan provider, kecepatan, dan harga paket internet.
            </p>

            <div className="catalog-location">
              <span>Lokasi pencarian</span>
              <strong>{lokasi}</strong>
              <small>{provinsi} · Kode wilayah {wilayahId}</small>
            </div>

            <div className="catalog-heading">
              <div>
                <h2>Katalog provider</h2>
                <p>{Object.keys(katalogPaket).length} provider dalam katalog</p>
              </div>
            </div>

            <div className="catalog-provider-grid">
              {Object.entries(katalogPaket).map(([providerId, provider]) => {
                const info = providerInfo[providerId] || {
                  kategori: "Internet rumah",
                  deskripsi: "Pilihan layanan internet.",
                };
                const paketAktif = provider.paket.filter((paket) => paket.aktif);

                return (
                  <article className="catalog-provider-card" key={providerId}>
                    <div className="catalog-provider-heading">
                      <div className="catalog-provider-logo">
                        <img
                          src={`/rumah-wifi${provider.logo}`}
                          alt={`Logo ${provider.nama}`}
                        />
                      </div>
                      <div className="catalog-provider-title">
                        <span>{info.kategori}</span>
                        <h3>{provider.nama}</h3>
                        <p>{paketAktif.length} pilihan paket aktif</p>
                      </div>
                    </div>

                    <p className="catalog-provider-description">
                      {info.deskripsi}
                    </p>

                    {paketAktif.length > 0 ? (
                      <div className="catalog-package-list">
                        {paketAktif.map((paket) => (
                          <div className="catalog-package-item" key={paket.id}>
                            <div className="catalog-package-main">
                              <strong>{paket.kecepatan}</strong>
                              <span>{paket.nama}</span>
                              {paket.kategori && (
                                <small>{paket.kategori}</small>
                              )}
                              {paket.promo && (
                                <small className="catalog-package-promo">
                                  {paket.promo}
                                </small>
                              )}
                            </div>

                            <div className="catalog-package-price">
                              <strong>{formatRupiah(paket.harga)}</strong>
                              <small>/bulan</small>
                            </div>

                            <a
                              className="catalog-package-button"
                              href={`https://wa.me/6281908999242?text=${encodeURIComponent(
                                `Halo, saya ingin bertanya tentang ${provider.nama} - ${paket.nama} (${paket.kecepatan}) dengan harga ${formatRupiah(paket.harga)} per bulan untuk wilayah ${lokasi}, ${provinsi}. Mohon informasi ketersediaan jaringan dan biaya pemasangan.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Tanya
                            </a>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="catalog-no-package">
                        Informasi paket untuk provider ini belum tersedia.
                        Silakan hubungi sales untuk informasi lebih lanjut.
                      </div>
                    )}

                    {provider.biaya_pasang !== null && (
                      <div className="catalog-installation">
                        Biaya pemasangan:{" "}
                        <strong>
                          {provider.biaya_pasang === 0
                            ? "Gratis"
                            : formatRupiah(provider.biaya_pasang)}
                        </strong>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            <div className="catalog-disclaimer">
              <strong>Informasi katalog</strong>
              <p>
                Harga dan promo dapat berubah. Katalog ini bukan jaminan
                ketersediaan jaringan di alamat Anda. Konfirmasi harga,
                biaya pemasangan, promo, dan cakupan layanan kepada sales
                sebelum berlangganan.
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
    <Suspense
      fallback={
        <main className="catalog-page">
          <section className="catalog-container">
            <p>Memuat katalog wilayah...</p>
          </section>
        </main>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
