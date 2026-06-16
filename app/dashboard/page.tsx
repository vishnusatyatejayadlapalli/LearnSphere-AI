import { headers } from 'next/headers';
import Link from 'next/link';
import UploadPanel from '../../components/upload-panel';
import AIChatPanel from '../../components/ai-chat-panel';
import QuizPanel from '../../components/quiz-panel';
import RecommendationsPanel from '../../components/recommendations-panel';
import { parseSessionCookie } from '../../lib/auth';
import { getDocumentsForUser } from '../../lib/document-store';

export default async function DashboardPage() {
  const rawCookieHeader = (await headers()).get('cookie') ?? null;
  const session = parseSessionCookie(rawCookieHeader);

  if (!session) {
    return (
      <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-10 text-center">
        <h1 className="text-3xl font-semibold text-white">Dashboard access required</h1>
        <p className="mt-4 text-slate-400">Please login or create an account to manage your study materials.</p>
        <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/login" className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            Login
          </Link>
          <Link href="/register" className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400">
            Register
          </Link>
        </div>
      </div>
    );
  }

  const documents = getDocumentsForUser(session.email);

  return (
    <div className="space-y-10">
      <section className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-10 shadow-xl shadow-slate-950/10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Welcome back</p>
            <h1 className="mt-2 text-4xl font-semibold text-white">{session.name}</h1>
            <p className="mt-3 max-w-2xl text-slate-400">
              Your AI study assistant is ready. Upload documents, generate quizzes, and receive personalized learning recommendations.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Documents</p>
              <p className="mt-3 text-4xl font-semibold text-white">{documents.length}</p>
              <p className="mt-2 text-sm text-slate-500">uploaded study files</p>
            </div>
            <div className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-5 text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Focus</p>
              <p className="mt-3 text-4xl font-semibold text-white">{documents.length ? 'Ready' : 'Upload'}</p>
              <p className="mt-2 text-sm text-slate-500">AI learning experience</p>
            </div>
          </div>
        </div>
      </section>
      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <AIChatPanel />
          <QuizPanel />
        </div>
        <div className="space-y-6">
          <RecommendationsPanel documents={documents} />
          <UploadPanel />
        </div>
      </div>
    </div>
  );
}
