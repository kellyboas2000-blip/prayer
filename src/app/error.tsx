'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4">
      <div className="text-center max-w-md">
        <h2 className="text-3xl font-bold mb-4">Something went wrong</h2>
        <p className="text-foreground/70 mb-8">
          We apologize for the inconvenience. An unexpected error has occurred.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => reset()}
            className="bg-primary text-white px-6 py-2 rounded-md hover:bg-secondary transition-colors"
          >
            Try again
          </button>
          <Link
            href="/"
            className="bg-white text-primary border border-primary px-6 py-2 rounded-md hover:bg-primary/5 transition-colors"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
