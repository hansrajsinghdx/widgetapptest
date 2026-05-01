import { company } from "@/mvc/models/company";

export function getCompany() {
  return company;
}

export function getCompanyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    legalName: company.legalName,
    url: `https://${company.domain}`,
    foundingDate: String(company.founded),
    description: company.about,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.contact.address,
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: company.contact.email,
      telephone: company.contact.phone,
      contactType: "customer support",
    },
    employee: company.team.map((m) => ({
      "@type": "Person",
      name: m.name,
      jobTitle: m.role,
    })),
    makesOffer: company.services.map((s) => ({
      "@type": "Offer",
      name: s.title,
      description: s.summary,
    })),
  };
}
