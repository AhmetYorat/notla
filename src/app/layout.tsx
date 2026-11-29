import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { template: "%s · Notla", default: "Notla" },
  description: "BANÜ öğrencileri için not paylaşım platformu",
};

const navLinks = [
  { href: "/dersler", label: "Dersler" },
  { href: "/yukle", label: "Yükle" },
  { href: "/profil", label: "Profil" },
];

const linkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-fg-muted transition-colors duration-(--dur-fast) ease-out hover:bg-surface-muted hover:text-fg";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className="h-full">
      <body className="flex min-h-full flex-col bg-bg text-fg">
        <header className="border-b border-border bg-surface">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 px-4 py-2 sm:px-6">
            <Link
              href="/"
              className="rounded-md px-1 py-2 text-lg font-semibold tracking-tight text-fg"
            >
              Notla
            </Link>
            <nav aria-label="Ana menü">
              <ul className="flex items-center gap-1">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>
        <div className="flex flex-1 flex-col">{children}</div>
        <footer className="border-t border-border">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-4 py-6 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <nav aria-label="Alt bilgi">
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                <li>
                  <Link href="/kullanim-sartlari" className="hover:text-fg">
                    Kullanım şartları
                  </Link>
                </li>
                <li>
                  <Link href="/kvkk" className="hover:text-fg">
                    KVKK
                  </Link>
                </li>
              </ul>
            </nav>
            <p>IEEE BANÜ CS</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
