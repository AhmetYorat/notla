// Sahibi: Kişi D. Kullanan: C (/yukle).

export type UploadProgressProps = {
  /** 0–1 arası. null: ne kadar kaldığı bilinmiyor (örn. sunucu dosyayı kontrol ediyor). */
  value: number | null;
  /** Çubuğun üstündeki durum yazısı. Örn. "Yükleniyor", "Dosya kontrol ediliyor" */
  label: string;
};

/**
 * Yükleme ilerlemesi: kalemle çiziliyormuş gibi dolan kalın, düz uçlu çizgi.
 * Dolum transform (scaleX) ile: akıcı. Belirsiz durumda kalem çubukta gidip gelir;
 * hareket azaltma açıksa sabit yarım çubuk görünür.
 */
export function UploadProgress({ value, label }: UploadProgressProps) {
  const pct = value === null ? null : Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span className="text-fg">{label}</span>
        {pct !== null && (
          <span className="font-mono text-xs tabular-nums text-fg-muted">%{pct}</span>
        )}
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct ?? undefined}
        className="relative h-3 overflow-hidden rounded-sm bg-surface-muted"
      >
        {pct === null ? (
          <span className="upload-indeterminate absolute inset-y-0 left-0 w-1/3 rounded-[2px] bg-marker-strong" />
        ) : (
          <span
            className="absolute inset-0 origin-left rounded-[2px] bg-marker-strong transition-transform duration-(--dur-base) ease-out"
            style={{ transform: `scaleX(${pct / 100})` }}
          />
        )}
      </div>
    </div>
  );
}
