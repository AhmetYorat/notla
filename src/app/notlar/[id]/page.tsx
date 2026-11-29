// Sahibi: Kişi C
import { notFound } from "next/navigation";
import { getNote } from "@/lib/notes";
import { requireUser } from "@/lib/auth";
import { ReportButton } from "@/components/ui";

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

  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">{note.title}</h1>
      <dl className="mt-4 space-y-1">
        <div><dt className="inline font-medium">Yükleyen: </dt><dd className="inline">{note.uploaderName}</dd></div>
        <div><dt className="inline font-medium">Dönem: </dt><dd className="inline">{note.term}</dd></div>
        <div><dt className="inline font-medium">Boyut: </dt><dd className="inline">{(note.fileSize / 1024 / 1024).toFixed(1)} MB</dd></div>
      </dl>
      <div className="mt-6">
        <ReportButton noteId={note.id} />
      </div>
    </main>
  );
}
