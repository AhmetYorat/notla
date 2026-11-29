// Sahibi: Kişi A
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Hafta 0: her isteği geçirir.
// TODO(A): Supabase oturumunu yenile ve giriş yapmamış kullanıcıyı /giris'e
// yönlendir (/giris, /auth/*, /kullanim-sartlari, /kvkk hariç).
// Not: proxy sadece iyimser kontrol; asıl yetki kontrolü requireUser/requireAdmin'de.
export function proxy(request: NextRequest) {
  void request;
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Next iç dosyaları, favicon ve statik uzantılar hariç her yol
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map|txt|woff2?)$).*)",
  ],
};
