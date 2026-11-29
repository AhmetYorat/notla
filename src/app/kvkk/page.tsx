// Sahibi: Kişi D
// TASLAK: hukuki inceleme gerekli (src/lib/site.ts → legalDraft).
// Metin sistemin gerçekte yaptığıyla örtüşmeli: yeni bir veri ya da servis
// eklenirse bu sayfa da güncellenir.
import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { LegalPage } from "../_components/LegalPage";

export const metadata: Metadata = { title: "KVKK aydınlatma metni" };

const data = [
  {
    category: "Kimlik ve iletişim",
    items: "Ad-soyad, öğrenci e-posta adresi (@ogr.bandirma.edu.tr), programın (isteğe bağlı)",
    purpose: "Hesap açmak, yalnızca BANÜ öğrencilerinin girebilmesini sağlamak, notlarda yükleyenin adını göstermek",
    basis: "Sözleşmenin kurulması ve ifası (md. 5/2-c)",
  },
  {
    category: "Hesap güvenliği",
    items: "Şifre (sadece şifrelenmiş özeti saklanır, kimse göremez), e-posta doğrulama kodu",
    purpose: "Hesabı doğrulamak ve korumak",
    basis: "Sözleşmenin ifası (md. 5/2-c), veri sorumlusunun meşru menfaati (md. 5/2-f)",
  },
  {
    category: "Paylaşılan içerik",
    items: "Yüklediğin dosyalar ve önizlemeleri, başlık, açıklama, dönem, isteğe bağlı hoca adı",
    purpose: "Notları diğer öğrencilere sunmak",
    basis: "Sözleşmenin ifası (md. 5/2-c), ilgili kişinin kendisi tarafından alenileştirme (md. 5/2-d)",
  },
  {
    category: "Moderasyon",
    items: "Gönderdiğin raporlar (gerekçe, açıklama), hakkında yapılan raporlar",
    purpose: "Kurallara aykırı ve telif hakkını ihlal eden içeriği kaldırmak",
    basis: "Hukuki yükümlülük (md. 5/2-ç), meşru menfaat (md. 5/2-f)",
  },
  {
    category: "İşlem güvenliği",
    items: "IP adresi, tarayıcı bilgisi, giriş ve işlem zamanları (sunucu kayıtları)",
    purpose: "Kötüye kullanımı önlemek, güvenlik olaylarını incelemek",
    basis: "Hukuki yükümlülük (md. 5/2-ç), meşru menfaat (md. 5/2-f)",
  },
];

const processors = [
  ["Supabase", "Veritabanı ve kimlik doğrulama"],
  ["Cloudflare (R2)", "Yüklenen dosyaların saklanması"],
  ["Vercel", "Sitenin barındırılması"],
  ["Resend", "Doğrulama ve şifre sıfırlama e-postaları"],
];

