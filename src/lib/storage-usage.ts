// Sahibi: Kişi D. Sahte sürüm: örnek notların dosya boyutlarını toplar.
// Gerçeği: supabase/migrations/*_d_storage_usage.sql içindeki admin_storage_usage().
// İmzalar değişmez.
import { requireAdmin } from "@/lib/auth";
import data from "../../seed/fixtures/notes.json";

/** R2 ücretsiz katmanı (ondalık GB, faturadaki gibi). */
export const STORAGE_LIMIT_BYTES = 10e9;
/** Bunu geçince /admin uyarı verir (PLAN §6 D-4). */
export const STORAGE_WARN_BYTES = 8e9;

/**
 * Admin: notların toplam dosya boyutu (bayt). Gizlenmiş notlar da sayılır,
 * çünkü dosyaları R2'de durur. Önizleme görselleri hariç (yaklaşık değer).
 *
 * Gerçek sürüm (Supabase bağlanınca):
 *   const supabase = await createClient();
 *   const { data, error } = await supabase.rpc("admin_storage_usage");
 *   if (error) throw error;
 *   return Number(data);
 */
export async function getStorageUsage(): Promise<number> {
  await requireAdmin();
  return data.notes.reduce((sum, n) => sum + n.fileSize, 0);
}
