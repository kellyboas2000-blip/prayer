'use client';

import { useEffect, useState } from 'react';
import { Award, Flame, Star, TrendingUp } from 'lucide-react';

interface UserProgress {
  level: number;
  xp: number;
  nextLevelXp: number;
  badges: string[];
  tasksCompleted: number;
  streak: number;
}

export default function Dashboard() {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    fetch('/api/user')
      .then((res) => res.json())
      .then((data) => setProgress(data));
  }, []);

  if (!progress) return (
    <div className="p-8 flex justify-center">
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const xpPercentage = (progress.xp / progress.nextLevelXp) * 100;

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-2xl mx-auto pb-24 md:pb-8">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-foreground uppercase tracking-tighter">My Journey</h1>
          <p className="text-foreground/60 text-sm font-bold">Faithful Servant</p>
        </div>
        <div className="bg-primary/10 text-primary px-4 py-2 rounded-2xl flex items-center gap-2 font-black">
          <Flame className="w-5 h-5 fill-primary" />
          <span>{progress.streak} DAY STREAK</span>
        </div>
      </div>

      {/* Level Card */}
      <div className="bg-primary p-6 rounded-[2.5rem] text-white shadow-xl shadow-primary/30 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-white/10 rounded-full blur-3xl" />
        <div className="relative z-10 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-black uppercase opacity-80 tracking-widest">Level</span>
            <TrendingUp className="w-5 h-5 opacity-80" />
          </div>
          <div className="text-6xl font-black">{progress.level}</div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
              <span>{progress.xp} XP</span>
              <span>{progress.nextLevelXp} XP</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-accent transition-all duration-500 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)]"
                style={{ width: `${xpPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-[2rem] border border-border flex flex-col items-center gap-2">
          <Star className="text-accent w-8 h-8 fill-accent" />
          <span className="text-2xl font-black">{progress.tasksCompleted}</span>
          <span className="text-[10px] font-black uppercase text-foreground/40 tracking-widest">Tasks Done</span>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-border flex flex-col items-center gap-2">
          <Award className="text-primary w-8 h-8 fill-primary/20" />
          <span className="text-2xl font-black">{progress.badges.length}</span>
          <span className="text-[10px] font-black uppercase text-foreground/40 tracking-widest">Badges Earned</span>
        </div>
      </div>

      {/* Badges Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-black uppercase tracking-tighter">My Badges</h2>
        <div className="flex flex-wrap gap-4">
          {progress.badges.map((badge) => (
            <div
              key={badge}
              className="bg-white border-2 border-accent/20 p-4 rounded-3xl flex flex-col items-center gap-2 min-w-[100px] shadow-sm badge-glow"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                <Award className="w-8 h-8" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-tight text-center leading-tight">
                {badge}
              </span>
            </div>
          ))}
          {/* Locked Badge Slot */}
          <div className="bg-muted p-4 rounded-3xl flex flex-col items-center gap-2 min-w-[100px] opacity-40">
            <div className="w-12 h-12 bg-foreground/10 rounded-full flex items-center justify-center text-foreground">
              <Star className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-tight text-center">???</span>
          </div>
        </div>
      </div>
    </div>
  );
}
