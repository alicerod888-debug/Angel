"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { getPhoto } from "@/config/photos";

type Props = {
  file: string;
  alt: string;
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  /** true = preenche o pai (object-cover). false = mantém a proporção original da foto. */
  fill?: boolean;
};

/** Foto otimizada (next/image) com blur placeholder. Sem distorcer nem recortar quando fill=false. */
export default function Pic({ file, alt, sizes = "100vw", className, style, priority, fill }: Props) {
  const p = getPhoto(file);
  const common = {
    src: p.src,
    alt,
    sizes,
    quality: 80,
    priority,
    className,
    style,
    placeholder: p.blur ? ("blur" as const) : ("empty" as const),
    blurDataURL: p.blur,
  };
  return fill ? <Image {...common} fill /> : <Image {...common} width={p.w} height={p.h} />;
}
