// Sahibi: Kişi D. SADECE GELİŞTİRME: ortak bileşenlerin vitrini.
// Yeni bir ekran yaparken önce buraya bak; burada olmayan bir parça lazımsa D'den iste.
// Üretimde 404 döner.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import {
  Button,
  Card,
  Highlight,
  NoteList,
  StorageMeter,
  UploadSuccess,
} from "@/components/ui";
import { demoNotes } from "@/components/ui/__fixtures__/notes";
import { CodeInputDemo, DropzoneDemo, FormDemo, ProgressDemo } from "./Demos";

export const metadata: Metadata = { title: "Bileşenler" };

function Section({
  id,
  title,
  usage,
  children,
}: {
  id: string;
  title: string;
  usage: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4 border-t border-border pt-8">
      <div className="flex flex-col gap-1">
        <h2 id={id} className="text-xl font-semibold tracking-tight">
          {title}
        </h2>
        <p className="font-mono text-xs text-fg-muted">{usage}</p>
      </div>
      {children}
    </section>
  );
}

export default function BilesenlerPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-4 py-10 sm:px-6 sm:py-14">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">Bileşenler</h1>
        <p className="max-w-prose text-fg-muted">
          Ekranını bu parçalarla kur. Burada olmayan bir şey lazımsa D&apos;den
          iste; kurallar <code className="font-mono text-sm">DESIGN.md</code>&apos;de.
          Bu sayfa sadece geliştirmede açılır.
        </p>
      </header>

      <Section id="buton" title="Button" usage='<Button variant="primary|ink|secondary|ghost|danger" size="sm|md">'>
        <div className="flex flex-wrap items-center gap-3">
          <Button>Ana işlem</Button>
          <Button variant="ink">Ana işlem (ink)</Button>
          <Button variant="secondary">İkincil</Button>
          <Button variant="ghost">Sade</Button>
          <Button variant="danger">Sil</Button>
          <Button size="sm" variant="secondary">Küçük</Button>
          <Button disabled>Pasif</Button>
        </div>
      </Section>

      <Section id="form" title="Input" usage='<Input label hint error ... />'>
        <FormDemo />
      </Section>

      <Section id="kod" title="CodeInput (A: kayıt ve şifre sıfırlama)" usage="<CodeInput label value onChange onComplete error />">
        <CodeInputDemo />
      </Section>

      <Section id="dosya" title="FileDropzone (C: /yukle)" usage="<FileDropzone file onFileChange error />">
        <DropzoneDemo />
      </Section>

      <Section id="ilerleme" title="UploadProgress (C: /yukle)" usage="<UploadProgress value={0..1 | null} label />">
        <ProgressDemo />
      </Section>

      <Section id="tesekkur" title="UploadSuccess (C: yükleme bitince)" usage="<UploadSuccess note uploadAnotherHref? />">
        <Card>
          <UploadSuccess
            note={{
              id: "e0000000-0000-4000-8000-000000000001",
              title: "Vize öncesi özet — test seviyeleri",
              uploaderName: "Deneme Öğrenci",
              term: "2026-Güz",
              fileType: "application/pdf",
              fileSize: 1843200,
              course: { code: "YMM4123", name: "Yazılım Test ve Doğrulama" },
            }}
          />
        </Card>
      </Section>

      <Section id="depolama" title="StorageMeter (/admin)" usage="<StorageMeter usedBytes limitBytes warnBytes />">
        <div className="flex flex-col gap-8">
          <StorageMeter usedBytes={2.3e9} limitBytes={10e9} warnBytes={8e9} />
          <StorageMeter usedBytes={8.6e9} limitBytes={10e9} warnBytes={8e9} />
        </div>
      </Section>

      <Section id="not" title="NoteList / NoteCard" usage="<NoteList notes empty? />  ·  stres testi: /dev/not-karti">
        <NoteList notes={demoNotes} />
      </Section>

      <Section id="kalem" title="Highlight" usage="<Highlight animate?>kısa metin</Highlight>  ·  ekran başına en fazla 1">
        <p className="text-2xl font-semibold tracking-tight">
          Bütün ders notları, <Highlight>tek yerde.</Highlight>
        </p>
      </Section>
    </main>
  );
}
