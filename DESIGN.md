# Notla Tasarım Rehberi

Tek kaynak. Sahibi: **Kişi D**. Herkes kendi ekranını bu kurallar ve `src/components/ui/` bileşenleriyle yapar; yeni bir bileşen gerekirse D'den istenir, arayüz PR'larını D onaylar (PLAN §4). Renk, yazı, boşluk, köşe, gölge ve animasyon değerleri sadece burada tanımlıdır ve `src/app/globals.css` içindeki `@theme` bloğuyla **birebir aynıdır**.

## Kural

**Kimse yeni renk, ölçü, gölge veya süre uydurmaz. Buradaki token'ları kullanır.** Bir token eksikse ya da değişmesi gerekiyorsa PR açılır, `DESIGN.md` ile `globals.css` birlikte değişir ve **D onaylar**. Rastgele hex, `text-[13px]`, `p-[7px]`, `rounded-[9px]`, `duration-[250ms]` yazılmaz. (`globals.css` Tailwind'in varsayılan renk, yazı ve köşe paletini kapatır; token dışı sınıflar etkisiz kalır.)

Hissiyat: **modern ve sade, ama birkaç yerde gerçekten özel.** Zeminin %95'i sakin: nötr renkler, mürekkep siyahı butonlar, ince çizgiler, bol boşluk. Kalan %5'te imzamız devreye girer: **fosforlu kalem** (bkz. aşağıda). Özel anlar az olduğu için özel kalır.

Sürüm: **v2** (29 Kasım 2026).

## Renkler

Tailwind sınıfı olarak kullanılır: `bg-bg`, `text-fg-muted`, `border-border`, `bg-accent`...  Koyu mod `prefers-color-scheme` ile otomatik gelir, bileşenlerde ayrıca `dark:` yazılmaz.

| Token | Açık | Koyu | Kullanım |
|---|---|---|---|
| `bg` | `#f3f2ed` | `#121211` | Sayfa zemini |
| `surface` | `#fbfaf7` | `#1b1b1a` | Kart, input, menü |
| `surface-muted` | `#ebeae4` | `#252523` | Hover zemini, ikincil alan |
| `border` | `#dedcd4` | `#333330` | Çizgi, kart kenarı |
| `border-strong` | `#c4c2b9` | `#4a4a46` | Input kenarı |
| `fg` | `#1c1c1a` | `#ededeb` | Ana metin |
| `fg-muted` | `#5c5c57` | `#a3a39d` | İkincil metin |
| `fg-subtle` | `#65655f` | `#8c8c86` | İpucu, yer tutucu (sadece büyük/yardımcı metin) |
| `accent` | `#18181b` | `#eceae3` | Mürekkep: birincil buton, bağlantı, odak halkası |
| `accent-hover` | `#3f3f46` | `#d6d4cc` | Mürekkep üstüne gelince |
| `accent-soft` | `#eceae3` | `#26262a` | Hafif vurgulu zemin |
| `accent-fg` | `#fafaf9` | `#18181b` | Mürekkep zemini üstündeki metin |
| `marker` | `#e2ff5c` | `#d4f53c` | **Sadece fosforlu kalem** (logo, `<Highlight>`, metin seçimi) |
| `marker-fg` | `#1a2000` | `#1a2000` | Kalem üstündeki metin |
| `marker-strong` | `#c2ec00` | `#d4f53c` | İnce kalem çizgisi ve küçük ikonlar (arama ikonu, input alt çizgisi, dosya alanı, ilerleme çubuğu). Açık modda kalemin daha doygun fosforlu tonu: parlak `marker` beyazda kayboluyor |
| `danger` | `#c62828` | `#f87171` | Hata, silme |
| `danger-hover` | `#a81f1f` | `#fca5a5` | Danger üstüne gelince |
| `danger-soft` | `#fdecec` | `#3a1717` | Hata mesajı zemini |
| `danger-fg` | `#ffffff` | `#2a0a0a` | Danger zemini üstündeki metin |
| `grid` | `#e6e4dc` | `#242422` | Sadece kareli defter zemini çizgisi (CSS değişkeni `--c-grid`, Tailwind sınıfı yok) |

Başka renk yok. `marker` zemin rengi olarak kullanılmaz; **tek istisna ana buton** (`primary`): sayfadaki en önemli işlem markanın rengiyle işaretlenir. Durum bilgisini sadece renkle verme, metin veya ikon da ekle.

## Kareli defter zemini

Sayfa zemini (`body`) silik kareli defter deseni taşır: 28px kareler, 1px `grid` çizgisi. Üstte görünür, ~900px'te kağıda karışıp kaybolur; sayfayla birlikte kayar. `globals.css`'te tek yerde, resim dosyası yok. Kartlar, input'lar ve menüler kendi düz zemini (`surface`) ile üstünde durur; yazının doğrudan ızgara üstüne geldiği uzun metin alanı yapma. Çizgi rengi her zaman `border`'dan belirgin şekilde soluk kalır, yoksa kart kenarlarıyla karışır.

