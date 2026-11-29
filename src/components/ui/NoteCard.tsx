import Link from "next/link";
import type { ReactNode } from "react";
import type { Note } from "@/lib/types";
import { fileTypeLabel, formatFileSize } from "./format";
import { FileTypeIcon } from "./FileTypeIcon";

export type NoteCardProps = {
  note: Pick<
    Note,
    "id" | "title" | "uploaderName" | "term" | "fileType" | "fileSize"
  > & {
    /** Verilirse başlığın üstünde ders kodu görünür (ders sayfası dışındaki listeler). */
    course?: { code: string; name: string } | null;
  };
};

/**
 * Tek bir notun satırı. Tıklanınca /notlar/[id]'ye gider.
 * Tek başına kullanılabilir ama genelde <NoteList> içinde durur.
 * Hover'da başlığın tamamı logodaki gibi fosforlu kalemle boyanır (sadece fareli cihazlarda).
 */
export function NoteCard({ note }: NoteCardProps) {
  const type = fileTypeLabel(note.fileType);
  return (
    <Link
      href={`/notlar/${note.id}`}
      className="group flex items-center gap-3 rounded-md px-3 py-4 transition-colors duration-(--dur-fast) ease-out hover:bg-surface-muted sm:gap-4 sm:px-5"
    >
      <FileTypeIcon type={note.fileType} />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        {note.course && (
          <span className="truncate font-mono text-xs text-fg-muted" title={note.course.name}>
            {note.course.code} · {note.course.name}
          </span>
        )}
        {/* Kalem dış span'de (inline-block, kırpılmaz); 2 satır kırpması iç span'de */}
        <span className="marker-hover inline-block max-w-full self-start font-medium text-fg">
          <span className="line-clamp-2 break-words">{note.title}</span>
        </span>
        {/* İsim ve "dönem · boyut" ayrı gruplar: satır kırılınca yeni satır
            "·" ile başlamaz. Uzun isim kesilir, tam hali title'da. */}
        <span className="flex flex-wrap items-baseline gap-x-3 text-sm text-fg-muted">
          <span className="min-w-0 max-w-full truncate" title={note.uploaderName}>
            {note.uploaderName}
          </span>
          <span className="flex shrink-0 items-baseline gap-x-2 whitespace-nowrap">
            <span>{note.term}</span>
            <Dot />
            <span className="font-mono text-xs">
              <span className="sr-only">{type}, </span>
              {formatFileSize(note.fileSize)}
            </span>
          </span>
        </span>
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="hidden size-5 shrink-0 text-fg-subtle transition-transform duration-(--dur-fast) ease-out group-hover:translate-x-0.5 motion-reduce:transition-none sm:block"
      >
        <path d="m8 5 5 5-5 5" />
      </svg>
    </Link>
  );
}

function Dot(): ReactNode {
  return (
    <span aria-hidden="true" className="text-fg-subtle">
      ·
    </span>
  );
}

export type NoteListProps = {
  notes: NoteCardProps["note"][];
  /** Liste boşken gösterilecek içerik. Verilmezse varsayılan boş durum çıkar. */
  empty?: ReactNode;
};

/** Not listesi: tek çerçeve içinde, aralarında çizgi olan satırlar. */
export function NoteList({ notes, empty }: NoteListProps) {
  if (notes.length === 0) {
    return (
      empty ?? (
        <div className="flex flex-col items-start gap-2 rounded-lg border border-dashed border-border-strong p-8">
          <p className="text-lg font-semibold tracking-tight">
            Bu derse henüz not yüklenmemiş
          </p>
          <p className="max-w-prose text-fg-muted">
            İlk notu sen bırakabilirsin. Bir sonraki dönem birinin işine yarar.
          </p>
          <Link
            href="/yukle"
            className="group mt-2 font-medium text-fg underline underline-offset-4"
          >
            <span className="marker-hover">Not yükle</span>
          </Link>
        </div>
      )
    );
  }
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface p-1">
      {notes.map((n) => (
        <li key={n.id}>
          <NoteCard note={n} />
        </li>
      ))}
    </ul>
  );
}
