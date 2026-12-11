import type { Metadata } from "next";

const site = new URL(process.env.SITE_URL || "https://suvorova-interior.ru");

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image = "/images/hero/hero.jpg",
  alt = "Интерьер из портфолио Софьи-Марии Суворовой",
): Metadata {
  const images = [{ url: new URL(image, site).href, alt }];
  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: "Suvorova Interiors",
      locale: "ru_RU",
      url: new URL(path, site).href,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
