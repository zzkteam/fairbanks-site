import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { LabSwitch } from "@/components/lab/LabSwitch";
import { MonoImage } from "@/components/MonoImage";
import { categories, services, type ServiceCategory } from "@/data/services";
import { formatDate, getAllPosts, postTypes } from "@/lib/blog";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Protótipo A · Editorial",
  robots: { index: false, follow: false },
};

const areas: { cat: ServiceCategory; text: string }[] = [
  { cat: "familia", text: "Casamento e união estável, divórcio, guarda dos filhos, pensão alimentícia, alienação parental e guarda de pets." },
  { cat: "sucessoes", text: "Inventário em cartório ou judicial, partilha de herança, testamento e planejamento sucessório." },
  { cat: "patrimonio", text: "Compra e venda de imóveis com segurança, leilões, contratos de locação, despejo e tributação de aluguéis." },
  { cat: "educacional", text: "Acesso e permanência, contratos com instituições de ensino, inclusão e o direito à educação." },
];

const steps = [
  { title: "Primeiro contato", text: "Você escreve pelo WhatsApp ou e-mail. Entendemos o essencial e agendamos a consulta, presencial ou por videoconferência." },
  { title: "Consulta e estratégia", text: "Analisamos fatos e documentos e explicamos os caminhos possíveis, com prazos, custos e riscos. Honorários combinados em contrato." },
  { title: "Condução do caso", text: "Acordo, procedimento em cartório ou ação judicial, com informação constante do início ao fim." },
];

const ficha = [
  { k: "Responsável", v: `${site.founder.honorific}, ${site.founder.oab}` },
  { k: "Atendimento", v: "Vila Clementino, São Paulo, ou por videoconferência" },
  { k: "Presença em", v: "Nova Brasil, PUC-SP, Unifesp" },
];

function SectionLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="flex items-baseline gap-4 border-t border-plum-900 pt-4 text-xs font-semibold uppercase tracking-[0.2em] text-plum-900">
      <span className="font-display text-sm tracking-normal text-gold-600">{n}</span>
      {children}
    </p>
  );
}

