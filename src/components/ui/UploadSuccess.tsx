// Sahibi: Kişi D. Kullanan: C (/yukle, yükleme bitince).
import Link from "next/link";
import { buttonClassName } from "./Button";
import { Highlight } from "./Highlight";

export type UploadSuccessProps = {
  noteTitle: string;
  /** Yüklenen notun sayfası, örn. /notlar/<id> */
  noteHref: string;
  /** Örn. "YMM4123 · Yazılım Test ve Doğrulama" */
  courseLabel?: string;
  /** "Bir not daha yükle" bağlantısı. Varsayılan /yukle */
  uploadAnotherHref?: string;
};

/**
 * Yükleme sonrası teşekkür anı. Fosforlu kalemin animasyonlu kullanıldığı
 * nadir yerlerden biri (DESIGN.md): not yükleyen kişi platformu ayakta tutar.
 * role="status": ekran okuyucu "Notun yayında" diye duyurur.
 */
export function UploadSuccess({
  noteTitle,
  noteHref,
  courseLabel,
  uploadAnotherHref = "/yukle",
}: UploadSuccessProps) {
  return (
    <section role="status" className="flex flex-col items-start gap-6">
      <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
        Teşekkürler, <Highlight animate>notun yayında.</Highlight>
      </h2>
      <p className="max-w-prose text-lg text-fg-muted">
        Bir sonraki dönem bu dersi alan biri, senin sayende daha rahat
        çalışacak.
      </p>
      <div className="flex w-full max-w-md flex-col gap-1 rounded-lg border border-border bg-surface p-4">
        {courseLabel && (
          <span className="truncate font-mono text-xs text-fg-muted">{courseLabel}</span>
        )}
        <span className="line-clamp-2 break-words font-medium text-fg">{noteTitle}</span>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link href={noteHref} className={buttonClassName()}>
          Notu gör
        </Link>
        <Link href={uploadAnotherHref} className={buttonClassName({ variant: "secondary" })}>
          Bir not daha yükle
        </Link>
      </div>
    </section>
  );
}
