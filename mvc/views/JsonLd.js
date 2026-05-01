import { getCompanyJsonLd } from "@/mvc/controllers/companyController";

export default function JsonLd() {
  const data = getCompanyJsonLd();
  return (
    <script
      type="application/ld+json"
      data-wf="company.jsonld"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
