import Link from "next/link";

const highlights = [
  {
    title: "Requirements to action",
    description:
      "Upload specs and let AI extract modules, risks, and architecture suggestions instantly.",
  },
  {
    title: "Production-ready docs",
    description:
      "Generate SRS, API docs, onboarding, and deployment guides in minutes.",
  },
  {
    title: "Test coverage without the grind",
    description:
      "Functional, integration, and edge-case tests with clear expected results.",
  },
];

const workflow = [
  "Requirement upload",
  "AI analysis",
  "Documentation generation",
  "Test case generation",
  "Code review",
  "Bug prediction",
  "Download reports",
];

export default function Home() {
  return (
    <div className="bg-grid min-h-screen">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0f172a] text-white">
            AI
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
              AI SDLC Assistant
            </p>
            <p className="text-lg font-semibold text-white">Engineering Command</p>
          </div>
        </div>
        <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <a href="#features" className="hover:text-white">
            Features
          </a>
          <a href="#workflow" className="hover:text-white">
            Workflow
          </a>
          <a href="#pricing" className="hover:text-white">
            Pricing
          </a>
          <Link
            href="/login"
            className="rounded-full border border-slate-600 px-4 py-2 text-white hover:border-white"
          >
            Login
          </Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-20">
        <section className="grid gap-12 py-16 md:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-8">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
              AI Powered Software Development Assistant
            </p>
            <h1 className="font-display text-5xl font-semibold leading-tight text-white md:text-6xl">
              Launch confident releases with an AI co-pilot for your SDLC.
            </h1>
            <p className="text-lg text-slate-300">
              Generate documentation, test cases, bug predictions, and code reviews
              automatically. Focus on shipping while the assistant covers the
              engineering grind.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/signup"
                className="rounded-full bg-teal-400 px-6 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
              >
                Get Started
              </Link>
              <Link
                href="/dashboard"
                className="rounded-full border border-slate-600 px-6 py-3 text-center text-sm font-semibold text-white hover:border-white"
              >
                View Dashboard
              </Link>
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-slate-400">
              <span className="rounded-full border border-slate-700 px-3 py-1">
                Requirements intelligence
              </span>
              <span className="rounded-full border border-slate-700 px-3 py-1">
                Test suite automation
              </span>
              <span className="rounded-full border border-slate-700 px-3 py-1">
                Risk forecasting
              </span>
            </div>
          </div>

          <div className="glass float-in flex flex-col gap-6 rounded-3xl p-8">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Live AI activity
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                Your SDLC cockpit
              </h2>
            </div>
            <div className="space-y-4">
              {workflow.map((step, index) => (
                <div
                  key={step}
                  className="flex items-center justify-between rounded-2xl border border-slate-700/60 bg-slate-900/50 px-4 py-3 text-sm text-slate-200"
                >
                  <span>
                    {index + 1}. {step}
                  </span>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400">
                    AI ready
                  </span>
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-slate-950/70 p-4 text-xs text-slate-400">
              <p className="text-white">Next report ready in 90 seconds</p>
              <p>Current project: Atlas Commerce</p>
            </div>
          </div>
        </section>

        <section id="features" className="py-16">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-semibold text-white">
              Built for modern software teams
            </h2>
            <p className="text-sm text-slate-400">AI assistance across the SDLC</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="glass fade-in rounded-3xl p-6"
              >
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="workflow" className="grid gap-10 py-16 md:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-4">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
              Workflow
            </p>
            <h2 className="text-3xl font-semibold text-white">
              Replace manual SDLC tasks with AI automation.
            </h2>
            <p className="text-sm text-slate-300">
              Move from scattered docs and spreadsheets to a single intelligent
              workspace. Keep every decision, report, and release artifact in one
              history.
            </p>
          </div>
          <div className="glass rounded-3xl p-6">
            <div className="grid gap-4 md:grid-cols-2">
              {workflow.map((step, index) => (
                <div
                  key={step}
                  className="rounded-2xl border border-slate-700/60 bg-slate-900/40 px-4 py-4 text-sm text-slate-200"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    Step {index + 1}
                  </p>
                  <p className="mt-2 font-semibold text-white">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="py-16">
          <div className="glass grid gap-8 rounded-3xl p-10 md:grid-cols-[1.3fr_0.7fr]">
            <div>
              <h2 className="text-3xl font-semibold text-white">
                Start free. Scale with your team.
              </h2>
              <p className="mt-4 text-sm text-slate-300">
                Build with the AI SDLC Assistant and upgrade when you need
                collaboration, governance, and expanded AI usage.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700/60 bg-slate-900/50 p-6 text-sm text-slate-200">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Early access
              </p>
              <p className="mt-2 text-3xl font-semibold text-white">$0</p>
              <p className="mt-1 text-xs text-slate-400">for solo builders</p>
              <Link
                href="/signup"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-400"
              >
                Join the beta
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/60 px-6 py-10 text-center text-xs text-slate-500">
        Built for teams shipping software faster with AI.
      </footer>
    </div>
  );
}
