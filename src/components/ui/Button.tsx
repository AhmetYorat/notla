import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "ink" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium " +
  "transition-[transform,background-color,border-color,color] duration-(--dur-fast) ease-out " +
  "active:scale-[0.97] motion-reduce:active:scale-100 " +
  // Pasif: içi boş, kesikli çerçeve, soluk yazı. Gri dolu buton tıklanabilir
  // sanılıyordu; kesikli çizgi "şu an kullanılamaz" diyor (dosya alanıyla aynı dil).
  "disabled:pointer-events-none disabled:border disabled:border-dashed disabled:border-border-strong " +
  "disabled:bg-transparent disabled:text-fg-subtle disabled:shadow-none";

// primary: fosforlu kalem renginde (sayfadaki en önemli işlem markanın rengiyle).
//   Hover'da logodaki gibi hafif eğilir ve bir ton koyulaşır (btn-marker, globals.css).
// ink: alternatif ana buton (eski primary). Koyu dolu (koyu modda beyaz), yazının
//   altı her zaman kalemle çizili; hover'da kalem butonu tamamen boyar (marker-sweep). Yeşilin "kutlama" havası uymayan ciddi işlemler için
//   (ör. admin "Onayla"). primary'nin YERİNE kullanılır, yanına konmaz.
// marker-sweep: secondary/ghost hover'ında kalem soldan sağa butonu boyar.
// danger bilerek kalemsiz: kırmızı anlam taşır.
const variants: Record<ButtonVariant, string> = {
  primary: "btn-marker border border-marker-strong bg-marker text-marker-fg shadow-sm",
  ink: "marker-sweep bg-accent text-accent-fg shadow-sm underline decoration-marker-strong decoration-[3px] underline-offset-[6px] hover:decoration-transparent",
  secondary:
    "marker-sweep border border-border-strong bg-surface text-fg shadow-sm",
  ghost: "marker-sweep bg-transparent text-fg",
  // Durağanken yumuşak (açık kırmızı zemin, kırmızı yazı); üzerine gelince tam kırmızı.
  danger:
    "border border-danger/40 bg-danger-soft text-danger hover:border-danger hover:bg-danger hover:text-danger-fg",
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
