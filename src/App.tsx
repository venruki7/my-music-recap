function App() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          Music <span className="text-primary">Recap.</span>
        </h1>

        <p className="mt-4 text-zinc-400">
          Your music, your story.
        </p>

        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-surface px-4 py-2 text-sm text-zinc-300">
          <span className="h-2 w-2 rounded-full bg-primary" />
          Project successfully initialized
        </div>
      </div>
    </main>
  );
}

export default App;
