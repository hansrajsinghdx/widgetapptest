import Header from "@/mvc/views/Header";
import Hero from "@/mvc/views/sections/Hero";
import About from "@/mvc/views/sections/About";
import Stats from "@/mvc/views/sections/Stats";
import Services from "@/mvc/views/sections/Services";
import Team from "@/mvc/views/sections/Team";
import Contact from "@/mvc/views/sections/Contact";
import Footer from "@/mvc/views/Footer";
import JsonLd from "@/mvc/views/JsonLd";
import Widget from "@/mvc/views/Widget";

export default function CompanyPage({ company }) {
  return (
    <div
      className="flex min-h-full flex-1 flex-col bg-white text-zinc-900 dark:bg-black dark:text-zinc-50"
      data-wf-site={company.domain}
      data-wf-site-id={company.siteId}
    >
      <Header company={company} />
      <main className="flex-1">
        <Hero company={company} />
        <About company={company} />
        <Stats company={company} />
        <Services company={company} />
        <Team company={company} />
        <Contact company={company} />
      </main>
      <Footer company={company} />
      <JsonLd />
      <Widget />
    </div>
  );
}
