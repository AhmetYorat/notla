// Sahte sürüm. Gerçeği B yazar, imzalar değişmez.
import type { Course, Faculty, Program } from "@/lib/types";
import data from "../../seed/fixtures/courses.json";

const faculties = data.faculties as Faculty[];
const departments = data.departments;
const programs = data.programs as Program[];
const courses = data.courses as Course[];
const programCourses = data.programCourses;

const tr = (s: string) => s.toLocaleLowerCase("tr-TR");

export async function getCourseByCode(code: string): Promise<Course | null> {
  const c = tr(code.trim());
  return courses.find((x) => tr(x.code) === c) ?? null;
}

/** Not sayfasında dersin kodunu/adını göstermek için. */
export async function getCourseById(id: string): Promise<Course | null> {
  return courses.find((x) => x.id === id) ?? null;
}

/** Kod veya ada göre arar, Türkçe harf duyarsız, en fazla 20 sonuç. */
export async function searchCourses(query: string): Promise<Course[]> {
  const q = tr(query.trim());
  if (!q) return [];
  return courses
    .filter((x) => tr(x.code).includes(q) || tr(x.name).includes(q))
    .slice(0, 20);
}

export async function listFaculties(): Promise<Faculty[]> {
  return faculties;
}

export async function listProgramsByFaculty(
  facultyId: string,
): Promise<Program[]> {
  const deptIds = new Set(
    departments.filter((d) => d.facultyId === facultyId).map((d) => d.id),
  );
  return programs.filter((p) => deptIds.has(p.departmentId));
}

export async function listCoursesByProgram(
  programId: string,
): Promise<Course[]> {
  const rows = programCourses
    .filter((pc) => pc.programId === programId)
    .sort((a, b) => a.semester - b.semester);
  return rows
    .map((pc) => courses.find((c) => c.id === pc.courseId))
    .filter((c): c is Course => !!c);
}
