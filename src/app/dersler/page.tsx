// Sahibi: Kişi B
import Link from "next/link";
import {
  listCoursesByProgram,
  listFaculties,
  listProgramsByFaculty,
} from "@/lib/catalog";

export default async function DerslerPage() {
  const faculties = await listFaculties();
  const tree = await Promise.all(
    faculties.map(async (f) => ({
      faculty: f,
      programs: await Promise.all(
        (await listProgramsByFaculty(f.id)).map(async (p) => ({
          program: p,
          courses: await listCoursesByProgram(p.id),
        })),
      ),
    })),
  );

  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">Dersler</h1>
      {tree.map(({ faculty, programs }) => (
        <section key={faculty.id} className="mt-6">
          <h2 className="text-xl font-semibold">{faculty.name}</h2>
          {programs.map(({ program, courses }) => (
            <div key={program.id} className="mt-3">
              <h3 className="font-medium">{program.name}</h3>
              <ul className="ml-5 list-disc">
                {courses.map((c) => (
                  <li key={c.id}>
                    <Link href={`/dersler/${c.code}`} className="underline">
                      {c.code}
                    </Link>{" "}
                    {c.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </main>
  );
}
