'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, CheckSquare, MessageSquare, Heart, Trophy } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Tasks', href: '/tasks', icon: CheckSquare },
    { name: 'Forum', href: '/forum', icon: MessageSquare },
    { name: 'Prayers', href: '/prayer-wall', icon: Heart },
    { name: 'Leaderboard', href: '/leaderboard', icon: Trophy },
  ];

  return (
    <>
      {/* Desktop Header */}
      <nav className="hidden md:flex bg-white border-b border-border h-16 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center w-full">
          <Link href="/" className="text-primary font-black text-2xl tracking-tighter">
            FAITHBUILDER
          </Link>
          <div className="flex gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-semibold transition-colors hover:text-primary ${
                  pathname === item.href ? 'text-primary' : 'text-foreground/60'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border h-16 flex items-center justify-around px-2 z-50 pb-safe">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                isActive ? 'text-primary' : 'text-foreground/60'
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase tracking-tighter">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Mobile Top Header (Minimal) */}
      <header className="md:hidden bg-white border-b border-border h-14 flex items-center justify-center sticky top-0 z-50">
        <Link href="/" className="text-primary font-black text-xl tracking-tighter">
          FAITHBUILDER
        </Link>
      </header>
    </>
  );
}
