// Notla — paylaşılan tipler (Hafta 0 sözleşmesi).
// Bu dosya tek kaynaktır. Bir tip değişecekse önce kanalda konuşulur,
// sonra tek bir küçük PR ile değiştirilir (bkz. docs/PLAN.md §5.2).
//
// Veritabanı kolonları snake_case, buradaki alanlar camelCase.
// Dönüşümü her tablonun sahibi kendi src/lib/*.ts dosyasında yapar.

export type Role = "user" | "admin";

/** Giriş yapmış kullanıcı. Sahibi: A (src/lib/auth.ts) */
export type CurrentUser = {
  id: string;
  email: string;
  /** İlk girişte profil ekranında doldurulur; o zamana kadar null. */
  fullName: string | null;
  programId: string | null;
  role: Role;
};

// ---- Ders kataloğu. Sahibi: B (src/lib/catalog.ts) ----

export type ProgramLevel = "onlisans" | "lisans";

export type Faculty = { id: string; name: string };

export type Department = { id: string; facultyId: string; name: string };

export type Program = {
  id: string;
  departmentId: string;
  name: string;
  level: ProgramLevel;
};

export type Course = {
  id: string;
  /** Tekil ders kodu, büyük harf, boşluksuz. Örn. "YMM4123" */
  code: string;
  name: string;
};

export type CourseRequestStatus = "pending" | "approved" | "rejected";

export type CourseRequest = {
  id: string;
  code: string;
  name: string;
  requestedBy: string;
  status: CourseRequestStatus;
  createdAt: string;
};

// ---- Notlar. Sahibi: C (src/lib/notes.ts) ----

/**
 * pending: kayıt açıldı, dosya henüz doğrulanmadı (bkz. PLAN §6 C-1)
 * active:  herkese (giriş yapmış) görünür
 * hidden:  admin gizledi
 */
export type NoteStatus = "pending" | "active" | "hidden";

export const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
] as const;
export type NoteFileType = (typeof ALLOWED_FILE_TYPES)[number];

/** 20 MB (bkz. PLAN §13) */
export const MAX_FILE_SIZE = 20 * 1024 * 1024;

/** Dönem biçimi; DB'deki notes_term_format kısıtıyla aynı. */
export const TERM_SEASONS = ["Güz", "Bahar", "Yaz"] as const;
export const NOTE_TERM_PATTERN = /^[0-9]{4}-(Güz|Bahar|Yaz)$/;

/** Kullanıcı başına günlük yükleme sınırı (bkz. PLAN §6 C-2) */
export const DAILY_UPLOAD_LIMIT = 10;

export type Note = {
  id: string;
  courseId: string;
  uploaderId: string;
  /** profiles.full_name'den gelir; listelerde gösterilir. */
  uploaderName: string;
  title: string;
  description: string | null;
  /** "2026-Güz", "2027-Bahar", "2026-Yaz". Biçim DB'de zorunlu (NOTE_TERM_PATTERN). */
  term: string;
  instructor: string | null;
  /** R2 içindeki anahtar. Tarayıcıya asla doğrudan link olarak verilmez. */
  filePath: string;
  fileType: NoteFileType;
  /** bayt */
  fileSize: number;
  /** Önizleme görselinin R2 anahtarı (PDF'in ilk sayfası / fotoğrafın küçüğü). Yoksa null. */
  thumbnailPath: string | null;
  status: NoteStatus;
  createdAt: string;
};

/**
 * Listelerde kullanılan not: önizleme için tarayıcının açabileceği kısa ömürlü
 * link eklenmiş hali. Link sunucuda üretilir (R2 presigned GET); DB kolonu değil.
 */
export type NoteWithThumbnail = Note & { thumbnailUrl: string | null };

// ---- Raporlar. Sahibi: D ----

export type ReportReason =
  | "telif"
  | "yanlis_ders"
  | "uygunsuz"
  | "spam"
  | "diger";

export type ReportStatus = "open" | "resolved";

export type Report = {
  id: string;
  noteId: string;
  reporterId: string;
  reason: ReportReason;
  details: string | null;
  status: ReportStatus;
  createdAt: string;
};
