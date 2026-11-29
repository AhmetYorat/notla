// Sahibi: Kişi D. Hem tarayıcı (ReportButton) hem sunucu kullanır: sunucu
// bağımlılığı (auth, veritabanı) EKLEME, yoksa sunucu kodu tarayıcıya sızar.
import type { ReportReason } from "@/lib/types";

export const REPORT_REASONS: { value: ReportReason; label: string }[] = [
  { value: "telif", label: "Telif hakkı ihlali" },
  { value: "yanlis_ders", label: "Yanlış ders" },
  { value: "uygunsuz", label: "Uygunsuz içerik" },
  { value: "spam", label: "Spam" },
  { value: "diger", label: "Diğer" },
];

/** DB'deki kısıtla aynı (reports_rls migration). */
export const REPORT_DETAILS_MAX = 500;

export function reasonLabel(reason: ReportReason): string {
  return REPORT_REASONS.find((r) => r.value === reason)?.label ?? reason;
}

export function isReportReason(v: unknown): v is ReportReason {
  return REPORT_REASONS.some((r) => r.value === v);
}
