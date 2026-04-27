import { ArcaLogo } from '@/components/brand/ArcaLogo';
import { Button } from '@/components/shared/Button';
import Link from 'next/link';

export default function DashboardsPage() {
  return (
    <main className="min-h-screen bg-bg text-gray-700 font-ui flex flex-col">
      <header className="h-16 border-b border-gray-100 bg-surface flex items-center px-6 justify-between">
        <Link href="/" className="flex items-center gap-2">
          <ArcaLogo className="w-8 h-8" />
          <span className="font-display font-bold text-xl text-mc-dark">ARCA</span>
        </Link>
        <div className="text-sm font-medium text-gray-500">Dashboards Module</div>
      </header>

      <div className="flex-1 max-w-5xl w-full mx-auto px-6 py-12 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-mc-red/10 flex items-center justify-center mb-6">
          <div className="w-8 h-8 bg-mc-red rounded-full" />
        </div>
        <h1 className="text-4xl font-display font-bold text-mc-dark mb-4">Live Dashboards Builder</h1>
        <p className="text-xl text-gray-500 max-w-2xl mb-8">
          Select your data connectors, describe your dashboard using natural language, and let ARCA generate a fully interactive, sandboxed HTML view.
        </p>

        <div className="flex gap-4">
          <Button variant="primary">New Dashboard</Button>
          <Link href="/">
            <Button variant="secondary">Back to Home</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
