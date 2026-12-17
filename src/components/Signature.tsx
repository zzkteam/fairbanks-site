import { site } from "@/lib/site";

/** Assinatura da advogada: nome em itálico e inscrição na OAB. */
export function Signature({ light = false }: { light?: boolean }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <span className={`font-display text-2xl italic ${light ? "text-gold-400" : "text-plum-900"}`}>Cristiane Fairbanks</span>
      <span className={`text-xs font-semibold uppercase tracking-[0.18em] ${light ? "text-white/55" : "text-muted"}`}>
        Advogada · {site.founder.oab}
      </span>
    </p>
  );
}
