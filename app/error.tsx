'use client';
export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0B1021] text-white p-6">
      <h2 className="text-3xl font-serif mb-4">Something went wrong!</h2>
      <p className="text-slate-400 mb-8">{error.message || 'An unexpected error occurred.'}</p>
      <button onClick={() => reset()} className="px-6 py-3 bg-amber-400 text-black font-medium rounded-full">
        Try again
      </button>
    </div>
  );
}
