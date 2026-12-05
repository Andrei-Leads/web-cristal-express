import Image from "next/image";
import type { ReactNode } from "react";
import type { Imagen } from "@andrei-leads/core";

import { cn } from "@/lib/utils";

type Props = {
  imagen: Imagen;
  proporcion: "4/3" | "1/1";
  /** Atributo `sizes` de next/image (ancho real de la foto según el breakpoint). */
  sizes: string;
  preload?: boolean;
  className?: string;
  /** Miniatura dentro de un enlace: `alt=""` (el enlace ya tiene su texto) y etiqueta más pequeña. */
  decorativa?: boolean;
  /** Etiquetas extra (p. ej. «Antes»), colocadas por el llamador. */
  children?: ReactNode;
};

/** Foto con next/image. Si es de ejemplo (`/ejemplo/…`) lleva la etiqueta «Foto de ejemplo». */
export function Foto({ imagen, proporcion, sizes, preload, className, decorativa, children }: Props) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md bg-linea",
        proporcion === "4/3" ? "aspect-[4/3]" : "aspect-square",
        className
      )}
    >
      <Image
        src={imagen.src}
        alt={decorativa ? "" : imagen.alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover"
      />
      {children}
    </div>
  );
}
