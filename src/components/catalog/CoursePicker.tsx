"use client";
// Sahibi: Kişi B
import { useId, useRef, useState, useTransition } from "react";
import { searchCoursesAction } from "@/lib/catalog-actions";
import type { Course } from "@/lib/types";

export function CoursePicker({
  onSelect,
}: {
  onSelect: (course: Course) => void;
}) {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Course[]>([]);
  const [isPending, startTransition] = useTransition();
  const seq = useRef(0);

  function handleChange(value: string) {
    setQuery(value);
    const mine = ++seq.current;
    if (!value.trim()) {
      setResults([]);
      return;
    }
    startTransition(async () => {
      const found = await searchCoursesAction(value);
      if (mine === seq.current) setResults(found); // eski yanıtı yoksay
    });
  }

  return (
    <div className="relative">
      <label htmlFor={inputId} className="sr-only">
        Ders ara (kod veya ad)
      </label>
      <div className="relative">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-fg-subtle"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        >
          <circle cx="9" cy="9" r="6" />
          <path d="m17 17-3.5-3.5" />
        </svg>
        <input
          id={inputId}
          type="search"
          autoComplete="off"
          placeholder="Ders kodu ya da adı: YMM4123, Fizik…"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          className="h-14 w-full rounded-lg border border-border-strong bg-surface pl-12 pr-4 text-base text-fg shadow-sm transition-[border-color,box-shadow] duration-(--dur-fast) ease-out placeholder:text-fg-subtle hover:border-fg-subtle focus-visible:shadow-md"
        />
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {isPending ? "Aranıyor" : `${results.length} sonuç`}
      </p>
      {results.length > 0 && (
        <ul className="absolute inset-x-0 top-full z-10 mt-2 overflow-hidden rounded-lg border border-border bg-surface p-1 shadow-md">
          {results.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onSelect(c)}
                className="group flex w-full items-baseline gap-3 rounded-md px-3 py-2.5 text-left hover:bg-surface-muted focus-visible:bg-surface-muted"
              >
                <span className="font-mono text-sm text-fg-muted">{c.code}</span>
                <span className="marker-hover text-fg">{c.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {query.trim() && !isPending && results.length === 0 && (
        <p className="absolute inset-x-0 top-full z-10 mt-2 rounded-lg border border-border bg-surface px-4 py-3 text-sm text-fg-muted shadow-md">
          Bu isimde bir ders bulamadık.{" "}
          <a href="/ders-oner" className="group font-medium text-fg underline underline-offset-4">
            <span className="marker-hover">Dersi öner</span>
          </a>
        </p>
      )}
    </div>
  );
}
