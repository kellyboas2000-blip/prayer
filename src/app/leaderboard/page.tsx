'use client';

import { Trophy, Medal, User } from 'lucide-react';

export default function Leaderboard() {
  const leaders = [
    { name: 'Sarah J.', level: 12, xp: 4500, avatar: 'SJ' },
    { name: 'Michael T.', level: 10, xp: 3200, avatar: 'MT' },
    { name: 'David W.', level: 9, xp: 2800, avatar: 'DW' },
    { name: 'Grace L.', level: 8, xp: 2100, avatar: 'GL' },
    { name: 'John D.', level: 7, xp: 1900, avatar: 'JD' },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-2xl mx-auto pb-24 md:pb-8">
      <div className="space-y-1 text-center">
        <Trophy className="w-12 h-12 text-accent mx-auto mb-2 animate-bounce" />
        <h1 className="text-3xl font-black text-foreground uppercase tracking-tighter">Global Ranking</h1>
        <p className="text-foreground/60 text-sm font-bold">Iron sharpens iron</p>
      </div>

      <div className="bg-white rounded-[2.5rem] border-2 border-border shadow-sm overflow-hidden">
        {leaders.map((leader, index) => (
          <div
            key={leader.name}
            className={`flex items-center justify-between p-6 ${
              index !== leaders.length - 1 ? 'border-b border-border' : ''
            } ${index === 0 ? 'bg-accent/5' : ''}`}
          >
            <div className="flex items-center gap-4">
              <div className="w-8 font-black text-foreground/20 text-xl italic">
                #{index + 1}
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-black">
                {leader.avatar}
              </div>
              <div>
                <h3 className="font-black uppercase tracking-tight text-foreground">{leader.name}</h3>
                <p className="text-[10px] font-black uppercase text-foreground/40 tracking-widest">Level {leader.level}</p>
              </div>
            </div>

            <div className="flex flex-col items-end">
              <span className="text-lg font-black text-primary">{leader.xp}</span>
              <span className="text-[8px] font-black uppercase text-foreground/30">Total XP</span>
              {index < 3 && (
                <Medal className={`w-4 h-4 mt-1 ${
                  index === 0 ? 'text-accent' : index === 1 ? 'text-slate-400' : 'text-amber-700'
                }`} />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-primary rounded-[2rem] text-white flex items-center justify-between shadow-lg shadow-primary/20">
        <div className="flex items-center gap-4">
          <div className="w-8 font-black text-white/40 text-xl italic">#42</div>
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center font-black">YOU</div>
          <div>
            <h3 className="font-black uppercase tracking-tight">Your Position</h3>
            <p className="text-[10px] font-black uppercase text-white/60 tracking-widest">Keep growing!</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-lg font-black italic">20 XP</span>
        </div>
      </div>
    </div>
  );
}
