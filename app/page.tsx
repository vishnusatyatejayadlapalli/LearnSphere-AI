import Hero from '../components/hero';
import FeatureCard from '../components/feature-card';
import Link from 'next/link';

const features = [
  {
    title: 'AI Chat with Docs',
    description: 'Ask questions and retrieve answers directly from uploaded learning materials.',
  },
  {
    title: 'Summaries & Notes',
    description: 'Generate quick chapter summaries for fast revision and study recall.',
  },
  {
    title: 'Quiz Builder',
    description: 'Create MCQs, true/false, and short-answer quizzes from your content.',
  },
  {
    title: 'Progress Tracking',
    description: 'Monitor study sessions, completed quizzes, and learning milestones.',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Hero />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">LearnSphere AI</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Interactive learning, powered by AI.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-slate-300">
            Upload your study resources, ask questions, generate quizzes, and study smarter with a personalized assistant.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/register" className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
              Get started
            </Link>
            <Link href="/login" className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400">
              Login
            </Link>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <FeatureCard key={feature.title} title={feature.title} description={feature.description} />
          ))}
        </div>
      </section>
    </main>
  );
}
