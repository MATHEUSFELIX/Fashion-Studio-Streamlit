import { ArcaLogo } from '@/components/brand/ArcaLogo';
import { Button } from '@/components/shared/Button';
import Link from 'next/link';

export default function SlidesPage() {
  return (
    <main className="min-h-screen bg-bg text-gray-700 font-ui flex flex-col">
      <header className="h-16 border-b border-gray-100 bg-surface flex items-center px-6 justify-between">
        <Link href="/" className="flex items-center gap-2">
          <ArcaLogo className="w-8 h-8" />
          <span className="font-display font-bold text-xl text-mc-dark">ARCA</span>
        </Link>
        <div className="text-sm font-medium text-gray-500">Slides Module</div>
      </header>

      <div className="flex-1 max-w-5xl w-full mx-auto px-6 py-12 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-mc-orange/10 flex items-center justify-center mb-6">
          <div className="w-8 h-8 bg-mc-orange rounded-full" />
        </div>
        <h1 className="text-4xl font-display font-bold text-mc-dark mb-4">Slide Presentations Builder</h1>
        <p className="text-xl text-gray-500 max-w-2xl mb-8">
          Upload your template files to extract design systems, outline your presentation content, and automatically generate interactive, styled HTML slides.
        </p>

        <div className="flex gap-4">
          <Button variant="primary" className="bg-mc-orange hover:bg-mc-orange/90">New Presentation</Button>
          <Link href="/">
            <Button variant="secondary">Back to Home</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
