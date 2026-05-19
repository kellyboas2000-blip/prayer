'use client';

import { useEffect, useState } from 'react';
import { Users, Award, ChevronRight, Zap } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  badgeReward?: string;
  isCompleted: boolean;
  type: 'personal' | 'community';
}

export default function Forum() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/tasks')
      .then(res => res.json())
      .then(data => {
        setTasks(data.filter((t: Task) => t.type === 'community'));
        setLoading(false);
      });
  }, []);

  const handleJoin = async (id: string) => {
    // For this prototype, joining a community task immediately completes it to show the logic.
    // In a real app, it would add to the user's active tasks.
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      setTasks(tasks.map(t => t.id === id ? { ...t, isCompleted: true } : t));
    }
  };

  if (loading) return (
    <div className="p-8 flex justify-center">
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-2xl mx-auto pb-24 md:pb-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-black text-foreground uppercase tracking-tighter">Community Forum</h1>
        <p className="text-foreground/60 text-sm font-bold">Shared challenges for the body of Christ</p>
      </div>

      <div className="bg-primary/5 p-6 rounded-[2.5rem] border-2 border-primary/10 flex items-center gap-4">
        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
          <Users className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm font-black uppercase text-primary tracking-tighter">Active Challengers</p>
          <p className="text-2xl font-black text-foreground tracking-tighter">2,481 PEOPLE</p>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-black uppercase tracking-tighter flex items-center gap-2">
          Open Challenges
        </h2>

        {tasks.map((task) => (
          <div
            key={task.id}
            className={`bg-white rounded-[2rem] border-2 border-border overflow-hidden transition-all shadow-sm ${
              task.isCompleted ? 'opacity-60 grayscale' : ''
            }`}
          >
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-black uppercase tracking-tight leading-tight max-w-[80%]">
                  {task.title}
                </h3>
                <div className="flex items-center gap-1 bg-accent/10 text-accent px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  <Zap className="w-3 h-3 fill-accent" />
                  {task.xpReward} XP
                </div>
              </div>

              <p className="text-sm text-foreground/60 leading-relaxed font-medium">
                {task.description}
              </p>

              <div className="flex items-center gap-4 pt-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-foreground/10" />
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-muted text-[10px] font-black flex items-center justify-center text-foreground/40">
                    +42
                  </div>
                </div>
                <span className="text-[10px] font-black uppercase text-foreground/40 tracking-widest italic">
                  Join them in this mission
                </span>
              </div>
            </div>

            <button
              disabled={task.isCompleted}
              onClick={() => handleJoin(task.id)}
              className={`w-full py-4 font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 transition-colors ${
                task.isCompleted
                  ? 'bg-muted text-foreground/40'
                  : 'bg-primary text-white hover:bg-secondary'
              }`}
            >
              {task.isCompleted ? (
                <>Completed <Award className="w-4 h-4" /></>
              ) : (
                <>Interested / Join <ChevronRight className="w-4 h-4" /></>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
