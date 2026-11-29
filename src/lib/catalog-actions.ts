"use server";
// Sahibi: Kişi B
import { searchCourses } from "@/lib/catalog";
import type { Course } from "@/lib/types";

export async function searchCoursesAction(query: string): Promise<Course[]> {
  if (typeof query !== "string" || query.length > 100) return [];
  return searchCourses(query);
}
