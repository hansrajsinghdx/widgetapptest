export default function Stats({ company }) {
  return (
    <section className="border-b border-zinc-200 bg-zinc-900 dark:border-zinc-800">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <ul className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {company.stats.map((stat, i) => (
            <li key={stat.label} data-wf={`company.stats[${i}]`}>
              <p
                className="text-4xl font-semibold tracking-tight text-white"
                data-wf={`company.stats[${i}].value`}
              >
                {stat.value}
              </p>
              <p
                className="mt-2 text-sm text-zinc-400"
                data-wf={`company.stats[${i}].label`}
              >
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
