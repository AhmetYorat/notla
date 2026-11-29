// Sahibi: Kişi D
import Link from "next/link";
import { Highlight, buttonClassName } from "@/components/ui";
import { HomeSearch } from "./_components/HomeSearch";

const steps = [
  {
    title: "Dersini bul",
    body: "Ders kodunu ya da adını yaz. Bütün BANÜ dersleri hazır.",
  },
  {
    title: "Notlara göz at",
    body: "Önceki dönemlerden özetler, formül kağıtları, ders notları.",
  },
  {
    title: "Sen de bırak",
    body: "Elindeki notu yükle. Bir sonraki dönem birinin işine yarar.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-20 px-4 pt-16 pb-20 sm:px-6 sm:pt-24">
      <section className="flex flex-col gap-6">
        <p className="text-sm font-medium text-fg-muted">
          Bandırma Onyedi Eylül Üniversitesi öğrencileri için
        </p>
        <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          Bütün ders notları, <Highlight animate>tek yerde.</Highlight>
        </h1>
        <p className="max-w-xl text-lg text-fg-muted">
          Öğrencilerin birbirine bıraktığı notlar. Dersini ara, göz at, sen de
          bir şey bırak.
        </p>
        <div className="mt-2 max-w-xl">
          <HomeSearch />
        </div>
      </section>

      <section aria-labelledby="nasil-calisir" className="flex flex-col gap-6">
        <h2 id="nasil-calisir" className="text-sm font-medium text-fg-muted">
          Nasıl çalışır?
        </h2>
        <ol className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-2 bg-surface p-6">
              <span className="font-mono text-sm text-fg-subtle">
                0{i + 1}
              </span>
              <h3 className="text-lg font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="text-fg-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="son-yuklenenler"
        className="flex flex-col gap-6"
      >
        <h2 id="son-yuklenenler" className="text-sm font-medium text-fg-muted">
          Son yüklenenler
        </h2>
        <div className="flex flex-col items-start gap-4 rounded-lg border border-dashed border-border-strong p-8">
          <p className="text-lg font-semibold tracking-tight">
            İlk notu sen bırak
          </p>
          <p className="max-w-prose text-fg-muted">
            Yeni yüklenen notlar burada görünecek. Elinde bir dersin özeti
            varsa birkaç dakikada paylaşabilirsin.
          </p>
          <Link href="/yukle" className={buttonClassName({ variant: "secondary" })}>
            Not yükle
          </Link>
        </div>
      </section>
    </main>
  );
}
