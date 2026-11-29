# Notla Tasarım Rehberi

Tek kaynak. Sahibi: **Kişi D**. Renk, yazı, boşluk, köşe, gölge ve animasyon değerleri sadece burada tanımlıdır ve `src/app/globals.css` içindeki `@theme` bloğuyla **birebir aynıdır**.

## Kural

**Kimse yeni renk, ölçü, gölge veya süre uydurmaz. Buradaki token'ları kullanır.** Bir token eksikse ya da değişmesi gerekiyorsa PR açılır, `DESIGN.md` ile `globals.css` birlikte değişir ve **D onaylar**. Rastgele hex, `text-[13px]`, `p-[7px]`, `rounded-[9px]`, `duration-[250ms]` yazılmaz. (`globals.css` Tailwind'in varsayılan renk, yazı ve köşe paletini kapatır; token dışı sınıflar etkisiz kalır.)

Hissiyat: sade bir öğrenci aracı. Nötr zemin, tek vurgu rengi, az gölge, hızlı ve sakin hareket. Gösterişli değil.

## Renkler

Tailwind sınıfı olarak kullanılır: `bg-bg`, `text-fg-muted`, `border-border`, `bg-accent`...  Koyu mod `prefers-color-scheme` ile otomatik gelir, bileşenlerde ayrıca `dark:` yazılmaz.

| Token | Açık | Koyu | Kullanım |
|---|---|---|---|
| `bg` | `#fafaf9` | `#121211` | Sayfa zemini |
| `surface` | `#ffffff` | `#1b1b1a` | Kart, input, menü |
| `surface-muted` | `#f3f3f1` | `#252523` | Hover zemini, ikincil alan |
| `border` | `#e3e3df` | `#333330` | Çizgi, kart kenarı |
| `border-strong` | `#c9c9c3` | `#4a4a46` | Input kenarı |
| `fg` | `#1c1c1a` | `#ededeb` | Ana metin |
| `fg-muted` | `#5c5c57` | `#a3a39d` | İkincil metin |
| `fg-subtle` | `#6b6b66` | `#8c8c86` | İpucu, yer tutucu (sadece büyük/yardımcı metin) |
| `accent` | `#2f4fd8` | `#7c93ff` | Tek vurgu: birincil buton, bağlantı, odak |
| `accent-hover` | `#2440b8` | `#98aaff` | Vurgu üstüne gelince |
| `accent-soft` | `#eaeefc` | `#1e2547` | Vurgu tonlu hafif zemin |
| `accent-fg` | `#ffffff` | `#0e1230` | Vurgu zemini üstündeki metin |
| `danger` | `#c62828` | `#f87171` | Hata, silme |
| `danger-hover` | `#a81f1f` | `#fca5a5` | Danger üstüne gelince |
| `danger-soft` | `#fdecec` | `#3a1717` | Hata mesajı zemini |
| `danger-fg` | `#ffffff` | `#2a0a0a` | Danger zemini üstündeki metin |

Başka renk yok. Durum bilgisini sadece renkle verme, metin veya ikon da ekle.

## Yazı

Sistem yazı tipi (indirme yok, hızlı, Türkçe karakterler sorunsuz). Tek aile.

- `font-sans`: `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`
- `font-mono`: `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` (ders kodları, dosya adları)
- Ağırlıklar: 400 (gövde), 500 (etiket, buton), 600 (başlık). Başka yok.

