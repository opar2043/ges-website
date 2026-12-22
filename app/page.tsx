import { Motion } from "@/components/motion/Motion";
import { EnginesAndPrices } from "@/components/sections/EnginesAndPrices";
import { FindByModel } from "@/components/sections/FindByModel";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { WarrantyAndFaqs } from "@/components/sections/WarrantyAndFaqs";
import { WhyAndHow } from "@/components/sections/WhyAndHow";
import { faqs } from "@/data/faqs";
import { SITE } from "@/data/site";
import { jsonLd } from "@/lib/json-ld";

/** Only facts that are visible on the page. No ratings, prices or contact details. */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url, description: SITE.description },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, name: SITE.name, url: SITE.url, publisher: { "@id": `${SITE.url}/#organization` } },
    { "@type": "FAQPage", mainEntity: faqs.filter((f) => f.answer).map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <Hero />
      <WhyAndHow />
      <FindByModel />
      <EnginesAndPrices />
      <Services />
      <Process />
      <WarrantyAndFaqs />
      <Motion />
    </>
  );
}
