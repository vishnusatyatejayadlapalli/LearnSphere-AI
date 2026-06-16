'use client';

import { useState } from 'react';

type Message = {
  role: 'user' | 'assistant';
  text: string;
};

export default function AIChatPanel() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: 'Ask anything about your uploaded learning materials.' },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleAsk(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!question.trim()) {
      setError('Please enter a question.');
      return;
    }

    const prompt = question.trim();
    const newMessages: Message[] = [...messages, { role: 'user', text: prompt }];
    setMessages(newMessages);
    setQuestion('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: prompt }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data?.error || 'AI chat failed.');
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: 'assistant', text: data.answer }]);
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
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">AI Chat</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Ask your study materials</h2>
        </div>
      </div>
      <div className="space-y-4">
        <div className="max-h-72 space-y-3 overflow-y-auto rounded-3xl border border-slate-800/80 bg-slate-950/80 p-4">
          {messages.map((message, index) => (
            <div key={index} className={message.role === 'assistant' ? 'rounded-2xl bg-slate-900 p-4 text-slate-200' : 'rounded-2xl bg-slate-800 p-4 text-slate-100'}>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{message.role === 'assistant' ? 'AI' : 'You'}</p>
              <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-100">{message.text}</p>
            </div>
          ))}
        </div>
        <form onSubmit={handleAsk} className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Type your question..."
            className="w-full rounded-2xl border border-slate-700/80 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Thinking...' : 'Ask'}
          </button>
        </form>
        {error ? <p className="text-sm text-rose-300">{error}</p> : null}
      </div>
    </section>
  );
}
