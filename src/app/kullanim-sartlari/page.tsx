// Sahibi: Kişi D
// TASLAK: hukuki inceleme gerekli (src/lib/site.ts → legalDraft).
import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { LegalPage } from "../_components/LegalPage";

export const metadata: Metadata = { title: "Kullanım şartları" };

function InlineLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="group font-medium">
      <span className="marker-hover underline underline-offset-4">{children}</span>
    </Link>
  );
}

export default function KullanimSartlariPage() {
  return (
    <LegalPage
      title="Kullanım şartları"
      intro={
        <p>
          {SITE.name}, BANÜ öğrencilerinin ders notlarını birbiriyle paylaştığı
          ücretsiz bir platform. Kısa ve anlaşılır tutmaya çalıştık: platformu
          kullanarak bu şartları kabul etmiş olursun.
        </p>
      }
    >
      <h2>1. Kimler kullanabilir?</h2>
      <ul>
        <li>
          Yalnızca <strong>@ogr.bandirma.edu.tr</strong> uzantılı öğrenci
          e-postası olan Bandırma Onyedi Eylül Üniversitesi öğrencileri hesap
          açabilir.
        </li>
        <li>
          Hesabında <strong>gerçek adını ve soyadını</strong> kullanırsın;
          yüklediğin notlarda bu ad görünür.
        </li>
        <li>
          Hesabın sana özeldir. Şifreni kimseyle paylaşma ve{" "}
          <strong>UBYS şifreni burada kullanma</strong>. Hesabından yapılan
          işlemlerden sen sorumlusun.
        </li>
      </ul>

      <h2>2. Ne paylaşabilirsin?</h2>
      <p>
        Bu platform, öğrencilerin <strong>kendi hazırladığı</strong>{" "}
        materyaller için: ders notların, özetlerin, formül kağıtların, kendi
        çözdüğün soruların.
      </p>
      <h3>Paylaşamayacakların</h3>
      <ul>
        <li>
          Başkasına ait telifli içerik: ders kitapları ve sayfalarının
          taramaları, yayınevi materyalleri, ücretli kurs içerikleri
        </li>
        <li>
          Hocaların izni olmadan ders slaytları, ders kayıtları ve kendi
          hazırladıkları materyaller
        </li>
        <li>
          Henüz yapılmamış ya da gizliliği süren sınavların soruları ve cevap
          anahtarları
        </li>
        <li>
          Başkalarının kişisel bilgileri (telefon, adres, öğrenci numarası,
          fotoğraf vb.)
        </li>
        <li>
          Hakaret, taciz, nefret söylemi, müstehcen içerik, reklam ve spam
        </li>
        <li>Zararlı yazılım ya da dosya türünü gizleyen içerik</li>
      </ul>
      <p>
        Not yüklediğinde, o içeriği paylaşma hakkına sahip olduğunu beyan
        etmiş olursun. Notun sende kalır; {SITE.name}&apos;ya yalnızca notu
        platformda diğer öğrencilere göstermek ve saklamak için ücretsiz,
        münhasır olmayan bir izin vermiş olursun. Notunu silersen bu izin de
        sona erer.
      </p>

      <h2>3. Akademik dürüstlük</h2>
      <p>
        Notlar öğrenmeye yardım etmek için paylaşılır. Başkasının notunu kendi
        ödevin ya da çalışman gibi teslim etmek, sınavda kullanmak ve
        üniversitenin akademik dürüstlük kurallarına aykırı her kullanım senin
        sorumluluğundadır.
      </p>

      <h2>4. Moderasyon</h2>
      <ul>
        <li>
          Kurallara aykırı bir not gördüğünde notun sayfasındaki{" "}
          <strong>Raporla</strong> butonunu kullanabilirsin.
        </li>
        <li>
          Yöneticiler raporları inceler. Kurallara aykırı notlar önceden haber
          verilmeden gizlenebilir ya da kaldırılabilir.
        </li>
        <li>
          Kuralları tekrar tekrar ihlal eden hesaplar kapatılabilir.
        </li>
      </ul>

      <h2>5. Telif hakkı bildirimi</h2>
      <p>
        Bir notun senin ya da temsil ettiğin kişinin telif hakkını ihlal
        ettiğini düşünüyorsan:
      </p>
      <ol>
        <li>
          Platform kullanıcısıysan notun sayfasında <strong>Raporla</strong> →{" "}
          <strong>Telif hakkı ihlali</strong> seçeneğini kullan.
        </li>
        <li>
          Kullanıcı değilsen {SITE.contactEmail} adresine; eserin ne olduğunu,
          ihlal eden notun bağlantısını, hak sahibi olduğunu gösteren bilgiyi
          ve iletişim bilgilerini yaz.
        </li>
      </ol>
      <p>
        Bildirimler 5846 sayılı Fikir ve Sanat Eserleri Kanunu çerçevesinde
        incelenir; haklı bulunan içerik kaldırılır.
      </p>

      <h2>6. Hizmetin durumu</h2>
      <ul>
        <li>
          {SITE.name} öğrenci gönüllüleri tarafından ücretsiz olarak
          sunulur. Kesintisiz ya da hatasız çalışacağını garanti edemeyiz.
        </li>
        <li>
          Notlar öğrenciler tarafından hazırlanır; doğruluklarını garanti
          etmiyoruz. Resmi ders kaynaklarının yerine geçmez.
        </li>
        <li>
          {SITE.name}, Bandırma Onyedi Eylül Üniversitesi&apos;nin resmi bir
          hizmeti değildir.
        </li>
      </ul>

      <h2>7. Hesabını kapatma</h2>
      <p>
        Hesabını istediğin zaman profil sayfandan silebilirsin. Verilerinin
        nasıl işlendiği ve silindiği{" "}
        <InlineLink href="/kvkk">KVKK aydınlatma metninde</InlineLink>{" "}
        anlatılıyor.
      </p>

      <h2>8. Değişiklikler ve iletişim</h2>
      <p>
        Bu şartlar güncellenebilir; önemli değişiklikleri platformda
        duyururuz. Sorular için: {SITE.contactEmail}.
      </p>
    </LegalPage>
  );
}
