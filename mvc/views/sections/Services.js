export default function Services({ company }) {
  return (
    <section
      id="services"
      className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black"
    >
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          Services
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Four practices, one delivery team.
        </h2>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {company.services.map((svc, i) => (
            <li
              key={svc.slug}
              className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-950"
              data-wf={`company.services[${i}]`}
              data-wf-slug={svc.slug}
            >
              <h3
                className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
                data-wf={`company.services[${i}].title`}
              >
                {svc.title}
              </h3>
              <p
                className="mt-2 text-zinc-600 dark:text-zinc-300"
                data-wf={`company.services[${i}].summary`}
              >
                {svc.summary}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
