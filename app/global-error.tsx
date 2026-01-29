"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html>
      <body>
        <h2>Critical Error</h2>
        <button onClick={() => reset()}>Reload</button>
        <pre>{error.message}</pre>
      </body>
    </html>
  );
}
