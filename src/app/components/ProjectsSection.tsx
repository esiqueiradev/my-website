const projects = [
  {
    title: 'Project Alpha',
    tag: 'Web App',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec euismod nisl eget ultricies ultricies nunc.',
    tech: ['TypeScript', 'React', 'Node.js'],
  },
  {
    title: 'Project Beta',
    tag: 'CLI Tool',
    description:
      'Phasellus euismod nisl eget ultricies ultricies. Nunc nisl ultricies nunc nec ultricies nisl nunc euismod.',
    tech: ['Go', 'SQLite'],
  },
  {
    title: 'Project Gamma',
    tag: 'Mobile',
    description:
      'Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae auctor.',
    tech: ['React Native', 'Expo'],
  },
  {
    title: 'Project Delta',
    tag: 'Library',
    description:
      'Curabitur aliquet quam id dui posuere blandit. Praesent sapien massa convallis a pellentesque nec.',
    tech: ['Rust', 'WebAssembly'],
  },
]

export default function ProjectsSection() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <h2 className="mb-12 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Projects
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.title}
            className="flex flex-col rounded-2xl border border-foreground/10 p-6 transition-colors hover:bg-foreground/5"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <h3 className="font-semibold text-foreground">{project.title}</h3>
              <span className="shrink-0 rounded-full bg-foreground/10 px-3 py-1 text-xs font-medium text-foreground/60">
                {project.tag}
              </span>
            </div>
            <p className="flex-1 text-sm leading-7 text-zinc-500">
              {project.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-foreground/5 px-2 py-1 text-xs text-zinc-500"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
