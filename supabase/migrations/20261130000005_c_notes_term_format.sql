-- Sahibi: Kişi C (notlar).
-- Dönem serbest metin olmasın: "2026-Güz", "2027-Bahar", "2026-Yaz" biçimi zorunlu.
-- Neden: break-ui testinde "2025-2026 Bahar Yaz Okulu" gibi değerler kartı bozuyordu,
-- ayrıca sabit biçim dönem filtrelemesini kolaylaştırır. Arayüzde serbest metin değil
-- yıl + dönem seçimi olur (src/lib/types.ts: NOTE_TERM_PATTERN, TERM_SEASONS).

alter table public.notes
  add constraint notes_term_format
  check (term ~ '^[0-9]{4}-(Güz|Bahar|Yaz)$');
