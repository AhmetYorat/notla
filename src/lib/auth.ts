// Sahibi: Kişi A
// Hafta 0: DEV_FAKE_USER ile sahte kullanıcı. İmzalar değişmez.
import { cache } from "react";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import type { CurrentUser } from "@/lib/types";
import { createClient } from "@/lib/supabase/server";

const FAKE_USERS: Record<"student" | "admin", CurrentUser> = {
  student: {
    id: "00000000-0000-4000-8000-0000000000a1",
    email: "deneme.ogrenci@ogr.bandirma.edu.tr",
    fullName: "Deneme Öğrenci",
    programId: "a0000000-0000-4000-8000-000000000001",
    role: "user",
  },
  admin: {
    id: "00000000-0000-4000-8000-0000000000a2",
    email: "deneme.yonetici@ogr.bandirma.edu.tr",
    fullName: "Deneme Yönetici",
    programId: "a0000000-0000-4000-8000-000000000001",
    role: "admin",
  },
};

/**
 * SADECE GELİŞTİRME: DEV menüsündeki rol seçicinin çerezi (Kişi D).
 * DEV_FAKE_USER tanımlıyken geçerli; değeri student | admin | misafir.
 * Sabit adı/değerleri src/lib/dev-role.ts ile aynı.
 */
const DEV_ROLE_COOKIE = "notla-dev-rol";

/**
 * Sahte kullanıcı. undefined: sahte mod kapalı (gerçek giriş).
 * null: sahte modda "misafir" (giriş yapmamış gibi).
 */
async function getFakeUser(): Promise<CurrentUser | null | undefined> {
  const flag = process.env.DEV_FAKE_USER;
  if (!flag) return undefined;

  // Güvenlik: sahte kullanıcı üretimde asla çalışmamalı.
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "DEV_FAKE_USER üretimde tanımlı olamaz. Ortam değişkenini kaldırın.",
    );
  }
  if (flag !== "student" && flag !== "admin") {
    throw new Error('DEV_FAKE_USER "student" veya "admin" olmalı.');
  }

  // DEV menüsünden seçilen rol, .env'deki varsayılanı ezer.
  const picked = (await cookies()).get(DEV_ROLE_COOKIE)?.value;
  if (picked === "misafir") return null;
  if (picked === "student" || picked === "admin") return FAKE_USERS[picked];
  return FAKE_USERS[flag];
}

/** Giriş yapmış kullanıcı; yoksa null. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const fake = await getFakeUser();
  if (fake !== undefined) return fake;

  // TODO(A): gerçek yolu geliştir (hata durumları, profil yoksa vb.)
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, program_id, role")
    .eq("id", data.user.id)
    .maybeSingle();

  return {
    id: data.user.id,
    email: data.user.email ?? "",
    fullName: profile?.full_name ?? null,
    programId: profile?.program_id ?? null,
    role: profile?.role === "admin" ? "admin" : "user",
  };
});

/** Giriş şart; yoksa /giris'e yönlendirir. */
export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/giris");
  return user;
}

/** Admin şart; admin değilse 404 (sayfanın varlığı sızdırılmaz). */
export async function requireAdmin(): Promise<CurrentUser> {
  const user = await requireUser();
  if (user.role !== "admin") notFound();
  return user;
}
