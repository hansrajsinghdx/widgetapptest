export default function About({ company }) {
  return (
    <section
      id="about"
      className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            About
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            A senior team that ships.
          </h2>
        </div>
        <div className="md:col-span-2">
          <p
            className="text-lg leading-8 text-zinc-700 dark:text-zinc-300"
            data-wf="company.about"
          >
            {company.about}
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6 text-sm">
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">Legal name</dt>
              <dd
                className="mt-1 font-medium text-zinc-900 dark:text-zinc-50"
                data-wf="company.legalName"
              >
                {company.legalName}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">Founded</dt>
              <dd
                className="mt-1 font-medium text-zinc-900 dark:text-zinc-50"
                data-wf="company.founded"
              >
                {company.founded}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">Headquarters</dt>
              <dd
                className="mt-1 font-medium text-zinc-900 dark:text-zinc-50"
                data-wf="company.headquarters"
              >
                {company.headquarters}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">Domain</dt>
              <dd
                className="mt-1 font-mono text-zinc-900 dark:text-zinc-50"
                data-wf="company.domain"
              >
                {company.domain}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
