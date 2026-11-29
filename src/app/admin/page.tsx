// Sahibi: Kişi D
import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { countOpenReports } from "@/lib/reports";

// Cache Components açık: oturum okuyan sayfa istek anında render edilir.
export const instant = false;

export const metadata: Metadata = { title: "Yönetim" };

export default async function AdminPage() {
  await requireAdmin();
  const openReports = await countOpenReports();

  const cards = [
    {
      href: "/admin/raporlar",
      title: "Raporlar",
      value: openReports,
      hint: openReports > 0 ? "açık rapor bekliyor" : "açık rapor yok",
    },
    {
      href: "/admin/ders-talepleri",
      title: "Ders talepleri",
      value: null,
      hint: "Kişi B'nin sayfası",
    },
  ];

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-semibold tracking-tight">Yönetim</h1>
      <ul className="grid gap-4 sm:grid-cols-2">
        {cards.map((c) => (
          <li key={c.href}>
            <Link
              href={c.href}
              className="group flex h-full flex-col gap-2 rounded-lg border border-border bg-surface p-5 transition-colors duration-(--dur-fast) ease-out hover:bg-surface-muted"
            >
              <span className="self-start font-medium text-fg">
                <span className="marker-hover">{c.title}</span>
              </span>
              {c.value !== null && (
                <span className="font-mono text-3xl font-semibold text-fg">
                  {c.value}
                </span>
              )}
              <span className="text-sm text-fg-muted">{c.hint}</span>
            </Link>
          </li>
        ))}
      </ul>
      {/* TODO(D): depolama doluluğu (R2 10 GB, 8 GB'ta uyarı) — R2 bağlanınca (PLAN §6 D-4) */}
    </main>
  );
}
