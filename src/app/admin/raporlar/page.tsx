// Sahibi: Kişi D
import { requireAdmin } from "@/lib/auth";

// Cache Components açık: oturum/params okuyan sayfa istek anında render edilir.
export const instant = false;

export default async function RaporlarPage() {
  await requireAdmin();
  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">Raporlar</h1>
      <p>Hafta 0 taslak</p>
    </main>
  );
}
