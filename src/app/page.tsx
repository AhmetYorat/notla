import Link from "next/link";
import { Card } from "@/components/ui";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-4 py-12 sm:px-6">
      <section className="flex flex-col gap-4">
        <h1 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight">
          Ders notlarını bul, paylaş.
        </h1>
        <p className="max-w-prose text-lg text-fg-muted">
          Notla, BANÜ öğrencilerinin ders notlarını birbiriyle paylaştığı sade
          bir platform. Dersini seç, notlara göz at ya da kendi notunu yükle.
        </p>
        <div>
          <Link
            href="/dersler"
            className="inline-flex h-11 items-center justify-center rounded-md bg-accent px-4 text-base font-medium text-accent-fg shadow-sm transition-[transform,background-color] duration-(--dur-fast) ease-out hover:bg-accent-hover active:scale-[0.97] motion-reduce:active:scale-100"
          >
            Derslere göz at
          </Link>
        </div>
      </section>

      <section aria-labelledby="son-yuklenenler" className="flex flex-col gap-4">
        <h2
          id="son-yuklenenler"
          className="text-xl font-semibold tracking-tight"
        >
          Son yüklenenler
        </h2>
        <Card>
          <p className="text-base text-fg-muted">
            Yakında. Yeni yüklenen notlar burada listelenecek.
          </p>
        </Card>
      </section>
    </main>
  );
}
