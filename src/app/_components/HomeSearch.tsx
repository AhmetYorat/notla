"use client";
// Sahibi: Kişi D. Ana sayfanın arama kutusu: B'nin <CoursePicker>'ını kullanır.
import { useRouter } from "next/navigation";
import { CoursePicker } from "@/components/catalog/CoursePicker";

export function HomeSearch() {
  const router = useRouter();
  return (
    <CoursePicker
      onSelect={(course) =>
        router.push(`/dersler/${encodeURIComponent(course.code)}`)
      }
    />
  );
}
