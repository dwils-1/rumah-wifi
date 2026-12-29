"use client";

import { useMemo, useState } from "react";
import wilayahData from "../data/wilayah-indonesia.json";
import paketInternetData from "../data/paket-internet.json";

type Wilayah = {
  id: string;
  name: string;
  province_id: string;
  province: string;
};


const wilayahIndonesia = wilayahData as Wilayah[];

const namaWilayahTampil = (nama: string) =>
  nama.replace(
    /^(Kabupaten Administrasi|Kabupaten|Kota Administrasi|Kota)\s+/i,
    ""
  ).trim();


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

const providerCatalogIds: Record<string, string> = {
  "IndiHome": "indihome",
  "MyRepublic": "myrepublic",
  "Biznet": "biznet",
  "CBN": "cbn",
  "HiFi": "hifi",
  "XL HOME": "xl-satu",
};


const formatRupiah = (harga: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(harga);


const providers = [
  { name: "IndiHome", type: "Internet rumah", color: "provider-red", initial: "I", logo: "/logos/indihome.svg" },
  { name: "MyRepublic", type: "Internet fiber", color: "provider-purple", initial: "M", logo: "/logos/myrepublic.svg" },
  { name: "Biznet", type: "Internet fiber", color: "provider-blue", initial: "B", logo: "/logos/biznet.svg" },
  { name: "CBN", type: "Internet rumah", color: "provider-orange", initial: "C", logo: "/logos/cbn.svg" },
  { name: "HiFi", type: "Internet rumah", color: "provider-green", initial: "H", logo: "/logos/hifi.svg" },
  { name: "XL HOME", type: "Internet rumah", color: "provider-cyan", initial: "X", logo: "/logos/xlhome.svg" },
];

export default function Home() {
  const [area, setArea] = useState("");
  const [search, setSearch] = useState("");

  const filteredProviders = useMemo(() => {
    return providers.filter((provider) =>
      provider.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const filteredRegions = useMemo(() => {
    const keyword = area.trim().toLocaleLowerCase("id");
    if (!keyword) return [];

    return wilayahIndonesia
      .filter((item) =>
        namaWilayahTampil(item.name).toLocaleLowerCase("id").includes(keyword)
      )
      .slice(0, 20);
  }, [area]);

  function findSales() {
    const selected = wilayahIndonesia.find(
      (item) => namaWilayahTampil(item.name).toLocaleLowerCase("id") === area.trim().toLocaleLowerCase("id")
    );

    if (!selected) {
      alert("Silakan ketik dan pilih nama kota atau kabupaten dari daftar wilayah Indonesia.");
      return;
    }

    const params = new URLSearchParams({
      lokasi: namaWilayahTampil(selected.name),
      wilayah_id: selected.id,
      provinsi: selected.province
    });

    window.location.href = `/rumah-wifi/wilayah/?${params.toString()}`;
  }

  return (
    <main>
      <header className="site-header">
        <div className="container nav-wrap">
          

          <nav className="desktop-nav">
            <a href="#provider">Provider</a>
            <a href="#paket">Paket internet</a>
            <a href="#cari-sales">Cari wilayah</a>
            <a href="#kontak">Kontak</a>
          </nav>

          
        </div>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="eyebrow"><span className="live-dot" /> PILIHAN INTERNET UNTUK KELUARGA</div>
            <h1>
              Internet terbaik,
              <span> dimulai dari</span>
              <span className="red-text"> pilihan yang tepat.</span>
            </h1>
            <p className="hero-description">
              Temukan berbagai pilihan provider internet rumah.
              Bandingkan layanan dan hubungi sales sesuai wilayah Anda.
            </p>

            <div className="hero-actions">
              <a href="#cari-sales" className="primary-button">Temukan Sales <span>→</span></a>
              <a href="#provider" className="secondary-button">Jelajahi Provider</a>
            </div>

            <div className="hero-note">
              <span className="note-icon">✓</span>
              Pilihan dari berbagai penyedia layanan internet
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="visual-card main-visual-card">
              <div className="visual-top">
                <span className="visual-label">PILIHAN INTERNET</span>
                <span className="visual-status"><i /> TERSEDIA</span>
              </div>
              <div className="wifi-symbol">
                <span className="wifi-arc arc-one" />
                <span className="wifi-arc arc-two" />
                <span className="wifi-arc arc-three" />
                <span className="wifi-dot" />
              </div>
              <h3>Satu tempat.</h3>
              <h3 className="visual-red">Banyak pilihan.</h3>
              <p>Temukan layanan internet yang sesuai kebutuhan Anda.</p>
              <div className="visual-bottom">
                <span>RUMAH</span><span>BISNIS</span><span>KELUARGA</span>
              </div>
            </div>
            <div className="floating-card floating-one">
              <span className="floating-icon">⌖</span>
              <span><strong>Pilih wilayah</strong><small>Temukan sales terdekat</small></span>
            </div>
            <div className="floating-card floating-two">
              <span className="floating-icon red-icon">⌁</span>
              <span><strong>Beragam provider</strong><small>Dalam satu portal</small></span>
            </div>
          </div>
        </div>
      </section>

      <section className="search-section" id="cari-sales">
        <div className="container">
          <div className="search-panel">
            <div className="search-copy">
              <span className="section-kicker">MULAI DARI SINI</span>
              <h2>Cari internet di wilayah Anda</h2>
              <p>Masukkan kota atau kabupaten untuk menemukan pilihan layanan.</p>
            </div>
            <div className="search-control">
              <label htmlFor="area">Kota atau kabupaten</label>
              <div className="search-input-wrap">
                <span>⌖</span>
                <input
                  id="area"
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                  onKeyDown={(event) => event.key === "Enter" && findSales()}
                  placeholder="Ketik kota atau kabupaten..."
                  list="daftar-wilayah-indonesia"
                  autoComplete="off"
                />
                <datalist id="daftar-wilayah-indonesia">
                  {filteredRegions.map((region) => (
                    <option
                      key={region.id}
                      value={namaWilayahTampil(region.name)}
                      label={region.province}
                    />
                  ))}
                </datalist>
                <button onClick={findSales}>Cari Sales <span>→</span></button>
              </div>
              <small>Informasi ketersediaan jaringan akan mengikuti data masing-masing wilayah.</small>
            </div>
          </div>
        </div>
      </section>

      <section className="provider-section section-space" id="provider">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-kicker">PILIHAN PENYEDIA</span>
              <h2>Kenali providernya</h2>
              <p>Jelajahi berbagai penyedia layanan internet yang tersedia di Indonesia.</p>
            </div>
            <span className="heading-count">01 — 06</span>
          </div>

          <div className="provider-search">
            <span>⌕</span>
            <input
              aria-label="Cari provider"
              placeholder="Cari nama provider..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="provider-grid">
            {filteredProviders.map((provider) => (
              <a href={`#katalog-${providerCatalogIds[provider.name]}`} className="provider-card" key={provider.name}>
                <span className={`provider-logo ${provider.color}`}>
                  <img src={`/rumah-wifi${provider.logo}`} alt={`Logo ${provider.name}`} />
                </span>
                <span className="provider-info">
                  <strong>{provider.name}</strong>
                  <small>{provider.type}</small>
                </span>
                <span className="provider-arrow">↗</span>
              </a>
            ))}
            {filteredProviders.length === 0 && (
              <p className="empty-search">Provider tidak ditemukan. Coba kata kunci lain.</p>
            )}
          </div>
          <p className="disclaimer">Daftar provider merupakan pilihan awal dan bukan pernyataan afiliasi resmi.</p>
        </div>
      </section>

      <section className="package-section section-space" id="paket">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-kicker">KATALOG INTERNET</span>
              <h2>Pilihan paket internet</h2>
              <p>Bandingkan kecepatan dan harga paket dari berbagai provider.</p>
            </div>
          </div>

          <div className="provider-catalog-list">
            {Object.entries(katalogPaket).map(([providerId, provider]) => {
              const paketAktif = provider.paket.filter((paket) => paket.aktif);

              return (
                <section
                  className="provider-catalog-section"
                  id={`katalog-${providerId}`}
                  key={providerId}
                >
                  <div className="provider-catalog-heading">
                    <div className="provider-catalog-identity">
                      <img
                        src={`/rumah-wifi${provider.logo}`}
                        alt={`Logo ${provider.nama}`}
                      />
                      <div>
                        <h3>{provider.nama}</h3>
                        <p>{paketAktif.length} pilihan paket internet</p>
                      </div>
                    </div>
                    <a className="back-to-provider" href="#provider">
                      Kembali ↑
                    </a>
                  </div>

                  {paketAktif.length > 0 ? (
                    <div className="price-catalog-grid">
                      {paketAktif.map((paket) => (
                        <article className="price-catalog-card" key={paket.id}>
                          <div className="price-speed">{paket.kecepatan}</div>
                          <div className="price-package-name">{paket.nama}</div>

                          {paket.kategori && (
                            <div className="price-category">{paket.kategori}</div>
                          )}

                          {paket.promo && (
                            <div className="price-promo">
                              {paket.promo}
                            </div>
                          )}

                          <div className="price-value">
                            {formatRupiah(paket.harga)}
                            <small>/bulan</small>
                          </div>

                          {provider.biaya_pasang !== null && (
                            <div className="price-installation">
                              Biaya pasang: {
                                provider.biaya_pasang === 0
                                  ? "Gratis"
                                  : formatRupiah(provider.biaya_pasang)
                              }
                            </div>
                          )}

                          <a
                            className="price-detail-button"
                            href={`https://wa.me/6281908999242?text=${encodeURIComponent(
                              `Halo, saya ingin bertanya tentang ${provider.nama} ${paket.nama} (${paket.kecepatan}), harga ${formatRupiah(paket.harga)} per bulan.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Hubungi Sales <span>↗</span>
                          </a>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p className="catalog-empty">
                      Informasi paket untuk provider ini belum tersedia.
                    </p>
                  )}
                </section>
              );
            })}
          </div>

          <p className="disclaimer">
            Harga dan promo dapat berubah. Konfirmasi harga, biaya pemasangan,
            serta ketersediaan layanan kepada sales sebelum berlangganan.
          </p>
        </div>
      </section>


      <section className="contact-section" id="kontak">
        <div className="container contact-panel">
          <div>
            <span className="section-kicker light-kicker">RUMAH WiFi</span>
            <h2>Sudah tahu kebutuhan internet Anda?</h2>
            <p>Mulai dengan memilih wilayah untuk menemukan pilihan layanan dan sales.</p>
          </div>
          <a href="https://wa.me/6281908999242" target="_blank" rel="noopener noreferrer" className="contact-button"><svg className="whatsapp-svg" viewBox="0 0 32 32" aria-label="WhatsApp" role="img">
      <path fill="currentColor" d="M16 2.5A13.3 13.3 0 0 0 4.6 22.7L2.8 29.5l7-1.8A13.3 13.3 0 1 0 16 2.5Zm0 24.2a11 11 0 0 1-5.6-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4A10.9 10.9 0 1 1 16 26.7Zm6-8.2c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.2 3.2c.2.2 2.2 3.4 5.3 4.7.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4Z"/>
    </svg>
    <span>WhatsApp</span></a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-top">
          <a href="/rumah-wifi/" className="brand footer-brand">
            <span className="brand-mark wifi-brand">
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M5 17.5C16 7.5 32 7.5 43 17.5" />
        <path d="M11 24C18.5 17.5 29.5 17.5 37 24" />
        <path d="M17 30C21 26.5 27 26.5 31 30" />
        <circle cx="24" cy="36" r="2.8" fill="currentColor" stroke="none" />
      </svg>
    </span>
            <span><strong>RUMAH</strong><small>WiFi</small></span>
          </a>
          <p>Portal informasi dan penghubung pilihan layanan internet dari berbagai penyedia.</p>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Rumah WiFi</span>
          <span>WhatsApp: 0819-0899-9242 · Portal independen</span>
        </div>
      </footer>
    
      <a className="whatsapp-floating"
         href="https://wa.me/6281908999242"
         target="_blank"
         rel="noopener noreferrer"
         aria-label="Hubungi kami melalui WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 2.5A13.3 13.3 0 0 0 4.6 22.7L2.8 29.5l7-1.8A13.3 13.3 0 1 0 16 2.5Zm0 24.2a11 11 0 0 1-5.6-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4A10.9 10.9 0 1 1 16 26.7Zm6-8.2c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.2 3.2c.2.2 2.2 3.4 5.3 4.7.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4Z"/>
        </svg>
      </a>
</main>
  );
}
