import Link from "next/link";
import type { ReactNode } from "react";
import type { Note } from "@/lib/types";
import { fileTypeLabel, formatFileSize } from "./format";

export type NoteCardProps = {
  note: Pick<
    Note,
    "id" | "title" | "uploaderName" | "term" | "fileType" | "fileSize"
  >;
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
      <span
        aria-hidden="true"
        className="flex h-11 w-9 shrink-0 items-end justify-center sm:h-12 sm:w-10 rounded-sm border border-border-strong bg-surface pb-1.5 font-mono text-xs font-medium text-fg-muted"
      >
        {type}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        {/* -mx-1 px-1: line-clamp kırpmasın diye kalem kenar payına yer açar */}
        <span className="-mx-1 line-clamp-2 break-words px-1 font-medium text-fg">
          <span className="marker-hover">{note.title}</span>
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
            className="mt-2 font-medium text-fg underline underline-offset-4"
          >
            Not yükle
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
