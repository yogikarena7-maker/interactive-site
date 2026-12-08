import { ArrowDown } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-end px-5 pb-8 pt-28 md:px-10 md:pb-12"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-8">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Spatial design studio
        </p>
        <h1 className="text-balance font-serif text-[clamp(3.5rem,15vw,13rem)] leading-[0.86] tracking-tight">
          Worlds you
          <br />
          can <em className="text-primary">feel.</em>
        </h1>
        <div className="flex flex-col gap-6 border-t border-border pt-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            We design and engineer immersive 3D websites, real-time brand
            worlds, and interactive installations for people who refuse the
            ordinary.
          </p>
          <a
            href="#manifesto"
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-foreground"
          >
            Scroll to explore
            <span className="flex size-9 items-center justify-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowDown
                className="size-4 motion-safe:animate-bounce"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
