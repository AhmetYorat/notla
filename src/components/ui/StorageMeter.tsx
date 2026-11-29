// Sahibi: Kişi D. Kullanan: /admin (R2 depolama doluluğu).
import { formatStorageSize } from "./format";

export type StorageMeterProps = {
  /** Kullanılan alan (bayt). */
  usedBytes: number;
  /** Toplam alan (bayt). R2 ücretsiz katmanı: 10 GB. */
  limitBytes: number;
  /** Bu değeri geçince uyarı verilir (bayt). Örn. 8 GB. */
  warnBytes: number;
};

/**
 * Depolama göstergesi. Normalde kalem yeşili çubuk; uyarı eşiği çubukta ince
 * bir çentikle gösterilir. Eşik geçilince çubuk kırmızıya döner ve altta
 * ne yapılacağını söyleyen bir uyarı çıkar (sadece renkle değil, metinle de).
 */
export function StorageMeter({ usedBytes, limitBytes, warnBytes }: StorageMeterProps) {
  const ratio = Math.min(1, Math.max(0, usedBytes / limitBytes));
  const pct = Math.round(ratio * 1000) / 10;
  const warnRatio = Math.min(1, warnBytes / limitBytes);
  const over = usedBytes >= warnBytes;
  const left = Math.max(0, limitBytes - usedBytes);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-fg">
          <span className="font-mono text-2xl font-semibold tabular-nums">
            {formatStorageSize(usedBytes)}
          </span>
          <span className="text-fg-muted"> / {formatStorageSize(limitBytes)}</span>
        </p>
        <span className="font-mono text-xs tabular-nums text-fg-muted">
          %{pct.toLocaleString("tr-TR")}
        </span>
      </div>
      <div
        role="meter"
        aria-label="Depolama doluluğu"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-valuetext={`${formatStorageSize(usedBytes)} / ${formatStorageSize(limitBytes)} kullanıldı`}
        className="relative h-3 overflow-hidden rounded-sm bg-surface-muted"
      >
        <span
          className={[
            "absolute inset-0 origin-left rounded-[2px]",
            over ? "bg-danger" : "bg-marker-strong",
          ].join(" ")}
          style={{ transform: `scaleX(${ratio})` }}
        />
        {/* Uyarı eşiği çentiği */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 w-px bg-fg-subtle"
          style={{ left: `${warnRatio * 100}%` }}
        />
      </div>
      {over ? (
        <p role="status" className="rounded-md border border-danger/40 bg-danger-soft px-3 py-2 text-sm text-danger">
          Depolama dolmak üzere: {formatStorageSize(left)} kaldı. Büyük ve
          gizlenmiş notları temizlemeyi ya da ücretli plana geçmeyi düşün.
        </p>
      ) : (
        <p className="text-sm text-fg-muted">
          Yaklaşık değer (önizleme görselleri hariç). {formatStorageSize(warnBytes)}&apos;ı
          geçince uyarı çıkar.
        </p>
      )}
    </div>
  );
}
