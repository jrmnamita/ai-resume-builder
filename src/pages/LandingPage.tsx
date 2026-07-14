interface Props {
  onStart: () => void;
}

const FEATURES = [
  {
    icon: "🤖",
    title: "AI-polished writing",
    text: "The AI rewrites your words professionally — perfect grammar, strong action verbs, zero repetition.",
  },
  {
    icon: "🎯",
    title: "ATS-friendly by design",
    text: "Clean single-column layout with keyword-optimized wording, so applicant tracking systems read it perfectly.",
  },
  {
    icon: "📥",
    title: "Import your old resume",
    text: "Upload your existing PDF, Word or text resume — we pre-fill the form so you just update and upgrade it.",
  },
  {
    icon: "🔒",
    title: "Private by default",
    text: "Nothing is saved on our servers. Your resume exists only for the moment it's generated.",
  },
  {
    icon: "📄",
    title: "Beautiful A4 PDF",
    text: "Download a professionally typeset PDF, ready to send to recruiters and job portals.",
  },
  {
    icon: "💯",
    title: "Truthful, always",
    text: "The AI improves how you say it — it never invents experience or skills you don't have.",
  },
];

const STEPS = [
  { n: "1", title: "Fill out the form", text: "Add your details — or import your existing resume and we'll pre-fill everything for you." },
  { n: "2", title: "Click Generate", text: "Our AI rewrites everything professionally and formats it for ATS systems." },
  { n: "3", title: "Download your PDF", text: "Review the polished result and download a beautiful A4 resume." },
];

export function LandingPage({ onStart }: Props) {
  return (
    <main>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(61,107,239,.14),transparent)] dark:bg-[radial-gradient(60%_50%_at_50%_0%,rgba(61,107,239,.25),transparent)]"
        />
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-16 text-center sm:px-6 sm:pt-24">
          <span className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300">
            ✨ Powered by AI · Free · No sign-up
          </span>
          <h1 className="animate-fade-up mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
            Your resume, rewritten by AI.{" "}
            <span className="bg-gradient-to-r from-brand-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
              Hired faster.
            </span>
          </h1>
          <p className="animate-fade-up mx-auto mt-6 max-w-2xl text-lg text-slate-600 [animation-delay:120ms] dark:text-slate-400">
            Fill out a simple form and get a polished, ATS-friendly resume in minutes. The AI fixes
            your grammar, sharpens your bullet points and makes you sound as good as you really are.
          </p>
          <div className="animate-fade-up mt-9 flex flex-col items-center justify-center gap-3 [animation-delay:220ms] sm:flex-row">
            <button
              type="button"
              onClick={onStart}
              className="w-full rounded-2xl bg-gradient-to-r from-brand-600 to-violet-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-500/25 transition hover:scale-[1.02] hover:shadow-xl hover:shadow-brand-500/30 sm:w-auto"
            >
              Build my resume — it's free →
            </button>
            <a
              href="#how-it-works"
              className="w-full rounded-2xl border border-slate-300 bg-white px-8 py-4 text-base font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 sm:w-auto"
            >
              How it works
            </a>
          </div>
          <p className="mt-5 text-xs text-slate-500 dark:text-slate-500">
            🔒 Nothing is stored — your data lives only inside the request.
          </p>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section aria-labelledby="features-heading" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 id="features-heading" className="text-center text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Everything you need to stand out
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600 dark:text-slate-400">
          Built for people who hate writing resumes — and for the ATS robots that read them first.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="card group p-6 transition hover:-translate-y-1 hover:shadow-lg dark:hover:shadow-brand-950"
            >
              <span className="text-3xl" role="img" aria-hidden="true">
                {f.icon}
              </span>
              <h3 className="mt-3 font-bold text-slate-900 dark:text-white">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how-it-works" aria-labelledby="how-heading" className="bg-white py-16 dark:bg-slate-900/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="how-heading" className="text-center text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            How it works
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="relative rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-500 text-lg font-extrabold text-white"
                >
                  {s.n}
                </span>
                <h3 className="mt-4 font-bold text-slate-900 dark:text-white">{s.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section aria-labelledby="cta-heading" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 via-violet-600 to-fuchsia-600 p-10 text-center shadow-2xl sm:p-14">
          <h2 id="cta-heading" className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to land more interviews?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">
            It takes about 5 minutes. Your first professional, ATS-ready resume is one click away.
          </p>
          <button
            type="button"
            onClick={onStart}
            className="mt-8 rounded-2xl bg-white px-8 py-4 text-base font-bold text-brand-700 shadow-lg transition hover:scale-[1.03]"
          >
            Start building now — free
          </button>
        </div>
      </section>
    </main>
  );
}
