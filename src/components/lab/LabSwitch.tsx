import Link from "next/link";
import { cn } from "@/lib/utils";

const options = [
  { key: "a", href: "/lab/a/", label: "A · Editorial" },
  { key: "atual", href: "/", label: "Home atual" },
] as const;

/** Seletor fixo para comparar os protótipos de home. Só existe nas rotas /lab. */
export function LabSwitch({ current }: { current: "a" }) {
  return (
    <nav
      aria-label="Protótipos de home"
      className="fixed bottom-5 left-5 z-50 flex items-center gap-1 rounded-full border border-line bg-white/95 p-1 text-xs font-semibold shadow-lg backdrop-blur"
    >
      <span className="px-3 text-muted">Protótipo</span>
      {options.map((o) => (
        <Link
          key={o.key}
          href={o.href}
          aria-current={o.key === current ? "page" : undefined}
          className={cn(
            "rounded-full px-3 py-1.5 transition-colors",
            o.key === current ? "bg-plum-900 text-white" : "text-plum-900 hover:bg-plum-50",
          )}
        >
          {o.label}
        </Link>
      ))}
    </nav>
  );
}