| Token | Boyut / satır | Kullanım |
|---|---|---|
| `text-xs` | 12px / 16px | Rozet, dipnot |
| `text-sm` | 14px / 20px | Etiket, yardımcı metin, menü |
| `text-base` | 16px / 24px | Gövde, input (iOS'ta zoom olmasın diye input hep 16px) |
| `text-lg` | 18px / 28px | Kart başlığı, giriş paragrafı |
| `text-xl` | 22px / 28px | Bölüm başlığı |
| `text-2xl` | 28px / 34px | Sayfa başlığı |
| `text-3xl` | 36px / 40px | Ana sayfa başlığı (sadece `/`) |

Başlıklarda `tracking-tight`, `text-balance`. Paragraf genişliği en fazla `max-w-prose`.

## Boşluk

4px tabanlı Tailwind ölçeği. Sadece şu adımlar: `0, 1, 2, 3, 4, 6, 8, 12, 16` (= 0, 4, 8, 12, 16, 24, 32, 48, 64 px). Kart içi `p-4` (mobil) / `p-6` (geniş), bölümler arası `gap-8` veya `gap-12`. Sayfa yan boşluğu mobilde `px-4`, geniş ekranda `px-6`. İçerik genişliği `max-w-5xl` (menü ve alt bilgi dahil aynı).

## Köşe yarıçapı

| Token | Değer | Kullanım |
|---|---|---|
| `rounded-sm` | 6px | Rozet, küçük öğe |
| `rounded-md` | 10px | Buton, input |
| `rounded-lg` | 14px | Kart, panel |
| `rounded-full` | 9999px | Avatar, hap şeklinde etiket |

## Gölge

Az kullan; ayrım için önce `border`. Koyu modda gölge neredeyse görünmez, kenar çizgisine güven.

| Token | Değer | Kullanım |
|---|---|---|
| `shadow-sm` | `0 1px 2px rgb(0 0 0 / 0.06)` | Kart, buton |
| `shadow-md` | `0 6px 16px rgb(0 0 0 / 0.10)` | Açılır menü, diyalog |

## Hareket

Animasyon sadece geri bildirim ve yön tarifi içindir. Sık kullanılan, klavyeyle tetiklenen şeylere animasyon verilmez. Sadece `transform`, `opacity` ve renk geçişi; `transition: all` yazılmaz (`transition-colors`, `transition-[transform,opacity]` kullan). `ease-in` kullanılmaz.

| Token | Değer | Kullanım |
|---|---|---|
| `ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | Varsayılan eğri (giriş, hover, press) |
| `ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | Ekranda yer değiştiren öğe |
| `--dur-fast` | 120ms | Hover, renk, press |
| `--dur-base` | 180ms | Küçük açılır öğe, mesaj belirmesi |
| `--dur-slow` | 260ms | Panel, diyalog (en uzunu bu; 300ms üstü yok) |

Sınıf olarak: `duration-(--dur-fast)`, `ease-out`.

Press geri bildirimi: butonda `active:scale-[0.97]` (tek izinli köşeli değer). Açılan öğeler `scale-0`'dan değil `scale-95` + `opacity-0`'dan başlar.

## Odak halkası

Klavyeyle odaklanan her etkileşimli öğede görünür: `:focus-visible` → 2px `accent` çizgi, 2px dışarıda offset. `globals.css` bunu global verir; `outline-none` yazılmaz. Koyu zeminde de `accent` kontrastı yeterlidir.

## Erişilebilirlik

- **Kontrast:** Metin/zemin en az 4.5:1 (büyük metin 3:1). Yukarıdaki çiftler bu hedefe göre seçildi; `fg-subtle` yalnızca yardımcı metinde.
- **Dokunma hedefi:** Buton ve input en az 44px yüksek (`md`). `sm` (36px) sadece masaüstünde yoğun ikincil işlemlerde.
- **Klavye:** Her şey Tab ile ulaşılır, sırası görsel sırayla aynıdır. Tıklanabilir şey `button` veya `a`'dır, `div` değil.
- **Etiketler:** Her input'un görünür `label`'ı vardır. Hata mesajı `aria-describedby` ile bağlanır, `aria-invalid` ayarlanır. Anlık durum mesajları `role="status"` / `role="alert"`.
- **Hareket azaltma:** `prefers-reduced-motion: reduce` iken hareket (scale, kayma) kapatılır, sadece opaklık/renk geçişi kalır. `globals.css` global kuralı içerir; bileşenlerde `motion-reduce:` ile transform'lar sıfırlanır.
- **Hover:** Tailwind `hover:` zaten sadece fare olan cihazlarda çalışır; dokunmatikte yapışan hover olmaz.
- **Dil:** `<html lang="tr">`. Görsellere anlamlı `alt`, süs görsellere `alt=""`.

## Bileşenler

`src/components/ui/` altında, `index.ts` üzerinden alınır: `Button`, `Input`, `Card`, `ReportButton`. Yeni sayfa önce bunları kullanır; kendi buton/input stilini yazmaz. Prop imzaları değişmez, iç görünüm D tarafından güzelleştirilir (PLAN §5.2).

## Değişiklik süreci

1. Değişikliği ve nedenini PR açıklamasına yaz.
2. `DESIGN.md` ve `src/app/globals.css` aynı PR'da, aynı değerlerle güncellenir.
3. D onaylar. Sadece sayfa düzeni için yeni token gerekmez; önce mevcutlarla çöz.

Oturumda yaptığın tasarım düzeltmelerini kalıcı kural yapmak için `/learn-taste` (bkz. PLAN §9).
