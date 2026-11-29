import { useId } from "react";
import type { InputHTMLAttributes } from "react";

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  label: string;
  error?: string;
  hint?: string;
  /** Verilmezse otomatik üretilir. */
  id?: string;
};

export function Input({
  label,
  error,
  hint,
  id,
  className,
  ...props
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy =
    [props["aria-describedby"], hintId, errorId].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={inputId} className="text-sm font-medium text-fg">
        {label}
      </label>
      {/* Odaklanınca alanın alt kenarına soldan sağa kalem çizgisi çekilir
          (satırın altını çizmek gibi). Çerçeve nötr kalır; hatada çizgi kırmızı. */}
      <div className="relative">
        <input
          {...props}
          id={inputId}
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={describedBy}
          className={[
            "peer h-11 w-full rounded-md border bg-surface px-3 text-base text-fg shadow-sm",
            "placeholder:text-fg-subtle",
            "transition-colors duration-(--dur-fast) ease-out",
            "hover:border-fg-subtle disabled:opacity-50",
            error ? "border-danger" : "border-border-strong",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
        />
        <span
          aria-hidden="true"
          className={[
            "pointer-events-none absolute inset-x-1.5 bottom-0 h-[3px] origin-left scale-x-0 rounded-full",
            "transition-transform duration-(--dur-base) ease-out motion-reduce:transition-none",
            "peer-focus:scale-x-100",
            error ? "bg-danger" : "bg-marker-strong",
          ].join(" ")}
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
