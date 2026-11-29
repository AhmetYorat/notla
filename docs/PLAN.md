# Notla — Ekip Planı

> BANÜ öğrencileri için not paylaşım platformu. Repo: https://github.com/AhmetYorat/notla

> IEEE BANÜ CS teknik ekibi · 4 kişi · Son güncelleme: 29 Kasım 2026

## 1. Ne yapıyoruz?

Bandırma Onyedi Eylül Üniversitesi öğrencilerinin ders notlarını paylaştığı, **sadece BANÜ öğrencilerine açık** bir web platformu.

**MVP kapsamı**

- Sadece `@ogr.bandirma.edu.tr` öğrenci maili ile kayıt. Mail kodu **sadece ilk kayıtta** hesabı aktifleştirmek için gelir, sonraki girişler mail + platform şifresiyle olur (mail kotası korunur). Personel mailleri MVP'de yok
- Fakülte → bölüm → program → ders yapısı (Bologna kataloğundan hazır gelir)
- Not yükleme (PDF / görsel), derse göre listeleme, arama, önizleme, indirme
- Yükleyenin **gerçek adı** notta görünür (profilde ad-soyad zorunlu)
- "Bu notu raporla" + admin paneli
- "Dersimi bulamadım" → ders önerisi, admin onayı

**MVP dışı (sonra):** yorum, puanlama, bildirim, profil sayfaları, mobil uygulama.

**Teknoloji:** Next.js 16 (App Router, `src/`) · Tailwind 4 · Supabase (Postgres + Auth + RLS) · Cloudflare R2 (dosyalar) · Vercel. Hepsi ücretsiz katman.

> ⚠️ Bu Next.js sürümü alıştığımızdan farklı olabilir (örn. `middleware.ts` artık `proxy.ts`). Kod yazmadan önce `node_modules/next/dist/docs/` altındaki ilgili rehberi okuyun.

## 2. Takvim

| Dönem | Hedef |
|---|---|
| **Hafta 0** · 30 Kas – 6 Ara | Sözleşme PR'ı (bkz. §5), herkesin ortamı kurulu, **alan adı kararı** (A'nın mail işi buna bağlı, bkz. §13) |
| **Aralık** · 7 – 31 Ara | Herkes kendi dilimini sahte verilerle uçtan uca bitirir |
| **Ocak** · finaller | Yavaş mod: sadece küçük düzeltmeler, zorunlu iş yok |
| **Şubat başı** · tatil | Entegrasyon haftası (sahteleri kaldır), kapalı test, ekipçe 30–50 not yükle |
| **Bahar dönemi başı** | 🚀 Yayın — kulüp tanıtımlarıyla duyuru |
| **Bahar vizelerine kadar** | Geri bildirimle iyileştirme |

## 3. Bağımsız çalışma kuralları

Amaç: **"X'in şunu bitirmesini bekliyorum" cümlesi hiç kurulmasın.**

1. **Herkes bir özelliğin baştan sona sahibi (dikey dilim).** Sayfası, veritabanı tablosu, güvenlik kuralları (RLS) ve testi aynı kişide. "Biri frontend, biri backend" bölüşümü yok, çünkü bekleme orada başlar. Arayüz de buna dahil: herkes kendi ekranını yapar, tutarlılığı ortak tasarım sistemi sağlar (bkz. §4)
2. **Önce sözleşme, sonra kod.** Hafta 0'da tablolar, tipler ve paylaşılan fonksiyonların imzaları tek bir PR ile `main`'e girer. Ondan sonra herkes bu imzalara göre yazar, içinin dolmasını beklemez.
3. **Her bağımlılığın sahte bir yedeği var.** Başkasının işi hazır değilse sahte sürümü kullanırsın (bkz. §5). Gerçeği geldiğinde imza aynı olduğu için kodun değişmez.
4. **Klasör sahipliği.** Herkes kendi klasörlerine yazar. Başkasının klasöründe değişiklik gerekiyorsa sahibine sorulur veya PR'da sahibi reviewer yapılır. Bu sayede merge conflict neredeyse hiç olmaz.
5. **Herkesin kendi veritabanı var.** Herkes Supabase'i yerelde çalıştırır (Supabase CLI + Docker). Şema değişiklikleri repodaki migration dosyalarıyla paylaşılır. Docker çalıştıramayan için ortak bir "dev" Supabase projesi açılır.
6. **1 gün kuralı.** Bir şey seni 1 günden fazla bloke ediyorsa sahte sürümle devam et ve kanala yaz. Bekleyerek geçen gün yok.