export default function KvkkPage() {
  return (
    <LegalPage
      title="KVKK aydınlatma metni"
      intro={
        <p>
          6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında,{" "}
          {SITE.name}&apos;yı kullanırken hangi verilerini neden işlediğimizi
          ve haklarını açıklıyoruz.
        </p>
      }
    >
      <h2>1. Veri sorumlusu</h2>
      <p>
        {SITE.name}, IEEE BANÜ CS öğrenci ekibi tarafından geliştirilen ve
        yalnızca Bandırma Onyedi Eylül Üniversitesi öğrencilerine açık bir not
        paylaşım platformudur. Veri sorumlusu: {SITE.dataController}.
        İletişim: {SITE.contactEmail}.
      </p>

      <h2>2. Hangi verileri, neden işliyoruz?</h2>
      <p>
        Verilerin, hesap açarken ve platformu kullanırken senden doğrudan ve
        otomatik yollarla (form, dosya yükleme, sunucu kayıtları) toplanır.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Veri</th>
              <th>Amaç</th>
              <th>Hukuki sebep</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.category}>
                <td>
                  <strong>{d.category}:</strong> {d.items}
                </td>
                <td>{d.purpose}</td>
                <td>{d.basis}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        <strong>Adın görünür:</strong> Yüklediğin notlarda adın ve soyadın,
        platforma giriş yapmış diğer öğrencilere gösterilir. Platform giriş
        yapmayanlara ve arama motorlarına kapalıdır.
      </p>
      <p>
        <strong>Hoca adı:</strong> Not yüklerken hoca adı yazmak isteğe
        bağlıdır. Yazarsan yalnızca dersin hangi hocadan alındığını belirtmek
        için kullanılır; hoca hakkında yorum ya da değerlendirme yazılmaz.
      </p>
      <p>
        <strong>Kullanmadıklarımız:</strong> Reklam yok, verilerini satmıyoruz,
        reklam ya da analiz çerezi kullanmıyoruz. UBYS şifreni hiçbir zaman
        istemiyoruz.
      </p>

      <h2>3. Kimlere aktarılıyor?</h2>
      <p>
        Platformu çalıştırmak için aşağıdaki hizmet sağlayıcıları kullanıyoruz.
        Bu sağlayıcılar verileri yalnızca bizim adımıza ve bu hizmet için
        işler. Sunucuları yurt dışında olduğundan verilerin yurt dışına
        aktarılır (KVKK md. 9); aktarım, Kanun&apos;un öngördüğü güvencelere
        uygun olarak yapılır.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Sağlayıcı</th>
              <th>Hizmet</th>
            </tr>
          </thead>
          <tbody>
            {processors.map(([name, service]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{service}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Bunların dışında verilerin, yalnızca kanunen yetkili kurumların talebi
        halinde ve kanunun gerektirdiği ölçüde paylaşılır.
      </p>

      <h2>4. Ne kadar saklıyoruz?</h2>
      <ul>
        <li>
          Hesap bilgilerin ve notların, hesabını silene kadar saklanır.
        </li>
        <li>
          Hesabını sildiğinde verilerin silinir; güvenlik yedeklerinde en fazla
          4 hafta daha kalır, sonra yedeklerle birlikte silinir.
        </li>
        <li>
          Raporlar ve sunucu kayıtları, amacı için gereken süre boyunca ve
          ilgili mevzuatın öngördüğü süreler kadar saklanır.
        </li>
      </ul>

      <h2>5. Tarayıcında sakladıklarımız</h2>
      <ul>
        <li>
          <strong>Oturum çerezi:</strong> Giriş yaptığını hatırlamak için.
          Zorunludur; olmadan giriş yapılamaz.
        </li>
        <li>
          <strong>Tema tercihi:</strong> Açık/koyu tema seçimin, tarayıcının
          yerel depolamasında. Sunucuya gönderilmez.
        </li>
      </ul>

      <h2>6. Hakların (KVKK md. 11)</h2>
      <p>Bize başvurarak şunları isteyebilirsin:</p>
      <ul>
        <li>Kişisel verilerinin işlenip işlenmediğini öğrenme</li>
        <li>İşlenmişse buna ilişkin bilgi isteme</li>
        <li>İşlenme amacını ve amaca uygun kullanılıp kullanılmadığını öğrenme</li>
        <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme</li>
        <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme</li>
        <li>KVKK md. 7 şartları çerçevesinde silinmesini veya yok edilmesini isteme</li>
        <li>Düzeltme ve silme işlemlerinin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme</li>
        <li>
          Münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhine bir
          sonuç çıkmasına itiraz etme
        </li>
        <li>Kanuna aykırı işleme sebebiyle zarara uğrarsan zararın giderilmesini talep etme</li>
      </ul>
      <p>
        Hesabını ve verilerini istediğin zaman{" "}
        <Link href="/profil" className="group font-medium">
          <span className="marker-hover underline underline-offset-4">
            profil sayfandan
          </span>
        </Link>{" "}
        silebilirsin. Diğer talepler için {SITE.contactEmail} adresine,
        üniversite e-posta adresinden yazabilirsin. Başvurun en geç 30 gün
        içinde ücretsiz olarak sonuçlandırılır.
      </p>
    </LegalPage>
  );
}
