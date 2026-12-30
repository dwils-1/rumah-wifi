import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import wilayahData from "../data/wilayah-indonesia.json";

type Wilayah = {
  id: string;
  name: string;
  province_id: string;
  province: string;
};

const siteUrl = "https://dwils-1.github.io/rumah-wifi";
const semuaWilayah = wilayahData as Wilayah[];

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/^(kabupaten administrasi|kabupaten|kota administrasi|kota)\s+/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function sitemap(): MetadataRoute.Sitemap {
  const halamanWilayah = semuaWilayah
    .filter((item) => item.province === "Jawa Tengah")
    .map((item) => ({
      url: `${siteUrl}/internet/${slugify(item.province)}/${slugify(item.name)}/`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/wilayah/`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...halamanWilayah,
  ];
}
