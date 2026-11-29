// Sahibi: Kişi D. Sahte sürüm: modül içi kayıt (sunucu yeniden başlayınca sıfırlanır).
// Gerçeğinde Supabase `reports` tablosu; kurallar supabase/migrations/*_d_reports_rls.sql.
// İmzalar değişmez.
import type { Report, ReportReason } from "@/lib/types";
import { requireAdmin, requireUser } from "@/lib/auth";
import { getNote, setNoteStatus } from "@/lib/notes";

import { isReportReason, REPORT_DETAILS_MAX } from "@/lib/report-reasons";
export { REPORT_REASONS, reasonLabel, isReportReason } from "@/lib/report-reasons";

/** Admin listesinde gösterilen rapor: notun başlığı ve raporlayanın adı eklenmiş. */
export type ReportListItem = Report & {
  noteTitle: string;
  reporterName: string;
};

// ---- Sahte kayıt ----
const FAKE_NAMES: Record<string, string> = {
  "00000000-0000-4000-8000-0000000000a1": "Deneme Öğrenci",
  "00000000-0000-4000-8000-0000000000a2": "Deneme Yönetici",
  "00000000-0000-4000-8000-0000000000b1": "Örnek Öğrenci",
};

const store: Report[] = [
  {
    id: "r0000000-0000-4000-8000-000000000001",
    noteId: "e0000000-0000-4000-8000-000000000002",
    reporterId: "00000000-0000-4000-8000-0000000000b1",
    reason: "yanlis_ders",
    details: "Bu not Kara kutu testi değil, Yazılım Mühendisliği dersine ait gibi.",
    status: "open",
    createdAt: "2026-11-28T16:20:00Z",
  },
  {
    id: "r0000000-0000-4000-8000-000000000002",
    noteId: "e0000000-0000-4000-8000-000000000003",
    reporterId: "00000000-0000-4000-8000-0000000000b1",
    reason: "telif",
    details: null,
    status: "open",
    createdAt: "2026-11-29T09:05:00Z",
  },
];

export type CreateReportResult =
  | { ok: true }
  | { ok: false; error: "invalid" | "already" | "not_found" };

/** Giriş yapmış öğrenci bir notu raporlar. Aynı notu ikinci kez raporlayamaz. */
export async function createReport(input: {
  noteId: string;
  reason: ReportReason;
  details: string | null;
}): Promise<CreateReportResult> {
  const user = await requireUser();
  const details = input.details?.trim() || null;
  if (!isReportReason(input.reason)) return { ok: false, error: "invalid" };
  if (details && details.length > REPORT_DETAILS_MAX) {
    return { ok: false, error: "invalid" };
  }
  if (!(await getNote(input.noteId))) return { ok: false, error: "not_found" };
  if (store.some((r) => r.noteId === input.noteId && r.reporterId === user.id)) {
    return { ok: false, error: "already" };
  }
  store.push({
    id: crypto.randomUUID(),
    noteId: input.noteId,
    reporterId: user.id,
    reason: input.reason,
    details,
    status: "open",
    createdAt: new Date().toISOString(),
  });
  return { ok: true };
}

/** Admin: açık raporlar, yeniden eskiye. */
export async function listOpenReports(): Promise<ReportListItem[]> {
  await requireAdmin();
  const open = store
    .filter((r) => r.status === "open")
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const items: ReportListItem[] = [];
  for (const r of open) {
    // Gizlenmiş notlar getNote'ta görünmez; başlık için yine de yer tutucu.
    const note = await getNote(r.noteId);
    items.push({
      ...r,
      noteTitle: note?.title ?? "(gizlenmiş ya da silinmiş not)",
      reporterName: FAKE_NAMES[r.reporterId] ?? "Bilinmeyen kullanıcı",
    });
  }
  return items;
}

/** Admin: açık rapor sayısı (yönetim ana sayfası için). */
export async function countOpenReports(): Promise<number> {
  await requireAdmin();
  return store.filter((r) => r.status === "open").length;
}

/** Admin: raporu kapatır (not yayında kalır). */
export async function resolveReport(reportId: string): Promise<void> {
  await requireAdmin();
  const r = store.find((x) => x.id === reportId);
  if (r) r.status = "resolved";
}

/**
 * Admin: notu gizler ve o nota ait bütün açık raporları kapatır
 * (aynı notu 5 kişi raporladıysa 5'i birden kapanır).
 */
export async function hideNoteAndResolve(reportId: string): Promise<void> {
  await requireAdmin();
  const r = store.find((x) => x.id === reportId);
  if (!r) return;
  await setNoteStatus(r.noteId, "hidden");
  for (const x of store) {
    if (x.noteId === r.noteId && x.status === "open") x.status = "resolved";
  }
}
