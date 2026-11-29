"use client";
// Sahibi: Kişi D. /dev/bilesenler için etkileşimli örnekler.
import { useEffect, useState } from "react";
import {
  Button,
  CodeInput,
  FileDropzone,
  Input,
  UploadProgress,
} from "@/components/ui";

export function CodeInputDemo() {
  const [code, setCode] = useState("");
  const [done, setDone] = useState<string | null>(null);
  return (
    <div className="flex flex-col gap-6">
      <CodeInput
        label="E-postana gelen kod"
        hint="6 haneli kodu yaz ya da yapıştır. Doğru kod: 123456"
        value={code}
        onChange={(v) => {
          setCode(v);
          setDone(null);
        }}
        onComplete={(v) => setDone(v === "123456" ? "ok" : "hata")}
        error={done === "hata" ? "Kod hatalı. E-postadaki 6 haneli kodu kontrol et." : undefined}
      />
      {done === "ok" && (
        <p role="status" className="text-sm text-fg">
          Kod doğru (örnek).
        </p>
      )}
      <CodeInput label="Pasif durum" value="1234" onChange={() => {}} disabled />
    </div>
  );
}

export function DropzoneDemo() {
  const [file, setFile] = useState<File | null>(null);
  return (
    <FileDropzone
      file={file}
      onFileChange={setFile}
      label="Not dosyası (dene: büyük ya da .docx dosya seç)"
    />
  );
}

export function ProgressDemo() {
  const [value, setValue] = useState(0.35);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setValue((v) => {
        if (v >= 1) {
          setRunning(false);
          return 1;
        }
        return Math.min(1, v + 0.07);
      });
    }, 200);
    return () => clearInterval(t);
  }, [running]);

  return (
    <div className="flex flex-col gap-6">
      <UploadProgress value={value} label={value >= 1 ? "Yüklendi" : "Yükleniyor"} />
      <UploadProgress value={null} label="Dosya kontrol ediliyor" />
      <div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setValue(0);
            setRunning(true);
          }}
        >
          Yüklemeyi canlandır
        </Button>
      </div>
    </div>
  );
}

export function FormDemo() {
  return (
    <div className="flex max-w-sm flex-col gap-4">
      <Input label="Okul e-postan" placeholder="ad.soyad@ogr.bandirma.edu.tr" type="email" />
      <Input
        label="Şifre"
        type="password"
        hint="En az 8 karakter. UBYS şifreni kullanma."
      />
      <Input
        label="Hatalı alan"
        defaultValue="ahmet@gmail.com"
        error="Sadece @ogr.bandirma.edu.tr uzantılı öğrenci e-postası kabul ediliyor."
      />
    </div>
  );
}
