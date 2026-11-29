// Sahibi: Kişi C
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote } from "@/lib/notes";
import { getCourseById } from "@/lib/catalog";
import { requireUser } from "@/lib/auth";
import {
  Button,
  NotePreview,
  ReportButton,
  fileTypeLabel,
  formatFileSize,
} from "@/components/ui";

// Cache Components açık: oturum/params okuyan sayfa istek anında render edilir.
export const instant = false;

export default async function NotPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Yükleyenin gerçek adı görünür: sadece giriş yapmış öğrenciler.
  await requireUser();
  const { id } = await params;
  const note = await getNote(id);
  if (!note) notFound();
  const course = await getCourseById(note.courseId);

  const details: [string, string][] = [
    ["Yükleyen", note.uploaderName],
    ["Dönem", note.term],
    ...(note.instructor ? ([["Hoca", note.instructor]] as [string, string][]) : []),
    ["Dosya", `${fileTypeLabel(note.fileType)} · ${formatFileSize(note.fileSize)}`],
  ];

  return (
    <main className="mx-auto grid w-full max-w-5xl flex-1 gap-8 px-4 py-10 sm:px-6 sm:py-14 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-12">
      {/* Telefonda küçük (başlık ilk ekranda kalsın), geniş ekranda sol sütun */}
      <div className="mx-auto w-full max-w-48 sm:max-w-60 md:max-w-none">
        <NotePreview
          url={note.thumbnailUrl}
          fileType={note.fileType}
          title={note.title}
        />
      </div>

      <div className="flex min-w-0 flex-col gap-6">
        <header className="flex flex-col gap-2">
          {course && (
            <Link
              href={`/dersler/${encodeURIComponent(course.code)}`}
              className="group self-start font-mono text-sm text-fg-muted"
            >
              <span className="marker-hover">
                {course.code} · {course.name}
              </span>
            </Link>
          )}
          <h1 className="break-words text-balance text-3xl font-semibold tracking-tight">
            {note.title}
          </h1>
        </header>

        {note.description && (
          <p className="max-w-prose text-fg-muted">{note.description}</p>
        )}

        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2 border-y border-border py-4 text-sm">
          {details.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-fg-muted">{k}</dt>
              <dd className="break-words text-fg">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-start gap-3">
          {/* TODO(C): R2'den kısa ömürlü indirme linki (PLAN §6 C-1) */}
          <Button disabled title="İndirme, R2 bağlantısıyla birlikte gelecek">
            İndir
          </Button>
          <ReportButton noteId={note.id} />
        </div>
      </div>
    </main>
  );
}
