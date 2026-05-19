'use client';

import { useState } from 'react';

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
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-muted shadow-sm">
      <h3 className="text-xl font-bold mb-4 text-primary">Submit a Prayer Request</h3>
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground/70 mb-1">
            Name (optional)
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name or 'Anonymous'"
            className="w-full px-4 py-2 rounded-md border border-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
        <div>
          <label htmlFor="request" className="block text-sm font-medium text-foreground/70 mb-1">
            Prayer Request
          </label>
          <textarea
            id="request"
            required
            value={request}
            onChange={(e) => setRequest(e.target.value)}
            placeholder="How can we pray for you?"
            rows={4}
            className="w-full px-4 py-2 rounded-md border border-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-white py-2 rounded-md font-bold hover:bg-secondary transition-colors disabled:opacity-50"
        >
          {loading ? 'Submitting...' : 'Post Request'}
        </button>
      </div>
    </form>
  );
}
