"use client";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-6">
      <div className="max-w-xl w-full rounded-3xl border border-slate-800 bg-slate-900/95 p-8 shadow-xl shadow-slate-950/40">
        <h1 className="text-3xl font-semibold mb-4">Something went wrong</h1>
        <p className="text-slate-300 mb-4">An unexpected error occurred while loading this page.</p>
        <pre className="text-sm text-slate-400 whitespace-pre-wrap break-words mb-6">{error?.message}</pre>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-lg bg-slate-700 px-4 py-2 text-white hover:bg-slate-600"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-transparent px-4 py-2 text-slate-200 hover:border-slate-500 hover:text-white"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}
