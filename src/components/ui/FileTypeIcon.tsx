import type { NoteFileType } from "@/lib/types";
import { fileTypeLabel } from "./format";

/**
 * Listelerde notun solundaki dosya türü kutusu. Türe göre şekil:
 * - PDF: köşesi kıvrık sayfa
 * - Görsel (JPG/PNG): köşeleri yuvarlak fotoğraf karesi, içinde dağ + güneş
 * İnce çizgi, mürekkep tonları. Kartın üzerine gelince kalem kutunun çevresini çizer; önizleme görseli listede bilerek yok
 * (bkz. DESIGN.md "Not kartı"). Büyük önizleme not sayfasında: <NotePreview>.
 */
export function FileTypeIcon({ type }: { type: NoteFileType }) {
  const label = fileTypeLabel(type);
  const isPdf = type === "application/pdf";
  return (
    <span
      aria-hidden="true"
      className="relative flex h-12 w-10 shrink-0 items-end justify-center pb-1.5 text-fg-muted"
    >
      <svg
        viewBox="0 0 40 48"
        className="absolute inset-0 size-full"
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {isPdf ? (
          <>
            {/* Sayfa: sağ üst köşe kıvrık */}
            <path
              d="M6 1.5h20.5L38.5 13.5v29a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4v-37a4 4 0 0 1 4-4Z"
              className="fill-surface stroke-border-strong"
              strokeWidth="1.5"
            />
            <path
              d="M26.5 1.5v8a4 4 0 0 0 4 4h8"
              className="fill-surface-muted stroke-border-strong"
              strokeWidth="1.5"
            />
            {/* Hover: kalem sayfanın çevresini çizer (globals.css .marker-outline) */}
            {/* Sol kenarın ortasından başlar: uçlar köşede değil düz çizgide buluşur */}
            <path
              d="M2 24V5.5a4 4 0 0 1 4-4h20.5l12 12v29a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Z"
              pathLength={1}
              className="marker-outline"
              strokeWidth="3"
            />
            {/* Metin satırları */}
            <path
              d="M9 15h14M9 20h20M9 25h15"
              className="stroke-border-strong"
              strokeWidth="1.5"
            />
          </>
        ) : (
          <>
            {/* Fotoğraf karesi */}
            <rect
              x="1.75"
              y="1.75"
              width="36.5"
              height="44.5"
              rx="5"
              className="fill-surface stroke-border-strong"
              strokeWidth="1.5"
            />
            {/* Hover: kalem karenin çevresini çizer */}
            {/* rect yerine path: başlangıç sol kenarın ortasında (köşede ek yeri kalmasın) */}
            <path
              d="M1.75 24V6.75a5 5 0 0 1 5-5h26.5a5 5 0 0 1 5 5v34.5a5 5 0 0 1-5 5H6.75a5 5 0 0 1-5-5Z"
              pathLength={1}
              className="marker-outline"
              strokeWidth="3"
            />
            {/* Güneş + dağlar */}
            <circle cx="27" cy="9.5" r="2.75" className="stroke-fg-subtle" strokeWidth="1.5" />
            <path
              d="M6 24l8.5-8.5 6 5.5 4-3.5L34 24"
              className="stroke-fg-subtle"
              strokeWidth="1.5"
            />
          </>
        )}
      </svg>
      <span className="relative font-mono text-xs font-medium">{label}</span>
    </span>
  );
}
