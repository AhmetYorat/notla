// Sahte sürüm. Gerçeği C yazar, imzalar değişmez.
import type { Note, NoteStatus, NoteWithThumbnail } from "@/lib/types";
import { requireAdmin } from "@/lib/auth";
import data from "../../seed/fixtures/notes.json";

type FixtureNote = Note & { _devThumbnail?: string | null };

// Modül içi kopya; setNoteStatus bunu günceller (sunucu yeniden başlayınca sıfırlanır).
const store: FixtureNote[] = structuredClone(data.notes) as unknown as FixtureNote[];

/**
 * Önizleme linki. Sahte sürümde public/ornek-onizleme altındaki örnek görsel.
 * TODO(C): gerçekte thumbnailPath için R2 presigned GET (kısa ömürlü) üret.
 */
function withThumbnail({ _devThumbnail, ...n }: FixtureNote): NoteWithThumbnail {
  return {
    ...n,
    thumbnailUrl: _devThumbnail ? `/ornek-onizleme/${_devThumbnail}` : null,
  };
}

/**
 * Dersin aktif notları, yeniden eskiye.
 * options.limit/offset isteğe bağlı (sayfalama); verilmezse hepsi döner.
 */
export async function listNotesByCourse(
  courseId: string,
  options: { limit?: number; offset?: number } = {},
): Promise<NoteWithThumbnail[]> {
  const { limit, offset = 0 } = options;
  const all = store
    .filter((n) => n.courseId === courseId && n.status === "active")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const page =
    limit === undefined ? all.slice(offset) : all.slice(offset, offset + limit);
  return page.map(withThumbnail);
}

/** Dersin aktif not sayısı ("12 not paylaşıldı", "Daha fazla göster" için). */
export async function countNotesByCourse(courseId: string): Promise<number> {
  return store.filter((n) => n.courseId === courseId && n.status === "active")
    .length;
}

export async function getNote(id: string): Promise<NoteWithThumbnail | null> {
  const n = store.find((x) => x.id === id);
  return n && n.status === "active" ? withThumbnail(n) : null;
}

export async function setNoteStatus(
  id: string,
  status: NoteStatus,
): Promise<void> {
  await requireAdmin();
  const n = store.find((x) => x.id === id);
  if (n) n.status = status;
}
