import { getTranslations } from 'next-intl/server'

const projectsMeta = [
  { tech: ['TypeScript', 'React', 'Node.js'] },
  { tech: ['Go', 'SQLite'] },
  { tech: ['React Native', 'Expo'] },
  { tech: ['Rust', 'WebAssembly'] },
]

export default async function ProjectsSection() {
  const t = await getTranslations('projects')
  const items = t.raw('items') as { title: string; tag: string; description: string }[]

  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <h2 className="mb-12 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {t('title')}
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-2">
        {items.map((item, i) => (
          <div
            key={item.title}
            className="flex flex-col rounded-2xl border border-foreground/10 p-6 transition-colors hover:bg-foreground/5"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <span className="shrink-0 rounded-full bg-foreground/10 px-3 py-1 text-xs font-medium text-foreground/60">
                {item.tag}
              </span>
            </div>
            <p className="flex-1 text-sm leading-7 text-zinc-500">
              {item.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {projectsMeta[i].tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-foreground/5 px-2 py-1 text-xs text-zinc-500"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
