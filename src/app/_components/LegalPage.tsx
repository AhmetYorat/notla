// Sahibi: Kişi D. Kullanım şartları ve KVKK sayfalarının ortak düzeni.
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";

/** Yasal metin: okunaklı satır genişliği, başlık hiyerarşisi, taslak uyarısı. */
export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-fg-muted">
          Son güncelleme: {SITE.legalUpdated}
        </p>
        {SITE.legalDraft && (
          <p
            role="note"
            className="rounded-md border border-border bg-surface-muted p-3 text-sm text-fg-muted"
          >
            Bu metin taslaktır ve hukuki inceleme bekliyor. Platform yayına
            girmeden önce son hali burada yayımlanacak.
          </p>
        )}
        <div className="max-w-prose text-lg text-fg-muted">{intro}</div>
      </header>
      <article
        className={[
          "flex max-w-prose flex-col gap-4 text-fg",
          "[&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight",
          "[&_h3]:mt-2 [&_h3]:font-semibold",
          "[&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6",
          "[&_ol]:flex [&_ol]:list-decimal [&_ol]:flex-col [&_ol]:gap-2 [&_ol]:pl-6",
          "[&_li]:text-fg [&_p]:text-fg",
          "[&_strong]:font-semibold",
          "[&_table]:w-full [&_table]:text-left [&_table]:text-sm",
          "[&_th]:border-b [&_th]:border-border [&_th]:py-2 [&_th]:pr-4 [&_th]:font-medium [&_th]:text-fg-muted",
          "[&_td]:border-b [&_td]:border-border [&_td]:py-2 [&_td]:pr-4 [&_td]:align-top",
        ].join(" ")}
      >
        {children}
      </article>
    </main>
  );
}
