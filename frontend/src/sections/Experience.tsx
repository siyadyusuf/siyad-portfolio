import { BriefcaseBusiness } from 'lucide-react'
import { Section } from '../components/Layout'
import { EXPERIENCE } from '../data/resume'

export function Experience() {
  return (
    <Section id="experience" title="Experience" count={EXPERIENCE.length}>
      <ul>
        {EXPERIENCE.map((e) => (
          <li key={`${e.role}-${e.employer}`} className="screen-line-bottom flex gap-3 px-4 py-4">
            <span className="icon-box mt-0.5 size-7">
              <BriefcaseBusiness className="size-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                <h3 className="font-medium text-fg">{e.role}</h3>
                <span className="font-mono text-xs text-muted">{e.date}</span>
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted">
                <span className="text-zinc-300">{e.employer}</span>
                <span className="h-3 w-px bg-border" aria-hidden="true" />
                <span>{e.location}</span>
              </p>
              <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-zinc-300 [&>li]:ml-4 [&>li]:list-disc [&>li]:pl-1 marker:text-subtle">
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
