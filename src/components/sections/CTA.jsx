import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { gsap } from '@utils/gsap'

export default function CTA() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        gsap.from('[data-cta-reveal]', {
          opacity: 0,
          y: 22,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            once: true,
          },
        })
      }, sectionRef)

      return () => context.revert()
    })

    return () => media.revert()
  }, [])

  return (
    <section
      id="cta"
      ref={sectionRef}
      aria-labelledby="cta-heading"
      className="bg-[#F2E9E4] px-5 pb-12 pt-3 text-[#22223B] md:px-8 md:pb-16"
    >
      <div
        data-cta-reveal
        className="mx-auto grid max-w-300 gap-8 rounded-2xl bg-[#C9ADA7] px-6 py-8 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-12 md:px-10 md:py-10"
      >
        <div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em]">
            Get in touch
          </p>

          <h2
            id="cta-heading"
            className="font-editorial text-3xl font-bold leading-tight tracking-[-0.04em] md:text-4xl"
          >
            Let’s build something useful.
          </h2>

          <p className="mt-3 max-w-lg text-sm leading-7">
            Have a project in mind or an opportunity you’d like to discuss?
            Tell me what you’re working on and how I can help.
          </p>
        </div>

        <div className="min-w-0 md:border-l md:border-[#9A8C98] md:pl-8">
          <a
            href="mailto:faidategberinde@gmail.com"
            className="group flex min-h-12 items-center gap-3 rounded-md bg-[#22223B] px-4 py-3 text-sm font-semibold text-[#F2E9E4] transition-colors hover:bg-[#4A4E69]"
          >
            <Mail size={18} className="shrink-0" aria-hidden="true" />

            <span className="min-w-0 break-all">
              faidategberinde@gmail.com
            </span>

            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="ml-auto shrink-0"
            />
          </a>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <a
              href="https://github.com/Faidat-20"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold underline-offset-4 hover:underline"
            >
              <SiGithub size={16} aria-hidden="true" />
              GitHub
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <a
              href="/faidat_egberinde_cv.pdf"
              download
              className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold underline-offset-4 hover:underline"
            >
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}