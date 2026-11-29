// Sahibi: Kişi C
import { requireUser } from "@/lib/auth";
import { UploadForm } from "./UploadForm";

// Cache Components açık: oturum/params okuyan sayfa istek anında render edilir.
export const instant = false;

export default async function YuklePage() {
  await requireUser();
  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">Not yükle</h1>
      <UploadForm />
    </main>
  );
}
