import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center text-center px-6">
      <div>
        <h1 className="text-8xl md:text-[12rem] font-bold text-white/5 leading-none">404</h1>
        <p className="text-white/40 text-lg mt-4 mb-8">This page doesn&apos;t exist in the lab.</p>
        <Link
          href="/"
          className="inline-block px-8 py-3 text-sm tracking-[0.2em] uppercase text-white border border-white/20 hover:border-brand-red transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
