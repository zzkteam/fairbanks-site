// Loader do next/image usado só na prévia em subpasta (ver next.config.ts):
// as imagens são servidas como estão, só com o basePath na frente.
type LoaderArgs = { src: string; width: number; quality?: number };

export default function basePathLoader({ src, width }: LoaderArgs) {
  if (!src.startsWith("/") || src.startsWith("//")) return src;
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${src}?w=${width}`;
}
