'use client';

import { useState, useEffect } from 'react';
import PrayerForm from './_components/PrayerForm';
import { Heart } from 'lucide-react';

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 text-foreground">Prayer Wall</h1>
        <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
          &quot;For where two or three are gathered in my name, there am I among them.&quot; - Matthew 18:20
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <PrayerForm onSuccess={fetchPrayers} />
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            Recent Requests
            <span className="text-sm font-normal bg-primary/10 text-primary px-2 py-0.5 rounded-full">
              {prayers.length}
            </span>
          </h2>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-32 bg-muted/50 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : (
            prayers.map((prayer) => (
              <div key={prayer.id} className="bg-white p-6 rounded-xl border border-muted shadow-sm hover:border-primary/20 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-lg">{prayer.name}</h4>
                    <p className="text-xs text-foreground/50">{prayer.date}</p>
                  </div>
                  <button
                    onClick={() => handleAmen(prayer.id)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 text-primary hover:bg-primary/10 transition-colors group"
                  >
                    <Heart className="w-4 h-4 group-active:scale-125 transition-transform" />
                    <span className="font-semibold text-sm">Amen ({prayer.amens})</span>
                  </button>
                </div>
                <p className="text-foreground/80 leading-relaxed italic">&quot;{prayer.request}&quot;</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
