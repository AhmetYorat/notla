// Sahte sürüm. Gerçeği C yazar, imzalar değişmez.
import type { Course, Note, NoteStatus, NoteWithThumbnail } from "@/lib/types";
import { getCourseById } from "@/lib/catalog";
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

/** Ana sayfa: son yüklenen aktif notlar, dersiyle birlikte (yeniden eskiye). */
export async function listRecentNotes(
  limit = 6,
): Promise<(NoteWithThumbnail & { course: Course | null })[]> {
  const recent = store
    .filter((n) => n.status === "active")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
  return Promise.all(
    recent.map(async (n) => ({
      ...withThumbnail(n),
      course: await getCourseById(n.courseId),
    })),
  );
}

/** Ana sayfa: en çok aktif notu olan dersler. */
export async function listPopularCourses(
  limit = 6,
): Promise<{ course: Course; noteCount: number }[]> {
  const counts = new Map<string, number>();
  for (const n of store) {
    if (n.status === "active") counts.set(n.courseId, (counts.get(n.courseId) ?? 0) + 1);
  }
  const top = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
  const result: { course: Course; noteCount: number }[] = [];
  for (const [courseId, noteCount] of top) {
    const course = await getCourseById(courseId);
    if (course) result.push({ course, noteCount });
  }
  return result;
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
