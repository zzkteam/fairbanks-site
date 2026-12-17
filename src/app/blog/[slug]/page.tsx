import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, ExternalLink } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Cover, Meta } from "@/components/blog/BlogView";
import { getService } from "@/data/services";
import { coverFor, formatDate, getAllPosts, getPost, postTypes } from "@/lib/blog";
import { breadcrumbSchema, faqSchema, graph, ORG_ID, PERSON_ID, webPageSchema } from "@/lib/schema";
import { absoluteUrl, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const path = `/blog/${post.slug}/`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author }],
    alternates: { canonical: path },
    openGraph: {
      title: post.title,
      description: post.description,
      url: path,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      ...(post.cover ? { images: [{ url: post.cover }] } : {}),
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}/`;
  const type = postTypes[post.type];
  const crumbs = [
    { name: "Início", path: "/" },
    { name: "Blog", path: "/blog/" },
    { name: type.plural, path: `/blog/${type.slug}/` },
    { name: post.title },
  ];
  const areas = post.areas.map(getService).filter(Boolean);
  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug && (p.type === post.type || p.areas.some((a) => post.areas.includes(a))))
    .slice(0, 3);
  const schemaType = post.type === "noticia" ? "NewsArticle" : "BlogPosting";

  return (
    <article>
      <JsonLd
        data={graph(
          webPageSchema({ path, name: post.title, description: post.description, primaryImage: post.cover ?? coverFor(post.areas) }),
          {
            "@type": schemaType,
            "@id": `${absoluteUrl(path)}#article`,
            headline: post.title,
            description: post.description,
            url: absoluteUrl(path),
            mainEntityOfPage: `${absoluteUrl(path)}#webpage`,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            inLanguage: "pt-BR",
            wordCount: post.wordCount,
            keywords: post.tags.join(", "),
            author: { "@id": PERSON_ID },
            publisher: { "@id": ORG_ID },
            image: absoluteUrl(post.cover ?? coverFor(post.areas)),
            ...(post.areas.length ? { about: areas.map((a) => ({ "@type": "Thing", name: a!.shortTitle, url: absoluteUrl(`/servicos/${a!.slug}/`) })) } : {}),
            ...(post.sourceUrl ? { citation: post.sourceUrl } : {}),
          },
          ...(post.faq.length ? [faqSchema(post.faq)] : []),
          breadcrumbSchema(crumbs),
        )}
      />

      <header className="border-b border-line bg-ivory">
        <div className="container-site pb-16 pt-6">
          <Breadcrumbs items={crumbs} />
          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-7">
              <Meta post={post} />
              <h1 className="mt-5 text-balance text-4xl leading-[1.08] tracking-[-0.025em] text-plum-900 sm:text-5xl">{post.title}</h1>
              <p className="mt-6 max-w-2xl text-pretty text-xl leading-relaxed text-ink/75">{post.description}</p>
              <p className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-plum-900/15 pt-5 text-sm text-muted">
                <span>
                  Por <span className="font-semibold text-plum-900">{post.author}</span>
                </span>
                {post.updated && <span>Atualizado em {formatDate(post.updated)}</span>}
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-4 text-gold-500" aria-hidden />
                  {post.readingMinutes} min de leitura
                </span>
              </p>
            </div>
            <figure className="lg:col-span-5">
              <Cover post={post} sizes="(min-width: 1024px) 40vw, 100vw" priority />
              {post.cover && post.coverAlt && <figcaption className="mt-3 text-xs text-muted">{post.coverAlt}</figcaption>}
            </figure>
          </div>
        </div>
      </header>

      <div className="bg-white">
        <div className="container-site grid gap-14 py-20 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-8">
            <div className="prose-fb max-w-[44rem] text-lg" dangerouslySetInnerHTML={{ __html: post.html }} />

            {post.sourceUrl && (
              <p className="mt-10">
                <ButtonLink href={post.sourceUrl} variant="outline">
                  {post.type === "midia" ? "Ver matéria original" : "Ver fonte"}
                  <ExternalLink className="size-4" aria-hidden />
                </ButtonLink>
              </p>
            )}

            {post.faq.length > 0 && (
              <div className="mt-14 max-w-[44rem]">
                <Faq items={post.faq} />
              </div>
            )}

            {post.tags.length > 0 && (
              <p className="mt-12 max-w-[44rem] text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                <span className="text-gold-600">Assuntos</span>
                {post.tags.map((t) => (
                  <span key={t}>
                    <span aria-hidden className="mx-2 text-plum-900/25">·</span>
                    {t}
                  </span>
                ))}
              </p>
            )}

            <div className="mt-12 max-w-[44rem] border-t-2 border-gold-500 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Sobre a autora</p>
              <p className="mt-3 text-pretty leading-relaxed text-ink/85">
                <Link href="/sobre/" className="font-semibold text-plum-900 hover:underline">{site.founder.honorific}</Link>, {site.founder.oab}, é advogada e Doutora pela PUC-SP, com mais de 20 anos de atuação em direito de família e sucessões, e pós-doutoranda em Educação pela Unifesp. Este conteúdo é informativo e não substitui a análise individual do seu caso.
              </p>
            </div>
          </div>

          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="space-y-12 lg:sticky lg:top-28">
              {areas.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Áreas relacionadas</p>
                  <ul className="mt-4 border-t border-plum-900/15">
                    {areas.map((a) => (
                      <li key={a!.slug} className="border-b border-plum-900/15">
                        <Link href={`/servicos/${a!.slug}/`} className="group flex items-center justify-between gap-3 py-3.5 font-medium leading-snug text-plum-900 hover:text-gold-600">
                          {a!.shortTitle}
                          <ArrowRight className="size-4 shrink-0 text-gold-500 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Mais publicações</p>
                <ul className="mt-4 border-t border-plum-900/15">
                  {[{ href: "/blog/", label: "Todas as publicações" }, { href: `/blog/${type.slug}/`, label: type.plural }].map((l) => (
                    <li key={l.href} className="border-b border-plum-900/15">
                      <Link href={l.href} className="group flex items-center justify-between gap-3 py-3.5 font-medium text-plum-900 hover:text-gold-600">
                        {l.label}
                        <ArrowRight className="size-4 shrink-0 text-gold-500 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="leia-tambem" className="border-t border-line bg-ivory">
          <div className="container-site py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Continue lendo</p>
            <h2 id="leia-tambem" className="mt-4 text-balance text-3xl leading-tight tracking-[-0.02em] text-plum-900 sm:text-4xl">Leia também</h2>
            <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}/`} className="group block">
                    <Cover post={p} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
                    <span className="mt-5 block border-t border-plum-900/15 pt-4"><Meta post={p} /></span>
                    <span className="mt-3 block text-balance font-display text-xl leading-snug text-plum-900 group-hover:text-plum-700">{p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

    </article>
  );
}
