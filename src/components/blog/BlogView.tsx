import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow, H2 } from "@/components/Editorial";
import { services, type ServiceCategory } from "@/data/services";
import { formatDate, getAllPosts, postTypes, type Post, type PostType } from "@/lib/blog";

/**
 * Protótipos da lista do blog:
 * - revista: destaque grande e os demais em linhas, com miniatura à direita
 * - imprensa: escritos em grade e uma faixa vinho só para imprensa e publicações
 * - arquivo: posts agrupados por ano, com o ano grande fixo na lateral
 * Capas: as que existem ganham moldura e formato únicos; posts sem capa usam a
 * gravura da área (ninho, pena, templo, coruja) no lugar da foto de banco.
 */
export type BlogVariant = "revista" | "imprensa" | "arquivo";

const crumbs = [{ name: "Início", path: "/" }, { name: "Blog" }];
const lead = "Artigos, notícias e aparições na mídia da Dra. Cristiane Fairbanks sobre direito de família, sucessões, imóveis e educação.";

const engraving: Record<ServiceCategory, { src: string; w: number; h: number }> = {
  familia: { src: "/images/ilustracoes/area-familia.webp", w: 987, h: 621 },
  sucessoes: { src: "/images/ilustracoes/area-sucessoes.webp", w: 1000, h: 638 },
  patrimonio: { src: "/images/ilustracoes/area-imobiliario.webp", w: 1000, h: 689 },
  educacional: { src: "/images/ilustracoes/area-educacional.webp", w: 580, h: 1192 },
};

function categoryOf(p: Post): ServiceCategory {
  for (const a of p.areas) {
    const s = services.find((x) => x.slug === a);
    if (s) return s.category;
  }
  return "familia";
}

/** Rótulo curto do post: veículo para imprensa, senão o tipo. */
const kicker = (p: Post) => p.outlet ?? postTypes[p.type].label;

/** Capa padronizada: moldura branca com filete; sem capa, a gravura da área sobre marfim. */
export function Cover({ post, ratio = "aspect-[4/3]", sizes, priority }: { post: Post; ratio?: string; sizes: string; priority?: boolean }) {
  if (post.cover) {
    return (
      <span className={`relative block ${ratio} overflow-hidden border border-plum-900/10 bg-white p-2`}>
        <span className="relative block h-full w-full overflow-hidden">
          <Image src={post.cover} alt="" fill sizes={sizes} priority={priority} style={{ objectPosition: post.coverPosition }} className="object-cover" />
        </span>
      </span>
    );
  }
  const e = engraving[categoryOf(post)];
  return (
    <span className={`relative flex ${ratio} items-center justify-center overflow-hidden border border-plum-900/10 bg-ivory p-[12%]`}>
      <Image src={e.src} alt="" width={e.w} height={e.h} sizes={sizes} priority={priority} className="h-full w-auto max-w-full object-contain" />
    </span>
  );
}

function Header({ dark = false, type }: { dark?: boolean; type?: PostType }) {
  const crumbsNow = type ? [{ name: "Início", path: "/" }, { name: "Blog", path: "/blog/" }, { name: postTypes[type].plural }] : crumbs;
  return (
    <header className={dark ? "bg-plum-900 text-white" : "border-b border-line bg-ivory"}>
      <div className="container-site pb-14 pt-6">
        <Breadcrumbs items={crumbsNow} tone={dark ? "light" : "dark"} />
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <Eyebrow light={dark}>Blog</Eyebrow>
            <h1 className={`mt-5 text-balance text-4xl leading-[1.05] tracking-[-0.025em] sm:text-5xl lg:text-[3.6rem] ${dark ? "" : "text-plum-900"}`}>
              {type ? postTypes[type].plural : "Artigos, notícias e imprensa"}
            </h1>
          </div>
          <p className={`max-w-md text-pretty text-lg leading-relaxed lg:col-span-5 ${dark ? "text-white/70" : "text-ink/75"}`}>{type ? postTypes[type].description : lead}</p>
        </div>
      </div>
    </header>
  );
}

