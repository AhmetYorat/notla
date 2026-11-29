-- Sahibi: Kişi C (notlar).
-- Not önizlemesi: PDF'in ilk sayfasının ya da fotoğrafın küçük hali (~200px, 15-30 KB).
-- Önizlemeyi yükleme sırasında tarayıcı üretir (pdf.js / canvas) ve R2'ye asıl
-- dosyanın yanına koyar. Bu kolon o R2 anahtarını tutar; boşsa kart dosya türü
-- etiketini gösterir. Bucket private: link sunucuda kısa ömürlü olarak üretilir.

alter table public.notes
  add column thumbnail_path text unique;
