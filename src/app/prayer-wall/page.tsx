'use client';

import { useState, useEffect } from 'react';
import PrayerForm from './_components/PrayerForm';
import { Heart, Zap } from 'lucide-react';

interface Prayer {
  id: number;
  name: string;
  request: string;
  date: string;
  amens: number;
}

export default function PrayerWall() {
  const [prayers, setPrayers] = useState<Prayer[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPrayers = async () => {
    try {
      const res = await fetch('/api/prayers');
      const data = await res.json();
      setPrayers(data);
    } catch (error) {
      console.error('Failed to fetch prayers:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      await fetchPrayers();
    };
    init();
  }, []);

  const handleAmen = async (id: number) => {
    try {
      const res = await fetch('/api/prayers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setPrayers(prayers.map(p => p.id === id ? { ...p, amens: p.amens + 1 } : p));
      }
    } catch (error) {
      console.error('Failed to amen:', error);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-2xl mx-auto pb-24 md:pb-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-black text-foreground uppercase tracking-tighter">Prayer Wall</h1>
        <p className="text-foreground/60 text-sm font-bold italic">&quot;Gathered in His name&quot; - Matthew 18:20</p>
      </div>

      <PrayerForm onSuccess={fetchPrayers} />

      <div className="space-y-6">
        <h2 className="text-xl font-black uppercase tracking-tighter flex items-center gap-2">
          Recent Requests
          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">
            {prayers.length}
          </span>
        </h2>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-32 bg-muted rounded-[2rem] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {prayers.map((prayer) => (
              <div key={prayer.id} className="bg-white p-6 rounded-[2rem] border-2 border-border shadow-sm hover:border-primary/20 transition-all space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-black uppercase tracking-tight text-primary">{prayer.name}</h4>
                    <p className="text-[10px] font-black uppercase text-foreground/30 tracking-widest">{prayer.date}</p>
                  </div>
                  <button
                    onClick={() => handleAmen(prayer.id)}
                    className="flex flex-col items-center gap-1 group"
                  >
                    <div className="bg-primary/5 p-3 rounded-2xl group-active:scale-90 transition-all group-hover:bg-primary/10">
                      <Heart className={`w-5 h-5 ${prayer.amens > 0 ? 'fill-primary text-primary' : 'text-primary/40'}`} />
                    </div>
                    <span className="text-[10px] font-black text-primary uppercase">Amen ({prayer.amens})</span>
                    <div className="flex items-center gap-0.5 text-[8px] font-black text-accent uppercase tracking-tighter">
                      <Zap className="w-2 h-2 fill-accent" /> +2 XP
                    </div>
                  </button>
                </div>
                <p className="text-sm font-bold text-foreground/70 leading-relaxed italic">&quot;{prayer.request}&quot;</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
