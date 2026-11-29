// Sahte sürüm. Gerçeği C yazar, imzalar değişmez.
import type { Note, NoteStatus } from "@/lib/types";
import { requireAdmin } from "@/lib/auth";
import data from "../../seed/fixtures/notes.json";

// Modül içi kopya; setNoteStatus bunu günceller (sunucu yeniden başlayınca sıfırlanır).
const store: Note[] = structuredClone(data.notes) as unknown as Note[];

export async function listNotesByCourse(courseId: string): Promise<Note[]> {
  return store
    .filter((n) => n.courseId === courseId && n.status === "active")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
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
