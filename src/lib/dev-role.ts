"use server";
// Sahibi: Kişi D. SADECE GELİŞTİRME: DEV menüsünden rol değiştirme.
// Sahte kullanıcıyı (src/lib/auth.ts) çerezle seçer; DEV_FAKE_USER yoksa ya da
// üretimde hiçbir şey yapmaz.
import { cookies } from "next/headers";

const DEV_ROLE_COOKIE = "notla-dev-rol";
const ROLES = ["student", "admin", "misafir"] as const;

export async function setDevRoleAction(role: string): Promise<void> {
  if (process.env.NODE_ENV === "production" || !process.env.DEV_FAKE_USER) {
    throw new Error("Rol değiştirme sadece geliştirmede ve DEV_FAKE_USER ile çalışır.");
  }
  if (!(ROLES as readonly string[]).includes(role)) {
    throw new Error("Geçersiz rol.");
  }
  (await cookies()).set(DEV_ROLE_COOKIE, role, {
    path: "/",
    sameSite: "lax",
    // DEV menüsü seçili rolü göstermek için okur; sır değil.
    httpOnly: false,
  });
}
