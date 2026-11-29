"use client";

import { useId, useState } from "react";
import type { ReportReason } from "@/lib/types";
import { Button } from "./Button";

const REASONS: { value: ReportReason; label: string }[] = [
  { value: "telif", label: "Telif hakkı ihlali" },
  { value: "yanlis_ders", label: "Yanlış ders" },
  { value: "uygunsuz", label: "Uygunsuz içerik" },
  { value: "spam", label: "Spam" },
  { value: "diger", label: "Diğer" },
];

export function ReportButton({ noteId }: { noteId: string }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<ReportReason | null>(null);
  const [details, setDetails] = useState("");
  const [done, setDone] = useState(false);
  const uid = useId();
  const legendId = `${uid}-legend`;
  const detailsId = `${uid}-details`;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!reason) return;
    // TODO(D): reports tablosuna yaz (noteId, reason, details)
    void noteId;
    setDone(true);
  }

  function close() {
    setOpen(false);
    setDone(false);
    setReason(null);
    setDetails("");
  }

  if (!open) {
    return (
      <Button variant="ghost" size="sm" onClick={() => setOpen(true)}>
        Raporla
      </Button>
    );
  }

  return (
    <form
      onSubmit={submit}
      aria-labelledby={legendId}
      className="flex w-full max-w-sm flex-col gap-3 rounded-lg border border-border bg-surface p-4 shadow-md"
    >
      <p id={legendId} className="text-sm font-medium text-fg">
        Bu notu neden raporluyorsun?
      </p>

      {done ? (
        <>
          <p role="status" className="rounded-md bg-accent-soft p-3 text-sm text-fg">
            Hafta 0: rapor henüz kaydedilmiyor
          </p>
          <div>
            <Button variant="secondary" size="sm" onClick={close}>
              Kapat
            </Button>
          </div>
        </>
      ) : (
        <>
          <div role="radiogroup" aria-labelledby={legendId} className="flex flex-col gap-1">
            {REASONS.map((r) => (
              <label
                key={r.value}
                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-2 text-base text-fg transition-colors duration-(--dur-fast) ease-out hover:bg-surface-muted"
              >
                <input
                  type="radio"
                  name={`${uid}-reason`}
                  value={r.value}
                  checked={reason === r.value}
                  onChange={() => setReason(r.value)}
                  className="size-4 accent-accent"
                />
                {r.label}
              </label>
            ))}
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor={detailsId} className="text-sm font-medium text-fg">
              Açıklama (isteğe bağlı)
            </label>
            <textarea
              id={detailsId}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={3}
              maxLength={500}
              className="w-full rounded-md border border-border-strong bg-surface px-3 py-2 text-base text-fg shadow-sm transition-colors duration-(--dur-fast) ease-out hover:border-fg-subtle"
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" size="sm" variant="danger" disabled={!reason}>
              Gönder
            </Button>
            <Button size="sm" variant="ghost" onClick={close}>
              Vazgeç
            </Button>
          </div>
        </>
      )}
    </form>
  );
}
