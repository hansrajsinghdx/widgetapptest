import { getCompany } from "@/mvc/controllers/companyController";
import CompanyPage from "@/mvc/views/CompanyPage";

export default function Home() {
  const company = getCompany();
  return <CompanyPage company={company} />;
}
