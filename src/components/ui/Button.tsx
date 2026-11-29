import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium " +
  "transition-[transform,background-color,border-color,color] duration-(--dur-fast) ease-out " +
  "active:scale-[0.97] motion-reduce:active:scale-100 " +
  "disabled:pointer-events-none disabled:opacity-50";

// marker-sweep: hover'da fosforlu kalem soldan sağa butonu boyar (globals.css).
// danger bilerek hariç: kırmızı anlam taşır, kalemle boyanmaz.
const variants: Record<ButtonVariant, string> = {
  primary: "marker-sweep bg-accent text-accent-fg shadow-sm",
  secondary:
    "marker-sweep border border-border-strong bg-surface text-fg shadow-sm",
  ghost: "marker-sweep bg-transparent text-fg",
  danger: "bg-danger text-danger-fg shadow-sm hover:bg-danger-hover",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-4 text-base",
};

/**
 * Bağlantıyı (<Link>) buton gibi göstermek için. Prop'lar Button ile aynı.
 * Örnek: <Link href="/yukle" className={buttonClassName({ size: "sm" })}>
 */
export function buttonClassName({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return [base, variants[variant], sizes[size], className]
    .filter(Boolean)
    .join(" ");
}

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, className })}
      {...props}
    />
  );
}
