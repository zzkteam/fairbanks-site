import type { ReactNode } from "react";

/** Peças editoriais comuns às páginas redesenhadas (home, Sobre, áreas). */

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${light ? "text-gold-400" : "text-gold-600"}`}>{children}</p>
  );
}

export function H2({ id, children, light = false }: { id: string; children: ReactNode; light?: boolean }) {
  return (
    <h2 id={id} className={`mt-4 text-balance text-4xl leading-[1.08] tracking-[-0.02em] sm:text-5xl ${light ? "text-white" : "text-plum-900"}`}>
      {children}
    </h2>
  );
}
