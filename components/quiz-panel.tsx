'use client';

import { useState } from 'react';

type QuizResult = {
  question: string;
  answer: string;
};

export default function QuizPanel() {
  const [topic, setTopic] = useState('');
  const [quiz, setQuiz] = useState<QuizResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleGenerate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!topic.trim()) {
      setError('Please provide a quiz topic or concept.');
      return;
    }

    setLoading(true);
    setQuiz([]);

    try {
      const response = await fetch('/api/ai/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: topic.trim() }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data?.error || 'Quiz generation failed.');
      }

      const data = await response.json();
      setQuiz(data.questions ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/10">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Quiz Generation</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Create practice questions</h2>
        </div>
      </div>
      <form onSubmit={handleGenerate} className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <input
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          placeholder="Topic or chapter name"
          className="w-full rounded-2xl border border-slate-700/80 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </form>
      {error ? <p className="mt-4 text-sm text-rose-300">{error}</p> : null}
      {quiz.length > 0 ? (
        <div className="mt-6 space-y-4">
          {quiz.map((item, index) => (
            <div key={index} className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-4">
              <p className="font-semibold text-slate-100">Q{index + 1}: {item.question}</p>
              <p className="mt-2 text-sm text-slate-400">Answer: {item.answer}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-4 text-sm text-slate-400">Generate a quiz to get practice questions from your study materials.</p>
      )}
    </section>
  );
}
