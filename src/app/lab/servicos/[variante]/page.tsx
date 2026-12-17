import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServicosView, type ServicosHero } from "@/components/servicos/ServicosView";
import { cn } from "@/lib/utils";

const variantes: { slug: string; hero: ServicosHero; label: string }[] = [
  { slug: "1", hero: "indice", label: "Topo 1 · Índice" },
  { slug: "2", hero: "vinho", label: "Topo 2 · Vinho" },
  { slug: "3", hero: "friso", label: "Topo 3 · Friso" },
];

export const dynamicParams = false;

export function generateStaticParams() {
  return variantes.map((v) => ({ variante: v.slug }));
}

export const metadata: Metadata = {
  title: "Protótipo · Áreas",
  robots: { index: false, follow: false },
};

export default async function LabServicos({ params }: PageProps<"/lab/servicos/[variante]">) {
  const { variante } = await params;
  const atual = variantes.find((v) => v.slug === variante);
  if (!atual) notFound();
  return (
    <>
      <nav
        aria-label="Protótipos da página Áreas"
        className="fixed bottom-5 left-5 z-50 flex max-w-[calc(100vw-6rem)] items-center gap-1 overflow-x-auto rounded-full border border-line bg-white/95 p-1 text-xs font-semibold shadow-lg backdrop-blur"
      >
        <span className="px-3 text-muted">Áreas</span>
        {variantes.map((v) => (
          <Link
            key={v.slug}
            href={`/lab/servicos/${v.slug}/`}
            aria-current={v.slug === atual.slug ? "page" : undefined}
            className={cn("whitespace-nowrap rounded-full px-3 py-1.5", v.slug === atual.slug ? "bg-plum-900 text-white" : "text-plum-900 hover:bg-plum-50")}
          >
            {v.label}
          </Link>
        ))}
        <Link href="/servicos/" className="whitespace-nowrap rounded-full px-3 py-1.5 text-plum-900 hover:bg-plum-50">
          Áreas atual
        </Link>
      </nav>
      <ServicosView hero={atual.hero} />
    </>
  );
}
