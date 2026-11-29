"use server";
// Sahibi: Kişi D. Sunucu aksiyonları herkese açık uç noktadır: yetki ve girdi
// kontrolü burada değil, çağrılan fonksiyonlarda (requireUser/requireAdmin) yapılır;
// burada sadece tür/biçim süzülür.
import { revalidatePath } from "next/cache";
import {
  createReport,
  hideNoteAndResolve,
  resolveReport,
  type CreateReportResult,
} from "@/lib/reports";
import { isReportReason } from "@/lib/report-reasons";

export async function submitReportAction(
  noteId: unknown,
  reason: unknown,
  details: unknown,
): Promise<CreateReportResult> {
  if (typeof noteId !== "string" || !isReportReason(reason)) {
    return { ok: false, error: "invalid" };
  }
  const text = typeof details === "string" ? details : null;
  const result = await createReport({ noteId, reason, details: text });
  if (result.ok) revalidatePath("/admin", "layout");
  return result;
}

export async function resolveReportAction(formData: FormData): Promise<void> {
  const id = formData.get("reportId");
  if (typeof id !== "string") return;
  await resolveReport(id);
  revalidatePath("/admin", "layout");
}

export async function hideNoteAction(formData: FormData): Promise<void> {
  const id = formData.get("reportId");
  if (typeof id !== "string") return;
  await hideNoteAndResolve(id);
  revalidatePath("/admin", "layout");
  revalidatePath("/dersler", "layout");
}
