import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { BlogPreview } from "@/components/BlogPreview";
import { Faq } from "@/components/Faq";
import { MonoImage } from "@/components/MonoImage";
import { Signature } from "@/components/Signature";
import { categories, type ServiceCategory, type Faq as FaqItem } from "@/data/services";
import { site, whatsappLink } from "@/lib/site";

/**
 * Onde entra a gravura de Têmis (Openclipart 338086, CC0, recolorida em dourado):
 * - fundo: figura inteira atrás do título "Como o escritório trabalha"
 * - busto: recorte da cabeça à cintura, ao lado dos compromissos
 * - base: figura inteira cortada pela borda inferior da seção
 * - vinho: busto dourado na faixa vinho das áreas, apoiado sobre a grade
 */
export type TemisVariant = "fundo" | "busto" | "base" | "vinho";

const HERO_BG = "#1d141a";

const principles = [
  { title: "O acordo vem antes do litígio.", text: "Mediação, acordos e procedimentos em cartório sempre que a lei permite. O Judiciário é o último recurso." },
  { title: "Tudo explicado em linguagem clara.", text: "Na consulta, você conhece os caminhos possíveis, com prazos, custos e riscos de cada um." },
  { title: "Honorários combinados por escrito.", text: "Valores e etapas definidos em contrato antes de começar, com informação constante durante o caso." },
];

const areas: { cat: ServiceCategory; text: string }[] = [
  { cat: "familia", text: "Casamento e união estável, divórcio, guarda dos filhos, pensão alimentícia, alienação parental e guarda de pets." },
  { cat: "sucessoes", text: "Inventário em cartório ou judicial, partilha de herança, testamento e planejamento sucessório." },
  { cat: "patrimonio", text: "Compra e venda de imóveis com segurança, leilões, contratos de locação, despejo e tributação de aluguéis." },
  { cat: "educacional", text: "Acesso e permanência, contratos com instituições de ensino, inclusão e o direito à educação." },
];

const credentials = [
  { k: "Formação", v: "Doutora pela PUC-SP" },
  { k: "Inscrição", v: site.founder.oab },
  { k: "Presença em", v: "Nova Brasil, PUC-SP, Unifesp" },
  { k: "Atendimento", v: "Vila Clementino, São Paulo, ou videoconferência" },
];

