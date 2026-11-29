import type { ReactNode } from "react";

export type HighlightProps = {
  children: ReactNode;
  /**
   * Sayfa açılırken kalem soldan sağa çizilsin mi?
   * Sadece nadir görülen yerlerde (ana sayfa başlığı gibi) kullan.
   * Sık görülen ekranlarda animasyon yok (bkz. DESIGN.md "Fosforlu kalem").
   */
  animate?: boolean;
  className?: string;
};

/**
 * Notla'nın imzası: fosforlu kalemle altı çizilmiş metin.
 * Kural: bir ekranda logo dışında en fazla 1 tane. Kısa metin (1–3 kelime).
 *
 * İki katman var: altta her zaman okunan normal metin, üstte kalem + kalem
 * üstündeki koyu metin. Üst katman clip-path ile açılır; böylece animasyon
 * sırasında (özellikle koyu modda) metin hiçbir an görünmez olmaz.
 */
export function Highlight({ children, animate = false, className }: HighlightProps) {
  return (
    <span
      className={["relative inline-block whitespace-nowrap px-1", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
      <span
        aria-hidden="true"
        className={[
          "absolute inset-0 isolate px-1",
          animate ? "animate-marker" : "",
        ].join(" ")}
      >
        <span className="absolute inset-x-0 top-[0.14em] bottom-[0.04em] -z-10 -rotate-1 rounded-sm bg-marker" />
        <span className="text-marker-fg">{children}</span>
      </span>
    </span>
  );
}
