import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Editorial";
import { categories, services, type ServiceCategory } from "@/data/services";

/**
 * Página Áreas de atuação: cada área em seção própria, com uma gravura dourada
 * (Openclipart, CC0: 325009 ninho, 331925 pena, 232117 templo, 317542 coruja)
 * alternando de lado. Variações do topo em teste:
 * - indice: marfim, com a lista das áreas e miniaturas das gravuras
 * - vinho: faixa vinho só com tipografia e o índice das áreas
 * - friso: faixa vinho com as quatro gravuras lado a lado como navegação
 * As âncoras #cat-<área> são mantidas porque a home aponta para elas.
 */
export type ServicosHero = "indice" | "vinho" | "friso";

const order: ServiceCategory[] = ["familia", "sucessoes", "patrimonio", "educacional"];

const artLight: Record<ServiceCategory, { src: string; w: number; h: number }> = {
  familia: { src: "/images/ilustracoes/area-familia-clara.webp", w: 553, h: 348 },
  sucessoes: { src: "/images/ilustracoes/area-sucessoes-clara.webp", w: 559, h: 357 },
  patrimonio: { src: "/images/ilustracoes/area-imobiliario-clara.webp", w: 560, h: 386 },
  educacional: { src: "/images/ilustracoes/area-educacional-clara.webp", w: 310, h: 637 },
};

const art: Record<ServiceCategory, { src: string; w: number; h: number }> = {
  familia: { src: "/images/ilustracoes/area-familia.webp", w: 987, h: 621 },
  sucessoes: { src: "/images/ilustracoes/area-sucessoes.webp", w: 1000, h: 638 },
  patrimonio: { src: "/images/ilustracoes/area-imobiliario.webp", w: 1000, h: 689 },
  educacional: { src: "/images/ilustracoes/area-educacional.webp", w: 580, h: 1192 },
};

const crumbs = [{ name: "Início", path: "/" }, { name: "Áreas de atuação" }];
const byCat = (c: ServiceCategory) => services.filter((s) => s.category === c);
const pad = (n: number) => String(n).padStart(2, "0");
const countLabel = (n: number) => `${n} ${n === 1 ? "serviço" : "serviços"}`;

const h1Text = "Advocacia para família, sucessões, patrimônio e educação";
const lead =
  "Há mais de 20 anos a Fairbanks Advocacia atua em direito de família e sucessões, cível e consumidor, e também em direito educacional. Cada área abaixo tem uma página própria, com explicações diretas, sinais de que é hora de procurar a advogada e respostas às perguntas mais frequentes.";

function Art({ cat, className, sizes, priority, light = false }: { cat: ServiceCategory; className?: string; sizes: string; priority?: boolean; light?: boolean }) {
  const a = (light ? artLight : art)[cat];
  return <Image src={a.src} alt="" aria-hidden width={a.w} height={a.h} sizes={sizes} priority={priority} className={`select-none ${className ?? ""}`} />;
}

