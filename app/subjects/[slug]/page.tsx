import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

// ========================================
// SUBJECT DETAIL CONTENT
// ========================================

async function SubjectDetailContent({ params }: Props) {
  const { slug } = await params;

  const supabase = await createClient();

  // GET SUBJECT
  const { data: subject, error } = await supabase
    .from("subjects")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    console.error("Subject query error:", error.message);
    throw new Error("Unable to load subject.");
  }

  if (!subject) {
    notFound();
  }

  // GET PUBLISHED COURSES
  const { data: courses, error: courseError } = await supabase
    .from("courses")
    .select("*")
    .eq("subject_id", subject.id)
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (courseError) {
    console.error("Course query error:", courseError.message);
  }

  const courseList = courses ?? [];

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-800">

      <header className="border-b border-slate-200 bg-white px-6 py-5 md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="text-xl font-bold text-indigo-700">
            ULE
          </Link>

          <Link href="/" className="text-sm text-slate-500 hover:text-indigo-600">
            ← Back to Home
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-10 px-6 py-12 md:px-12">

        {/* SUBJECT HERO */}

        <section className="rounded-3xl bg-gradient-to-br from-indigo-700 to-violet-600 p-8 text-white md:p-12">

          <p className="text-sm text-indigo-200">
            {subject.category}
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            {subject.name}
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-indigo-100">
            {subject.description ||
              `Explore learning resources and courses in ${subject.name}.`}
          </p>

          <div className="mt-8">
            <span className="rounded-full bg-white/15 px-4 py-2 text-sm">
              {courseList.length} Published Courses
            </span>
          </div>

        </section>

        {/* LEARNING PATHS */}

        <section>

          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Learning Journey
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              Explore Learning Paths
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {[
              "Elementary",
              "Junior High School",
              "Senior High School",
              "University",
              "Cambridge & A-Level",
              "Olympiad Preparation",
              "Entrance Examination",
              "Professional Learning",
            ].map((path, index) => (

              <div
                key={path}
                className="rounded-2xl border border-slate-100 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-4 text-2xl">
                  {["🌱", "📘", "🎓", "🏛️", "🌍", "🏆", "🎯", "💼"][index]}
                </div>

                <h3 className="font-semibold">{path}</h3>

                <p className="mt-2 text-xs text-slate-400">
                  Explore {subject.name} learning resources.
                </p>
              </div>

            ))}

          </div>

        </section>

        {/* COURSES */}

        <section>

          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Learning Content
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              Available Courses
            </h2>
          </div>

          {courseList.length === 0 ? (

            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">

              <div className="text-4xl">📚</div>

              <h3 className="mt-5 text-lg font-semibold">
                Courses Coming Soon
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Courses for {subject.name} will appear here once published.
              </p>

            </div>

          ) : (

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

              {courseList.map((course) => (

                <article
                  key={course.id}
                  className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                >

                  <h3 className="text-lg font-bold">
                    {course.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-500">
                    {course.description}
                  </p>

                </article>

              ))}

            </div>

          )}

        </section>

        <footer className="border-t border-slate-200 py-8 text-center text-xs text-slate-400">
          Universal Learning Ecosystem © 2026
        </footer>

      </div>
    </main>
  );
}

// ========================================
// MAIN PAGE WITH SUSPENSE
// ========================================

export default function SubjectDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#f7f8fc]">
          <div className="text-center">
            <div className="text-xl font-semibold text-indigo-700">
              Loading Subject...
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Preparing your learning experience.
            </p>
          </div>
        </main>
      }
    >
      <SubjectDetailContent params={params} />
    </Suspense>
  );
}