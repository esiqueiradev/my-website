'use client'

import { useTranslations } from 'next-intl'
import SkillBadge from './SkillBadge'
import { categories } from './skillsData'

export default function SkillsSection() {
  const t = useTranslations('skills')
  const competencies = t.raw('competencies') as string[]

  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <h2 className="mb-16 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {t('title')}
      </h2>

      <div className="space-y-12">
        {categories.map((cat) => (
          <div key={cat.key}>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-8 bg-foreground/30" />
              <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/50">
                {t(`categories.${cat.key}`)}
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
          {t('competenciesLabel')}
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
