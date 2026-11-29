"use client";
import { useSyncExternalStore } from "react";

/** localStorage anahtarı; layout'taki ilk boyama betiği de aynısını okur. */
export const THEME_STORAGE_KEY = "notla-tema";

type Theme = "system" | "light" | "dark";
const ORDER: Theme[] = ["system", "light", "dark"];
const LABELS: Record<Theme, string> = {
  system: "Sistem",
  light: "Açık",
  dark: "Koyu",
};

function read(): Theme {
  const v = document.documentElement.dataset.theme;
  return v === "light" || v === "dark" ? v : "system";
}

const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function apply(next: Theme) {
  const root = document.documentElement;
  if (next === "system") {
    delete root.dataset.theme;
    localStorage.removeItem(THEME_STORAGE_KEY);
  } else {
    root.dataset.theme = next;
    localStorage.setItem(THEME_STORAGE_KEY, next);
  }
  listeners.forEach((l) => l());
}

/**
 * Tema düğmesi: Sistem → Açık → Koyu. Seçim tarayıcıda saklanır.
 * İlk boyamadan önce temayı layout'taki küçük betik uygular (yanıp sönme olmaz).
 */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, read, () => "system" as Theme);
  const next = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length];

  return (
    <button
      type="button"
      onClick={() => apply(next)}
      aria-label={`Tema: ${LABELS[theme]}. ${LABELS[next]} temaya geç`}
      title={`Tema: ${LABELS[theme]}`}
      className="group inline-flex size-9 items-center justify-center rounded-md text-fg-muted"
    >
      <span className="marker-hover inline-flex size-6 items-center justify-center [--marker-tilt:-1.5deg]">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          {theme === "light" && (
            <>
              <circle cx="10" cy="10" r="3.5" />
              <path d="M10 2.5v1.5M10 16v1.5M2.5 10H4M16 10h1.5M4.7 4.7l1.06 1.06M14.24 14.24l1.06 1.06M4.7 15.3l1.06-1.06M14.24 5.76l1.06-1.06" />
            </>
          )}
          {theme === "dark" && (
            <path d="M16.5 12.2A6.5 6.5 0 0 1 7.8 3.5a6.5 6.5 0 1 0 8.7 8.7Z" />
          )}
          {theme === "system" && (
            <>
              <rect x="2.75" y="3.75" width="14.5" height="10" rx="1.5" />
              <path d="M7 17h6M10 13.75V17" />
            </>
          )}
        </svg>
      </span>
    </button>
  );
}