function HeroIndice() {
  return (
    <header className="border-b border-line bg-ivory">
      <div className="container-site pb-20 pt-6">
        <Breadcrumbs items={crumbs} />
        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-7">
            <Eyebrow>Áreas de atuação</Eyebrow>
            <h1 className="mt-5 text-balance text-4xl leading-[1.04] tracking-[-0.03em] text-plum-900 sm:text-5xl lg:text-[3.75rem]">{h1Text}</h1>
            <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-ink/75">{lead}</p>
          </div>
          <nav aria-label="Áreas nesta página" className="lg:col-span-5">
            <ol className="border-t border-plum-900/15">
              {order.map((c, i) => (
                <li key={c} className="border-b border-plum-900/15">
                  <a href={`#cat-${c}`} className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-5 py-4 transition-colors duration-150 hover:bg-white sm:px-3">
                    <span className="flex h-12 items-center justify-center">
                      <Art cat={c} sizes="5rem" priority className="h-full w-auto max-w-full object-contain" />
                    </span>
                    <span>
                      <span className="block font-display text-lg leading-snug text-plum-900">{categories[c].label}</span>
                      <span className="mt-0.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        {pad(i + 1)} · {countLabel(byCat(c).length)}
                      </span>
                    </span>
                    <ArrowRight className="size-4 rotate-90 text-gold-500 transition-transform duration-150 group-hover:translate-y-0.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </header>
  );
}

function HeroVinho() {
  return (
    <header className="bg-plum-900 text-white">
      <div className="container-site pb-14 pt-6">
        <Breadcrumbs items={crumbs} tone="light" />
        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <Eyebrow light>Áreas de atuação</Eyebrow>
            <h1 className="mt-5 text-balance text-4xl leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[4rem]">{h1Text}</h1>
          </div>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-white/70 lg:col-span-4">{lead}</p>
        </div>
        <nav aria-label="Áreas nesta página" className="mt-16 grid border-t border-white/20 sm:grid-cols-2 lg:grid-cols-4">
          {order.map((c, i) => (
            <a
              key={c}
              href={`#cat-${c}`}
              className="group flex items-baseline gap-4 border-b border-white/20 py-6 transition-colors duration-150 hover:text-gold-400 sm:pr-6 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <span className="font-display text-gold-400">{pad(i + 1)}</span>
              <span className="flex-1">
                <span className="block font-display text-xl leading-snug">{categories[c].label}</span>
                <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.14em] text-white/50">{countLabel(byCat(c).length)}</span>
              </span>
              <ArrowRight className="size-4 rotate-90 text-gold-400" aria-hidden />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function HeroFriso() {
  return (
    <header className="bg-plum-900 text-white">
      <div className="container-site pt-6">
        <Breadcrumbs items={crumbs} tone="light" />
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <Eyebrow light>Áreas de atuação</Eyebrow>
            <h1 className="mt-5 text-balance text-4xl leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[3.75rem]">{h1Text}</h1>
          </div>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-white/70 lg:col-span-5">{lead}</p>
        </div>
        <nav aria-label="Áreas nesta página" className="mt-16 grid grid-cols-2 border-t border-white/15 lg:grid-cols-4">
          {order.map((c, i) => (
            <a
              key={c}
              href={`#cat-${c}`}
              className="group flex flex-col border-b border-white/15 px-4 pb-8 pt-10 transition-colors duration-150 odd:border-r hover:bg-white/5 sm:px-8 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <span className="flex h-36 items-end justify-center sm:h-44">
                <Art cat={c} light sizes="(min-width: 1024px) 18vw, 40vw" priority className="h-full w-auto max-w-full object-contain object-bottom" />
              </span>
              <span className="mt-8 flex items-baseline gap-3">
                <span className="font-display text-gold-400">{pad(i + 1)}</span>
                <span className="flex-1 font-display text-lg leading-snug">{categories[c].label}</span>
                <ArrowRight className="size-4 rotate-90 text-gold-400 transition-transform duration-150 group-hover:translate-y-0.5" aria-hidden />
              </span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

/** Lista de serviços em linhas; a linha inteira é o link. */
function ServiceRows({ cat, hover = "hover:bg-white" }: { cat: ServiceCategory; hover?: string }) {
  return (
    <ul className="border-t border-plum-900/15">
      {byCat(cat).map((s) => (
        <li key={s.slug} className="border-b border-plum-900/15">
          <Link href={`/servicos/${s.slug}/`} className={`group grid grid-cols-[1fr_auto] gap-6 px-1 py-5 transition-colors duration-150 sm:px-4 ${hover}`}>
            <span>
              <span className="block text-balance font-display text-xl leading-snug text-plum-900">{s.shortTitle}</span>
              <span className="mt-1.5 block max-w-xl text-pretty text-[0.95rem] leading-relaxed text-muted">{s.excerpt}</span>
            </span>
            <ArrowRight className="mt-1.5 size-5 text-gold-500 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Portais({ hero }: { hero: ServicosHero }) {
  return (
    <>
      {hero === "vinho" ? <HeroVinho /> : hero === "friso" ? <HeroFriso /> : <HeroIndice />}
      {order.map((c, i) => {
        const flip = i % 2 === 1;
        return (
          <section key={c} id={`cat-${c}`} aria-labelledby={`cat-${c}-t`} className={`scroll-mt-20 border-b border-line ${flip ? "bg-ivory" : "bg-white"}`}>
            <div className="container-site grid gap-12 py-24 lg:grid-cols-12 lg:gap-8">
              <div className={`lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
                <div className="lg:sticky lg:top-28">
                  <Art
                    cat={c}
                    sizes="(min-width: 1024px) 34vw, 80vw"
                    priority={i === 0}
                    className={`h-auto ${c === "educacional" ? "mx-auto w-auto max-h-[26rem]" : "w-full max-w-md lg:max-w-none"}`}
                  />
                </div>
              </div>
              <div className={`lg:col-span-6 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
                <span className="font-display text-xl text-gold-500">{pad(i + 1)}</span>
                <h2 id={`cat-${c}-t`} className="mt-3 text-balance text-4xl leading-[1.08] tracking-[-0.02em] text-plum-900 sm:text-5xl">{categories[c].label}</h2>
                <p className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-muted">{categories[c].description}</p>
                <div className="mt-10">
                  <ServiceRows cat={c} hover={flip ? "hover:bg-white" : "hover:bg-ivory"} />
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}

export function ServicosView({ hero = "indice" }: { hero?: ServicosHero }) {
  return <Portais hero={hero} />;
}