## 4. Kim neyin sahibi?

| | **Kişi A** — Giriş & Profil | **Kişi B** — Ders Kataloğu | **Kişi C** — Notlar | **Kişi D** — Moderasyon & Arayüz |
|---|---|---|---|---|
| **İsim** | _______ | _______ | _______ | _______ |
| **Sayfalar** | `/giris`, `/auth/*`, `/profil` | `/dersler` (göz at + ara), `/ders-oner`, `/admin/ders-talepleri` | `/dersler/[kod]` (dersin notları), `/notlar/[id]`, `/yukle` | `/` (ana sayfa), ortak layout + menü, `/admin`, `/admin/raporlar`, `/kullanim-sartlari`, `/kvkk` |
| **Tablolar** | `profiles` | `faculties`, `departments`, `programs`, `courses`, `program_courses`, `course_requests` | `notes` + R2 bucket | `reports` |
| **Ortak kod** | `src/lib/auth.ts`, `src/proxy.ts` | `src/lib/catalog.ts`, `<CoursePicker>` | `src/lib/notes.ts` | `DESIGN.md`, `src/components/ui/*`, `<ReportButton>` |
| **Ekstra** | Mail gönderimi (Supabase + Resend SMTP), alan adı kısıtı | Bologna seed script'i (`scripts/seed-bologna`) | R2 yükleme/indirme yetkisi, dosya tipi/boyut kontrolü, önizleme | Tasarım dili, mobil görünüm, yasal metinler |

**Sen (proje sorumlusu)** bu dört kişiden biri olarak kendi dilimini yaparken ek olarak: Hafta 0 sözleşme PR'ını hazırlar, PR'ları inceler ve haftalık toplantıyı yönetirsin.

### Arayüz: herkes kendi ekranını yapar, D tasarım sistemini sağlar (29 Kasım 2026)

Herkes kendi sayfasının arayüzünü de yapar (dikey dilim). Site yine tek elden çıkmış gibi görünür, çünkü tasarım sistemi hazır ve herkes onu kullanır:

- **`DESIGN.md`** renkleri, yazıyı, boşlukları, fosforlu kalem dilini ve hover kurallarını tanımlar. Yeni renk ya da ölçü uydurulmaz.
- **`src/components/ui/`** hazır bileşenler: `Button`, `Input`, `Card`, `NoteCard`/`NoteList`, `FileTypeIcon`, `NotePreview`, `Highlight`, `ReportButton`, `ThemeToggle`, `CodeInput`, `FileDropzone`, `UploadProgress`, `UploadSuccess`, `StorageMeter`. Sayfa önce bunlarla kurulur.
- **D, bileşen sağlayıcısıdır.** Bir sayfa için yeni bir parça gerekirse (6 haneli kod kutusu, dosya sürükle-bırak alanı, adım göstergesi gibi) sahibi D'den ister, D bileşeni yapar, sahibi kullanır. Beklememek için sahibi o arada sade bir yer tutucuyla ilerler (1 gün kuralı, §3).
- **Arayüz içeren her PR'ı D onaylar** ve gerekirse cila turu yapar. Telefonda görünüm turu (Şubat) D'nin işi.
- **Özel anlar D'de:** fosforlu kalemin animasyonlu kullanıldığı nadir ekranlar (ana sayfa başlığı, 404, yükleme sonrası teşekkür ekranı).

