// Sahibi: Kişi D
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import Script from "next/script";
import { ThemeToggle, buttonClassName } from "@/components/ui";
import { DevMenu } from "./_components/DevMenu";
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

// Paylaşım görselinin (opengraph-image) tam adresi için. Alan adı belli olunca
// NEXT_PUBLIC_SITE_URL ayarlanır; Vercel'de yoksa proje adresi kullanılır.
// "||" bilerek: .env.example kopyalanınca değer boş metin ("") olur, ?? onu yakalamaz.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { template: "%s · Notla", default: "Notla" },
  description: "BANÜ öğrencileri için not paylaşım platformu",
  openGraph: {
    siteName: "Notla",
    locale: "tr_TR",
    type: "website",
  },
};

const linkClass =
  "group inline-flex items-center rounded-md px-3 py-2 text-sm font-medium text-fg-muted";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`h-full ${geist.variable} ${geistMono.variable}`}
      // Tema betiği data-theme'i React'tan önce yazar; bu fark beklenen bir şey.
      suppressHydrationWarning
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
              {/* GEÇİCİ, sadece geliştirmede: test sayfaları menüsü. Yayında görünmez. */}
              {process.env.NODE_ENV !== "production" && (
                <DevMenu fakeUser={process.env.DEV_FAKE_USER || null} />
              )}
              <ThemeToggle />
              <Link href="/dersler" className={linkClass}>
                <span className="marker-hover [--marker-tilt:-1.5deg]">Dersler</span>
              </Link>
              <Link href="/profil" className={linkClass} aria-label="Profil">
                {/* Telefonda ikon, geniş ekranda yazı; ikisi de kalemle boyanır */}
                <span className="marker-hover inline-flex items-center [--marker-tilt:-1.5deg]">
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
                </span>
              </Link>
              {/* Menüde sakin (secondary): koyu modda beyaz primary hap logodaki
                  kalemle yarışıyordu. Hover'da yine kalemle boyanır. */}
              <Link
                href="/yukle"
                className={buttonClassName({
                  variant: "secondary",
                  size: "sm",
                  className: "ml-1 shadow-none",
                })}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="size-4"
                >
                  <path d="M10 4.5v11M4.5 10h11" />
                </svg>
                {/* Telefonda kısa: menü tek satıra sığsın */}
                <span className="sm:hidden">Yükle</span>
                <span className="hidden sm:inline">Not yükle</span>
              </Link>
            </nav>
          </div>
        </header>
        {/* İlk boyamadan önce kayıtlı temayı uygula (açık/koyu yanıp sönmesin).
            beforeInteractive: HTML'e gömülür, Next kodundan önce çalışır.
            Anahtar ThemeToggle'daki THEME_STORAGE_KEY ile aynı. */}
        <Script id="notla-tema" strategy="beforeInteractive">
          {`try{var t=localStorage.getItem("notla-tema");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`}
        </Script>
        <div className="flex flex-1 flex-col">{children}</div>
        <footer className="border-t border-border">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <nav aria-label="Alt bilgi">
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                <li>
                  <Link href="/kullanim-sartlari" className="group">
                    <span className="marker-hover [--marker-tilt:-1.5deg]">Kullanım şartları</span>
                  </Link>
                </li>
                <li>
                  <Link href="/kvkk" className="group">
                    <span className="marker-hover [--marker-tilt:-1.5deg]">KVKK</span>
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
