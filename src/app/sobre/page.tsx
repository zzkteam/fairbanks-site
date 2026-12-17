import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SobreView } from "@/components/sobre/SobreView";
import { sobreCrumbs } from "@/data/sobre";
import { breadcrumbSchema, graph, PERSON_ID, webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const title = "Sobre a Dra. Cristiane Fairbanks e o escritório";
const description =
  "Conheça a Dra. Cristiane Fairbanks, OAB/SP 274.480, advogada e Doutora pela PUC-SP com mais de 20 anos em direito de família e sucessões, e a forma de trabalhar da Fairbanks Advocacia em São Paulo.";

export const metadata: Metadata = {
  title: "Sobre a Dra. Cristiane Fairbanks",
  description,
  alternates: { canonical: "/sobre/" },
  openGraph: { title: `${title} | ${site.name}`, description, url: "/sobre/", type: "profile" },
};

const crumbs = sobreCrumbs;

export default function SobrePage() {
  return (
    <>
      <JsonLd
        data={graph(
          {
            ...webPageSchema({ path: "/sobre/", name: title, description, type: "ProfilePage", primaryImage: "/images/cristiane-fairbanks-escritorio.webp" }),
            mainEntity: { "@id": PERSON_ID },
          },
          breadcrumbSchema(crumbs),
        )}
      />
      <SobreView variant="carta" />
    </>
  );
}
