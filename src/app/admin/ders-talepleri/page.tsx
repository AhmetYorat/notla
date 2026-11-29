// Sahibi: Kişi B
import { requireAdmin } from "@/lib/auth";

// Cache Components açık: oturum/params okuyan sayfa istek anında render edilir.
export const instant = false;

export default async function DersTalepleriPage() {
  await requireAdmin();
  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">Ders talepleri</h1>
      <p>Hafta 0 taslak</p>
    </main>
  );
}
