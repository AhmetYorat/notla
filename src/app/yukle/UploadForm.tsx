"use client";
// Sahibi: Kişi C
import { useState } from "react";
import { CoursePicker } from "@/components/catalog/CoursePicker";
import type { Course } from "@/lib/types";

export function UploadForm() {
  const [course, setCourse] = useState<Course | null>(null);
  // Hafta 0: gönderim yok, sadece iskelet.
  return (
    <form className="mt-4 space-y-4" onSubmit={(e) => e.preventDefault()}>
      <CoursePicker onSelect={setCourse} />
      <p>
        Seçilen ders:{" "}
        {course ? `${course.code} — ${course.name}` : "(henüz seçilmedi)"}
      </p>
      <p>Hafta 0 taslak: dosya alanı ve gönderim C tarafından eklenecek.</p>
    </form>
  );
}
