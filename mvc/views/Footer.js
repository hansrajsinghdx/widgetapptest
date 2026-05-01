export default function Footer({ company }) {
  return (
    <footer className="bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-10 text-sm text-zinc-500 dark:text-zinc-400 md:flex-row md:items-center">
        <p>
          &copy; {new Date().getFullYear()}{" "}
          <span data-wf="company.legalName">{company.legalName}</span>. All
          rights reserved.
        </p>
        <p className="font-mono text-xs">
          <span data-wf="company.domain">{company.domain}</span>
        </p>
      </div>
    </footer>
  );
}
