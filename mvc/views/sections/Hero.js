export default function Hero({ company }) {
  return (
    <section
      id="top"
      className="border-b border-zinc-200 bg-gradient-to-b from-white to-zinc-50 dark:border-zinc-800 dark:from-black dark:to-zinc-950"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          <span data-wf="company.name">{company.name}</span> &middot;{" "}
          <span data-wf="company.headquarters">{company.headquarters}</span>
        </p>
        <h1
          className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl md:text-6xl"
          data-wf="company.tagline"
        >
          {company.tagline}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
          Founded in <span data-wf="company.founded">{company.founded}</span>,
          we build product platforms, data infrastructure, and AI features for
          teams that can&apos;t afford downtime or do-overs.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            Start a project
          </a>
          <a
            href="#services"
            className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900"
          >
            See what we do
          </a>
        </div>
      </div>
    </section>
  );
}