export default function LabA() {
  const posts = getAllPosts().filter((p) => p.type !== "midia").slice(0, 3);
  return (
    <>
      <LabSwitch current="a" />

      {/* Hero: a tipografia é a imagem */}
      <section className="bg-ivory">
        <div className="container-site pb-20 pt-10 lg:pb-28 lg:pt-14">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-[0.2em] text-plum-900">
            <span aria-hidden className="h-px w-10 bg-gold-500" />
            Advocacia de família, sucessões e patrimônio
            <span className="text-muted">São Paulo</span>
          </p>
          <h1 className="mt-8 text-[clamp(2.75rem,8.4vw,7.5rem)] leading-[0.98] tracking-[-0.03em] text-plum-900">
            Decisões delicadas
            <br />
            pedem <em className="text-gold-600">clareza.</em>
          </h1>

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p className="text-pretty text-xl leading-relaxed text-ink/85">
                Divórcio, guarda, pensão, inventário, planejamento sucessório e imóveis. Há mais de
                20 anos, com prioridade para o acordo e para os procedimentos em cartório.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={whatsappLink("Olá, gostaria de agendar uma consulta.")} variant="primary">
                  <MessageCircle className="size-4" aria-hidden />
                  Solicitar atendimento
                </ButtonLink>
                <ButtonLink href="/servicos/" variant="outline">
                  Ver áreas de atuação
                  <ArrowRight className="size-4" aria-hidden />
                </ButtonLink>
              </div>
              <dl className="mt-12 border-t border-line">
                {ficha.map((f) => (
                  <div key={f.k} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-3 text-sm">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{f.k}</dt>
                    <dd className="text-ink">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <figure className="lg:col-span-6 lg:col-start-7">
              <MonoImage
                src="/images/cristiane-fairbanks-escritorio.webp"
                alt="Dra. Cristiane Fairbanks de braços cruzados diante de um quadro com a cidade de São Paulo"
                position="50% 16%"
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
                className="aspect-[5/4] w-full"
              />
              <figcaption className="mt-3 flex justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                <span>{site.founder.honorific}</span>
                <span>{site.founder.oab}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 01 Áreas: índice de revista */}
      <section aria-labelledby="a-areas" className="bg-ivory">
        <div className="container-site pb-24">
          <SectionLabel n="01">Áreas de atuação</SectionLabel>
          <h2 id="a-areas" className="mt-8 max-w-3xl text-balance text-4xl leading-[1.05] tracking-[-0.02em] text-plum-900 sm:text-5xl">
            Quatro frentes, um mesmo cuidado.
          </h2>
          <ul className="mt-12 border-t border-line">
            {areas.map((a, i) => {
              const count = services.filter((s) => s.category === a.cat).length;
              return (
                <li key={a.cat} className="border-b border-line">
                  <Link
                    href={`/servicos/#cat-${a.cat}`}
                    className="group grid items-baseline gap-x-8 gap-y-3 py-8 transition-colors duration-150 hover:bg-sand/70 lg:grid-cols-12 lg:px-4 lg:py-10"
                  >
                    <span className="font-display text-sm text-gold-600 lg:col-span-1">0{i + 1}</span>
                    <span className="font-display text-3xl leading-tight tracking-[-0.02em] text-plum-900 sm:text-4xl lg:col-span-5 lg:text-[2.75rem]">
                      {categories[a.cat].label}
                    </span>
                    <span className="text-pretty text-base leading-relaxed text-muted lg:col-span-4">{a.text}</span>
                    <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-plum-900 lg:col-span-2 lg:justify-end">
                      {count === 1 ? "1 serviço" : `${count} serviços`}
                      <ArrowUpRight className="size-5 text-gold-500 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 02 A advogada: citação em escala de capa */}
      <section aria-labelledby="a-adv" className="bg-plum-900 text-white">
        <div className="container-site py-24">
          <p className="flex items-baseline gap-4 border-t border-gold-500/60 pt-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            <span className="font-display text-sm tracking-normal text-gold-400">02</span>
            <span id="a-adv">A advogada</span>
          </p>
          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <blockquote className="font-display text-balance text-3xl italic leading-[1.15] tracking-[-0.01em] text-white sm:text-4xl lg:text-[3.25rem]">
                “A técnica jurídica deve sustentar decisões delicadas com transparência, serenidade e
                estratégia.”
              </blockquote>
              <p className="mt-8 font-display text-lg text-gold-400">
                {site.founder.honorific}
                <span className="ml-3 font-sans text-sm font-medium text-white/60">{site.founder.oab}</span>
              </p>
              <p className="mt-10 max-w-xl text-pretty text-lg leading-relaxed text-white/75">
                Advogada e Doutora pela PUC-SP, dedica-se à advocacia cível de família há mais de 20
                anos: inventários, divórcios e partilhas, guarda, convivência e alimentos, sempre
                procurando a via da mediação.
              </p>
              <ButtonLink href="/sobre/" variant="outline-light" className="mt-8">
                Conheça a trajetória
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
            <div className="lg:col-span-4">
              <MonoImage
                src="/images/cristiane-fairbanks-retrato.webp"
                alt="Dra. Cristiane Fairbanks sentada em um sofá de couro preto, vestindo blazer preto"
                position="50% 10%"
                sizes="(min-width: 1024px) 30vw, 100vw"
                tint={0.35}
                className="aspect-[4/5] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 03 Como funciona */}
      <section aria-labelledby="a-proc" className="bg-ivory">
        <div className="container-site py-24">
          <SectionLabel n="03">Como funciona</SectionLabel>
          <h2 id="a-proc" className="mt-8 max-w-3xl text-balance text-4xl leading-[1.05] tracking-[-0.02em] text-plum-900 sm:text-5xl">
            Do primeiro contato à solução.
          </h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
            {steps.map((s, i) => (
              <li key={s.title} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <span className="font-display text-7xl leading-none text-gold-500 lg:text-8xl">{i + 1}</span>
                <h3 className="mt-6 text-xl font-semibold text-plum-900">{s.title}</h3>
                <p className="mt-3 text-pretty leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 Publicações */}
      <section aria-labelledby="a-pub" className="bg-sand">
        <div className="container-site py-24">
          <SectionLabel n="04">Publicações</SectionLabel>
          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 id="a-pub" className="max-w-3xl text-balance text-4xl leading-[1.05] tracking-[-0.02em] text-plum-900 sm:text-5xl">
              Para decidir com mais segurança.
            </h2>
            <Link href="/blog/" className="inline-flex items-center gap-2 text-sm font-semibold text-plum-900">
              Ver todas
              <ArrowRight className="size-4 text-gold-500" aria-hidden />
            </Link>
          </div>
          <ul className="mt-12 border-t border-plum-900/20">
            {posts.map((p) => (
              <li key={p.slug} className="border-b border-plum-900/20">
                <Link href={`/blog/${p.slug}/`} className="group grid items-baseline gap-x-8 gap-y-2 py-7 lg:grid-cols-12">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted lg:col-span-3">
                    {postTypes[p.type].label} · {formatDate(p.date)}
                  </span>
                  <span className="font-display text-2xl leading-snug text-plum-900 group-hover:text-plum-700 lg:col-span-8">
                    {p.title}
                  </span>
                  <ArrowUpRight className="size-5 text-gold-500 lg:col-span-1 lg:justify-self-end" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
