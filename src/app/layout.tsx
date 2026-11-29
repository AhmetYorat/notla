// Sahibi: Kişi D
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { buttonClassName } from "@/components/ui";
import "./globals.css";

// latin-ext: ğ, ş, ı, İ gibi Türkçe harfler için şart.
const geist = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist",
});
const geistMono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: { template: "%s · Notla", default: "Notla" },
  description: "BANÜ öğrencileri için not paylaşım platformu",
};

const linkClass =
  "inline-flex items-center rounded-md px-3 py-2 text-sm font-medium text-fg-muted transition-colors duration-(--dur-fast) ease-out hover:text-fg";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`h-full ${geist.variable} ${geistMono.variable}`}
    >
      {/* suppressHydrationWarning: tarayıcı eklentileri (ColorZilla, Grammarly...)
          <body>'ye özellik ekliyor. Sadece body'nin kendi özelliklerini susturur,
          içerideki gerçek uyumsuzluklar yine uyarı verir. */}
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-bg text-fg"
      >
        <header className="sticky top-0 z-20 border-b border-border bg-bg/80 backdrop-blur-md">
          {/* flex-wrap: çok dar ekranda / büyük yazıda menü yana taşmaz, alt satıra iner */}
          <div className="mx-auto flex min-h-14 w-full max-w-5xl flex-wrap items-center justify-between gap-x-2 gap-y-1 px-4 py-2 sm:px-6">
            <Link
              href="/"
              aria-label="Notla ana sayfa"
              className="relative isolate rounded-md px-1.5 text-lg font-semibold tracking-tight text-marker-fg"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-[0.18em] bottom-[0.06em] -z-10 -rotate-2 rounded-sm bg-marker"
              />
              Notla
            </Link>
            <nav aria-label="Ana menü" className="flex flex-wrap items-center gap-1">
              <Link href="/dersler" className={linkClass}>
                Dersler
              </Link>
              <Link href="/profil" className={linkClass} aria-label="Profil">
                {/* Telefonda ikon, geniş ekranda yazı */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  className="size-5 sm:hidden"
                >
                  <circle cx="10" cy="7" r="3.25" />
                  <path d="M3.75 17c.9-3 3.3-4.5 6.25-4.5S15.35 14 16.25 17" />
                </svg>
                <span className="hidden sm:inline">Profil</span>
              </Link>
              <Link
                href="/yukle"
                className={buttonClassName({ size: "sm", className: "ml-1" })}
              >
                Not yükle
              </Link>
            </nav>
          </div>
        </header>
        <div className="flex flex-1 flex-col">{children}</div>
        <footer className="border-t border-border">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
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
            <p>IEEE BANÜ CS ile öğrenciler tarafından yapıldı</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
