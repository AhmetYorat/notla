// Sahibi: Kişi D. Kullanan: C (/yukle, yükleme bitince).
import Link from "next/link";
import { buttonClassName } from "./Button";
import { Highlight } from "./Highlight";
import { NoteCard, type NoteCardProps } from "./NoteCard";

export type UploadSuccessProps = {
  /** Yüklenen not: sitedeki not kartının aynısıyla gösterilir. */
  note: NoteCardProps["note"];
  /** "Bir not daha yükle" bağlantısı. Varsayılan /yukle */
  uploadAnotherHref?: string;
};

/**
 * Yükleme sonrası teşekkür anı. Fosforlu kalemin animasyonlu kullanıldığı
 * nadir yerlerden biri (DESIGN.md): not yükleyen kişi platformu ayakta tutar.
 * role="status": ekran okuyucu "Notun yayında" diye duyurur.
 */
export function UploadSuccess({
  note,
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
      <div className="w-full max-w-xl overflow-hidden rounded-lg border border-border bg-surface p-1">
        <NoteCard note={note} />
      </div>
      <div className="flex flex-wrap gap-3">
        <Link href={`/notlar/${note.id}`} className={buttonClassName({ variant: "ink" })}>
          Notu gör
        </Link>
        <Link href={uploadAnotherHref} className={buttonClassName({ variant: "secondary" })}>
          Bir not daha yükle
        </Link>
      </div>
    </section>
  );
}
