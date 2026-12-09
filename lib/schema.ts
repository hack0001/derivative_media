import { site } from "@/lib/content";

// The business and its founder, as Google and AI tools should understand them. On every page via RootHtml.
export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#business`,
  name: "Derivative Media",
  legalName: site.name,
  identifier: { "@type": "PropertyValue", propertyID: "Companies House company number", value: site.companyNumber },
  url: site.url,
  email: site.email,
  description: site.summary,
  address: { "@type": "PostalAddress", addressLocality: site.base, addressRegion: site.region, addressCountry: "GB" },
  areaServed: ["Colwyn Bay", "Llanrwst", "Conwy Valley", "Llansannan", "Abergele", "Denbigh", "Conwy", "Llandudno", "North Wales"].map((name) => ({ "@type": "Place", name })),
  knowsLanguage: ["en", "cy"],
  sameAs: [site.googleProfileUrl],
  founder: { "@id": `${site.url}/about#person` },
  knowsAbout: ["Web design", "Web development", "Local SEO", "Google Business Profile", "AI search optimisation", "Bilingual Welsh and English websites", "Community council websites"],
};

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/about#person`,
  name: site.owner.name,
  jobTitle: site.owner.role,
  worksFor: { "@id": `${site.url}/#business` },
  homeLocation: { "@type": "Place", name: "Colwyn Bay" },
  url: `${site.url}/about`,
};

// The site itself. Google uses WebSite name and alternateName as its main input
// for the site name shown above results.
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: "Derivative Media",
  alternateName: ["Derivative Media Ltd", "derivativemedia.co.uk"],
  url: `${site.url}/`,
  inLanguage: ["en-GB", "cy"],
  publisher: { "@id": `${site.url}/#business` },
};
