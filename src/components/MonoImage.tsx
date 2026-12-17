import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  className?: string;
  position?: string;
  sizes?: string;
  priority?: boolean;
  /** Intensidade do banho vinho sobre o preto e branco (0 a 1). */
  tint?: number;
  /** Mantém as cores originais da foto (sem o preto e branco). */
  color?: boolean;
};

/** Tratamento único das fotos nos protótipos: preto e branco com leve banho vinho. */
export function MonoImage({ src, alt, className, position = "center", sizes = "100vw", priority, tint = 0.45, color = false }: Props) {
  return (
    <div className={cn("relative overflow-hidden bg-plum-950", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        style={{ objectPosition: position }}
        className={cn("object-cover", !color && "grayscale")}
      />
      {tint > 0 && (
        <div aria-hidden className="absolute inset-0 bg-plum-900 mix-blend-color" style={{ opacity: tint }} />
      )}
    </div>
  );
}
