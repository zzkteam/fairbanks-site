import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeView, type TemisVariant } from "@/components/home/HomeView";
import { homeFaq } from "@/data/homeFaq";
import { cn } from "@/lib/utils";

const variantes: { slug: string; temis: TemisVariant; label: string }[] = [
  { slug: "1", temis: "busto", label: "1 · Busto" },
  { slug: "2", temis: "base", label: "2 · Base" },
  { slug: "3", temis: "vinho", label: "3 · Vinho" },
];

export const dynamicParams = false;

export function generateStaticParams() {
  return variantes.map((v) => ({ variante: v.slug }));
}

export const metadata: Metadata = {
  title: "Protótipo · Têmis",
  robots: { index: false, follow: false },
};

export default async function LabTemis({ params }: PageProps<"/lab/temis/[variante]">) {
  const { variante } = await params;
  const atual = variantes.find((v) => v.slug === variante);
  if (!atual) notFound();
  return (
    <>
      <nav
        aria-label="Variações da Têmis"
        className="fixed bottom-5 left-5 z-50 flex items-center gap-1 rounded-full border border-line bg-white/95 p-1 text-xs font-semibold shadow-lg backdrop-blur"
      >
        <span className="px-3 text-muted">Têmis</span>
        {variantes.map((v) => (
          <Link
            key={v.slug}
            href={`/lab/temis/${v.slug}/`}
            aria-current={v.slug === atual.slug ? "page" : undefined}
            className={cn("rounded-full px-3 py-1.5", v.slug === atual.slug ? "bg-plum-900 text-white" : "text-plum-900 hover:bg-plum-50")}
          >
            {v.label}
          </Link>
        ))}
        <Link href="/" className="rounded-full px-3 py-1.5 text-plum-900 hover:bg-plum-50">
          Home atual
        </Link>
      </nav>
      <HomeView faq={homeFaq} temis={atual.temis} />
    </>
  );
}
