# Notla

BANÜ öğrencileri için not paylaşım platformu. IEEE BANÜ CS topluluğu projesi.

Ne yaptığımız, kim neyin sahibi, takvim ve kurallar: **[docs/PLAN.md](docs/PLAN.md)**. Tasarım kuralları: **[DESIGN.md](DESIGN.md)**.

## Yerel kurulum

Gerekenler: **Node 20.9+** ve **Docker** (yerel Supabase için).

```bash
npm install
npx supabase start          # yerel Supabase'i Docker'da başlatır
cp .env.example .env.local  # sonra değerleri aşağıdaki komuttan doldur
npx supabase status         # API URL ve anon key burada yazar
```

`.env.local` içinde Supabase değerlerini `npx supabase status` çıktısından doldur. Giriş akışı hazır olmadan çalışmak için sahte kullanıcı kullan:

```bash
# .env.local
DEV_FAKE_USER=student   # veya admin
```

Sonra:

```bash
npm run dev                 # http://localhost:3000
```

Diğer komutlar:

```bash
npm run lint
npm run typecheck
npm run build
npx supabase test db        # RLS testleri (supabase/tests/)
```

## Güvenlik uyarısı

Bu repo **public**. **Anahtar, şifre ve `.env*` dosyaları asla commit edilmez.** Gerçek değerler sadece `.env.local` ve Vercel ortam değişkenlerinde durur; repoda yalnızca değerleri boş `.env.example` bulunur. Yanlışlıkla bir anahtar commit edersen hemen proje sorumlusuna haber ver, anahtar yenilenmelidir.

## Docker çalıştıramıyorsan

Ortak bir "dev" Supabase projesi açılır (bkz. [PLAN §3, kural 5](docs/PLAN.md) ve §5). Proje sorumlusundan dev projesinin URL ve anon key değerlerini iste, `.env.local` dosyana yaz. Dev projesine şema değişikliği elle yapılmaz, sadece repodaki migration'larla uygulanır.

## Katkı

- Branch adı: `<isim>/<kısa-konu>`, `main`'e doğrudan push yok, küçük PR'lar, en az 1 onay, CI yeşil olmadan merge yok (PLAN §8).
- Arayüzde yalnızca `DESIGN.md` token'ları ve `src/components/ui/` bileşenleri kullanılır.
- Claude Code kullananlar için ortak skill seti: [.claude/skills/](.claude/skills/README.md).
