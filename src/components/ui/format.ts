import type { NoteFileType } from "@/lib/types";

const sizeFormat = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });

/** 1843200 → "1,8 MB", 512000 → "500 KB" */
export function formatFileSize(bytes: number): string {
  const kb = Math.max(1, Math.round(bytes / 1024));
  // 1000 KB ve üstü MB olarak yazılır ("1024 KB" değil "1 MB")
  if (kb < 1000) return `${kb} KB`;
  return `${sizeFormat.format(bytes / 1024 / 1024)} MB`;
}

const typeLabels: Record<NoteFileType, string> = {
  "application/pdf": "PDF",
  "image/jpeg": "JPG",
  "image/png": "PNG",
};

/** "application/pdf" → "PDF" */
export function fileTypeLabel(type: NoteFileType): string {
  return typeLabels[type] ?? "DOSYA";
}
