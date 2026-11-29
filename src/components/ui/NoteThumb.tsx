"use client";
import { useState } from "react";

/**
 * Notun önizleme kutusu (3:4 dikey sayfa). Önizleme yoksa ya da yüklenemezse
 * (link süresi doldu, dosya yok) dosya türü etiketine döner; boş kutu çıkmaz.
 */
export function NoteThumb({
  url,
  typeLabel,
}: {
  url?: string | null;
  typeLabel: string;
}) {
  const [failed, setFailed] = useState(false);
  const box =
    "relative flex h-14 w-[2.625rem] shrink-0 overflow-hidden rounded-sm border border-border-strong bg-surface sm:h-16 sm:w-12";

  if (!url || failed) {
    return (
      <span
        aria-hidden="true"
        className={`${box} items-end justify-center pb-1.5 font-mono text-xs font-medium text-fg-muted`}
      >
        {typeLabel}
      </span>
    );
  }
  return (
    <span aria-hidden="true" className={box}>
      {/* Küçük, zaten boyutlandırılmış görsel; R2 linki kısa ömürlü olduğu için
          next/image optimizasyonu yerine düz img (her link farklı, önbellek işe yaramaz). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt=""
        width={96}
        height={128}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="size-full object-cover object-top"
      />
    </span>
  );
}
