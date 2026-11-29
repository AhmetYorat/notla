// Sahibi: Kişi D
import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { listOpenReports, reasonLabel } from "@/lib/reports";
import { hideNoteAction, resolveReportAction } from "@/lib/report-actions";
import { Button } from "@/components/ui";

// Cache Components açık: oturum okuyan sayfa istek anında render edilir.
export const instant = false;

export const metadata: Metadata = { title: "Raporlar" };

const dateFormat = new Intl.DateTimeFormat("tr-TR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/Istanbul",
});

export default async function RaporlarPage() {
  await requireAdmin();
  const reports = await listOpenReports();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="flex flex-col gap-2">
        <Link href="/admin" className="group self-start text-sm text-fg-muted">
          <span className="marker-hover">← Yönetim</span>
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">Raporlar</h1>
        <p className="text-fg-muted">
          {reports.length > 0
            ? `${reports.length} açık rapor`
            : "Açık rapor yok"}
        </p>
      </header>

      {reports.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border-strong p-8">
          <p className="text-lg font-semibold tracking-tight">Her şey yolunda</p>
          <p className="mt-1 text-fg-muted">
            Yeni bir rapor gelince burada görünecek.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {reports.map((r) => (
            <li
              key={r.id}
              className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-5"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="rounded-sm bg-danger-soft px-2 py-0.5 text-xs font-medium text-danger">
                  {reasonLabel(r.reason)}
                </span>
                <span className="text-sm text-fg-muted">
                  {r.reporterName} · {dateFormat.format(new Date(r.createdAt))}
                </span>
              </div>

              <Link
                href={`/notlar/${r.noteId}`}
                className="group self-start text-lg font-medium text-fg"
              >
                <span className="marker-hover">{r.noteTitle}</span>
              </Link>

              {r.details && (
                <blockquote className="border-l-2 border-border-strong pl-3 text-fg-muted">
                  {r.details}
                </blockquote>
              )}

              <div className="flex flex-wrap gap-2">
                <form action={hideNoteAction}>
                  <input type="hidden" name="reportId" value={r.id} />
                  <Button type="submit" size="sm" variant="danger">
                    Notu gizle
                  </Button>
                </form>
                <form action={resolveReportAction}>
                  <input type="hidden" name="reportId" value={r.id} />
                  <Button type="submit" size="sm" variant="secondary">
                    Raporu kapat
                  </Button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="text-sm text-fg-subtle">
        &ldquo;Notu gizle&rdquo; notu listelerden kaldırır ve o nota ait bütün
        açık raporları kapatır. &ldquo;Raporu kapat&rdquo; notu yayında bırakır.
      </p>
    </main>
  );
}
