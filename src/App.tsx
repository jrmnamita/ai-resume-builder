import { Suspense, lazy, useState } from "react";
import { ErrorBoundary } from "./components/common/ErrorBoundary";
import { ThemeToggle } from "./components/common/ThemeToggle";
import { LandingPage } from "./pages/LandingPage";
import { useDarkMode } from "./hooks/useDarkMode";

/** The builder is lazy-loaded so the landing page loads instantly. */
const BuilderPage = lazy(() =>
  import("./pages/BuilderPage").then((m) => ({ default: m.BuilderPage }))
);

type View = "landing" | "builder";

export default function App() {
  const [view, setView] = useState<View>("landing");
  const [dark, toggleDark] = useDarkMode();

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-slate-50 text-slate-800 transition-colors dark:bg-slate-950 dark:text-slate-200">
        {/* Header */}
        <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-slate-800/70 dark:bg-slate-950/80 print:hidden">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            <button
              type="button"
              onClick={() => setView("landing")}
              className="flex items-center gap-2.5"
              aria-label="ResumeAI home"
            >
              <img src="/favicon.svg" alt="" className="h-8 w-8" aria-hidden="true" />
              <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                Resume<span className="bg-gradient-to-r from-brand-500 to-violet-500 bg-clip-text text-transparent">AI</span>
              </span>
            </button>
            <div className="flex items-center gap-3">
              <ThemeToggle dark={dark} onToggle={toggleDark} />
              {view === "landing" && (
                <button
                  type="button"
                  onClick={() => setView("builder")}
                  className="hidden rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 sm:block"
                >
                  Build my resume
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Pages */}
        {view === "landing" ? (
          <LandingPage onStart={() => setView("builder")} />
        ) : (
          <Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Loading">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
              </div>
            }
          >
            <BuilderPage />
          </Suspense>
        )}

        {/* Footer */}
        <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 print:hidden">
          <p>
            ResumeAI — free AI resume builder. Your data is never stored; everything happens in a
            single request.
          </p>
        </footer>
      </div>
    </ErrorBoundary>
  );
}
