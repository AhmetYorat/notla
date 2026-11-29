// Sahibi: Kişi D. Sitenin yasal ve iletişim bilgileri tek yerde.
// Yayından önce DOLDURULACAK alanlar köşeli parantezli. Yasal metinler bir
// hukukçu / üniversite hukuk birimi tarafından incelenince legalDraft: false yapılır.

export const SITE = {
  name: "Notla",
  /** KVKK "veri sorumlusu": kulüp tüzel kişi değilse üniversite ya da sorumlu kişi. */
  dataController: "[Veri sorumlusu: unvan ve adres yayından önce yazılacak]",
  /** KVKK başvuruları, telif bildirimleri ve genel iletişim. */
  contactEmail: "[iletişim e-postası]",
  /** Yasal metinlerin son güncellenme tarihi. */
  legalUpdated: "29 Kasım 2026",
  /** true iken yasal sayfalarda "taslak" uyarısı görünür. */
  legalDraft: true,
} as const;
