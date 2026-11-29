// Sahibi: Kişi C
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourseByCode } from "@/lib/catalog";
import { countNotesByCourse, listNotesByCourse } from "@/lib/notes";
import { requireUser } from "@/lib/auth";
import { NoteList, buttonClassName } from "@/components/ui";

const PAGE_SIZE = 20;
const MAX_SHOWN = 500;

// Cache Components açık: oturum/params okuyan sayfa istek anında render edilir.
export const instant = false;

export default async function DersPage({
  params,
  searchParams,
}: {
  params: Promise<{ kod: string }>;
  searchParams: Promise<{ goster?: string }>;
}) {
  // Yükleyenlerin gerçek adı görünür: sadece giriş yapmış öğrenciler.
  await requireUser();
  const { kod } = await params;
  const course = await getCourseByCode(decodeURIComponent(kod));
  if (!course) notFound();
  // ?goster=40 → ilk 40 not. "Daha fazla göster" 20'şer artırır.
  const { goster } = await searchParams;
  const parsed = Number.parseInt(goster ?? "", 10);
  const shown = Number.isFinite(parsed)
    ? Math.min(Math.max(parsed, PAGE_SIZE), MAX_SHOWN)
    : PAGE_SIZE;
  const [notes, total] = await Promise.all([
    listNotesByCourse(course.id, { limit: shown }),
    countNotesByCourse(course.id),
  ]);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="flex flex-col gap-2">
        <p className="font-mono text-sm text-fg-muted">{course.code}</p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight">
          {course.name}
        </h1>
        <p className="text-fg-muted">
          {total > 0 ? `${total} not paylaşıldı` : "Henüz not yok"}
        </p>
      </header>
      <NoteList notes={notes} />
      {total > notes.length && shown < MAX_SHOWN && (
        <Link
          href={`?goster=${shown + PAGE_SIZE}`}
          scroll={false}
          className={buttonClassName({ variant: "secondary", className: "self-center" })}
        >
          Daha fazla göster ({total - notes.length} not daha)
        </Link>
      )}
    </main>
  );
}
