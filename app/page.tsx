
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-8 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg shadow-slate-950/30 backdrop-blur">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-400">AI Job Sprint</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Resume Matcher</h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
                A starter layout for an AI-assisted resume and job description matcher. Paste content on the left,
                review scored insights on the right.
              </p>
            </div>
            <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-200">
              Blank starter ready for deployment
            </div>
          </div>
        </header>

        <section className="grid flex-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/20">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Main form area</h2>
                <p className="mt-1 text-sm text-slate-400">Add resume and job description inputs here next.</p>
              </div>
              <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">Step 1</span>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">Resume</label>
                <div className="min-h-44 rounded-xl border border-dashed border-slate-700 bg-slate-950/60 p-4 text-sm text-slate-500">
                  Placeholder for resume textarea or upload.
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">Job description</label>
                <div className="min-h-44 rounded-xl border border-dashed border-slate-700 bg-slate-950/60 p-4 text-sm text-slate-500">
                  Placeholder for job description textarea.
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  className="rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-medium text-slate-950 transition hover:bg-cyan-400"
                >
                  Analyze Match
                </button>
                <button
                  type="button"
                  className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          <aside className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg shadow-slate-950/20">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Results panel</h2>
                <p className="mt-1 text-sm text-slate-400">Your score, strengths, gaps, and suggestions will appear here.</p>
              </div>
              <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">Preview</span>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Match score</p>
                <p className="mt-3 text-4xl font-semibold text-cyan-300">--%</p>
                <p className="mt-2 text-sm text-slate-500">No analysis yet.</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <h3 className="text-sm font-medium text-slate-200">Strengths</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-500">
                    <li>Placeholder bullet</li>
                    <li>Placeholder bullet</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <h3 className="text-sm font-medium text-slate-200">Skill gaps</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-500">
                    <li>Placeholder bullet</li>
                    <li>Placeholder bullet</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <h3 className="text-sm font-medium text-slate-200">Suggestions</h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Actionable suggestions and ATS-friendly keyword improvements will render here after the first API
                  integration.
                </p>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
