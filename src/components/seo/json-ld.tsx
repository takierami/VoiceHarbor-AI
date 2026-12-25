import { brand } from "@/lib/brand";
import { siteConfig } from "@/lib/seo";

export function JsonLd() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: brand.name,
    description: siteConfig.description,
    url: siteConfig.url,
    email: brand.email,
    areaServed: "Worldwide",
    priceRange: "$$",
  };

  const professionalService = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: brand.name,
    serviceType: "24/7 Front Desk Service",
    description: siteConfig.description,
    url: siteConfig.url,
    email: brand.email,
    areaServed: {
      "@type": "Place",
      name: "Worldwide",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalService) }}
      />
    </>
  );
}
