"use client";
// Sahibi: Kişi D. Kullanan: C (/yukle).
import { useId, useRef, useState } from "react";
import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE, type NoteFileType } from "@/lib/types";
import { FileTypeIcon } from "./FileTypeIcon";
import { fileTypeLabel, formatFileSize } from "./format";

export type FileDropzoneProps = {
  /** Seçili dosya (kontrollü). null: henüz seçilmedi. */
  file: File | null;
  /** Geçerli bir dosya seçilince ya da "Kaldır" ile null. */
  onFileChange: (file: File | null) => void;
  label?: string;
  /** Dışarıdan gelen hata (örn. sunucunun reddi). Kendi tür/boyut hatasını kendisi gösterir. */
  error?: string;
  disabled?: boolean;
};

const ACCEPT = ALLOWED_FILE_TYPES.join(",");

function isAllowedType(type: string): type is NoteFileType {
  return (ALLOWED_FILE_TYPES as readonly string[]).includes(type);
}

/** Tarayıcıda ön kontrol. Asıl kontrol sunucuda (PLAN §6 C-1); bu sadece hızlı geri bildirim. */
function validate(file: File): string | null {
  if (!isAllowedType(file.type)) return "Sadece PDF, JPG ya da PNG yükleyebilirsin.";
  if (file.size > MAX_FILE_SIZE) {
    return `Dosya ${formatFileSize(file.size)}; en fazla ${formatFileSize(MAX_FILE_SIZE)} olabilir.`;
  }
  if (file.size === 0) return "Dosya boş görünüyor.";
  return null;
}

/**
 * Not dosyası seçme alanı: sürükle-bırak ya da tıklayıp seç.
 * Gerçek <input type="file"> görünmez ama klavyeyle ulaşılır (Tab + Enter/Space).
 * Dosya üzerine sürüklenince çerçeve kalem yeşiline döner.
 */
export function FileDropzone({
  file,
  onFileChange,
  label = "Not dosyası",
  error,
  disabled,
}: FileDropzoneProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const shownError = localError ?? error;
  const errorId = shownError ? `${id}-error` : undefined;

  function pick(f: File | undefined) {
    if (!f) return;
    const problem = validate(f);
    setLocalError(problem);
    if (!problem) onFileChange(f);
  }

  if (file) {
    const type = isAllowedType(file.type) ? file.type : "application/pdf";
    return (
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-fg">{label}</span>
        <div className="flex items-center gap-4 rounded-lg border border-border bg-surface p-4">
          <FileTypeIcon type={type} />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-medium text-fg" title={file.name}>
              {file.name}
            </span>
            <span className="font-mono text-xs text-fg-muted">
              {fileTypeLabel(type)} · {formatFileSize(file.size)}
            </span>
          </div>
          <button
            type="button"
            disabled={disabled}
            onClick={() => {
              setLocalError(null);
              onFileChange(null);
              if (inputRef.current) inputRef.current.value = "";
            }}
            className="group shrink-0 rounded-md px-2 py-1 text-sm font-medium text-fg-muted disabled:opacity-50"
          >
            <span className="marker-hover">Kaldır</span>
          </button>
        </div>
        {error ? (
          <p className="text-sm text-danger">{error}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <span id={`${id}-label`} className="text-sm font-medium text-fg">
        {label}
      </span>
      <label
        htmlFor={id}
        onDragEnter={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={(e) => {
          // Çocuk öğeler arasında gezinirken titremesin
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (!disabled) pick(e.dataTransfer.files[0]);
        }}
        className={[
          "group flex cursor-pointer flex-col items-center gap-3 rounded-lg border-2 border-dashed px-6 py-10 text-center",
          "transition-colors duration-(--dur-fast) ease-out",
          "has-[:focus-visible]:border-marker-strong",
          dragging
            ? "border-marker-strong bg-marker/10"
            : shownError
              ? "border-danger"
              : "border-border-strong hover:border-marker-strong",
          disabled ? "pointer-events-none opacity-50" : "",
        ].join(" ")}
      >
        {/* Not kartlarındaki sayfa ikonunun büyüğü, içinde yukarı ok.
            Üzerine gelince çevresi kalemle çizilir (NoteCard ile aynı dil). */}
        <svg
          aria-hidden="true"
          viewBox="0 0 40 48"
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
          className="h-16 w-14"
        >
          <path
            d="M6 1.5h20.5L38.5 13.5v29a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4v-37a4 4 0 0 1 4-4Z"
            className={dragging ? "fill-marker stroke-marker-strong" : "fill-surface stroke-border-strong"}
            strokeWidth="1.5"
          />
          <path
            d="M26.5 1.5v8a4 4 0 0 0 4 4h8"
            className={dragging ? "fill-marker stroke-marker-strong" : "fill-surface-muted stroke-border-strong"}
            strokeWidth="1.5"
          />
          <path
            d="M2 24V5.5a4 4 0 0 1 4-4h20.5l12 12v29a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Z"
            pathLength={1}
            className="marker-outline"
            strokeWidth="3"
          />
          <path
            d="M20 36V20m0 0-5.5 5.5M20 20l5.5 5.5"
            className={dragging ? "stroke-marker-fg" : "stroke-fg-muted"}
            strokeWidth="2"
          />
        </svg>
        <span className="text-base text-fg">
          {dragging ? (
            "Bırak, yükleyelim"
          ) : (
            <>
              Dosyayı buraya sürükle ya da{" "}
              <span className="marker-hover font-medium">seç</span>
            </>
          )}
        </span>
        <span className="text-sm text-fg-muted">
          PDF, JPG ya da PNG · en fazla {formatFileSize(MAX_FILE_SIZE)}
        </span>
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={ACCEPT}
          disabled={disabled}
          aria-labelledby={`${id}-label`}
          aria-describedby={errorId}
          aria-invalid={shownError ? true : undefined}
          onChange={(e) => pick(e.target.files?.[0])}
          className="sr-only"
        />
      </label>
      {shownError ? (
        <p id={errorId} role="alert" className="text-sm text-danger">
          {shownError}
        </p>
      ) : null}
    </div>
  );
}
