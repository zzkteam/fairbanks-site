import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ServicosView } from "@/components/servicos/ServicosView";
import { services } from "@/data/services";
import { breadcrumbSchema, graph, servicesListSchema, webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const title = "Áreas de atuação: família, sucessões, imobiliário e educacional";
const description =
  "Conheça as áreas de atuação da Fairbanks Advocacia em São Paulo: direito de família, divórcio, guarda, pensão alimentícia, inventário, planejamento sucessório, direito imobiliário, locações e direito educacional.";

export const metadata: Metadata = {
  title: "Áreas de atuação",
  description,
  alternates: { canonical: "/servicos/" },
  openGraph: { title: `${title} | ${site.name}`, description, url: "/servicos/" },
};

const crumbs = [{ name: "Início", path: "/" }, { name: "Áreas de atuação" }];

export default function ServicosPage() {
  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageSchema({ path: "/servicos/", name: title, description, type: "CollectionPage" }) },
          servicesListSchema(services),
          breadcrumbSchema(crumbs),
        )}
      />
      <ServicosView hero="indice" />
    </>
  );
}
