import Link from 'next/link';
import { Church } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b border-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl">
              <Church className="w-8 h-8" />
              <span>Grace Church</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/sermons" className="text-foreground hover:text-primary transition-colors">Sermons</Link>
            <Link href="/prayer-wall" className="text-foreground hover:text-primary transition-colors">Prayer Wall</Link>
            <Link href="/events" className="text-foreground hover:text-primary transition-colors">Events</Link>
            <Link href="/prayer-wall" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-secondary transition-colors">
              Request Prayer
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
