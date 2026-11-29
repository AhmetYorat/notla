// Sahte sürüm. Gerçeği C yazar, imzalar değişmez.
import type { Note, NoteStatus } from "@/lib/types";
import { requireAdmin } from "@/lib/auth";
import data from "../../seed/fixtures/notes.json";

// Modül içi kopya; setNoteStatus bunu günceller (sunucu yeniden başlayınca sıfırlanır).
const store: Note[] = structuredClone(data.notes) as unknown as Note[];

/**
 * Dersin aktif notları, yeniden eskiye.
 * options.limit/offset isteğe bağlı (sayfalama); verilmezse hepsi döner.
 */
export async function listNotesByCourse(
  courseId: string,
  options: { limit?: number; offset?: number } = {},
): Promise<Note[]> {
  const { limit, offset = 0 } = options;
  const all = store
    .filter((n) => n.courseId === courseId && n.status === "active")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return limit === undefined ? all.slice(offset) : all.slice(offset, offset + limit);
}

/** Dersin aktif not sayısı ("12 not paylaşıldı", "Daha fazla göster" için). */
export async function countNotesByCourse(courseId: string): Promise<number> {
  return store.filter((n) => n.courseId === courseId && n.status === "active")
    .length;
}

export async function getNote(id: string): Promise<Note | null> {
  const n = store.find((x) => x.id === id);
  return n && n.status === "active" ? n : null;
}

export async function setNoteStatus(
  id: string,
  status: NoteStatus,
): Promise<void> {
  await requireAdmin();
  const n = store.find((x) => x.id === id);
  if (n) n.status = status;
}
