import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/Button";
import { InstagramIcon as Instagram } from "@/components/InstagramIcon";
import { Eyebrow, H2 } from "@/components/Editorial";
import { Signature } from "@/components/Signature";
import { publications } from "@/data/press";
import { commissions, profiles, sobreCrumbs, sobreQuote, trajectory, values } from "@/data/sobre";
import { site } from "@/lib/site";

/**
 * Protótipos da página Sobre:
 * - dossie: hero escuro com a foto do escritório, trajetória em linhas de currículo
 * - carta: hero claro com foto ao lado, trajetória em grade vinho, texto com índice
 * - capitulos: página como livro, com sumário e capítulos em algarismos romanos
 */
export type SobreVariant = "dossie" | "carta" | "capitulos";

const DARK_BG = "#1d141a";

const facts = [
  { k: "Inscrição", v: site.founder.oab },
  { k: "Experiência", v: "20+ anos" },
  { k: "Doutorado", v: "PUC-SP" },
  { k: "Pós-doutorado", v: "Unifesp" },
];

const lead =
  "Advogada e Doutora pela Pontifícia Universidade Católica de São Paulo (PUC-SP), dedica-se à advocacia cível de família há mais de 20 anos, procurando sempre a via da mediação entre ex-cônjuges e genitores.";

