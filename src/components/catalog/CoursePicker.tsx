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
    <div>
      <label htmlFor={inputId} className="block text-sm font-medium">
        Ders ara (kod veya ad)
      </label>
      <input
        id={inputId}
        type="search"
        autoComplete="off"
        value={query}
        onChange={(e) => handleChange(e.target.value)}
        className="mt-1 w-full rounded-sm border px-3 py-2"
      />
      <p className="sr-only" role="status" aria-live="polite">
        {isPending ? "Aranıyor" : `${results.length} sonuç`}
      </p>
      {results.length > 0 && (
        <ul className="mt-2 divide-y rounded-sm border">
          {results.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onSelect(c)}
                className="w-full px-3 py-2 text-left hover:bg-black/5 focus-visible:bg-black/5"
              >
                <span className="font-mono">{c.code}</span> — {c.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
