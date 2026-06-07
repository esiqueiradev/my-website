'use client'

import type { Skill } from './skillsData'

export default function SkillBadge({ skill }: { skill: Skill }) {
  const Icon = skill.icon
  return (
    <span className="flex items-center gap-2 rounded-lg border border-foreground/10 bg-foreground/5 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-foreground/25 hover:bg-foreground/10">
      <Icon className="h-4 w-4 shrink-0 opacity-70" />
      {skill.label}
    </span>
  )
}
