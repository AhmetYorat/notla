// Sahibi: Kişi D
// Hem olmayan adresler hem de notFound() çağrıları (gizli not, olmayan ders,
// öğrencinin açtığı /admin) bu sayfayı gösterir. Bilerek genel konuşur:
// sayfanın neden bulunamadığını söylemez (admin sayfalarının varlığı sızmasın).
import type { Metadata } from "next";
import Link from "next/link";
import { Highlight, buttonClassName } from "@/components/ui";
import { HomeSearch } from "./_components/HomeSearch";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
};

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 pt-16 pb-20 sm:px-6 sm:pt-24">
      <p className="font-mono text-sm text-fg-muted">404</p>
      <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
        Bu sayfanın <Highlight animate>notu alınmamış.</Highlight>
      </h1>
      <p className="max-w-xl text-lg text-fg-muted">
        Aradığın sayfa taşınmış, kaldırılmış ya da hiç olmamış olabilir. Dersini
        buradan arayabilirsin.
      </p>
      <div className="mt-2 max-w-xl">
        <HomeSearch />
      </div>
      <div className="mt-6">
        <Link href="/" className={buttonClassName({ variant: "secondary" })}>
          Ana sayfaya dön
        </Link>
      </div>
    </main>
  );
}
