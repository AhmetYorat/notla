# Ortak AI skill seti

Bu klasör, Notla ekibinin Claude Code ile aynı tasarım kurallarıyla çalışması için repoya eklenen ortak skill setidir. Neden ve nasıl kullanıldığı: [docs/PLAN.md §9](../../docs/PLAN.md).

- **Kaynak:** https://github.com/emilkowalski/skills
- **Sürüm:** commit `64eb3de`
- **Lisans:** MIT, bkz. [LICENSE](./LICENSE). Telif notu lisans dosyasında durur, değiştirilmez.

## Neden bu skill'ler?

Dört kişi ayrı sayfalar yapıyor. Herkes AI'a kendi tarzında yazdırırsa site dört farklı siteye benzer. Bu skill'ler Claude Code'u aynı animasyon ve arayüz ilkelerine bağlar. Asıl kural kaynağı yine de repo kökündeki [`DESIGN.md`](../../DESIGN.md) dosyasıdır, skill'ler onun yerine geçmez.

| Skill | Ne için |
|---|---|
| `emil-design-eng` | Bileşen cilası, hover/press durumları, genel tasarım mühendisliği |
| `animate` | Sıfırdan animasyon eklemek |
| `review-animations` | Var olan animasyonu eleştirmek |
| `improve-animations` | Tüm kod tabanı için animasyon denetimi ve plan |
| `find-animation-opportunities` | Animasyon olması gereken yerleri bulmak |
| `remove-animations` | Gereksiz animasyonu kaldırmak |
| `animation-performance` | Takılan animasyonu düzeltmek |
| `animation-vocabulary` | "Şu efektin adı ne?" sözlüğü |
| `choreograph` | Birden çok öğenin birlikte hareketi |
| `gestures` | Sürükleme, kaydırma, sheet etkileşimleri |
| `apple-design` | Yay animasyonları, tipografi, malzeme ve derinlik |
| `mobile-native` | Telefonda "yüklü uygulama" hissi |
| `break-ui` | En kötü verilerle arayüzü kırmayı denemek (PR öncesi) |
| `pick-ui-library` | Toast, modal, ikon gibi kütüphane seçimi (seçimi D yapar) |
| `ask-sonner` | Sonner toast kütüphanesi rehberi |
| `learn-taste` | Oturumdaki tasarım düzeltmelerini `DESIGN.md` kuralına çevirmek |
| `ask-emil` | Hangi skill'i kullanacağını bilmeyenler için yönlendirme |
| `prototype` | Hızlı arayüz prototipi |

## Eklenmeyenler

`animate-expo` ve `write-swift` mobil uygulamaya (React Native, Swift) yönelik. Notla bir web uygulaması olduğu için alınmadı.

## Güncelleme

Dosyaları elle düzenlemeyin. Yeni sürüm gerekirse kaynak repodan yeni commit ile alınır, bu dosyadaki commit numarası güncellenir ve PR'ı D onaylar.
