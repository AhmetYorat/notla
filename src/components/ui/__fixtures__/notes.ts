// <NoteCard>/<NoteList> için demo ve en kötü durum verisi (break-ui).
// Sadece /dev/not-karti test sayfasında kullanılır. Kartı değiştiren herkes
// bu sayfayı açıp "En kötü" durumuna bakmalı: regresyon testi budur.
import type { NoteCardProps } from "../NoteCard";

type N = NoteCardProps["note"];

export const demoNotes: N[] = [
  { id: "d1", title: "Vize öncesi özet — test seviyeleri", uploaderName: "Deneme Öğrenci", term: "2026-Güz", fileType: "application/pdf", fileSize: 1843200, thumbnailUrl: "/ornek-onizleme/ozet-test-seviyeleri.webp" },
  { id: "d2", title: "Kara kutu test teknikleri ders notu", uploaderName: "Deneme Öğrenci", term: "2026-Güz", fileType: "image/png", fileSize: 512000, thumbnailUrl: "/ornek-onizleme/kara-kutu-el-yazisi.webp" },
];

// Her satır farklı bir zorluk; hepsi gerçek bir öğrencinin yazabileceği şeyler
// ya da şemadaki sınır değerleri.
export const worstNotes: N[] = [
  // title: tam 150 karakter (notes.title sınırı)
  { id: "w1", title: "Yazılım Test ve Doğrulama Final Öncesi Kapsamlı Özet: Birim, Entegrasyon, Sistem ve Kabul Testleri, Kara Kutu ve Beyaz Kutu Teknikleri ile Örnekler", uploaderName: "Ayşegül Nur Karaosmanoğlu-Büyükşahin", term: "2026-Güz", fileType: "application/pdf", fileSize: 20971520 },
  // title: dosya adını başlık yapan öğrenci (boşluksuz uzun dizi);
  // önizleme linki bozuk (süresi dolmuş R2 linki) -> etikete dönmeli
  { id: "w2", title: "YMM4123_Final_Ozet_2026_Guz_v3_SON_gercekten_son_bu.pdf", uploaderName: "Su Ay", term: "2026-Güz", fileType: "application/pdf", fileSize: 1048575, thumbnailUrl: "/ornek-onizleme/suresi-dolmus-link.webp" },
  // title: en kısa (3); dosya boyutu en küçük; dönem en uzun geçerli biçim
  // (serbest metin artık DB'de yasak: notes_term_format)
  { id: "w3", title: "Not", uploaderName: "Ali Er", term: "2026-Bahar", fileType: "image/jpeg", fileSize: 900 },
  // title: emoji + büyük Türkçe harfler
  { id: "w4", title: "📌 İŞLETİM SİSTEMLERİ — ÇIKMIŞ SORULAR VE ÇÖZÜMLERİ ✨", uploaderName: "Mehmet Çağrı Özgür Şahinoğlu", term: "2025-Bahar", fileType: "image/png", fileSize: 7340032 },
  // uploaderName: 100 karakter sınırına yakın (profiles.full_name)
  { id: "w5", title: "Fizik I formül kağıdı", uploaderName: "Muhammed Abdurrahman Fethullah Kızılkayaoğlu-Gümüşhanelioğlu Karadenizli Büyükyılmaz", term: "2025-Güz", fileType: "application/pdf", fileSize: 104857, thumbnailUrl: "/ornek-onizleme/fizik-formul.webp" },
];

export const oneNote: N[] = [demoNotes[0]];

export const manyNotes: N[] = Array.from({ length: 1000 }, (_, i) => ({
  ...demoNotes[i % 2],
  id: `m${i}`,
  title: `${demoNotes[i % 2].title} (${i + 1})`,
}));
