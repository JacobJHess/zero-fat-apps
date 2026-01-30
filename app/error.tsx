"use client";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="p-8">
      <h2>Error</h2>
      <button onClick={() => reset()}>Retry</button>
      <pre>{error.message}</pre>
    </div>
  );
}
