const jobs = [
  {
    title: 'Contract Full Stack Developer',
    company: 'Critical TechWorks',
    period: 'Dec 2025 – Present',
    description:
      'Contributed to the design and development of full-stack features for global e-commerce platforms. Participated in back-end system design and architectural decisions with cross-functional international teams. Operated and maintained AWS infrastructure including deployments, monitoring, and observability for production environments serving global automotive markets.',
    technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'AWS', 'CloudFormation'],
  },
  {
    title: 'Full Stack Developer',
    company: 'Munai',
    period: 'Feb 2022 – Dec 2025',
    description:
      'Participated in the development of a unified healthcare platform consolidating patient management and deterioration prediction, powered by a FHIR-compliant API. Designed and implemented features across microservices and event-driven architectures. Integrated cloud-native AWS solutions and built CI/CD pipelines to streamline deployments and automated testing.',
    technologies: ['TypeScript', 'Python', 'Node.js', 'NestJS', 'React', 'GraphQL', 'AWS'],
  },
  {
    title: 'Contract Full Stack Developer',
    company: 'Qualicorp',
    period: 'May 2021 – Feb 2022',
    description:
      'Developed full-stack solutions to streamline the sale and management of health plans. Designed and implemented RESTful APIs enabling integration with third-party systems and external partners. Contributed to a modular microservices architecture in collaboration with cross-functional teams.',
    technologies: ['Node.js', 'Vue.js', 'Neo4J', 'SQL Server'],
  },
  {
    title: 'Full Stack Developer',
    company: 'TEMPO TELECOM',
    period: 'Jun 2019 – Apr 2021',
    description:
      'Developed and maintained internal ERP systems for managing telecom lines and a marketplace platform. Built backend services ensuring reliable and scalable systems. Improved performance of backend systems, reducing latency and resource usage, and conducted code reviews to maintain quality standards.',
    technologies: ['Ruby on Rails', 'Node.js', 'Elixir', 'React', 'PostgreSQL'],
  },
  {
    title: 'Full Stack Developer Intern',
    company: 'FTT – UniEVANGÉLICA',
    period: 'Feb 2018 – Jun 2019',
    description:
      'Developed new features and resolved bugs in a Java Spring Boot backend and Angular frontend for a web-based academic system. Designed, queried, and maintained a PostgreSQL relational database. Performed code reviews and participated in Agile/Scrum ceremonies.',
    technologies: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL'],
  },
]

export default function ExperienceSection() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <h2 className="mb-12 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Experience
      </h2>
      <div className="space-y-8">
        {jobs.map((job) => (
          <div
            key={`${job.company}-${job.period}`}
            className="grid grid-cols-1 gap-3 border-t border-foreground/10 pt-8 sm:grid-cols-[1fr_2fr] sm:gap-8"
          >
            <div>
              <p className="text-sm font-medium text-zinc-400">{job.period}</p>
              <p className="mt-1 font-semibold text-foreground">{job.company}</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{job.title}</h3>
              <p className="mt-2 text-sm leading-7 text-zinc-500 sm:text-base">
                {job.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-foreground/5 px-2 py-1 text-xs text-zinc-500"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
