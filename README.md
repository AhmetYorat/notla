# Notla

![Notla: Bütün ders notları, tek yerde.](src/app/opengraph-image.png)

**Notla**, Bandırma Onyedi Eylül Üniversitesi öğrencilerinin ders notlarını birbiriyle paylaştığı platform. Sadece `@ogr.bandirma.edu.tr` e-postasıyla giriş yapan öğrencilere açık. IEEE BANÜ CS öğrenci ekibi tarafından geliştiriliyor.

Bu dosya projeyi **bilgisayarına kurup çalıştırman** için. Neyi neden yaptığımız, kim neyin sahibi ve takvim için: **[docs/PLAN.md](docs/PLAN.md)**. Tasarım kuralları için: **[DESIGN.md](DESIGN.md)**.

---

## İçindekiler

1. [Hızlı başlangıç](#1-hızlı-başlangıç)
2. [Sahte kullanıcı (giriş olmadan çalışmak)](#2-sahte-kullanıcı)
3. [Faydalı adresler](#3-faydalı-adresler)
4. [Komutlar](#4-komutlar)
5. [Proje yapısı](#5-proje-yapısı)
6. [Nasıl çalışıyoruz](#6-nasıl-çalışıyoruz)
7. [Veritabanı değişikliği yapmak](#7-veritabanı-değişikliği-yapmak)
8. [Sık karşılaşılan sorunlar](#8-sık-karşılaşılan-sorunlar)
9. [Güvenlik](#9-güvenlik)

---

## 1. Hızlı başlangıç

İlk kurulum yaklaşık 10 dakika sürer; çoğu Supabase'in ilk indirmesi.

### Gerekenler

| Araç | Neden | Kontrol |
|---|---|---|
| **Node.js 20.9 veya üstü** | Next.js 16 bunu istiyor | `node -v` |
| **Docker Desktop** (açık ve çalışır durumda) | Supabase'i bilgisayarında çalıştırmak için | `docker info` hata vermemeli |
| **Git** ve repoya erişimi olan bir GitHub hesabı | Kodu çekmek ve PR açmak için | `git --version` |

Docker çalıştıramıyorsan [aşağıya](#docker-çalıştıramıyorum) bak.

### Adımlar

**1. Repoyu indir ve paketleri kur**

```bash
git clone https://github.com/AhmetYorat/notla.git
```

```bash
cd notla && npm install
```

**2. Supabase'i başlat** (Docker açık olmalı)

```bash
npx supabase start
```

İlk seferde Docker imajlarını indirdiği için birkaç dakika sürer. Bittiğinde veritabanı tabloları ve örnek dersler hazır olur.

**3. Ortam dosyasını oluştur**

```bash
cp .env.example .env.local
```

Sonra Supabase'in adres ve anahtarını gör:

```bash
npx supabase status -o env
```

Çıktıdaki iki değeri `.env.local` dosyasına yaz:

| `supabase status` çıktısı | `.env.local` içine |
|---|---|
| `API_URL` | `NEXT_PUBLIC_SUPABASE_URL` |
| `ANON_KEY` | `NEXT_PUBLIC_SUPABASE_ANON_KEY` |

Aynı dosyada sahte kullanıcıyı da aç (ne işe yaradığı [bir sonraki bölümde](#2-sahte-kullanıcı)):

```bash
DEV_FAKE_USER=student
```

Diğer değerler (R2, service role, site adresi) şimdilik **boş kalabilir**.

**4. Siteyi çalıştır**

```bash
npm run dev
```

Tarayıcıda **http://localhost:3000** adresini aç. Ana sayfada "Bütün ders notları, **tek yerde.**" yazısını görüyorsan kurulum tamam.

---

## 2. Sahte kullanıcı

Giriş sistemi (Kişi A'nın işi) bitene kadar herkes **sahte bir kullanıcıyla** çalışır. `.env.local` dosyasındaki tek satır bunu belirler:

| Değer | Ne olur |
|---|---|
| `DEV_FAKE_USER=student` | "Deneme Öğrenci" olarak giriş yapmış sayılırsın |
| `DEV_FAKE_USER=admin` | "Deneme Yönetici" olursun; `/admin` sayfaları açılır |
| boş | Gerçek giriş kullanılır (henüz hazır değil) |

Değiştirdikten sonra `npm run dev`'i durdurup yeniden başlat.

**Hızlı geçiş:** Sunucuyu yeniden başlatmadan rol değiştirmek için üst menüdeki **DEV** düğmesini aç, en üstteki **Öğrenci / Admin / Misafir** seçicisini kullan. Seçim tarayıcında çerezle saklanır ve `.env.local`'deki değeri ezer (`DEV_FAKE_USER` dolu olmalı). **Misafir** giriş yapmamış biri gibidir. Yetkiyle ilgili bir PR'ı onaylamadan önce üç rolde de bak.

Notlar, dersler ve raporlar da şimdilik **sahte veriden** gelir (`seed/fixtures/`). Fonksiyonların imzaları gerçeği gelince de aynı kalacak, yani yazdığın kod değişmeyecek (bkz. [PLAN §5](docs/PLAN.md)).

> Güvenlik: sahte kullanıcı yalnızca geliştirmede çalışır. Üretimde `DEV_FAKE_USER` tanımlıysa uygulama bilerek hata verir.

---

## 3. Faydalı adresler

En kolayı: geliştirmede menüdeki kesikli çerçeveli **DEV** düğmesi. Bütün test sayfaları ve hangi sahte kullanıcıyla girdiğin orada. (Yayındaki sitede görünmez.)

`npm run dev` ve `npx supabase start` çalışırken:

| Adres | Ne var |
|---|---|
| http://localhost:3000 | Site |
| http://localhost:3000/dersler/ymm4123 | Örnek bir ders sayfası |
| http://localhost:3000/dev/bilesenler | **Bileşen vitrini:** bütün ortak bileşenler, bütün durumlarıyla. Ekranını kurmadan önce buraya bak. Sadece geliştirmede açılır |
| http://localhost:3000/dev/not-karti | Not kartının stres testi (uzun başlık, boş liste, 1.000 not…). Sadece geliştirmede açılır |
| http://localhost:54323 | **Supabase Studio**: tabloları ve verileri görsel olarak incele |
| http://localhost:54324 | **Mailpit**: yerelde gönderilen e-postalar buraya düşer (kayıt kodu maillerini gerçek mail atmadan görmek için) |

---

## 4. Komutlar

| Komut | Ne yapar |
|---|---|
| `npm run dev` | Siteyi geliştirme modunda başlatır (değişiklikler anında görünür) |
| `npm run lint` | Kod kurallarını kontrol eder |
| `npm run typecheck` | TypeScript tip kontrolü |
| `npm run build` | Üretim derlemesi (CI de bunu çalıştırır) |
| `npx supabase start` / `stop` | Yerel Supabase'i başlatır / durdurur |
| `npx supabase db reset` | Veritabanını sıfırlar, bütün migration'ları ve örnek verileri yeniden uygular |
| `npx supabase test db` | Veritabanı güvenlik (RLS) testlerini çalıştırır |

PR açmadan önce en az şunlar geçmeli: `npm run lint`, `npm run typecheck`, `npx supabase test db`. CI her PR'da bunları zaten çalıştırır.

> `npm run build` yerelde çalıştırırken `.env.local`'deki `DEV_FAKE_USER` yüzünden hata verir (bilerek). Derlemeyi denemek için: `DEV_FAKE_USER= npm run build`

---

## 5. Proje yapısı

```
notla/
├── docs/PLAN.md              Ekip planı: kim neyin sahibi, takvim, kurallar
├── DESIGN.md                 Tasarım kuralları (renk, yazı, hover, bileşenler)
├── src/
│   ├── app/                  Sayfalar (her klasör bir adres)
│   │   ├── giris/, profil/           Kişi A
│   │   ├── dersler/, ders-oner/      Kişi B
│   │   ├── dersler/[kod]/, notlar/, yukle/   Kişi C
│   │   ├── page.tsx, admin/, kvkk/, kullanim-sartlari/   Kişi D
│   │   └── layout.tsx, globals.css   Ortak düzen ve tasarım token'ları (D)
│   ├── components/
│   │   ├── ui/               Ortak bileşenler: Button, Input, Card, NoteCard… (D)
│   │   └── catalog/          CoursePicker (B)
│   └── lib/
│       ├── types.ts          Bütün paylaşılan tipler (tek kaynak)
│       ├── auth.ts           getCurrentUser, requireUser, requireAdmin (A)
│       ├── catalog.ts        Ders arama ve listeleme (B)
│       ├── notes.ts          Not listeleme (C)
│       └── reports.ts        Raporlama (D)
├── supabase/
│   ├── migrations/           Veritabanı şeması (her sahibin kendi dosyaları)
│   ├── tests/                Güvenlik (RLS) testleri
│   └── seed.sql              Örnek dersler
├── seed/fixtures/            Sahte veriler (dersler, notlar)
└── .claude/skills/           Claude Code kullananlar için ortak tasarım skill'leri
```

Her dosyanın başında `// Sahibi: Kişi X` yazar. **Başkasının klasöründe değişiklik gerekiyorsa** önce sahibine sor ya da PR'da sahibini reviewer yap.

---

## 6. Nasıl çalışıyoruz

Ayrıntısı [docs/PLAN.md](docs/PLAN.md)'de; kısaca:

- **Herkes bir dilimin sahibi.** A giriş ve profil, B ders kataloğu, C notlar, D moderasyon ve arayüz.
- **Herkes kendi ekranını da yapar.** `src/components/ui/` bileşenleriyle ve `DESIGN.md` kurallarıyla. Yeni bir bileşen lazımsa (kod kutusu, dosya sürükle-bırak gibi) D'den iste; beklerken sade bir yer tutucuyla devam et.
- **Kimse kimseyi beklemez.** Bir şey seni 1 günden fazla bloke ediyorsa sahte sürümle devam et ve grupta yaz.
- **Tasarım:** Yeni renk ya da ölçü uydurma, `DESIGN.md`'deki token'ları kullan. Arayüz içeren her PR'ı D onaylar.

### Git düzeni

1. `main`'den yeni bir branch aç. Ad: `<isim>/<kısa-konu>`, örneğin `elif/yukle-formu`.

   ```bash
   git switch main && git pull && git switch -c elif/yukle-formu
   ```

2. Küçük adımlarla çalış, commit et, push et, **GitHub'da PR aç**.
3. CI (lint, typecheck, build, veritabanı testleri) yeşil olmalı ve **en az 1 kişi onaylamalı**. `main`'e doğrudan push kapalı.
4. Merge'den sonra yeni işe `main`'den yeni bir branch ile başla.

### Claude Code kullanıyorsan

Repo, tasarım için ortak bir skill seti içerir ([.claude/skills/](.claude/skills/README.md)); ayrıca kurman gerekmez. Arayüz işinde ne zaman hangisini kullanacağın [PLAN §9](docs/PLAN.md)'da.

---

## 7. Veritabanı değişikliği yapmak

Şema **sadece migration dosyalarıyla** değişir; Supabase Studio'dan elle tablo değiştirme.

```bash
npx supabase migration new c_notes_yeni_kolon
```

Oluşan `supabase/migrations/<tarih>_c_notes_yeni_kolon.sql` dosyasına SQL'ini yaz, sonra uygula ve test et:

```bash
npx supabase db reset
```

```bash
npx supabase test db
```

Kurallar:
- Dosya adına sahibin harfini koy (`a_`, `b_`, `c_`, `d_`).
- **Merge edilmiş bir migration'ı asla düzenleme**; değişiklik için yeni migration yaz.
- Yeni tablo açtıysan RLS'i aç ve `supabase/tests/` altına "başkasının verisine erişemiyorum" testini ekle (örnek: `10_reports_rls.test.sql`).

---

## 8. Sık karşılaşılan sorunlar

**Site tasarımsız görünüyor (renkler yok, siyah-beyaz)**
Geliştirme sunucusu bazen CSS değişikliğini ya da branch değişikliğini kaçırıyor. `npm run dev`'i durdur (`Ctrl+C`) ve yeniden başlat. Yeniden başlatmak da yetmezse önbelleği sil, sonra tekrar başlat (özellikle `git checkout` + `git pull` sonrası olur):

```bash
rm -rf .next/dev
```

**`npx supabase start` hata veriyor**
Docker Desktop açık mı? `docker info` komutu hata vermeden çalışmalı. Açıksa bir kez `npx supabase stop` deyip tekrar başlat.

**Sayfalar 500 hatası veriyor**
`.env.local` dosyan var mı ve `NEXT_PUBLIC_SUPABASE_URL` dolu mu? `DEV_FAKE_USER` değeri sadece `student` ya da `admin` olabilir.

**`/admin` 404 veriyor**
Normal: öğrenci olarak admin sayfaları bilerek "bulunamadı" der. DEV menüsünden rolü **Admin** yap (ya da `DEV_FAKE_USER=admin` yapıp sunucuyu yeniden başlat).

**Port 3000 dolu**
Next otomatik olarak 3001'e geçer; terminalde yazan adresi kullan.

**Tarayıcı konsolunda "hydration" uyarısı**
Çoğu zaman bir tarayıcı eklentisinden gelir (renk seçici, Grammarly vb.). Gizli pencerede dene; orada yoksa sorun bizde değil.

### Docker çalıştıramıyorum

Proje sorumlusundan **ortak dev Supabase projesinin** adresini ve anon anahtarını iste, 3. adımda `supabase status` yerine onları `.env.local`'e yaz. Bu durumda `npx supabase` komutlarını kullanmazsın; dev projesinin şeması sadece repodaki migration'larla güncellenir.

---

## 9. Güvenlik

Bu repo **herkese açık (public)**.

- **Anahtar, şifre ve `.env.local` asla commit edilmez.** Gerçek değerler sadece `.env.local` dosyanda ve Vercel ayarlarında durur. Repoda yalnızca değerleri boş `.env.example` vardır.
- Yanlışlıkla bir anahtar commit edersen **hemen grupta haber ver**: commit'i silmek yetmez, anahtarın yenilenmesi gerekir.
- **UBYS şifresi** platformun hiçbir yerinde istenmez ve kullanılmaz.
- Yasal metinler (`/kvkk`, `/kullanim-sartlari`) şu an **taslak**; yayından önce hukuki inceleme yapılacak ([PLAN §13](docs/PLAN.md)).
