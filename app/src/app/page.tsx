const dummyPosts = [
  {
    id: "1",
    title: "Claude 3.7 released with faster tool use and better coding",
    source: "Anthropic",
    summary:
      "Claude 3.7 focuses on real-world agent workflows, with big improvements in reliability, speed, and code understanding.",
    tags: ["Claude", "Agents", "Release"],
    publishedAt: "2h ago",
  },
  {
    id: "2",
    title: "Gemini 2.0 expands multimodal reasoning for long context",
    source: "Google DeepMind",
    summary:
      "Gemini 2.0 adds stronger reasoning over documents, images, and tools, aimed at production agentic apps.",
    tags: ["Gemini", "Multimodal"],
    publishedAt: "6h ago",
  },
  {
    id: "3",
    title: "Open-source Llama variant hits new efficiency milestone",
    source: "Community",
    summary:
      "A community Llama fork shows how to run powerful models on modest GPUs with smart quantization and routing.",
    tags: ["Llama", "Open Source", "Optimization"],
    publishedAt: "1d ago",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              AI-NEWShub
            </p>
            <h1 className="mt-2 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              The fastest way to stay ahead in AI.
            </h1>
            <p className="mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
              Hourly updates on models, frameworks, tools, and real demos. Built
              for AI enthusiasts, builders, and curious minds.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-200 shadow-[0_0_0_1px_rgba(16,185,129,0.35)] backdrop-blur transition hover:bg-emerald-500/20">
              Explore latest drops
            </button>
            <button className="hidden items-center justify-center rounded-full border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 hover:border-zinc-500 hover:bg-zinc-900/60 sm:inline-flex">
              Join the community
            </button>
          </div>
        </header>

        <main className="mt-8 grid flex-1 gap-8 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
          <section aria-label="Latest AI posts" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-zinc-300">
                Latest from the AI universe
              </h2>
              <button className="text-xs font-medium text-zinc-400 hover:text-zinc-200">
                View all
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50">
              <ul className="divide-y divide-zinc-800">
                {dummyPosts.map((post) => (
                  <li
                    key={post.id}
                    className="group cursor-pointer px-4 py-4 transition hover:bg-zinc-900/80 sm:px-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
                          {post.source}
                        </p>
                        <h3 className="mt-1 text-sm font-semibold sm:text-base">
                          {post.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-xs text-zinc-400 sm:text-sm">
                          {post.summary}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-zinc-900 px-2 py-1 text-[10px] font-medium text-zinc-400 ring-1 ring-zinc-700/80">
                        {post.publishedAt}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-zinc-900 px-2 py-0.5 text-[10px] font-medium text-zinc-300 ring-1 ring-zinc-700/80 group-hover:ring-emerald-500/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-emerald-500/10 via-zinc-950 to-zinc-950 p-4 shadow-[0_0_40px_rgba(16,185,129,0.25)]">
              <h2 className="text-sm font-semibold text-emerald-100">
                Built for AI enthusiasts
              </h2>
              <p className="mt-2 text-xs text-emerald-50/80">
                Soon this feed will auto-sync every hour from the major AI
                labs, open-source repos, and the community—summarized into
                actionable updates.
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-emerald-50/80">
                <li>• Hourly/daily AI news ingestion</li>
                <li>• Clean summaries & tags</li>
                <li>• Links to demos, repos, and resources</li>
                <li>• Community discussions on each drop</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
              <h2 className="text-sm font-semibold text-zinc-100">
                Coming next
              </h2>
              <ol className="mt-2 space-y-1.5 text-xs text-zinc-400">
                <li>1. Live scraping of AI blogs & changelogs</li>
                <li>2. Auto-summarization via Claude / GPT / Gemini</li>
                <li>3. User accounts and discussion threads</li>
                <li>4. Search, filters, and curated collections</li>
              </ol>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}

