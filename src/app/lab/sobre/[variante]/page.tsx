import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SobreView, type SobreVariant } from "@/components/sobre/SobreView";
import { cn } from "@/lib/utils";

const variantes: { slug: string; variant: SobreVariant; label: string }[] = [
  { slug: "1", variant: "dossie", label: "1 · Dossiê" },
  { slug: "2", variant: "carta", label: "2 · Carta" },
  { slug: "3", variant: "capitulos", label: "3 · Capítulos" },
];

export const dynamicParams = false;

export function generateStaticParams() {
  return variantes.map((v) => ({ variante: v.slug }));
}

export const metadata: Metadata = {
  title: "Protótipo · Sobre",
  robots: { index: false, follow: false },
};

export default async function LabSobre({ params }: PageProps<"/lab/sobre/[variante]">) {
  const { variante } = await params;
  const atual = variantes.find((v) => v.slug === variante);
  if (!atual) notFound();
  return (
    <>
      <nav
        aria-label="Protótipos da página Sobre"
        className="fixed bottom-5 left-5 z-50 flex max-w-[calc(100vw-6rem)] items-center gap-1 overflow-x-auto rounded-full border border-line bg-white/95 p-1 text-xs font-semibold shadow-lg backdrop-blur"
      >
        <span className="px-3 text-muted">Sobre</span>
        {variantes.map((v) => (
          <Link
            key={v.slug}
            href={`/lab/sobre/${v.slug}/`}
            aria-current={v.slug === atual.slug ? "page" : undefined}
            className={cn("whitespace-nowrap rounded-full px-3 py-1.5", v.slug === atual.slug ? "bg-plum-900 text-white" : "text-plum-900 hover:bg-plum-50")}
          >
            {v.label}
          </Link>
        ))}
        <Link href="/sobre/" className="whitespace-nowrap rounded-full px-3 py-1.5 text-plum-900 hover:bg-plum-50">
          Sobre atual
        </Link>
      </nav>
      <SobreView variant={atual.variant} />
    </>
  );
}
