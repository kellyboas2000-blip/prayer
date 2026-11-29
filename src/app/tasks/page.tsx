'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Zap, Award } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  badgeReward?: string;
  isCompleted: boolean;
  type: 'personal' | 'community';
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/tasks')
      .then(res => res.json())
      .then(data => {
        setTasks(data.filter((t: Task) => t.type === 'personal'));
        setLoading(false);
      });
  }, []);

  const handleComplete = async (id: string) => {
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
        <h1 className="text-3xl font-black text-foreground uppercase tracking-tighter">Personal Quests</h1>
        <p className="text-foreground/60 text-sm font-bold">Daily disciplines for spiritual growth</p>
      </div>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`p-6 rounded-3xl border-2 transition-all flex items-start gap-4 ${
              task.isCompleted
                ? 'bg-muted border-transparent opacity-60'
                : 'bg-white border-border hover:border-primary/40 shadow-sm'
            }`}
          >
            <button
              disabled={task.isCompleted}
              onClick={() => handleComplete(task.id)}
              className={`mt-1 transition-colors ${
                task.isCompleted ? 'text-primary' : 'text-foreground/20 hover:text-primary/60'
              }`}
            >
              {task.isCompleted ? <CheckCircle2 className="w-8 h-8" /> : <Circle className="w-8 h-8" />}
            </button>

            <div className="flex-grow space-y-2">
              <div>
                <h3 className={`font-black uppercase tracking-tight text-lg ${task.isCompleted ? 'line-through' : ''}`}>
                  {task.title}
                </h3>
                <p className="text-sm text-foreground/60 leading-tight">
                  {task.description}
                </p>
              </div>

              <div className="flex gap-3">
                <div className="flex items-center gap-1 bg-accent/10 text-accent px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  <Zap className="w-3 h-3 fill-accent" />
                  {task.xpReward} XP
                </div>
                {task.badgeReward && (
                  <div className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                    <Award className="w-3 h-3 fill-primary/20" />
                    {task.badgeReward}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {tasks.every(t => t.isCompleted) && (
        <div className="text-center p-8 bg-primary/5 rounded-[2.5rem] border-2 border-dashed border-primary/20">
          <p className="font-black text-primary uppercase tracking-tighter mb-2">All Quests Completed!</p>
          <p className="text-sm text-foreground/60">Come back tomorrow for more spiritual challenges.</p>
        </div>
      )}
    </div>
  );
}
