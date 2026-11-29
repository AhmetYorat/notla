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

const storageFormat = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });

/**
 * Depolama miktarı (ondalık birimler, R2 faturası gibi: 1 GB = 10^9 bayt).
 * 2_300_000_000 → "2,3 GB", 48_000_000 → "48 MB", 0 → "0 MB"
 */
export function formatStorageSize(bytes: number): string {
  if (bytes >= 1e9) return `${storageFormat.format(bytes / 1e9)} GB`;
  return `${storageFormat.format(Math.round(bytes / 1e6 * 10) / 10)} MB`;
}
