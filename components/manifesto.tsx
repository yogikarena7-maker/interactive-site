import { Reveal } from '@/components/reveal'

const stats = [
  { value: '60fps', label: 'Performance floor on every build' },
  { value: '48', label: 'Spatial projects shipped' },
  { value: '11', label: 'Designers, engineers, and artists' },
]

export function Manifesto() {
  return (
    <section
      id="manifesto"
      className="relative flex min-h-svh scroll-mt-20 items-center px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="flex max-w-3xl flex-col gap-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">
              01 — Manifesto
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-balance font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              The screen is not a page. It is a{' '}
              <em className="text-primary">place</em> — with depth, light,
              weight, and time.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              We treat every pixel as material. Geometry, shaders, and motion
              are tuned by hand until an interface stops feeling rendered and
              starts feeling present.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <dl className="grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-2">
                  <dt className="order-2 text-sm leading-relaxed text-muted-foreground">
                    {stat.label}
                  </dt>
                  <dd className="order-1 font-serif text-5xl leading-none">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
