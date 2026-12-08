const links = [
  { href: '#manifesto', label: 'Manifesto' },
  { href: '#work', label: 'Work' },
  { href: '#capabilities', label: 'Capabilities' },
]

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-5 py-5 md:px-10">
        <a
          href="#top"
          className="font-serif text-2xl leading-none tracking-tight text-foreground"
        >
          Meridian<span className="text-primary">.</span>
        </a>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#contact"
          className="rounded-full border border-border bg-background/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-foreground backdrop-blur-md transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
        >
          Start a project
        </a>
      </div>
    </header>
  )
}
