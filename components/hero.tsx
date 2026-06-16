export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-900/80 px-6 py-20 text-slate-100 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl space-y-6">
          <p className="rounded-full bg-cyan-500/10 px-4 py-1 text-sm uppercase tracking-[0.35em] text-cyan-300">
            AI Study Assistant
          </p>
          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">Turn textbooks into conversations.</h1>
          <p className="text-lg leading-8 text-slate-300">
            LearnSphere AI simplifies exam preparation by making your study materials searchable, summarizable, and interactive.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Start exploring
            </a>
            <span className="text-sm text-slate-400">
              Upload PDFs, create quizzes, and ask questions instantly.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
