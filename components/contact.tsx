import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const socials = ['Instagram', 'LinkedIn', 'Behance']

export function Contact() {
  return (
    <footer
      id="contact"
      className="relative flex min-h-svh scroll-mt-20 flex-col justify-between px-5 pb-8 pt-32 md:px-10"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col items-center justify-center gap-10 text-center">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            04 — Contact
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="text-balance font-serif text-[clamp(3rem,12vw,10rem)] leading-[0.9] tracking-tight">
            Let&apos;s build
            <br />
            something <em className="text-primary">unreal.</em>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <a
            href="mailto:hello@meridian.studio"
            className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground transition-transform duration-300 hover:scale-105"
          >
            hello@meridian.studio
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </Reveal>
      </div>
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 border-t border-border pt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>© 2026 Meridian Studio</p>
        <ul className="flex gap-6">
          {socials.map((social) => (
            <li key={social}>{social}</li>
          ))}
        </ul>
        <a href="#top" className="transition-colors hover:text-foreground">
          Back to top
        </a>
      </div>
    </footer>
  )
}