function PrinciplesList({ olClass }: { olClass: string }) {
  return (
    <ol className={olClass}>
      {principles.map((p, i) => (
        <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-8 first:border-t-0 first:pt-0 sm:grid-cols-[4.5rem_1fr]">
          <span className="font-display text-xl text-gold-500">0{i + 1}</span>
          <div>
            <h3 className="font-display text-2xl font-bold leading-snug tracking-[-0.01em] text-plum-900 sm:text-[2rem]">{p.title}</h3>
            <p className="mt-3 max-w-xl text-pretty text-lg leading-relaxed text-muted">{p.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function ComoTitle({ big = false }: { big?: boolean }) {
  return (
    <>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Como o escritório trabalha</p>
      <h2 id="b-como" className={`mt-4 text-balance text-4xl leading-[1.08] tracking-[-0.02em] text-plum-900 ${big ? "sm:text-5xl" : ""}`}>
        Três compromissos com cada cliente.
      </h2>
    </>
  );
}

const fadeBottom = {
  maskImage: "linear-gradient(to bottom, black 70%, transparent)",
  WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent)",
};

function ComoSection({ temis }: { temis: TemisVariant }) {
  if (temis === "busto") {
    return (
      <section aria-labelledby="b-como" className="bg-ivory">
        <div className="container-site py-24">
          <div className="max-w-3xl">
            <ComoTitle big />
          </div>
          <div className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <Image
                src="/images/ilustracoes/temis-busto.webp"
                alt=""
                aria-hidden
                width={900}
                height={844}
                sizes="(min-width: 1024px) 36vw, 90vw"
                style={fadeBottom}
                className="mx-auto h-auto w-full max-w-md select-none opacity-90 lg:max-w-none"
              />
            </div>
            <PrinciplesList olClass="lg:col-span-6 lg:col-start-7" />
          </div>
        </div>
      </section>
    );
  }
  if (temis === "base") {
    return (
      <section aria-labelledby="b-como" className="overflow-hidden bg-ivory">
        <div className="container-site grid gap-10 pt-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <ComoTitle />
            <div className="relative mt-10 hidden h-[30rem] overflow-hidden lg:block">
              <Image
                src="/images/ilustracoes/temis.webp"
                alt=""
                aria-hidden
                width={600}
                height={1171}
                sizes="26rem"
                className="absolute left-0 top-0 h-auto w-[26rem] select-none opacity-85"
              />
            </div>
          </div>
          <PrinciplesList olClass="pb-24 lg:col-span-7 lg:col-start-6" />
        </div>
      </section>
    );
  }
  if (temis === "vinho") {
    return (
      <section aria-labelledby="b-como" className="bg-ivory">
        <div className="container-site py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <ComoTitle />
            </div>
            <PrinciplesList olClass="lg:col-span-7 lg:col-start-6" />
          </div>
        </div>
      </section>
    );
  }
  // fundo
  return (
      <section aria-labelledby="b-como" className="bg-ivory">
      <div className="container-site py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-4 lg:min-h-[42rem]">
            {/* Têmis em gravura (Openclipart 338086, CC0), traço recolorido em dourado, atrás do título */}
            <Image
              src="/images/ilustracoes/temis.webp"
              alt=""
              aria-hidden
              width={600}
              height={1171}
              sizes="22rem"
              className="pointer-events-none absolute -top-6 left-1/2 hidden h-auto w-80 -translate-x-1/2 select-none opacity-45 lg:block xl:w-[22rem]"
            />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Como o escritório trabalha</p>
              <h2 id="b-como" className="mt-4 text-balance text-4xl leading-[1.08] tracking-[-0.02em] text-plum-900">
                Três compromissos com cada cliente.
              </h2>
            </div>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {principles.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-8 first:border-t-0 first:pt-0 sm:grid-cols-[4.5rem_1fr]">
                <span className="font-display text-xl text-gold-500">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-2xl font-bold leading-snug tracking-[-0.01em] text-plum-900 sm:text-[2rem]">{p.title}</h3>
                  <p className="mt-3 max-w-xl text-pretty text-lg leading-relaxed text-muted">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function AreasGrid({ gridMt }: { gridMt: string }) {
  return (
          <ul className={`${gridMt} grid border-l border-t border-white/20 sm:grid-cols-2`}>
            {areas.map((a) => (
              <li key={a.cat} className="border-b border-r border-white/20">
                <Link
                  href={`/servicos/#cat-${a.cat}`}
                  className="group flex h-full flex-col p-8 transition-colors duration-150 hover:bg-white sm:p-10 lg:p-12"
                >
                  <span className="font-display text-3xl leading-tight tracking-[-0.02em] text-white transition-colors duration-150 group-hover:text-plum-900 lg:text-4xl">
                    {categories[a.cat].label}
                  </span>
                  <span className="mt-4 block max-w-md flex-1 text-pretty text-base leading-relaxed text-white/75 transition-colors duration-150 group-hover:text-muted">
                    {a.text}
                  </span>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-400 transition-colors duration-150 group-hover:text-plum-900">
                    Ver serviços
                    <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1 group-hover:text-gold-500" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
  );
}

function AreasSection({ temis }: { temis: TemisVariant }) {
  if (temis === "vinho") {
    return (
      <section aria-labelledby="b-areas" className="bg-plum-900 text-white">
        <div className="container-site pb-24 pt-20">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="pb-12 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Áreas de atuação</p>
              <h2 id="b-areas" className="mt-4 text-balance text-4xl leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl">
                Em que o escritório pode ajudar.
              </h2>
              <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-white/70">
                Quatro frentes de atuação, há mais de 20 anos. Escolha a sua para ver os serviços e as dúvidas mais comuns.
              </p>
              <ButtonLink href="/servicos/" variant="outline-light" className="mt-8 hover:border-white hover:bg-white hover:text-plum-900">
                Ver todas as áreas
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
            <div className="hidden lg:col-span-6 lg:block">
              <Image
                src="/images/ilustracoes/temis-busto-clara.webp"
                alt=""
                aria-hidden
                width={900}
                height={844}
                sizes="40vw"
                className="ml-auto h-auto w-full max-w-[34rem] select-none opacity-90"
              />
            </div>
          </div>
          <AreasGrid gridMt="mt-0" />
        </div>
      </section>
    );
  }
  return (
      <section aria-labelledby="b-areas" className="bg-plum-900 text-white">
        <div className="container-site py-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Áreas de atuação</p>
              <h2 id="b-areas" className="mt-4 text-balance text-4xl leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl">
                Em que o escritório pode ajudar.
              </h2>
            </div>
            <ButtonLink href="/servicos/" variant="outline-light" className="hover:border-white hover:bg-white hover:text-plum-900">
              Ver todas as áreas
              <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </div>
          <AreasGrid gridMt="mt-12" />
        </div>
      </section>
  );
}

export function HomeView({ faq, temis = "fundo" }: { faq: FaqItem[]; temis?: TemisVariant }) {
  return (
    <>
      {/* Hero: o retrato ocupa metade da tela, texto na voz do escritório */}
      <section className="relative isolate overflow-hidden text-white" style={{ backgroundColor: HERO_BG }}>
        <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[52%] 2xl:w-[50%]">
          <Image
            src="/images/cristiane-fairbanks-retrato.webp"
            alt="Dra. Cristiane Fairbanks sentada em um sofá de couro preto, vestindo blazer preto"
            width={848}
            height={982}
            priority
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="aspect-[4/5] w-full object-cover object-top lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
          />
          <div
            aria-hidden
            className="absolute inset-0 lg:hidden"
            style={{ backgroundImage: `linear-gradient(to top, ${HERO_BG} 0%, transparent 35%)` }}
          />
          <div
            aria-hidden
            className="absolute inset-0 hidden lg:block"
            style={{ backgroundImage: `linear-gradient(to right, ${HERO_BG} 0%, ${HERO_BG}99 18%, transparent 48%), linear-gradient(to top, ${HERO_BG}cc 0%, transparent 22%)` }}
          />
        </div>
        <div className="relative mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:flex lg:min-h-[calc(100svh-4.5rem)] lg:items-center lg:px-8">
          <div className="@container pb-16 pt-8 lg:w-[min(calc(52vw-4rem),calc(38rem+2vw))] lg:py-24 2xl:w-[calc(38rem+4vw)]">
            <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              <span aria-hidden className="h-px w-10 bg-gold-500" />
              Família, sucessões e patrimônio · São Paulo
            </p>
            <h1 className="mt-7 text-[clamp(1.5rem,7cqi,3.4rem)] leading-[1.06] tracking-[-0.025em]">
              <span className="block whitespace-nowrap">Divórcio. Herança. Guarda.</span>
              <span className="mt-2 block text-balance text-white/90">
                Decisões que não admitem <em className="text-gold-400">improviso.</em>
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-white/80 sm:text-xl">
              Há mais de 20 anos o escritório cuida de divórcios, guarda, pensão, inventários e
              imóveis, buscando primeiro o acordo e o cartório.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappLink("Olá, Dra. Cristiane. Gostaria de agendar uma consulta.")} variant="gold">
                <MessageCircle className="size-4" aria-hidden />
                Conversar pelo WhatsApp
              </ButtonLink>
              <ButtonLink href="/servicos/" variant="outline-light">
                Ver áreas de atuação
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
            <div className="mt-12 border-t border-white/15 pt-6">
              <Signature light />
            </div>
          </div>
        </div>
      </section>

      <ComoSection temis={temis} />

      <AreasSection temis={temis} />

      {/* Quem cuida do caso: apresentação da advogada responsável */}
      <section aria-labelledby="b-quem" className="bg-ivory">
        <div className="container-site grid gap-12 py-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <MonoImage
              src="/images/cristiane-fairbanks-escritorio.webp"
              alt="Dra. Cristiane Fairbanks em pé, de braços cruzados, diante de um quadro com a cidade de São Paulo"
              position="50% 20%"
              sizes="(min-width: 1024px) 40vw, 100vw"
              tint={0}
              color
              className="aspect-[4/5] w-full"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Quem cuida do seu caso</p>
            <h2 id="b-quem" className="mt-4 text-balance text-4xl leading-[1.08] tracking-[-0.02em] text-plum-900 sm:text-5xl">
              Uma advogada, do início ao fim.
            </h2>
            <div className="mt-8 space-y-5 text-pretty text-lg leading-relaxed text-ink/85">
              <p>
                A Dra. Cristiane Fairbanks é advogada e Doutora pela PUC-SP. Há mais de 20 anos se
                dedica à advocacia cível de família: inventários, divórcios e partilhas, guarda,
                convivência e alimentos.
              </p>
              <p>
                Para ela, a técnica jurídica deve sustentar decisões delicadas com transparência,
                serenidade e estratégia. Por isso o escritório procura, sempre que possível, a via
                da mediação.
              </p>
            </div>
            <div className="mt-8">
              <Signature />
            </div>
            <dl className="mt-10 grid gap-x-8 border-t border-plum-900/15 sm:grid-cols-2">
              {credentials.map((c) => (
                <div key={c.k} className="border-b border-plum-900/15 py-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{c.k}</dt>
                  <dd className="mt-1 font-medium text-plum-900">{c.v}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href="/sobre/" variant="outline" className="mt-10">
              Conheça a trajetória completa
              <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </section>

      <BlogPreview />

      <section className="bg-white">
        <div className="container-site max-w-3xl py-20">
          <Faq items={faq} title="Perguntas frequentes sobre o escritório" />
        </div>
      </section>
    </>
  );
}
