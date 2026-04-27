import { ArcaLogo } from '@/components/brand/ArcaLogo';
import { Button } from '@/components/shared/Button';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-gray-700 font-ui">
      <header className="h-16 border-b border-gray-100 bg-surface flex items-center px-6 justify-between">
        <div className="flex items-center gap-2">
          <ArcaLogo className="w-8 h-8" />
          <span className="font-display font-bold text-xl text-mc-dark">ARCA</span>
        </div>
        <nav className="flex gap-4">
          <Button variant="secondary" size="sm">Sign In</Button>
        </nav>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold text-mc-dark mb-4">Generate. Present. Decide.</h1>
          <p className="text-xl text-gray-500">AI-powered platform for generating interactive dashboards and presentations.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Link href="/dashboards" className="block group">
            <div className="p-8 border border-gray-200 rounded-xl bg-surface hover:shadow-lg transition flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-mc-red/10 flex items-center justify-center mb-4 group-hover:bg-mc-red/20 transition">
                <div className="w-8 h-8 bg-mc-red rounded-full" />
              </div>
              <h2 className="text-2xl font-display font-bold text-mc-dark mb-2">Live Dashboards</h2>
              <p className="text-gray-500">Generate interactive HTML dashboards connected to real data sources via natural language.</p>
            </div>
          </Link>

          <Link href="/slides" className="block group">
            <div className="p-8 border border-gray-200 rounded-xl bg-surface hover:shadow-lg transition flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-mc-orange/10 flex items-center justify-center mb-4 group-hover:bg-mc-orange/20 transition">
                <div className="w-8 h-8 bg-mc-orange rounded-full" />
              </div>
              <h2 className="text-2xl font-display font-bold text-mc-dark mb-2">Slide Presentations</h2>
              <p className="text-gray-500">Upload a template, extract its design system, and generate a multi-slide HTML presentation.</p>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}
