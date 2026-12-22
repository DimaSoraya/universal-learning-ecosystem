import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Suspense } from "react";

const navigation = [
  { icon: "⌂", label: "Home", href: "/" },
  { icon: "▤", label: "Learn", href: "/repository" },
  { icon: "✎", label: "Create", href: "/repository/upload" },
  { icon: "◉", label: "Practice", href: "#practice" },
  { icon: "◇", label: "Explore", href: "/repository" },
  { icon: "♛", label: "Compete", href: "#compete" },
  { icon: "♧", label: "Collaborate", href: "#collaborate" },
];

const iconMap: Record<string, string> = {
  calculator: "🧮",
  atom: "⚛️",
  flask: "🧪",
  dna: "🧬",
  globe: "🌍",
  code: "💻",
  monitor: "🖥️",
  shield: "🛡️",
  brain: "🧠",
  languages: "🌐",
  book: "📚",
  chart: "📊",
  users: "👥",
  landmark: "🏛️",
  lightbulb: "💡",
  briefcase: "💼",
  settings: "⚙️",
  palette: "🎨",
  music: "🎵",
  heart: "❤️",
};

async function DashboardContent() {
  const supabase = await createClient();

  const [
    { data: subjects, error: subjectsError },
    { data: levels, error: levelsError },
    { count: courseCount, error: coursesError },
  ] = await Promise.all([
    supabase
      .from("subjects")
      .select("id, name, slug, description, category, icon")
      .eq("is_active", true)
      .order("name"),

    supabase
      .from("education_levels")
      .select("id, name, description, sort_order")
      .eq("is_active", true)
      .order("sort_order"),

    supabase
      .from("courses")
      .select("id", { count: "exact", head: true })
      .eq("status", "published"),
  ]);

  const subjectList = subjects ?? [];
  const levelList = levels ?? [];

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-800">

      <div className="flex min-h-screen">

        {/* SIDEBAR */}

        <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white px-6 py-7 lg:flex lg:flex-col">

          <Link href="/" className="mb-12 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-bold text-white">
              U
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">
                ULE
              </h1>
              <p className="text-xs text-slate-400">
                Universal Learning
              </p>
            </div>
          </Link>

          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  index === 0
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-500 hover:bg-slate-50 hover:text-indigo-600"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl bg-indigo-50 p-5">
            <div className="mb-3 text-2xl">✨</div>
            <h3 className="font-semibold text-indigo-900">
              AI Learning Studio
            </h3>
            <p className="mt-2 text-xs leading-5 text-indigo-700">
              Create learning materials with AI assistance.
            </p>
            <Link
              href="#create"
              className="mt-4 block rounded-lg bg-indigo-600 py-2 text-center text-xs font-semibold text-white"
            >
              Explore Studio
            </Link>
          </div>
        </aside>

        {/* MAIN CONTENT */}

        <section className="min-w-0 flex-1">

          {/* TOP NAVBAR */}

          <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur-md md:px-10">

            <div>
              <p className="text-xs text-slate-400">
                Universal Learning Ecosystem
              </p>
              <h2 className="font-semibold">
                Learning Dashboard
              </h2>
            </div>

            <div className="hidden items-center gap-4 sm:flex">
              <div className="rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-400">
                Search learning content...
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                U
              </div>
            </div>

          </header>

          <div className="mx-auto max-w-7xl space-y-10 px-5 py-10 md:px-10">

            {/* HERO */}

            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 p-8 text-white md:p-12">

              <div className="relative z-10 max-w-2xl">

                <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-medium">
                  ONE PLATFORM. UNLIMITED LEARNING.
                </span>

                <h1 className="mt-7 text-3xl font-bold leading-tight md:text-5xl">
                  Discover.
                  <br />
                  Learn. Create.
                  <br />
                  Achieve.
                </h1>

                <p className="mt-5 max-w-lg text-sm leading-7 text-indigo-100 md:text-base">
                  Explore knowledge across disciplines,
                  build new skills, practice your abilities,
                  and challenge yourself.
                </p>

                <Link
                  href="#subjects"
                  className="mt-8 inline-block rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
                >
                  Explore Learning →
                </Link>

              </div>

              <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />
              <div className="absolute -bottom-32 right-32 h-80 w-80 rounded-full border-[35px] border-white/10" />

            </section>

            {/* STATISTICS */}

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">

              {[
                {
                  label: "Subjects",
                  value: subjectsError ? "—" : subjectList.length,
                  icon: "📚",
                  color: "bg-blue-50",
                },
                {
                  label: "Education Levels",
                  value: levelsError ? "—" : levelList.length,
                  icon: "🎓",
                  color: "bg-purple-50",
                },
                {
                  label: "Published Courses",
                  value: coursesError ? "—" : (courseCount ?? 0),
                  icon: "🎯",
                  color: "bg-emerald-50",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-2 text-3xl font-bold">
                        {item.value}
                      </p>
                    </div>

                    <div className={`rounded-2xl p-4 text-2xl ${item.color}`}>
                      {item.icon}
                    </div>
                  </div>
                </div>
              ))}

            </section>

            {/* EDUCATION LEVELS */}

            <section>

              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                  Start your journey
                </p>
                <h2 className="mt-2 text-2xl font-bold">
                  Learning for Everyone
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Choose your education level.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

                {levelList.map((level, index) => (
                  <div
                    key={level.id}
                    className="rounded-2xl border border-slate-100 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="mb-4 text-2xl">
                      {["🌱", "📖", "🎓", "🏛️", "🔬", "🎯", "💼", "🌍"][index % 8]}
                    </div>

                    <h3 className="text-sm font-semibold">
                      {level.name}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-slate-400">
                      {level.description || "Explore learning opportunities."}
                    </p>
                  </div>
                ))}

              </div>

            </section>

            {/* SUBJECTS */}

            <section id="subjects">

              <div className="mb-6 flex items-end justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                    Explore knowledge
                  </p>

                  <h2 className="mt-2 text-2xl font-bold">
                    Browse Subjects
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    Discover different fields of knowledge.
                  </p>
                </div>

                <span className="text-sm font-medium text-indigo-600">
                  {subjectList.length} subjects
                </span>
              </div>

              {subjectsError ? (
                <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
                  Unable to load subjects: {subjectsError.message}
                </div>
              ) : subjectList.length === 0 ? (
                <div className="rounded-xl bg-white p-8 text-center text-slate-500">
                  No subjects available yet.
                </div>
              ) : (

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                  {subjectList.map((subject) => (

                    <Link
                      key={subject.id}
                      href={`/subjects/${subject.slug}`}
                      className="group rounded-2xl border border-slate-100 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
                    >

                      <div className="flex items-start justify-between">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl">
                          {iconMap[subject.icon ?? ""] ?? "📘"}
                        </div>

                        <span className="text-xs text-slate-400">
                          {subject.category}
                        </span>

                      </div>

                      <h3 className="mt-5 font-semibold group-hover:text-indigo-600">
                        {subject.name}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-400">
                        {subject.description}
                      </p>

                      <div className="mt-5 text-sm font-medium text-indigo-600">
                        Explore subject →
                      </div>

                    </Link>

                  ))}

                </div>

              )}

            </section>

            {/* FEATURED MODULES */}

            <section>

              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                  More possibilities
                </p>

                <h2 className="mt-2 text-2xl font-bold">
                  Explore ULE
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                {[
                  {
                    icon: "✏️",
                    title: "Practice & Assessment",
                    description: "Practice questions, quizzes and examinations.",
                    color: "bg-blue-50",
                  },
                  {
                    icon: "🏆",
                    title: "Competition",
                    description: "Challenge yourself through learning contests.",
                    color: "bg-amber-50",
                  },
                  {
                    icon: "🎮",
                    title: "Games & Simulators",
                    description: "Learn through interactive experiences.",
                    color: "bg-purple-50",
                  },
                ].map((item) => (

                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-100 bg-white p-6"
                  >

                    <div className={`mb-5 inline-flex rounded-xl p-4 text-2xl ${item.color}`}>
                      {item.icon}
                    </div>

                    <h3 className="font-semibold">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>

                    <span className="mt-5 inline-block text-xs font-semibold text-indigo-600">
                      Coming soon
                    </span>

                  </div>

                ))}

              </div>

            </section>

            <footer className="border-t border-slate-200 py-8 text-center text-xs text-slate-400">
              Universal Learning Ecosystem © 2026
            </footer>

          </div>

        </section>

      </div>

    </main>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          Loading Universal Learning Ecosystem...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
