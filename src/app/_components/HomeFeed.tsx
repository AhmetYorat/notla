// Sahibi: Kişi D. Ana sayfanın istek anında gelen kısmı (Suspense içinde).
// Son yüklenenler yükleyenin gerçek adını gösterdiği için sadece giriş yapmış
// kullanıcıya; popüler dersler herkese.
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { listPopularCourses, listRecentNotes } from "@/lib/notes";
import { NoteList, buttonClassName } from "@/components/ui";

export async function PopularCourses() {
  const popular = await listPopularCourses(6);
  if (popular.length === 0) return null;
  return (
    <section aria-labelledby="populer-dersler" className="flex flex-col gap-6">
      <h2 id="populer-dersler" className="text-sm font-medium text-fg-muted">
        Popüler dersler
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {popular.map(({ course, noteCount }) => (
          <li key={course.id}>
            <Link
              href={`/dersler/${encodeURIComponent(course.code)}`}
              className="group flex h-full flex-col gap-1 rounded-lg border border-border bg-surface p-4 transition-colors duration-(--dur-fast) ease-out hover:bg-surface-muted"
            >
              <span className="font-mono text-xs text-fg-muted">{course.code}</span>
              <span className="self-start font-medium text-fg">
                <span className="marker-hover">{course.name}</span>
              </span>
              <span className="text-sm text-fg-muted">{noteCount} not</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export async function RecentNotes() {
  const user = await getCurrentUser();
  const notes = user ? await listRecentNotes(6) : [];

  return (
    <section aria-labelledby="son-yuklenenler" className="flex flex-col gap-6">
      <h2 id="son-yuklenenler" className="text-sm font-medium text-fg-muted">
        Son yüklenenler
      </h2>
      {!user ? (
        <EmptyBox
          title="Notları görmek için giriş yap"
          body="Notla sadece BANÜ öğrencilerine açık. Okul e-postanla giriş yapınca son yüklenen notları burada görürsün."
          href="/giris"
          cta="Giriş yap"
        />
      ) : (
        <NoteList
          notes={notes}
          empty={
            <EmptyBox
              title="İlk notu sen bırak"
              body="Yeni yüklenen notlar burada görünecek. Elinde bir dersin özeti varsa birkaç dakikada paylaşabilirsin."
              href="/yukle"
              cta="Not yükle"
            />
          }
        />
      )}
    </section>
  );
}

/** Yüklenirken: iskelet satırlar (yer kaplar, sayfa zıplamaz). */
export function RecentNotesSkeleton() {
  return (
    <section aria-label="Son yüklenenler yükleniyor" className="flex flex-col gap-6">
      <div className="h-5 w-32 rounded-sm bg-surface-muted" />
      <div className="flex flex-col gap-px overflow-hidden rounded-lg border border-border bg-border">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-4 bg-surface p-4">
            <div className="h-12 w-10 shrink-0 rounded-sm bg-surface-muted" />
            <div className="flex flex-1 flex-col gap-2">
              <div className="h-4 w-2/3 rounded-sm bg-surface-muted" />
              <div className="h-3 w-1/3 rounded-sm bg-surface-muted" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function EmptyBox({
  title,
  body,
  href,
  cta,
}: {
  title: string;
  body: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="flex flex-col items-start gap-4 rounded-lg border border-dashed border-border-strong p-8">
      <p className="text-lg font-semibold tracking-tight">{title}</p>
      <p className="max-w-prose text-fg-muted">{body}</p>
      <Link href={href} className={buttonClassName({ variant: "secondary" })}>
        {cta}
      </Link>
    </div>
  );
}
