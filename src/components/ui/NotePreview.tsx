"use client";
import { useState } from "react";
import type { NoteFileType } from "@/lib/types";
import { FileTypeIcon } from "./FileTypeIcon";

/**
 * Not sayfasındaki büyük önizleme (3:4 dikey sayfa, sayfanın üstü görünür).
 * Önizleme yoksa ya da link açılmazsa (süresi doldu, dosya yok) boş kutu yerine
 * dosya türü ikonu ve "Önizleme yok" yazısı çıkar.
 */
export function NotePreview({
  url,
  fileType,
  title,
}: {
  url: string | null;
  fileType: NoteFileType;
  title: string;
}) {
  const [failed, setFailed] = useState(false);
  const frame =
    "aspect-[3/4] w-full overflow-hidden rounded-lg border border-border bg-surface shadow-sm";

  if (!url || failed) {
    return (
      <div
        className={`${frame} flex flex-col items-center justify-center gap-3 bg-surface-muted`}
      >
        <span className="scale-150">
          <FileTypeIcon type={fileType} />
        </span>
        <p className="mt-2 text-sm text-fg-muted">Önizleme yok</p>
      </div>
    );
  }
  return (
    <div className={frame}>
      {/* R2 linki kısa ömürlü ve her seferinde farklı: next/image önbelleği işe
          yaramaz, düz img yeterli. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt={`${title} önizlemesi`}
        width={384}
        height={512}
        decoding="async"
        onError={() => setFailed(true)}
        className="size-full object-cover object-top"
      />
    </div>
  );
}
