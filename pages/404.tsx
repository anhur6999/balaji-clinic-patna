import Link from 'next/link';

export default function Custom404() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B1021] text-white">
      <div className="text-center">
        <h2 className="text-4xl font-serif mb-4">404 - Not Found</h2>
        <p className="text-slate-400">Could not find the requested resource.</p>
        <Link href="/" className="mt-8 inline-block px-6 py-3 bg-amber-400 text-black font-medium rounded-full">Return Home</Link>
      </div>
    </div>
  );
}
