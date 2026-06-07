'use client'

import SkillBadge from './SkillBadge'
import { categories, competencies } from './skillsData'

export default function SkillsSection() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <h2 className="mb-16 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Skills
      </h2>

      <div className="space-y-12">
        {categories.map((cat) => (
          <div key={cat.label}>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-8 bg-foreground/30" />
              <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/50">
                {cat.label}
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {cat.skills.map((skill) => (
                <SkillBadge key={skill.label} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 border-t border-foreground/10 pt-16">
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-widest text-foreground/40">
          Core Competencies
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {competencies.map((c) => (
            <span
              key={c}
              className="rounded-full border border-foreground/15 px-5 py-2 text-sm text-foreground/60 transition-colors hover:border-foreground/30 hover:text-foreground/80"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