Neden karma model değil: ekranı D, mantığı sahibi yapınca her ekranda iki kişi olur; ya D sahibinin kararlarını (fonksiyon imzaları, akış) vermek zorunda kalır ya da onu bekler. Tasarım sistemi hazır olduğu için tutarlılığı ayrı bir ekran sahipliği olmadan sağlayabiliyoruz.

## 5. Sözleşmeler (Hafta 0 PR'ı)

Bu PR `main`'e girdiği anda dört kişi de birbirini beklemeden çalışabilir. İçeriği:

### 5.1 Veritabanı şeması

Her sahibin tabloları **kendi migration dosyasında** durur (`supabase/migrations/..._a_profiles.sql` gibi). Hafta 0'da sadece kolonlar tanımlanır. RLS kurallarını her sahip kendi dilimi içinde yazar.

| Tablo | Sahip | Önemli kolonlar |
|---|---|---|
| `profiles` | A | `id` (= auth kullanıcı), `full_name` (zorunlu, gerçek ad), `program_id?`, `role` (`user`/`admin`) — kullanıcı `role`'ü **değiştiremez** (bkz. §6 A-6) |
| `faculties` | B | `id`, `name` |
| `departments` | B | `id`, `faculty_id`, `name` |
| `programs` | B | `id`, `department_id`, `name`, `level` (`onlisans`/`lisans`) |
| `courses` | B | `id`, `code` (tekil, örn. `YMM4123`), `name` |
| `program_courses` | B | `program_id`, `course_id`, `semester` — ortak dersler (FIZ1101 gibi) tek kayıt olur |
| `course_requests` | B | `id`, `code`, `name`, `requested_by`, `status` |
| `notes` | C | `id`, `course_id`, `uploader_id`, `title`, `description?`, `term` (örn. `2026-Güz`), `instructor?`, `file_path`, `file_type`, `file_size`, `status` (`pending`/`active`/`hidden`), `created_at` |
| `reports` | D | `id`, `note_id`, `reporter_id`, `reason`, `details?`, `status` (`open`/`resolved`) |

`notes.status` kolonu D'nin "notu gizle" işi için baştan konur. Adminin bu kolonu güncelleyebilmesini sağlayan RLS kuralını C yazar, D sadece kullanır.

### 5.2 Paylaşılan fonksiyonlar ve sahte sürümleri

| Sağlayan | İmza | Hafta 0'daki sahte sürüm |
|---|---|---|
| A | `getCurrentUser(): Promise<CurrentUser \| null>`<br>`requireUser()` / `requireAdmin()` | `.env.local` içindeki `DEV_FAKE_USER=student` veya `admin` ile sabit bir kullanıcı döner |
| B | `getCourseByCode(code)`, `searchCourses(query)`<br>`<CoursePicker onSelect={...} />` | `seed/fixtures/courses.json` içindeki ~10 elle yazılmış dersten okur (YMM4123 dahil) |
| C | `listNotesByCourse(courseId)`, `getNote(id)`, `setNoteStatus(id, status)` | Fixture'dan birkaç sahte not döner |
| D | `<Button>`, `<Input>`, `<Card>`, `<ReportButton noteId />` | Düz Tailwind ile sade hâlleri. Sonra D içlerini güzelleştirir, **prop'lar değişmez** |

Kurallar:
- Tipler `src/lib/types.ts` dosyasında tek yerde durur.
- Sahte veriden gerçeğe geçiş **sadece fonksiyonun içini** değiştirir. Çağıran kod değişmez.
- Bir imza değişecekse önce kanalda konuşulur, sonra tek bir küçük PR ile yapılır.

### 5.3 Proje iskeleti

