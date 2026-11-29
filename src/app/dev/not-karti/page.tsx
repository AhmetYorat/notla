// Sahibi: Kişi D. SADECE GELİŞTİRME: <NoteCard>/<NoteList> stres testi (break-ui).
// Üretimde 404 döner. ?data=demo|worst|empty|one|many
import Link from "next/link";
import { notFound } from "next/navigation";
import { NoteList } from "@/components/ui";
import {
  demoNotes,
  manyNotes,
  oneNote,
  worstNotes,
} from "@/components/ui/__fixtures__/notes";

export const instant = false;

const sets = {
  demo: { label: "Demo", notes: demoNotes },
  worst: { label: "En kötü", notes: worstNotes },
  empty: { label: "Boş", notes: [] },
  one: { label: "Tek", notes: oneNote },
  many: { label: "1.000 satır", notes: manyNotes },
} as const;

type Key = keyof typeof sets;

export default async function NoteCardLab({
  searchParams,
}: {
  searchParams: Promise<{ data?: string }>;
}) {
  if (process.env.NODE_ENV === "production") notFound();
  const { data } = await searchParams;
  const key: Key = data && data in sets ? (data as Key) : "demo";

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-10 pb-32 sm:px-6">
      <NoteList notes={[...sets[key].notes]} />
      <nav
        aria-label="Test verisi"
        className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full border border-border bg-surface-muted p-1 font-sans text-sm shadow-md"
      >
        {(Object.keys(sets) as Key[]).map((k) => (
          <Link
            key={k}
            href={`?data=${k}`}
            aria-current={k === key ? "page" : undefined}
            className={
              k === key
                ? "rounded-full bg-surface px-3 py-1 text-fg shadow-sm"
                : "rounded-full px-3 py-1 text-fg-muted"
            }
          >
            {sets[k].label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
