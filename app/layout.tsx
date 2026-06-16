import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LearnSphere AI',
  description: 'AI-powered study companion for students and educators.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
