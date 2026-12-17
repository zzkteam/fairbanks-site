import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogView, type BlogVariant } from "@/components/blog/BlogView";
import { cn } from "@/lib/utils";

const variantes: { slug: string; variant: BlogVariant; label: string }[] = [
  { slug: "1", variant: "revista", label: "1 · Revista" },
  { slug: "2", variant: "imprensa", label: "2 · Imprensa" },
  { slug: "3", variant: "arquivo", label: "3 · Arquivo" },
];

export const dynamicParams = false;

export function generateStaticParams() {
  return variantes.map((v) => ({ variante: v.slug }));
}

export const metadata: Metadata = {
  title: "Protótipo · Blog",
  robots: { index: false, follow: false },
};

export default async function LabBlog({ params }: PageProps<"/lab/blog/[variante]">) {
  const { variante } = await params;
  const atual = variantes.find((v) => v.slug === variante);
  if (!atual) notFound();
  return (
    <>
      <nav
        aria-label="Protótipos do blog"
        className="fixed bottom-5 left-5 z-50 flex max-w-[calc(100vw-6rem)] items-center gap-1 overflow-x-auto rounded-full border border-line bg-white/95 p-1 text-xs font-semibold shadow-lg backdrop-blur"
      >
        <span className="px-3 text-muted">Blog</span>
        {variantes.map((v) => (
          <Link
            key={v.slug}
            href={`/lab/blog/${v.slug}/`}
            aria-current={v.slug === atual.slug ? "page" : undefined}
            className={cn("whitespace-nowrap rounded-full px-3 py-1.5", v.slug === atual.slug ? "bg-plum-900 text-white" : "text-plum-900 hover:bg-plum-50")}
          >
            {v.label}
          </Link>
        ))}
        <Link href="/blog/" className="whitespace-nowrap rounded-full px-3 py-1.5 text-plum-900 hover:bg-plum-50">
          Blog atual
        </Link>
      </nav>
      <BlogView variant={atual.variant} />
    </>
  );
}
