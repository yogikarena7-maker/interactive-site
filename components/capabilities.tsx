import { Reveal } from '@/components/reveal'

const capabilities = [
  {
    title: 'Immersive web',
    description:
      'Scroll-driven WebGL and WebGPU sites that load fast and hold a steady frame rate on any device.',
    items: ['Creative direction', 'Three.js & shaders', 'Motion systems'],
  },
  {
    title: 'Brand worlds',
    description:
      'Identities built in three dimensions first — materials, light, and motion as the core brand assets.',
    items: ['3D identity', 'Product visualisation', 'Real-time configurators'],
  },
  {
    title: 'Installations',
    description:
      'Physical spaces that respond to the people inside them, from gallery rooms to retail flagships.',
    items: ['Projection mapping', 'Sensor interaction', 'Generative visuals'],
  },
]

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative flex min-h-svh scroll-mt-20 items-center px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-12">
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            03 — Capabilities
          </p>
          <h2 className="text-balance font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl">
            One studio, from first sketch to final frame.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:w-3/4">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.title} delay={index * 120}>
              <article className="flex h-full flex-col gap-6 rounded-lg border border-border bg-card/50 p-6 backdrop-blur-md transition-colors duration-500 hover:border-primary/60">
                <span className="text-xs tabular-nums text-muted-foreground">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif text-3xl leading-none tracking-tight">
                  {capability.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {capability.description}
                </p>
                <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-4 text-sm">
                  {capability.items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span
                        className="size-1 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
