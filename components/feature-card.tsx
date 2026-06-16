type FeatureCardProps = {
  title: string;
  description: string;
};

export default function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
      <h3 className="text-xl font-semibold text-slate-100">{title}</h3>
      <p className="mt-3 text-slate-400">{description}</p>
    </div>
  );
}
