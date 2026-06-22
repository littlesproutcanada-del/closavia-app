export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="text-center space-y-6 px-8">
        <h1 className="text-6xl font-bold text-white tracking-tight">
          Hello, World! 👋
        </h1>
        <p className="text-xl text-slate-300">
          <span className="font-semibold text-emerald-400">closavia-app</span> is live
        </p>
        <div className="flex gap-3 justify-center text-sm text-slate-400 mt-4">
          <span className="bg-slate-700 px-3 py-1 rounded-full">⚡ Next.js</span>
          <span className="bg-slate-700 px-3 py-1 rounded-full">▲ Vercel</span>
          <span className="bg-slate-700 px-3 py-1 rounded-full">🍃 MongoDB</span>
        </div>
      </div>
    </main>
  );
}
