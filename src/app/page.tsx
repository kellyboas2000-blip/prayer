import Link from 'next/link';
import { Shield, Zap, Award, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-8rem)]">
      {/* Hero / Onboarding */}
      <section className="flex-grow flex flex-col items-center justify-center text-center px-6 py-12 gap-8">
        <div className="relative">
          <div className="w-24 h-24 bg-primary/20 rounded-3xl rotate-12 absolute inset-0 -z-10 animate-pulse" />
          <div className="w-24 h-24 bg-primary text-white rounded-3xl flex items-center justify-center shadow-2xl">
            <Shield className="w-12 h-12" />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground">
            Level Up Your <span className="text-primary">Faith</span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-md mx-auto">
            The Christian growth app that turns spiritual disciplines into an epic journey. Complete tasks, earn badges, and grow with community.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
          <div className="bg-white p-4 rounded-2xl border border-border flex flex-col items-center gap-2">
            <Zap className="text-accent w-6 h-6" />
            <span className="font-bold text-sm">XP & Levels</span>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-border flex flex-col items-center gap-2">
            <Award className="text-primary w-6 h-6" />
            <span className="font-bold text-sm">Earn Badges</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full max-w-sm mt-4">
          <Link
            href="/dashboard"
            className="bg-primary text-white py-4 rounded-2xl text-lg font-bold shadow-lg shadow-primary/25 hover:bg-secondary transition-all text-center"
          >
            Start Your Journey
          </Link>
          <p className="text-xs text-foreground/40">
            By starting, you agree to build a consistent spiritual life.
          </p>
        </div>
      </section>

      {/* Social Proof / Community */}
      <section className="bg-muted p-8 rounded-t-[3rem] mt-auto">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex -space-x-3">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-foreground/10" />
            ))}
            <div className="w-10 h-10 rounded-full border-2 border-white bg-primary text-white flex items-center justify-center text-xs font-bold">
              +2k
            </div>
          </div>
          <div className="text-right">
            <p className="font-bold flex items-center gap-1 justify-end text-sm">
              <Users className="w-4 h-4" /> Community
            </p>
            <p className="text-xs text-foreground/60">Growing together in Christ</p>
          </div>
        </div>
      </section>
    </div>
  );
}
