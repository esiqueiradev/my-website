import { getTranslations } from 'next-intl/server'

const jobsMeta = [
  { company: 'Critical TechWorks', period: 'Dec 2025 – Present', technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'AWS', 'CloudFormation'] },
  { company: 'Munai', period: 'Feb 2022 – Dec 2025', technologies: ['TypeScript', 'Python', 'Node.js', 'NestJS', 'React', 'GraphQL', 'AWS'] },
  { company: 'Qualicorp', period: 'May 2021 – Feb 2022', technologies: ['Node.js', 'Vue.js', 'Neo4J', 'SQL Server'] },
  { company: 'TEMPO TELECOM', period: 'Jun 2019 – Apr 2021', technologies: ['Ruby on Rails', 'Node.js', 'Elixir', 'React', 'PostgreSQL'] },
  { company: 'FTT – UniEVANGÉLICA', period: 'Feb 2018 – Jun 2019', technologies: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL'] },
]

export default async function ExperienceSection() {
  const t = await getTranslations('experience')
  const jobs = t.raw('jobs') as { title: string; description: string }[]

  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <h2 className="mb-12 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {t('title')}
      </h2>
      <div className="space-y-8">
        {jobs.map((job, i) => {
          const meta = jobsMeta[i]
          return (
            <div
              key={`${meta.company}-${meta.period}`}
              className="grid grid-cols-1 gap-3 border-t border-foreground/10 pt-8 sm:grid-cols-[1fr_2fr] sm:gap-8"
            >
              <div>
                <p className="text-sm font-medium text-zinc-400">{meta.period}</p>
                <p className="mt-1 font-semibold text-foreground">{meta.company}</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{job.title}</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-500 sm:text-base">
                  {job.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {meta.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-foreground/5 px-2 py-1 text-xs text-zinc-500"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
