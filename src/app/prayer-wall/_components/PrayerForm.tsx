'use client';

import { useState } from 'react';
import { Send, Zap } from 'lucide-react';

export default function PrayerForm({ onSuccess }: { onSuccess: () => void }) {
  const [name, setName] = useState('');
  const [request, setRequest] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!request) return;

    setLoading(true);
    try {
      const res = await fetch('/api/prayers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, request }),
      });
      if (res.ok) {
        setName('');
        setRequest('');
        onSuccess();
      }
    } catch (error) {
      console.error('Failed to submit prayer:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-[2rem] border-2 border-border shadow-sm space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-black uppercase tracking-tighter text-primary leading-tight">Request Intercession</h3>
        <div className="flex items-center gap-1 bg-accent/10 text-accent px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest">
          <Zap className="w-3 h-3 fill-accent" />
          +10 XP
        </div>
      </div>

      <div className="space-y-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name (optional)"
          className="w-full px-4 py-3 rounded-2xl bg-muted border-transparent focus:bg-white focus:border-primary/20 focus:ring-0 transition-all text-sm font-bold placeholder:text-foreground/30"
        />
        <textarea
          required
          value={request}
          onChange={(e) => setRequest(e.target.value)}
          placeholder="How can the community pray for you?"
          rows={3}
          className="w-full px-4 py-3 rounded-2xl bg-muted border-transparent focus:bg-white focus:border-primary/20 focus:ring-0 transition-all resize-none text-sm font-bold placeholder:text-foreground/30"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-secondary transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? 'Sending...' : (
            <>Post to Wall <Send className="w-4 h-4" /></>
          )}
        </button>
      </div>
    </form>
  );
}