const story: { id: string; title?: string; body: ReactNode }[] = [
  {
    id: "mediacao",
    body: (
      <p>
        Ao longo dessas duas décadas, a Dra. Cris Fairbanks acumulou experiência na realização de
        inventários, divórcios e partilhas, ações de guarda, regime de convivência parental e
        alimentos. Em todos esses casos procura a via da mediação entre ex-cônjuges e genitores,
        defendendo a máxima de que uma decisão construída e tomada em conjunto terá mais chances de
        sucesso do que uma sentença determinada pelo Judiciário.
      </p>
    ),
  },
  {
    id: "extrajudicial",
    title: "Por que a via extrajudicial?",
    body: (
      <>
        <p>
          Com o crescimento do direito extrajudicial e a possibilidade de resolver demandas de
          família e de sucessão diretamente nos tabelionatos, o escritório ganhou ainda mais
          agilidade, transparência e redução de custos. Compor os interesses e realizar os
          procedimentos em cartório permite o acesso ao patrimônio de forma muito mais rápida, sem
          abrir mão da segurança jurídica.
        </p>
        <p>
          Desde a Lei 11.441/2007, divórcios, dissoluções de união estável e inventários consensuais
          podem ser feitos por escritura pública. As atualizações da Resolução 35 do Conselho
          Nacional de Justiça ampliaram essas hipóteses, inclusive para inventários com herdeiros
          menores e com testamento. O escritório acompanha essas mudanças de perto e as aplica em
          favor do cliente.
        </p>
      </>
    ),
  },
  {
    id: "formacao",
    title: "Formação e pesquisa",
    body: (
      <p>
        Além do doutorado em Direito pela PUC-SP, a Dra. Cristiane é formada em Filosofia,
        pesquisadora e escritora. É pós-doutoranda em Educação pela Universidade Federal de São
        Paulo (Unifesp), onde desenvolve pesquisas sobre a universidade e o direito educacional. Sua
        produção acadêmica está disponível no Currículo Lattes.
      </p>
    ),
  },
  {
    id: "oab",
    title: "Atuação institucional na OAB/SP",
    body: (
      <>
        <p>Integra as seguintes comissões da Ordem dos Advogados do Brasil, Seccional São Paulo:</p>
        <ul>
          {commissions.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "consulta",
    title: "Como é a consulta?",
    body: (
      <p>
        A primeira consulta serve para entender a situação e organizar o caminho. A advogada ouve o
        relato, analisa os documentos disponíveis e explica as alternativas: acordo, mediação,
        procedimento em cartório ou ação judicial, com os prazos, os custos e os riscos de cada uma.
        Ao final, o cliente sai sabendo o que fazer primeiro. Os honorários são informados nesse
        momento e formalizados em contrato antes do início do trabalho.
      </p>
    ),
  },
];

/* ---------- peças compartilhadas ---------- */

function Story({ ids, withQuote = false }: { ids?: string[]; withQuote?: boolean }) {
  const items = ids ? story.filter((s) => ids.includes(s.id)) : story;
  return (
    <div className="prose-fb max-w-none text-lg">
      {items.map((s) => (
        <div key={s.id} id={s.title ? s.id : undefined} className="scroll-mt-28 [&>*+*]:mt-[1.1em]">
          {s.title && <h2>{s.title}</h2>}
          {s.body}
        </div>
      ))}
      {withQuote && <blockquote>{sobreQuote}</blockquote>}
    </div>
  );
}

function ProfileLinks({ light = false }: { light?: boolean }) {
  const v = light ? "outline-light" : "outline";
  const hover = light ? "hover:border-white hover:bg-white hover:text-plum-900" : "";
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <ButtonLink href={site.founder.lattes} variant={v} className={hover}>
        Currículo Lattes
        <ExternalLink className="size-4" aria-hidden />
      </ButtonLink>
      <ButtonLink href={site.founder.instagram} variant={v} className={hover}>
        <Instagram className="size-4" aria-hidden />
        {site.founder.instagramHandle}
      </ButtonLink>
    </div>
  );
}

/** Publicações como bibliografia: uma linha por obra, a linha inteira é o link. */
function Bibliography() {
  return (
    <ol className="border-t border-plum-900/15">
      {publications.map((p, i) => (
        <li key={p.title} className="border-b border-plum-900/15">
          <Link href={p.href} className="group grid gap-2 py-7 transition-colors duration-150 hover:bg-white sm:grid-cols-[4rem_1fr_auto] sm:gap-6 sm:px-4">
            <span className="font-display text-xl text-gold-500">0{i + 1}</span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">{p.publisher}</span>
              <span className="mt-2 block text-balance font-display text-xl leading-snug text-plum-900 sm:text-2xl">{p.title}</span>
              <span className="mt-2 block max-w-2xl text-pretty leading-relaxed text-muted">{p.description}</span>
            </span>
            <ArrowRight className="mt-1 hidden size-5 text-gold-500 transition-transform duration-150 group-hover:translate-x-1 sm:block" aria-hidden />
          </Link>
        </li>
      ))}
    </ol>
  );
}

function NumberedValues({ cols = 2, light = false }: { cols?: 2 | 4; light?: boolean }) {
  return (
    <ol className={`grid gap-x-12 ${cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8" : "sm:grid-cols-2"}`}>
      {values.map((v, i) => (
        <li key={v.title} className={`border-t py-8 ${light ? "border-white/20" : "border-plum-900/15"}`}>
          <span className={`font-display ${cols === 4 ? "text-5xl" : "text-xl"} ${light ? "text-gold-400" : "text-gold-500"}`}>0{i + 1}</span>
          <h3 className={`mt-4 font-display text-2xl leading-snug ${light ? "text-white" : "text-plum-900"}`}>{v.title}</h3>
          <p className={`mt-3 max-w-md text-pretty leading-relaxed ${light ? "text-white/70" : "text-muted"}`}>{v.text}</p>
        </li>
      ))}
    </ol>
  );
}

function ProfilesList({ cols = 1 }: { cols?: 1 | 2 }) {
  return (
    <ul className={`grid gap-x-10 ${cols === 2 ? "sm:grid-cols-2" : ""}`}>
      {profiles.map((p) => (
        <li key={p} className="flex gap-4 border-t border-plum-900/15 py-5 text-pretty text-lg leading-relaxed text-ink/85">
          <span className="mt-3.5 h-px w-5 shrink-0 bg-gold-500" aria-hidden />
          {p}
        </li>
      ))}
    </ul>
  );
}

/* ---------- 1 · Dossiê ---------- */

function Dossie() {
  return (
    <>
      <header className="relative isolate overflow-hidden text-white" style={{ backgroundColor: DARK_BG }}>
        <div className="relative lg:absolute lg:inset-y-0 lg:left-0 lg:w-[46%]">
          <Image
            src="/images/cristiane-fairbanks-escritorio.webp"
            alt="Dra. Cristiane Fairbanks em pé, de braços cruzados, diante de um quadro com a cidade de São Paulo"
            width={988}
            height={1269}
            priority
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="aspect-[4/5] w-full object-cover object-[50%_20%] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
          />
          <div aria-hidden className="absolute inset-0 lg:hidden" style={{ backgroundImage: `linear-gradient(to top, ${DARK_BG} 0%, transparent 35%)` }} />
          <div
            aria-hidden
            className="absolute inset-0 hidden lg:block"
            style={{ backgroundImage: `linear-gradient(to left, ${DARK_BG} 0%, ${DARK_BG}99 14%, transparent 42%)` }}
          />
        </div>
        <div className="container-site relative lg:flex lg:min-h-[calc(100svh-4.5rem)] lg:items-center lg:justify-end">
          <div className="@container pb-16 pt-8 lg:w-[50%] lg:py-20">
            <Breadcrumbs items={sobreCrumbs} tone="light" />
            <p className="mt-10 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              <span aria-hidden className="h-px w-10 bg-gold-500" />
              A fundadora · {site.founder.oab}
            </p>
            <h1 className="mt-6 text-balance text-[clamp(2.25rem,10cqi,4.5rem)] leading-[1.04] tracking-[-0.025em]">
              Dra. Cristiane <em className="text-gold-400">Fairbanks</em>
            </h1>
            <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-white/80">{lead}</p>
            <dl className="mt-10 grid grid-cols-2 border-t border-white/15 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.k} className="border-b border-white/15 py-4 pr-4 sm:border-b-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">{f.k}</dt>
                  <dd className="mt-1 font-display text-lg text-white">{f.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <ProfileLinks light />
            </div>
          </div>
        </div>
      </header>

      <section aria-labelledby="s-traj" className="bg-ivory">
        <div className="container-site grid gap-12 py-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>Trajetória</Eyebrow>
              <H2 id="s-traj">Formação, advocacia e pesquisa.</H2>
            </div>
          </div>
          <ol className="border-t border-plum-900/15 lg:col-span-8">
            {trajectory.map((t) => (
              <li key={t.title} className="grid gap-3 border-b border-plum-900/15 py-8 sm:grid-cols-[9rem_1fr] sm:gap-8">
                <p className="pt-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">{t.label}</p>
                <div>
                  <h3 className="font-display text-2xl leading-snug text-plum-900">{t.title}</h3>
                  <p className="mt-3 max-w-xl text-pretty text-lg leading-relaxed text-muted">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Sobre a atuação" className="bg-white">
        <div className="container-site py-24">
          <div className="mx-auto max-w-[44rem]">
            <Story />
          </div>
        </div>
      </section>

      <section aria-label="Citação" className="bg-plum-900 text-white">
        <figure className="container-site max-w-5xl py-24 text-center">
          <span aria-hidden className="block font-display text-7xl leading-none text-gold-400">“</span>
          <blockquote className="mt-2 text-balance font-display text-3xl italic leading-[1.3] sm:text-[2.6rem]">{sobreQuote}</blockquote>
          <figcaption className="mt-10 flex justify-center">
            <Signature light />
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="s-val" className="bg-ivory">
        <div className="container-site py-24">
          <div className="max-w-2xl">
            <Eyebrow>Como atendemos</Eyebrow>
            <H2 id="s-val">Quatro compromissos com cada cliente.</H2>
          </div>
          <div className="mt-14">
            <NumberedValues />
          </div>
        </div>
      </section>

      <section aria-labelledby="s-para" className="bg-sand">
        <div className="container-site grid gap-12 py-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Eyebrow>Para quem é o escritório</Eyebrow>
            <H2 id="s-para">A quem o escritório atende.</H2>
          </div>
          <div className="lg:col-span-8">
            <ProfilesList />
          </div>
        </div>
      </section>

      <section aria-labelledby="s-pub" className="bg-ivory">
        <div className="container-site py-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Publicações</Eyebrow>
              <H2 id="s-pub">Produção acadêmica e livros.</H2>
            </div>
            <p className="max-w-sm text-pretty text-lg leading-relaxed text-muted">
              Pesquisas, dossiês e livros assinados pela Dra. Cristiane Fairbanks.
            </p>
          </div>
          <div className="mt-12">
            <Bibliography />
          </div>
        </div>
      </section>

    </>
  );
}

/* ---------- 2 · Carta ---------- */

function Carta() {
  const toc = story.filter((s) => s.title);
  return (
    <>
      <header className="bg-ivory">
        <div className="container-site pb-16 pt-6">
          <Breadcrumbs items={sobreCrumbs} />
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="@container lg:col-span-7 lg:pb-4">
              <Eyebrow>A fundadora · {site.founder.oab}</Eyebrow>
              <h1 className="mt-5 text-balance text-[clamp(2.25rem,11cqi,5rem)] leading-[1.02] tracking-[-0.03em] text-plum-900">
                Dra. Cristiane Fairbanks
              </h1>
              <p className="mt-8 max-w-xl text-pretty text-xl leading-relaxed text-ink/80">{lead}</p>
              <div className="mt-10">
                <ProfileLinks />
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div aria-hidden className="absolute -bottom-4 -left-4 h-full w-full border border-gold-500" />
                <Image
                  src="/images/cristiane-fairbanks-escritorio.webp"
                  alt="Dra. Cristiane Fairbanks em pé, de braços cruzados, diante de um quadro com a cidade de São Paulo"
                  width={988}
                  height={1269}
                  priority
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="relative aspect-[4/5] w-full object-cover object-[50%_20%]"
                />
              </div>
            </div>
          </div>
          <dl className="mt-16 grid grid-cols-2 border-y border-plum-900/15 lg:grid-cols-4">
            {facts.map((f, i) => (
              <div key={f.k} className={`py-6 ${i % 2 ? "border-l border-plum-900/15 pl-6" : ""} ${i === 2 ? "lg:border-l lg:border-plum-900/15 lg:pl-6" : ""} ${i > 0 ? "lg:pl-6" : ""} ${i === 2 ? "border-t border-plum-900/15 lg:border-t-0" : ""} ${i === 3 ? "border-t border-plum-900/15 lg:border-t-0" : ""}`}>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{f.k}</dt>
                <dd className="mt-2 font-display text-2xl text-plum-900 sm:text-3xl">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section aria-labelledby="s-traj" className="bg-plum-900 text-white">
        <div className="container-site py-24">
          <div className="max-w-2xl">
            <Eyebrow light>Trajetória</Eyebrow>
            <H2 id="s-traj" light>Formação, advocacia e pesquisa.</H2>
          </div>
          <ol className="mt-12 grid border-l border-t border-white/20 sm:grid-cols-2 lg:grid-cols-3">
            {trajectory.map((t) => (
              <li key={t.title} className="flex flex-col border-b border-r border-white/20 p-8 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">{t.label}</p>
                <h3 className="mt-4 font-display text-2xl leading-snug text-white">{t.title}</h3>
                <p className="mt-3 text-pretty leading-relaxed text-white/70">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Sobre a atuação" className="bg-white">
        <div className="container-site grid gap-12 py-24 lg:grid-cols-12 lg:gap-8">
          <nav aria-label="Nesta página" className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">
              <Eyebrow>Nesta página</Eyebrow>
              <ol className="mt-5 border-t border-line">
                {toc.map((s, i) => (
                  <li key={s.id} className="border-b border-line">
                    <a href={`#${s.id}`} className="flex gap-3 py-3 text-sm font-medium text-plum-900 hover:text-gold-600">
                      <span className="text-gold-500">0{i + 1}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <div className="lg:col-span-8 lg:col-start-5">
            <Story withQuote />
          </div>
        </div>
      </section>

      <section aria-labelledby="s-val" className="bg-ivory">
        <div className="container-site py-24">
          <div className="max-w-2xl">
            <Eyebrow>Como atendemos</Eyebrow>
            <H2 id="s-val">Quatro compromissos com cada cliente.</H2>
          </div>
          <div className="mt-12">
            <NumberedValues cols={4} />
          </div>
        </div>
      </section>

      <section aria-labelledby="s-pub" className="bg-sand">
        <div className="container-site py-24">
          <Eyebrow>Publicações</Eyebrow>
          <H2 id="s-pub">Produção acadêmica e livros.</H2>
          <ul className="mt-12 grid gap-px border border-plum-900/10 bg-plum-900/10 sm:grid-cols-2 lg:grid-cols-4">
            {publications.map((p) => (
              <li key={p.title} className="bg-sand">
                <Link href={p.href} className="group flex h-full flex-col p-7 transition-colors duration-150 hover:bg-white">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-600">{p.publisher}</span>
                  <span className="mt-3 block text-balance font-display text-xl leading-snug text-plum-900">{p.title}</span>
                  <span className="mt-3 block flex-1 text-pretty text-sm leading-relaxed text-muted">{p.description}</span>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-plum-800">
                    Ver publicação
                    <ArrowRight className="size-4 text-gold-500 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="s-para" className="bg-white">
        <div className="container-site py-24">
          <div className="max-w-2xl">
            <Eyebrow>Para quem é o escritório</Eyebrow>
            <H2 id="s-para">A quem o escritório atende.</H2>
          </div>
          <div className="mt-12">
            <ProfilesList cols={2} />
          </div>
        </div>
      </section>

    </>
  );
}

/* ---------- 3 · Capítulos ---------- */

const chapters = [
  { n: "I", id: "quem", title: "Quem é" },
  { n: "II", id: "trajetoria", title: "Trajetória" },
  { n: "III", id: "metodo", title: "Método" },
  { n: "IV", id: "compromissos", title: "Compromissos" },
  { n: "V", id: "obra", title: "Instituição e publicações" },
  { n: "VI", id: "para-quem", title: "Para quem" },
];

function Chapter({ n, id, title, tone = "white", children }: { n: string; id: string; title: string; tone?: "white" | "ivory" | "sand" | "plum"; children: ReactNode }) {
  const bg = { white: "bg-white", ivory: "bg-ivory", sand: "bg-sand", plum: "bg-plum-900 text-white" }[tone];
  const light = tone === "plum";
  return (
    <section id={id} aria-labelledby={`${id}-t`} className={`scroll-mt-20 ${bg}`}>
      <div className="container-site grid gap-10 py-24 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <span aria-hidden className={`block font-display text-7xl leading-none ${light ? "text-gold-400" : "text-gold-500"}`}>{n}</span>
            <span aria-hidden className={`mt-5 block h-px w-12 ${light ? "bg-white/30" : "bg-plum-900/20"}`} />
            <h2 id={`${id}-t`} className={`mt-5 text-2xl leading-snug ${light ? "text-white" : "text-plum-900"}`}>
              <span className="sr-only">Capítulo {n}: </span>
              {title}
            </h2>
          </div>
        </div>
        <div className="lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}

function Capitulos() {
  return (
    <>
      <header className="border-b border-line bg-ivory">
        <div className="container-site pb-20 pt-6">
          <Breadcrumbs items={sobreCrumbs} />
          <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-8">
            <div className="@container lg:col-span-7">
              <Eyebrow>A fundadora · {site.founder.oab}</Eyebrow>
              <h1 className="mt-6 text-[clamp(2.5rem,11.5cqi,5.75rem)] leading-[0.98] tracking-[-0.035em] text-plum-900">
                <span className="block">Dra. Cristiane</span>
                <em className="block text-gold-600">Fairbanks</em>
              </h1>
              <p className="mt-10 max-w-xl text-pretty text-xl leading-relaxed text-ink/80">{lead}</p>
            </div>
            <nav aria-label="Sumário" className="lg:col-span-4 lg:col-start-9 lg:self-end">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Sumário</p>
              <ol className="mt-5 border-t border-plum-900/15">
                {chapters.map((c) => (
                  <li key={c.id} className="border-b border-plum-900/15">
                    <a href={`#${c.id}`} className="group flex items-baseline gap-4 py-3.5 text-plum-900 hover:text-gold-600">
                      <span className="w-8 font-display text-gold-500">{c.n}</span>
                      <span className="font-medium">{c.title}</span>
                      <span aria-hidden className="mx-1 flex-1 border-b border-dotted border-plum-900/25" />
                      <ArrowRight className="size-4 text-gold-500 transition-transform duration-150 group-hover:translate-x-1" aria-hidden />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </header>

      <Chapter n="I" id="quem" title="Quem é">
        <div className="grid gap-10 md:grid-cols-9 md:gap-8">
          <div className="md:col-span-4">
            <Image
              src="/images/cristiane-fairbanks-retrato.webp"
              alt="Retrato da Dra. Cristiane Fairbanks, advogada, de blazer preto e óculos, sentada em sofá de couro"
              width={848}
              height={982}
              priority
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <div className="md:col-span-5">
            <Story ids={["mediacao"]} />
            <dl className="mt-8 border-t border-plum-900/15">
              {facts.map((f) => (
                <div key={f.k} className="flex items-baseline justify-between gap-4 border-b border-plum-900/15 py-3.5">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{f.k}</dt>
                  <dd className="font-display text-lg text-plum-900">{f.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <Signature />
            </div>
          </div>
        </div>
      </Chapter>

      <Chapter n="II" id="trajetoria" title="Trajetória" tone="ivory">
        <ol className="relative border-l border-gold-500/60 pl-8 sm:pl-12">
          {trajectory.map((t) => (
            <li key={t.title} className="relative pb-12 last:pb-0">
              <span aria-hidden className="absolute -left-[2.3rem] top-2 size-2.5 rotate-45 bg-gold-500 sm:-left-[3.3rem]" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">{t.label}</p>
              <h3 className="mt-2 font-display text-2xl leading-snug text-plum-900 sm:text-3xl">{t.title}</h3>
              <p className="mt-3 max-w-2xl text-pretty text-lg leading-relaxed text-muted">{t.text}</p>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter n="III" id="metodo" title="Método">
        <div className="max-w-[44rem]">
          <Story ids={["extrajudicial", "consulta"]} />
          <figure className="mt-14 border-y border-gold-500/50 py-10">
            <blockquote className="text-balance font-display text-2xl italic leading-[1.35] text-plum-900 sm:text-3xl">“{sobreQuote}”</blockquote>
          </figure>
        </div>
      </Chapter>

      <Chapter n="IV" id="compromissos" title="Compromissos" tone="plum">
        <NumberedValues light />
      </Chapter>

      <Chapter n="V" id="obra" title="Instituição e publicações" tone="sand">
        <div className="max-w-[44rem]">
          <Story ids={["formacao", "oab"]} />
          <div className="mt-8">
            <ProfileLinks />
          </div>
        </div>
        <h3 className="mt-16 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Produção acadêmica e livros</h3>
        <div className="mt-6">
          <Bibliography />
        </div>
      </Chapter>

      <Chapter n="VI" id="para-quem" title="Para quem" tone="ivory">
        <ProfilesList cols={2} />
      </Chapter>

    </>
  );
}

export function SobreView({ variant }: { variant: SobreVariant }) {
  if (variant === "carta") return <Carta />;
  if (variant === "capitulos") return <Capitulos />;
  return <Dossie />;
}