/** Abas de tipo como links para as páginas de cada tipo (sem JavaScript). */
function TypeTabs({ count, type }: { count: number; type?: PostType }) {
  const tabs: { href: string; label: string; current?: boolean }[] = [
    { href: "/blog/", label: "Tudo", current: !type },
    ...(Object.keys(postTypes) as PostType[]).map((t) => ({ href: `/blog/${postTypes[t].slug}/`, label: postTypes[t].plural, current: t === type })),
  ];
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-plum-900/15">
      <nav aria-label="Tipos de publicação" className="-mb-px flex gap-6">
        {tabs.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            aria-current={t.current ? "page" : undefined}
            className={`border-b-2 py-4 text-sm font-semibold ${t.current ? "border-gold-500 text-plum-900" : "border-transparent text-muted hover:text-plum-900"}`}
          >
            {t.label}
          </Link>
        ))}
      </nav>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{count} {count === 1 ? "publicação" : "publicações"}</p>
    </div>
  );
}

export function Meta({ post, light = false }: { post: Post; light?: boolean }) {
  return (
    <span className={`flex flex-wrap items-center gap-x-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${light ? "text-gold-400" : "text-gold-600"}`}>
      <span>{kicker(post)}</span>
      <span aria-hidden className={light ? "text-white/30" : "text-plum-900/25"}>·</span>
      <time dateTime={post.date} className={`font-medium normal-case tracking-normal ${light ? "text-white/60" : "text-muted"}`}>
        {formatDate(post.date)}
      </time>
    </span>
  );
}

/* ---------- 1 · Revista ---------- */

