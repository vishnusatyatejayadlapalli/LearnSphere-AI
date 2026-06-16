'use client';

import type { UploadedDocument } from '../lib/document-store';

type RecommendationsPanelProps = {
  documents: UploadedDocument[];
};

const suggestions = [
  'Review your most recent upload for key concepts.',
  'Try a quick recall session with the latest notes.',
  'Focus on areas where you feel less confident.',
  'Use the AI chat to clarify any confusing sections.',
  'Create a quiz after uploading a new chapter.',
];

export default function RecommendationsPanel({ documents }: RecommendationsPanelProps) {
  const recommendation = documents.length
    ? `Based on ${documents.length} uploaded files, your next step is to review the latest material and practice with the AI-generated quiz.`
    : 'Upload your first study document to unlock personalized recommendations and AI review prompts.';

  return (
    <section className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/10">
      <div className="mb-4">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Personalized recommendations</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Your learning plan</h2>
      </div>
      <p className="text-slate-400">{recommendation}</p>
      <div className="mt-5 grid gap-3">
        {suggestions.slice(0, documents.length ? 4 : 2).map((item) => (
          <div key={item} className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-4 text-slate-200">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
