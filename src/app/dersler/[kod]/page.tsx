// Sahibi: Kişi C
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourseByCode } from "@/lib/catalog";
import { listNotesByCourse } from "@/lib/notes";
import { requireUser } from "@/lib/auth";

// Cache Components açık: oturum/params okuyan sayfa istek anında render edilir.
export const instant = false;

export default async function DersPage({
  params,
}: {
  params: Promise<{ kod: string }>;
}) {
  // Yükleyenlerin gerçek adı görünür: sadece giriş yapmış öğrenciler.
  await requireUser();
  const { kod } = await params;
  const course = await getCourseByCode(decodeURIComponent(kod));
  if (!course) notFound();
  const notes = await listNotesByCourse(course.id);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">
        {course.code} — {course.name}
      </h1>
      {notes.length === 0 ? (
        <p className="mt-4">Henüz not yok.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {notes.map((n) => (
            <li key={n.id}>
              <Link href={`/notlar/${n.id}`} className="underline">
                {n.title}
              </Link>{" "}
              <span className="text-sm">({n.term}, {n.uploaderName})</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
