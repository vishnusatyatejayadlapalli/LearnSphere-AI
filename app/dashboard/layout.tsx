import Navbar from '../../components/navbar';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard | LearnSphere AI',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
