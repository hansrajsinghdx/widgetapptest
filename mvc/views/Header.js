export default function Header({ company }) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-black text-sm font-bold text-white dark:bg-white dark:text-black">
            A
          </span>
          <span
            className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
            data-wf="company.name"
          >
            {company.name}
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-zinc-600 dark:text-zinc-300 md:flex">
          <a href="#about" className="hover:text-zinc-900 dark:hover:text-white">
            About
          </a>
          <a href="#services" className="hover:text-zinc-900 dark:hover:text-white">
            Services
          </a>
          <a href="#team" className="hover:text-zinc-900 dark:hover:text-white">
            Team
          </a>
          <a href="#contact" className="hover:text-zinc-900 dark:hover:text-white">
            Contact
          </a>
        </nav>
        <a
          href={`mailto:${company.contact.email}`}
          className="hidden rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200 sm:inline-block"
        >
          Talk to us
        </a>
      </div>
    </header>
  );
}
