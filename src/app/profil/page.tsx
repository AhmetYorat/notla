// Sahibi: Kişi A
import { requireUser } from "@/lib/auth";

// Cache Components açık: oturum/params okuyan sayfa istek anında render edilir.
export const instant = false;

export default async function ProfilPage() {
  const user = await requireUser();
  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">Profil</h1>
      <dl className="mt-4 space-y-1">
        <div><dt className="inline font-medium">Ad: </dt><dd className="inline">{user.fullName ?? "(henüz girilmedi)"}</dd></div>
        <div><dt className="inline font-medium">E-posta: </dt><dd className="inline">{user.email}</dd></div>
        <div><dt className="inline font-medium">Rol: </dt><dd className="inline">{user.role}</dd></div>
      </dl>
    </main>
  );
}
