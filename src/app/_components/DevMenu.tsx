"use client";
// Sahibi: Kişi D. SADECE GELİŞTİRME: test sayfalarına menüden hızlı erişim.
// layout.tsx bunu yalnızca NODE_ENV !== "production" iken gösterir; yayında çıkmaz.
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { setDevRoleAction } from "@/lib/dev-role";

const ROLE_OPTIONS = [
  { value: "student", label: "Öğrenci" },
  { value: "admin", label: "Admin" },
  { value: "misafir", label: "Misafir" },
] as const;

function readRoleCookie(): string | null {
  const m = document.cookie.match(/(?:^|; )notla-dev-rol=([^;]*)/);
  return m ? decodeURIComponent(m[1]) : null;
}

const groups: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Geliştirici",
    links: [
      { href: "/dev/bilesenler", label: "Bileşen vitrini" },
      { href: "/dev/not-karti?data=worst", label: "Not kartı: en kötü veri" },
      { href: "/dev/not-karti?data=empty", label: "Not kartı: boş liste" },
      { href: "/dev/not-karti?data=many", label: "Not kartı: 1.000 not" },
    ],
  },
  {
    title: "Örnek sayfalar",
    links: [
      { href: "/dersler/ymm4123", label: "Ders sayfası (YMM4123)" },
      { href: "/notlar/e0000000-0000-4000-8000-000000000002", label: "Not sayfası (önizlemeli)" },
      { href: "/notlar/e0000000-0000-4000-8000-000000000004", label: "Not sayfası (önizlemesiz)" },
      { href: "/olmayan-bir-sayfa", label: "404 sayfası" },
    ],
  },
  {
    title: "Admin (rolü Admin yap)",
    links: [
      { href: "/admin", label: "Yönetim" },
      { href: "/admin/raporlar", label: "Raporlar" },
    ],
  },
  {
    title: "Taslak sayfalar",
    links: [
      { href: "/giris", label: "Giriş (A)" },
      { href: "/profil", label: "Profil (A)" },
      { href: "/dersler", label: "Dersler (B)" },
      { href: "/ders-oner", label: "Ders öner (B)" },
      { href: "/yukle", label: "Not yükle (C)" },
      { href: "/kvkk", label: "KVKK" },
      { href: "/kullanim-sartlari", label: "Kullanım şartları" },
    ],
  },
];

export function DevMenu({ fakeUser }: { fakeUser: string | null }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const [role, setRole] = useState<string | null>(fakeUser);
  const [pending, startTransition] = useTransition();

  // Seçili rol çerezde. Menü açılınca oku (sunucu sadece .env varsayılanını bilir).
  function syncRole(e: React.SyntheticEvent<HTMLDetailsElement>) {
    if (fakeUser && e.currentTarget.open && !pending) {
      setRole(readRoleCookie() ?? fakeUser);
    }
  }

  function pickRole(next: string) {
    setRole(next);
    startTransition(async () => {
      await setDevRoleAction(next);
      router.refresh();
    });
  }

  // Sayfa değişince menüyü kapat (layout yeniden yüklenmediği için açık kalıyordu)
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  // Dışarı tıklayınca ya da Esc ile kapat
  useEffect(() => {
    function close(e: MouseEvent | KeyboardEvent) {
      const d = ref.current;
      if (!d?.open) return;
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !d.contains(e.target as Node)) {
        d.open = false;
      }
    }
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <details ref={ref} onToggle={syncRole} className="relative">
      <summary
        className="flex h-9 cursor-pointer list-none items-center rounded-md border border-dashed border-border-strong px-2 font-mono text-xs font-medium text-fg-muted hover:text-fg [&::-webkit-details-marker]:hidden"
        title="Geliştirici menüsü (sadece geliştirmede)"
      >
        DEV
      </summary>
      <div className="absolute left-0 top-full z-30 mt-2 max-h-[75vh] w-72 sm:left-auto sm:right-0 overflow-y-auto rounded-lg border border-border bg-surface p-2 shadow-md">
        {fakeUser ? (
          <div className="flex flex-col gap-1.5 px-2 pb-3 pt-1">
            <p id="dev-rol" className="font-mono text-xs text-fg-muted">
              Şu an: {pending ? "değişiyor…" : (ROLE_OPTIONS.find((r) => r.value === role)?.label ?? role)}
            </p>
            <div role="radiogroup" aria-labelledby="dev-rol" className="grid grid-cols-3 gap-1 rounded-md bg-surface-muted p-1">
              {ROLE_OPTIONS.map((r) => {
                const active = role === r.value;
                return (
                  <button
                    key={r.value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    disabled={pending}
                    onClick={() => !active && pickRole(r.value)}
                    className={[
                      "rounded px-2 py-1 text-xs font-medium transition-colors duration-(--dur-fast)",
                      active
                        ? "bg-marker text-marker-fg shadow-sm"
                        : "text-fg-muted hover:bg-surface hover:text-fg",
                    ].join(" ")}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="px-2 pb-2 pt-1 font-mono text-xs text-fg-muted">
            Sahte kullanıcı: <span className="text-fg">yok (gerçek giriş)</span>
          </p>
        )}
        {groups.map((g) => (
          <div key={g.title} className="border-t border-border py-1">
            <p className="px-2 pb-1 pt-2 text-xs font-medium text-fg-muted">{g.title}</p>
            <ul>
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group block rounded-md px-2 py-1.5 text-sm text-fg hover:bg-surface-muted"
                  >
                    <span className="marker-hover">{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}