- Klasör yapısı (§4'teki sayfalar boş `page.tsx` olarak)
- Supabase istemci kurulumu, `.env.example` (Supabase + R2 anahtarları)
- Yerel Supabase kurulumu için README adımları
- CI: her PR'da `lint` + `typecheck` + `build` + `supabase test db` (RLS testleri, bkz. §12)
- `DESIGN.md` ilk sürümü (D) ve ortak skill seti `.claude/skills/` altında (bkz. §9)

## 6. Kişi bazlı yol haritası

Her kişinin işleri **sırayla** yazıldı. Hiçbir madde başkasının bitirmesini gerektirmiyor.

**Kişi A — Giriş & Profil**
1. Kayıt: mail + şifre ile `signUp`, Supabase mailine gelen 6 haneli kodla (`verifyOtp`, type `signup`) hesap aktifleşir. Sonraki girişler `signInWithPassword`, mail gitmez
   - Şifre platforma özeldir. Kayıt ekranında "UBYS şifrenizi kullanmayın" uyarısı olur
   - Şifre sıfırlama da mail kodu ile olur (nadir). Oturum süresi uzun tutulur (refresh token), böylece kullanıcı sık sık giriş yapmaz
2. Sadece `@ogr.bandirma.edu.tr` kabul (hem arayüzde hem sunucuda)
3. Resend (veya benzeri) SMTP bağlantısı. Supabase'in kendi mail limiti çok düşük. Mail sadece kayıt ve şifre sıfırlamada gittiği için ücretsiz kota rahat yeter
   - ⚠️ Resend, **doğrulanmış bir alan adı** olmadan başkalarına mail göndermez. Alan adı gelene kadar A kendi mailiyle test eder, ama gerçek kayıt akışı alan adına bağlı
4. `proxy.ts` ile giriş yapmamış kullanıcıyı `/giris`'e yönlendirme
5. İlk girişte ad-soyad (zorunlu) ve program seçtiren kısa profil ekranı
6. `profiles` RLS: herkes kendi profilini düzenler, isimler giriş yapmış herkese görünür
   - **`role` kolonu kullanıcıya kapalı:** bir trigger, admin olmayan birinin `role`'ü değiştirmesini engeller. Yoksa herkes kendini admin yapabilir
   - İlk admin elle atanır: Supabase SQL editöründen `update profiles set role = 'admin' where id = '...'`
7. **Hesabımı sil** (KVKK): `/profil`'de buton, onaydan sonra auth kullanıcısı ve profil silinir. Notlara ne olacağı §13'te açık karar

**Kişi B — Ders Kataloğu**
1. Bologna seed script'i: her programın son 3–4 müfredatını çeker, koda göre birleştirir, seçmeli grup satırlarını (`BLMSEC3.YY` gibi) atar, sonucu `seed/courses.json`'a yazar. İstekler arası bekleme konur, tek seferlik çalışır
2. Fakülte → program → ders göz atma sayfası
3. Ders kodu/adıyla arama (Türkçe karakter duyarsız: "fizik" = "FİZİK")
4. `<CoursePicker>` bileşeni (C'nin yükleme formunda kullanılacak)
5. "Dersimi bulamadım" formu + admin onay sayfası

**Kişi C — Notlar**
1. Cloudflare R2 ile yükleme: bucket **private** olur. Sadece PDF/JPG/PNG, **en fazla 20 MB**. Akış:
   1. Kullanıcı formu gönderir → sunucu giriş ve günlük sınırı kontrol eder, notu **`pending`** olarak oluşturur
   2. Sunucu kısa ömürlü yükleme linki (presigned URL) üretir. Link **dosya boyutunu ve türünü de imzalar**, böylece tarayıcı başka boyutta dosya gönderemez
   3. Tarayıcı dosyayı doğrudan R2'ye yükler
   4. Tarayıcı "bitti" der → sunucu R2'deki dosyanın **gerçek boyutuna ve ilk baytlarına** (PDF/JPG/PNG imzası) bakar. Uyuyorsa not `active` olur, uymuyorsa dosya ve not silinir
   - R2, Supabase'in RLS kurallarını bilmez. Bu yüzden indirme de sunucudan geçer: not `active` ve kullanıcı giriş yapmışsa kısa ömürlü bir indirme linki verilir. R2 anahtarları asla tarayıcıya gitmez
   - **Temizlik:** 24 saatten eski `pending` notlar ve dosyaları günde bir silinir (Vercel Cron)
   - **Önizleme:** Yükleme sırasında tarayıcı küçük bir önizleme üretir (PDF'in ilk sayfası `pdf.js` ile, fotoğrafın küçüğü canvas ile; ~200px, WebP, 15–30 KB) ve R2'ye asıl dosyanın yanına koyar. Anahtarı `notes.thumbnail_path`'e yazılır. Not sayfasında (`/notlar/[id]`, `<NotePreview>`) sunucu kısa ömürlü link üretir (`NoteWithThumbnail.thumbnailUrl`). Listelerde önizleme yok, dosya türü kutusu var (DESIGN.md). Önizleme üretilemezse kart dosya türü etiketini gösterir, yükleme yine de başarılı olur
2. Kötüye kullanım ve depolama sınırları:
   - Kullanıcı başına **günde en fazla 10 yükleme** (sunucuda, `notes` tablosundan sayılır)
   - Görseller yüklenmeden önce tarayıcıda küçültülür (en uzun kenar ~2000 px, JPEG ~%80). Telefondan çekilen 8 MB'lık fotoğraf ~500 KB'a iner
3. `/yukle` formu (ders seçimi için `<CoursePicker>`)
4. `/dersler/[kod]`: dersin bilgisi + notları, yeniden eskiye
5. `/notlar/[id]`: önizleme, indirme, yükleyen adı, `<ReportButton>`
6. `notes` RLS: `active` notları giriş yapmış herkes görür, kullanıcı sadece kendi notunu düzenler/siler, admin `status` değiştirebilir

**Kişi D — Moderasyon & Arayüz**
1. ✓ `DESIGN.md` (v2, fosforlu kalem dili) + ortak layout, üst menü, tema düğmesi, `components/ui`
2. ✓ Ana sayfa (son yüklenenler, popüler dersler, arama kutusu)
3. ✓ `<ReportButton>` + `reports` tablosu ve RLS (testleriyle)
4. ✓ `/admin/raporlar`: açık raporlar, "notu gizle", "raporu kapat"
   - ✓ `/admin` ana sayfasında toplam depolama kullanımı (R2 ücretsiz alanı 10 GB), 8 GB'ı geçince uyarı. R2'yi beklemeden `notes.file_size` toplamından hesaplanır (`admin_storage_usage()`, sadece admin; gizli notlar da sayılır)
5. ✓ Kullanım şartları + KVKK aydınlatma metni + telif bildirimi (taslak, hukuki inceleme bekliyor, §13)
6. **Bileşen sağlayıcısı (§4):** istek geldikçe yeni ortak bileşenler. ✓ Şimdiden belli olanlar hazır: 6 haneli kod kutusu `CodeInput` (A), dosya sürükle-bırak alanı `FileDropzone` ve `UploadProgress` (C), teşekkür ekranı `UploadSuccess` (C). Canlı örnekler: `/dev/bilesenler`
7. Arayüz PR'larını onaylama ve cila turu
8. Mobil görünüm turu (bütün sayfalar, Şubat'ta)

## 7. Entegrasyon (Şubat başı)

Sahte sürümlerin gerçekleriyle değiştirildiği tek hafta. Sıra:

1. A'nın gerçek `getCurrentUser`'ı → `DEV_FAKE_USER` kaldırılır
2. B'nin gerçek seed'i → fixture dersler kaldırılır
3. C'nin gerçek notları + D'nin raporlama akışı uçtan uca test edilir
4. Kulüpten 10–20 kişiyle kapalı test

İmzalar Hafta 0'dan beri aynı kaldığı için bu hafta büyük kod değişikliği değil, **ayar ve test haftası** olmalı.

## 8. Git ve PR düzeni

- Repo **public**. GitHub Free'de branch koruması sadece public repolarda var, Vercel Hobby'de de ekipçe deploy sorunsuz olur
- Public olduğu için: **anahtar, şifre, `.env` dosyası asla commit edilmez.** Gerçek değerler sadece `.env.local` ve Vercel ortam değişkenlerinde durur, repoda sadece `.env.example` (boş değerlerle) olur
- `main` korumalı, doğrudan push yok
- Branch adı: `<isim>/<kısa-konu>` (örn. `elif/upload-form`)
- Küçük PR'lar (ideal: 1–2 günlük iş). En az 1 onay. Başka birinin klasörüne dokunuyorsa o kişi onaylar
- CI yeşil olmadan merge yok
- Migration dosyaları asla sonradan düzenlenmez. Değişiklik yeni bir migration ile yapılır

## 9. Ortak tasarım ve AI skill'leri

**Sorun:** Dört kişi ayrı sayfalar yapıyor. Herkes AI'a kendi tarzında yazdırırsa site dört farklı siteye benzer.

**Çözüm iki parça:**

1. **`DESIGN.md` tek kaynak.** Repo kökünde durur, sahibi D. Renkler, yazı tipleri, boşluklar, köşe yarıçapları, animasyon süreleri ve eğrileri (token'lar) burada yazılı. Kimse yeni renk veya ölçü uydurmaz, buradaki token'ları kullanır. Değişiklikler sadece PR ile ve D'nin onayıyla girer.
2. **Ortak skill seti.** [Emil Kowalski'nin skill'leri](https://github.com/emilkowalski/skills) (MIT lisanslı) Hafta 0 PR'ında repoya `.claude/skills/` altına eklenir. Claude Code kullanan herkes repoyu açtığında aynı kurallarla çalışır, kimsenin ayrıca kurmasına gerek kalmaz. Mobil uygulamaya yönelik olanlar (`animate-expo`, `write-swift`) eklenmez.

**Ne zaman hangisi?**

| Durum | Skill | Nasıl |
|---|---|---|
| Yeni bileşen, hover/press durumları, genel cila | `emil-design-eng` | Otomatik, normal şekilde iste |
| Bir şeye animasyon eklemek | `animate` | Otomatik |
| Toast, modal, ikon gibi bir kütüphane seçimi | `pick-ui-library` | `/pick-ui-library` yaz. Seçimi D yapar, `DESIGN.md`'ye yazar, herkes aynısını kullanır |
| Sayfan bitti, PR açmadan önce | `break-ui` | "Bu sayfayı en kötü verilerle dene" |
| Telefonda kontrol | `mobile-native` | Otomatik ("telefonda düzgün görünsün") |
| Oturumda tasarım düzeltmesi yaptın | `learn-taste` | Oturum sonunda `/learn-taste`. Düzeltmeyi `DESIGN.md`'ye kural olarak ekler, PR ile D onaylar |
| Hangisini kullanacağını bilmiyorsun | `ask-emil` | `/ask-emil` yazıp durumu anlat |

Claude Code kullanmayan biri için skill'ler zorunlu değil. **`DESIGN.md`'ye uymak herkes için zorunlu.**

## 10. Haftalık ritim

- **Haftada 1 kez, 20 dk:** herkes 3 soruya cevap verir: Ne bitti? Bu hafta ne yapacağım? Beni bloke eden bir şey var mı?
- Bloke olan → §3'teki 1 gün kuralı
- Ocak'ta toplantı iki haftada bire iner

## 11. "Bitti" ne demek?

Bir iş şu durumda bitmiş sayılır:
- `main`'e merge edilmiş ve CI yeşil
- Telefonda da düzgün görünüyor
- RLS kuralı yazılmış ve **otomatik testi var** (`supabase/tests/`, bkz. §12)
- Sahte veriyle de, (varsa) gerçek veriyle de çalışıyor
- Arayüz işiyse: `DESIGN.md`'ye uyuyor ve `break-ui` ile en kötü veriyle (uzun ders adı, boş liste, uzun isim) denenmiş

## 12. Güvenlik ve işletme

Kimsenin dilimine tam oturmayan ama atlanırsa pahalıya patlayacak işler.

| Konu | Ne yapılır | Sahip |
|---|---|---|
| **RLS testleri** | Her sahip kendi tabloları için `supabase/tests/` altına test yazar: "öğrenci başkasının notunu silemez", "öğrenci kendini admin yapamaz", "`hidden` not görünmez" gibi. CI'da `supabase test db` ile çalışır. Güvenlik tamamen bu kurallara dayandığı için elle denemek yetmez | Her tablo sahibi |
| **Yedek** | Supabase ücretsiz katmanında otomatik yedek **yok**. Haftalık bir GitHub Action `supabase db dump` alır, **şifreler** (age/gpg) ve ayrı bir private R2 bucket'ına (`notla-backups`) yükler. ⚠️ Repo public olduğu için yedek asla Actions artifact'ı olarak bırakılmaz, herkes indirebilir | Proje sorumlusu |
| **Depolama bütçesi** | R2 ücretsiz alanı 10 GB. Görsel küçültme + günlük yükleme sınırı (§6 C-2) + admin panelinde doluluk göstergesi (§6 D-4) | C + D |
| **Supabase duraklatma** | Ücretsiz proje 1 hafta hiç kullanılmazsa duraklatılır. Yayından sonra sorun olmaz, Ocak'taki sessiz dönemde dev projesi durabilir (panelden tek tıkla açılır) | Proje sorumlusu |
| **KVKK hakları** | Hesap silme (§6 A-7), aydınlatma metni (§6 D-5). Yedeklerde silinen kullanıcı en fazla 4 hafta kalır (eski yedekler silinir) | A + D |

## 13. Kararlar

**Verilen (28 Kasım 2026)**
- Görünen ad: **gerçek ad** (ad-soyad zorunlu)
- Giriş: **sadece öğrenci** (`@ogr.bandirma.edu.tr`), personel MVP'de yok
- Mail kodu: **sadece ilk kayıtta** hesap aktifleştirme (ve şifre sıfırlama). Normal giriş mail + platform şifresi (29 Kasım 2026)
- Dosya deposu: **Cloudflare R2** (private bucket, presigned URL)
- Maksimum dosya boyutu: **20 MB**
- Proje adı: **Notla** (29 Kasım 2026)
- Repo: **public** (29 Kasım 2026)
- Arayüz iş bölümü: **herkes kendi ekranını yapar**, D tasarım sistemini ve yeni bileşenleri sağlar, arayüz PR'larını onaylar (§4, 29 Kasım 2026)

**Açık**
- [ ] **Yasal metinler:** taslaklar hazır (`/kvkk`, `/kullanim-sartlari`). Yayından önce: veri sorumlusu ve iletişim e-postası `src/lib/site.ts`'e yazılacak, metinler hukukçuya/üniversite hukuk birimine okutulacak, sonra `legalDraft: false`. Kayıt ekranında (A) şartlara ve aydınlatma metnine bağlantı olacak
- [ ] **Alan adı — Hafta 0 bitmeden.** A'yı bloke eder: alan adı olmadan doğrulama maili gitmez
- [ ] Hesap silinince notlar: silinsin mi, yoksa "Silinmiş kullanıcı" adıyla kalsın mı? (Öneri: kalsın, isim kaldırılır. İsteyen önce notlarını kendisi silebilir)
