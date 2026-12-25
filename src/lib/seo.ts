import type { Metadata } from "next";
import { brand } from "./brand";

export const siteConfig = {
  name: brand.name,
  description: brand.heroBody,
  url: brand.url,
  ogImage: "/og-image.png",
  email: brand.email,
};

type MetadataProps = {
  title?: string;
  description?: string;
  path?: string;
};

export function constructMetadata({
  title,
  description = siteConfig.description,
  path = "",
}: MetadataProps = {}): Metadata {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
  const url = `${siteConfig.url}${path}`;

  return {
    title: pageTitle,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: { canonical: url },
    openGraph: {
      title: pageTitle,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: brand.name + " — " + brand.tagline,
        },
      ],
      locale: "en_US",
    },
    twitter: {
      images: [siteConfig.ogImage],
      card: "summary_large_image",
      title: pageTitle,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