## Tema

Açık/koyu varsayılan olarak sistem tercihini izler. Üst menüdeki tema düğmesi (`<ThemeToggle>`) Sistem → Açık → Koyu arasında geçer; seçim tarayıcıda (`localStorage`, `notla-tema`) saklanır ve `<html data-theme>`'e yazılır. İlk boyamadan önce `layout.tsx`'teki `beforeInteractive` betiği uygular, sayfa yanıp sönmez. Koyu değerler `globals.css`'te iki yerde aynıdır (`[data-theme="dark"]` ve sistem koyu + seçim yok); bir renk değişirse ikisi birlikte değişir.

## İkonlar ve paylaşım görseli

`src/app/favicon.ico`, `icon.png`, `apple-icon.png`: eğik kalem kare içinde "N". `src/app/opengraph-image.png` (1200×630): WhatsApp/Twitter önizlemesi; koyu zemin, logo, kalemle vurgulu başlık. Hepsi Geist ile üretildi; değiştirirken aynı dili koru. Paylaşım linklerinin tam adresi için `NEXT_PUBLIC_SITE_URL` (alan adı belli olunca).

## Fosforlu kalem (imza)

Notla'nın kimliği: ders notunun altını fosforlu kalemle çizmek. Nerede kullanılır:

1. **Logo:** "Notla" kelimesinin tamamı kalemle çizili (layout'ta, sabit, animasyonsuz)
2. **`<Highlight>`:** Bir ekranda logo dışında **en fazla 1 tane**, 1–3 kelimelik kısa metin. Örnek: ana sayfa başlığındaki "tek yerde."
3. **Metin seçimi:** `::selection` kalem rengindedir (global)
4. **Hover = kalem (sitenin ortak dili):** Fareyle üzerine gelinen her şey kalemle boyanır. Sadece fareli cihazlarda ve klavye odağında (`focus-visible`).
   - **Bağlantılar ve metin:** `group` sınıflı öğenin içindeki `<span className="marker-hover">` yazının tamamı kalemle boyanır (`--dur-base`). **Varsayılan düz**: açı sabit olduğu için uzun yazıda eğik kalem yazıdan kayar. Sadece kısa olduğu bilinen yerler (menü, alt bilgi, tema düğmesi) `[--marker-tilt:-1.5deg]` ile logodaki gibi eğik olur. Uzunluğu değişebilen metne (başlık, ders adı) eğim verme. Menü, alt bilgi, not kartı başlığı, ders arama sonuçları, not sayfasındaki ders bağlantısı.
   - **Butonlar:** `primary` zaten kalem renginde; hover'da logodaki gibi -1.5° eğilir ve bir ton koyulaşır. `secondary` ve `ghost` `marker-sweep` alır: hafif eğik kalem soldan sağa butonu boyar. `ink` alternatif ana buton (eski primary): koyu dolu, koyu modda beyaz, yazının altı her zaman fosforlu kalemle çizili, hover'da kalem butonu tamamen boyar (`marker-sweep`). `danger` durağanken yumuşak (açık kırmızı zemin, kırmızı yazı), hover'da tam kırmızı. **Pasif** butonlar içi boş, kesikli çerçeveli ve soluk yazılı ("şu an kullanılamaz"). `danger` hariç (kırmızı anlam taşır).
   - **Dosya kutusu:** Not kartında kutunun çevresi kalemle çizilir (`.marker-outline`, `--dur-draw`).
   - **İstisna:** Form seçenekleri (radyo/onay satırları) bağlantı değildir, sade `surface-muted` hover kullanır.
   - Yeni bir bağlantı yazarken `hover:text-fg` gibi kendi hover'ını yazma; `group` + `marker-hover` kullan.

`<Highlight animate>` kalemi soldan sağa çizer (`--dur-hero`, 650ms). **Sadece nadir görülen yerlerde** (ana sayfa başlığı, ilk yükleme sonrası teşekkür ekranı gibi). Listeler, ders sayfaları, sık açılan ekranlar animasyonsuz kullanır. Bileşen iki katmanlıdır: animasyon sırasında metin hiçbir an görünmez olmaz (koyu mod dahil).

## Yazı

**Geist** ve **Geist Mono**, `next/font` ile `layout.tsx`'te yüklenir (`latin-ext` alt kümesi Türkçe harfler için şart). Kendi sunucumuzdan gelir, Google'a istek gitmez.

- `font-sans`: Geist (yedek: sistem fontu)
- `font-mono`: Geist Mono. Ders kodları (`YMM4123`), adım numaraları, dosya boyutları
- Ağırlıklar: 400 (gövde), 500 (etiket, buton), 600 (başlık). Başka yok.

| Token | Boyut / satır | Kullanım |
|---|---|---|
| `text-xs` | 12px / 16px | Rozet, dipnot |
| `text-sm` | 14px / 20px | Etiket, yardımcı metin, menü |
| `text-base` | 16px / 24px | Gövde, input (iOS'ta zoom olmasın diye input hep 16px) |
| `text-lg` | 18px / 28px | Kart başlığı, giriş paragrafı |
| `text-xl` | 22px / 28px | Bölüm başlığı |
| `text-2xl` | 28px / 34px | Sayfa başlığı |
| `text-3xl` | 36px / 40px | Büyük sayfa başlığı |
| `text-4xl` | 48px / 52px | Ana sayfa başlığı, mobil (sadece `/`) |
| `text-5xl` | 60px / 64px | Ana sayfa başlığı, geniş ekran (sadece `/`) |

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
| `--dur-slow` | 260ms | Panel, diyalog (arayüzde en uzunu bu) |
| `--dur-hero` | 650ms | **Sadece** `<Highlight animate>` (nadir görülen imza anı, arayüz kuralının tek istisnası) |
| `--dur-draw` | 600ms | **Sadece** `.marker-outline`: kalemin dosya kutusunun çevresini çizişi. Bilerek yavaş ve **sabit hızlı (`linear`)**: kalem hareketi gibi baştan sona aynı hızla ilerler, kullanıcı çizildiğini görür. Ayrılınca `--dur-fast`'te söner |

Sınıf olarak: `duration-(--dur-fast)`, `ease-out`.

Press geri bildirimi: butonda `active:scale-[0.97]` (tek izinli köşeli değer). Açılan öğeler `scale-0`'dan değil `scale-95` + `opacity-0`'dan başlar.

## Odak halkası

Klavyeyle odaklanan her etkileşimli öğede görünür: `:focus-visible` → 2px `accent` (mürekkep) çizgi, 2px dışarıda offset. `globals.css` bunu global verir; `outline-none` yazılmaz. Form öğeleri (radyo, onay kutusu) `accent-color` ile mürekkep rengini alır. Yazı alanlarının çerçevesi nötr kalır (yeşil değil); arama ikonu `marker-strong`. **İstisna:** yazı alanlarında kalın odak çizgisi yok (tıklayınca ağır duruyordu); odak, çerçevenin `fg-muted`'a koyulaşmasıyla gösterilir (globals.css, global kural).

## Erişilebilirlik

- **Kontrast:** Metin/zemin en az 4.5:1 (büyük metin 3:1). Yukarıdaki çiftler bu hedefe göre seçildi; `fg-subtle` yalnızca yardımcı metinde.
- **Dokunma hedefi:** Buton ve input en az 44px yüksek (`md`). `sm` (36px) sadece masaüstünde yoğun ikincil işlemlerde.
- **Klavye:** Her şey Tab ile ulaşılır, sırası görsel sırayla aynıdır. Tıklanabilir şey `button` veya `a`'dır, `div` değil.
- **Etiketler:** Her input'un görünür `label`'ı vardır. Hata mesajı `aria-describedby` ile bağlanır, `aria-invalid` ayarlanır. Anlık durum mesajları `role="status"` / `role="alert"`.
- **Hareket azaltma:** `prefers-reduced-motion: reduce` iken hareket (scale, kayma) kapatılır, sadece opaklık/renk geçişi kalır. `globals.css` global kuralı içerir; bileşenlerde `motion-reduce:` ile transform'lar sıfırlanır.
- **Hover:** Tailwind `hover:` zaten sadece fare olan cihazlarda çalışır; dokunmatikte yapışan hover olmaz.
- **Dil:** `<html lang="tr">`. Görsellere anlamlı `alt`, süs görsellere `alt=""`.

## Bileşenler

`src/components/ui/` altında, `index.ts` üzerinden alınır: `Button`, `Input`, `Card`, `ReportButton`, `Highlight`, `NoteCard`, `NoteList`, `formatFileSize`, `formatStorageSize`, `fileTypeLabel`, `FileTypeIcon`, `NotePreview`, `ThemeToggle`, `CodeInput`, `FileDropzone`, `UploadProgress`, `UploadSuccess`, `StorageMeter`. **Hepsinin canlı örnekleri ve bütün durumları: `/dev/bilesenler`** (sadece geliştirmede). Yeni bir ekran yapmadan önce oraya bak. Not listesi gösteren her sayfa `<NoteList notes={...} />` kullanır, kendi kartını yazmaz.

Dosya türü kutusu (`<FileTypeIcon>`): listede notun solunda önizleme görseli **yok**, türe göre çizilmiş kutu var. PDF köşesi kıvrık sayfa, görsel (JPG/PNG) fotoğraf karesi. Neden: 48px'lik önizlemede yazı okunmuyor, gerçek fotoğraflar (yamuk, karanlık) listeyi kalabalıklaştırıyor ve koyu modda parlak beyaz kareler gözü başlıktan çekiyor.

Büyük önizleme (`<NotePreview>`): not sayfasında, 3:4 dikey sayfa, sayfanın üstü görünür. Önizleme yoksa ya da link açılmazsa dosya türü kutusu ve "Önizleme yok" yazısı çıkar, boş kutu hiçbir zaman çıkmaz. Telefonda küçük (başlık ilk ekranda kalsın). Örnek önizlemeler `public/ornek-onizleme/` altında (sadece sahte veri için). Bağlantıyı buton gibi göstermek için `buttonClassName({ variant, size })` kullan (`<Link className={buttonClassName({ size: "sm" })}>`). Yeni sayfa önce bunları kullanır; kendi buton/input stilini yazmaz.

Buton hiyerarşisi: sayfa içeriğinde **en fazla 1 `primary`** (fosforlu kalem renginde; hover'da logodaki gibi hafif eğilir ve koyulaşır). Gerisi `secondary` veya `ghost`. Yeşilin uymadığı ciddi işlemlerde (ör. admin "Onayla", "Kalıcı olarak kaldır" onayı öncesi) `primary` yerine `ink` kullanılır; ikisi aynı ekranda yan yana konmaz, çünkü iki ana işlem gibi görünür. Üst menüdeki "Not yükle" ve teşekkür ekranındaki "Notu gör" `ink`'tir (alt çizgisi kalemle çizili, hover'da kalem tamamen boyar). Prop imzaları değişmez, iç görünüm D tarafından güzelleştirilir (PLAN §5.2).

## Değişiklik süreci

1. Değişikliği ve nedenini PR açıklamasına yaz.
2. `DESIGN.md` ve `src/app/globals.css` aynı PR'da, aynı değerlerle güncellenir.
3. D onaylar. Sadece sayfa düzeni için yeni token gerekmez; önce mevcutlarla çöz.

Oturumda yaptığın tasarım düzeltmelerini kalıcı kural yapmak için `/learn-taste` (bkz. PLAN §9).

## Stres testi (break-ui)

`/dev/not-karti` sayfası (sadece geliştirmede, üretimde 404) `<NoteCard>`'ı demo, en kötü, boş, tek ve 1.000 satır verisiyle gösterir. Veri: `src/components/ui/__fixtures__/notes.ts`. Kartı değiştiren herkes PR açmadan önce bu sayfaya 320px genişlikte ve 200% yazı boyutunda bakar. Yeni bir liste/kart bileşeni yazılırsa aynı düzenle kendi test sayfası eklenir.

Not: `globals.css`'e yeni bir sınıf eklendiğinde geliştirme sunucusu (Turbopack) bazen eski CSS'i vermeye devam ediyor. Kural tarayıcıda yoksa `npm run dev`'i durdurup yeniden başlat; o da yetmezse `rm -rf .next/dev` ile önbelleği sil.

## Yeni bileşenlerin kullanımı

| Bileşen | Kim kullanır | Not |
|---|---|---|
| `Input` | Herkes (formlar) | Odaklanınca alt kenara soldan sağa kalem çizgisi çekilir (satırın altını çizmek gibi); çerçeve nötr kalır, hatada çizgi kırmızı |
| `CodeInput` | A (kayıt, şifre sıfırlama) | Görünürde 6 kutu, altta tek input: telefonun koddan doldurma önerisi ve yapıştırma çalışır. `onComplete` son rakamda bir kez çağrılır. Tamamlanınca kutular soldan sağa kalemle boyanır |
| `FileDropzone` | C (`/yukle`) | Tür ve 20 MB kontrolünü tarayıcıda yapar (hızlı geri bildirim); asıl kontrol yine sunucuda. Ortada büyük sayfa ikonu: üzerine gelince çevresi kalemle çizilir (NoteCard ile aynı) ve kesikli çerçeve kalem yeşiline döner; sürüklenince alan kalem rengine boyanır |
| `UploadProgress` | C (`/yukle`) | Kalem izi gibi kalın, düz uçlu çizgi. `value` 0–1; `null` verilirse belirsiz mod (sunucu dosyayı kontrol ederken) |
| `UploadSuccess` | C (yükleme bitince) | Yüklenen notu sitedeki `NoteCard` ile gösterir. Animasyonlu kalemin kullanıldığı nadir anlardan biri; başka yerde benzerini yapma |
| `StorageMeter` | D (`/admin`) | Depolama doluluğu. Kalem yeşili çubuk, uyarı eşiğinde ince çentik; eşik geçilince çubuk kırmızı ve altta ne yapılacağını söyleyen uyarı. Birimler ondalık (1 GB = 10⁹ bayt, R2 faturası gibi) |
