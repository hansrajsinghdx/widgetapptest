export default function Team({ company }) {
  return (
    <section
      id="team"
      className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          Team
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          The people you&apos;ll actually work with.
        </h2>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {company.team.map((member, i) => (
            <li
              key={member.name}
              className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-black"
              data-wf={`company.team[${i}]`}
            >
              <div className="grid h-12 w-12 place-items-center rounded-full bg-zinc-900 text-base font-semibold text-white dark:bg-white dark:text-black">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <h3
                className="mt-4 text-base font-semibold text-zinc-900 dark:text-zinc-50"
                data-wf={`company.team[${i}].name`}
              >
                {member.name}
              </h3>
              <p
                className="mt-1 text-sm text-zinc-500 dark:text-zinc-400"
                data-wf={`company.team[${i}].role`}
              >
                {member.role}
              </p>
              <p
                className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300"
                data-wf={`company.team[${i}].bio`}
              >
                {member.bio}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
