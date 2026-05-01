export default function Contact({ company }) {
  return (
    <section
      id="contact"
      className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Contact
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Tell us about your project.
          </h2>
          <p className="mt-4 max-w-md text-zinc-600 dark:text-zinc-300">
            We respond to every inbound within one business day. For
            time-sensitive engagements, call us directly.
          </p>
        </div>
        <dl className="space-y-6 text-sm">
          <div>
            <dt className="text-zinc-500 dark:text-zinc-400">Email</dt>
            <dd className="mt-1">
              <a
                href={`mailto:${company.contact.email}`}
                className="font-medium text-zinc-900 hover:underline dark:text-zinc-50"
                data-wf="company.contact.email"
              >
                {company.contact.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-zinc-500 dark:text-zinc-400">Phone</dt>
            <dd
              className="mt-1 font-medium text-zinc-900 dark:text-zinc-50"
              data-wf="company.contact.phone"
            >
              {company.contact.phone}
            </dd>
          </div>
          <div>
            <dt className="text-zinc-500 dark:text-zinc-400">Address</dt>
            <dd
              className="mt-1 font-medium text-zinc-900 dark:text-zinc-50"
              data-wf="company.contact.address"
            >
              {company.contact.address}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
