import About from "@/components/About";
import Awards from "@/components/Awards";
import CaseStudies from "@/components/CaseStudies";
import Hero from "@/components/Hero";
import Recognition from "@/components/Recognition";
import Services from "@/components/Services";
import Ticker from "@/components/Ticker";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export default function HomePage() {
  const breadcrumbs = breadcrumbJsonLd([{ name: "Home", path: "/" }]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <main id="main">
        <Hero />
        <About />
        <Ticker />
        <Services />
        <CaseStudies />
        <Recognition />
        <Awards />
      </main>
    </>
  );
}
