import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const projects = [
  {
    name: 'Aurelia',
    discipline: 'Real-time product configurator',
    client: 'Watchmaking',
    year: '2026',
  },
  {
    name: 'Tidal Atlas',
    discipline: 'Interactive data world',
    client: 'Ocean research',
    year: '2026',
  },
  {
    name: 'Noctis',
    discipline: 'WebGL launch experience',
    client: 'Automotive',
    year: '2025',
  },
  {
    name: 'Held Light',
    discipline: 'Museum installation',
    client: 'Culture',
    year: '2025',
  },
  {
    name: 'Kiln',
    discipline: 'Spatial brand identity',
    client: 'Ceramics',
    year: '2024',
  },
]

export function Work() {
  return (
    <section
      id="work"
      className="relative flex min-h-svh scroll-mt-20 items-center px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto flex w-full max-w-[1600px] justify-end">
        <div className="flex w-full flex-col gap-10 lg:w-2/3">
          <Reveal className="flex items-end justify-between gap-6">
            <div className="flex flex-col gap-4">
              <p className="text-xs uppercase tracking-[0.3em] text-primary">
                02 — Selected work
              </p>
              <h2 className="font-serif text-4xl leading-none tracking-tight md:text-6xl">
                Recent worlds
              </h2>
            </div>
            <p className="hidden text-xs uppercase tracking-[0.25em] text-muted-foreground sm:block">
              2024 — 2026
            </p>
          </Reveal>
          <ul className="border-t border-border">
            {projects.map((project, index) => (
              <li key={project.name} className="border-b border-border">
                <Reveal delay={index * 80}>
                  <article className="group flex items-center gap-4 py-6 transition-[padding] duration-500 hover:pl-3 md:gap-8 md:py-8">
                    <span className="w-8 shrink-0 text-xs tabular-nums text-muted-foreground">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:items-baseline md:gap-8">
                      <h3 className="font-serif text-3xl leading-none tracking-tight transition-colors duration-300 group-hover:text-primary md:text-5xl lg:text-6xl">
                        {project.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {project.discipline}
                      </p>
                    </div>
                    <p className="hidden text-xs uppercase tracking-[0.2em] text-muted-foreground md:block">
                      {project.client}
                    </p>
                    <p className="text-xs tabular-nums text-muted-foreground">
                      {project.year}
                    </p>
                    <ArrowUpRight
                      className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
