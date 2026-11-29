"use client";
// Sahibi: Kişi D. Kullanan: A (kayıt doğrulama ve şifre sıfırlama kodu).
import { useId, useRef, useState } from "react";

export type CodeInputProps = {
  /** Görünen etiket. Örn. "E-postana gelen kod" */
  label: string;
  value: string;
  /** Sadece rakamlar gelir, uzunluk `length`'i geçmez. */
  onChange: (value: string) => void;
  /** Son rakam girilince bir kez çağrılır (otomatik gönderim için). */
  onComplete?: (value: string) => void;
  length?: number;
  error?: string;
  hint?: string;
  disabled?: boolean;
  autoFocus?: boolean;
};

/**
 * 6 haneli doğrulama kodu kutusu.
 * Görünürde ayrı kutular, altta TEK bir gerçek input: telefonun "koddan
 * doldur" önerisi (autocomplete="one-time-code"), yapıştırma ve ekran
 * okuyucular sorunsuz çalışır. Aktif kutu kalem yeşiliyle işaretlenir;
 * 6 rakam tamamlanınca kutular soldan sağa kalemle boyanır.
 */
export function CodeInput({
  label,
  value,
  onChange,
  onComplete,
  length = 6,
  error,
  hint,
  disabled,
  autoFocus,
}: CodeInputProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const active = Math.min(value.length, length - 1);
  // Tamamlanınca kutular soldan sağa kalemle boyanır (hata yoksa)
  const complete = value.length === length && !error && !disabled;

  function handleChange(raw: string) {
    const digits = raw.replace(/\D/g, "").slice(0, length);
    onChange(digits);
    if (digits.length === length && value.length !== length) {
      onComplete?.(digits);
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-fg">
        {label}
      </label>
      {/* Kutular sadece görüntü; tıklayınca gerçek input'a odaklanır. */}
      <div
        className="relative flex gap-2"
        onClick={() => inputRef.current?.focus()}
      >
        {Array.from({ length }, (_, i) => {
          const char = value[i] ?? "";
          const isActive = focused && i === active && !disabled;
          return (
            <span
              key={i}
              aria-hidden="true"
              style={complete ? { transitionDelay: `${i * 45}ms` } : undefined}
              className={[
                "flex h-14 w-11 items-center justify-center rounded-md border font-mono text-2xl font-semibold shadow-sm",
                "transition-[background-color,border-color,color] duration-(--dur-base) ease-out sm:w-12",
                complete
                  ? "border-marker bg-marker text-marker-fg"
                  : error
                    ? "border-danger bg-surface text-fg"
                    : isActive
                      ? "border-marker-strong bg-surface text-fg ring-1 ring-marker-strong"
                      : char
                        ? "border-fg-subtle bg-surface text-fg"
                        : "border-border-strong bg-surface text-fg",
                disabled ? "opacity-50" : "",
              ].join(" ")}
            >
              {char}
              {isActive && !char && (
                <span className="code-caret h-6 w-px bg-fg" />
              )}
            </span>
          );
        })}
        <input
          ref={inputRef}
          id={id}
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]*"
          maxLength={length}
          disabled={disabled}
          autoFocus={autoFocus}
          aria-invalid={error ? true : undefined}
          aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
          // Görünmez ama tıklanabilir ve odaklanabilir: kutuların üstünü kaplar.
          className="absolute inset-0 h-full w-full cursor-text border-0 bg-transparent text-transparent caret-transparent opacity-0 outline-none"
        />
      </div>
      {hint && !error ? (
        <p id={hintId} className="text-sm text-fg-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