function Revista({ posts, type }: { posts: Post[]; type?: PostType }) {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);
  return (
    <>
      <Header type={type} />
      <section aria-label="Publicações" className="bg-white">
        <div className="container-site pb-24 pt-8">
          <TypeTabs count={posts.length} type={type} />

          {featured && (
          <Link href={`/blog/${featured.slug}/`} className="group mt-12 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
            <span className="lg:col-span-7">
              <Cover post={featured} ratio="aspect-[16/10]" sizes="(min-width: 1024px) 55vw, 100vw" priority />
            </span>
            <span className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-plum-900/50">Em destaque</span>
              <span className="mt-4 block"><Meta post={featured} /></span>
              <span className="mt-4 block text-balance font-display text-3xl leading-[1.15] tracking-[-0.015em] text-plum-900 group-hover:text-plum-700 sm:text-4xl">
                {featured.title}
              </span>
              <span className="mt-5 block text-pretty text-lg leading-relaxed text-muted">{featured.description}</span>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-plum-800">
                Ler publicação
                <ArrowRight className="size-4 text-gold-500 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
              </span>
            </span>
          </Link>
          )}

          {rest.length > 0 && (
          <ol className="mt-20 border-t border-plum-900/15">
            {rest.map((p) => (
              <li key={p.slug} className="border-b border-plum-900/15">
                <Link href={`/blog/${p.slug}/`} className="group grid gap-6 py-8 transition-colors duration-150 hover:bg-ivory sm:grid-cols-[1fr_11rem] sm:px-5 lg:grid-cols-[10rem_1fr_13rem] lg:gap-10">
                  <time dateTime={p.date} className="hidden pt-1 font-display text-lg text-gold-500 lg:block">{formatDate(p.date)}</time>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-600">
                      {kicker(p)}
                      <span className="font-medium normal-case tracking-normal text-muted lg:hidden"> · {formatDate(p.date)}</span>
                    </span>
                    <span className="mt-2 block text-balance font-display text-2xl leading-snug text-plum-900 group-hover:text-plum-700">{p.title}</span>
                    <span className="mt-3 block max-w-2xl text-pretty leading-relaxed text-muted">{p.description}</span>
                  </span>
                  <span className="hidden sm:block">
                    <Cover post={p} sizes="13rem" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          )}
        </div>
      </section>
    </>
  );
}

/* ---------- 2 · Imprensa ---------- */

function Imprensa({ posts }: { posts: Post[] }) {
  const escritos = posts.filter((p) => p.type !== "midia");
  const midia = posts.filter((p) => p.type === "midia");
  return (
    <>
      <Header />
      <section aria-labelledby="b-escritos" className="bg-white">
        <div className="container-site py-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow>Artigos e notícias</Eyebrow>
              <H2 id="b-escritos">Escritos do escritório.</H2>
            </div>
            <Link href="/blog/artigos/" className="inline-flex items-center gap-2 text-sm font-semibold text-plum-800 hover:text-plum-900">
              Ver todos os artigos
              <ArrowRight className="size-4 text-gold-500" aria-hidden />
            </Link>
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {escritos.map((p, i) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}/`} className="group block">
                  <Cover post={p} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" priority={i < 3} />
                  <span className="mt-6 block border-t border-plum-900/15 pt-5"><Meta post={p} /></span>
                  <span className="mt-3 block text-balance font-display text-2xl leading-snug text-plum-900 group-hover:text-plum-700">{p.title}</span>
                  <span className="mt-3 block text-pretty leading-relaxed text-muted">{p.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="b-imprensa" className="bg-sand">
        <div className="container-site py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Eyebrow>Na mídia</Eyebrow>
              <H2 id="b-imprensa">Na imprensa e em publicações.</H2>
              <p className="mt-5 max-w-sm text-pretty text-lg leading-relaxed text-muted">
                Entrevistas, participações e livros em rádio, jornais e publicações especializadas.
              </p>
            </div>
            <ol className="border-t border-plum-900/15 lg:col-span-8">
              {midia.map((p) => (
                <li key={p.slug} className="border-b border-plum-900/15">
                  <Link href={`/blog/${p.slug}/`} className="group grid gap-3 py-8 transition-colors duration-150 hover:bg-white sm:grid-cols-[13rem_1fr_auto] sm:gap-8 sm:px-5">
                    <span>
                      <span className="block font-display text-xl italic leading-snug text-gold-600">{p.outlet ?? "Imprensa"}</span>
                      <time dateTime={p.date} className="mt-1 block text-sm text-muted">{formatDate(p.date)}</time>
                    </span>
                    <span>
                      <span className="block text-balance font-display text-xl leading-snug text-plum-900">{p.title}</span>
                      <span className="mt-2 block text-pretty leading-relaxed text-muted">{p.description}</span>
                    </span>
                    <ArrowRight className="mt-1 hidden size-5 text-gold-500 transition-transform duration-150 group-hover:translate-x-1 sm:block" aria-hidden />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- 3 · Arquivo ---------- */

function Arquivo({ posts }: { posts: Post[] }) {
  const years = [...new Set(posts.map((p) => p.date.slice(0, 4)))];
  return (
    <>
      <Header />
      <section aria-label="Publicações por ano" className="bg-white">
        <div className="container-site pb-24 pt-8">
          <TypeTabs count={posts.length} />
          {years.map((y) => (
            <section key={y} aria-labelledby={`ano-${y}`} className="grid gap-8 border-b border-plum-900/15 py-14 last:border-b-0 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-3">
                <h2 id={`ano-${y}`} className="font-display text-6xl leading-none tracking-[-0.03em] text-gold-500 lg:sticky lg:top-28 lg:text-7xl">{y}</h2>
              </div>
              <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:col-span-9">
                {posts
                  .filter((p) => p.date.startsWith(y))
                  .map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}/`} className="group grid grid-cols-[7rem_1fr] gap-5 sm:grid-cols-[8.5rem_1fr]">
                        <Cover post={p} ratio="aspect-[3/4]" sizes="9rem" />
                        <span>
                          <Meta post={p} />
                          <span className="mt-2 block text-balance font-display text-xl leading-snug text-plum-900 group-hover:text-plum-700">{p.title}</span>
                          <span className="mt-2 line-clamp-3 text-pretty text-[0.95rem] leading-relaxed text-muted">{p.description}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}

export function BlogView({ variant, type }: { variant: BlogVariant; type?: PostType }) {
  const all = getAllPosts();
  if (variant === "imprensa") return <Imprensa posts={all} />;
  if (variant === "arquivo") return <Arquivo posts={all} />;
  return <Revista posts={type ? all.filter((p) => p.type === type) : all} type={type} />;
}
