const jobs = [
  {
    title: 'Senior Software Engineer',
    company: 'Acme Corp',
    period: '2022 – Present',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec euismod nisl eget ultricies ultricies. Nunc nisl ultricies nunc, nec ultricies nisl nunc euismod.',
  },
  {
    title: 'Software Engineer',
    company: 'Globex Inc',
    period: '2020 – 2022',
    description:
      'Phasellus euismod nisl eget ultricies ultricies. Nunc nisl ultricies nunc, nec ultricies nisl nunc euismod. Sed euismod nisl eget ultricies ultricies.',
  },
  {
    title: 'Junior Developer',
    company: 'Initech Ltd',
    period: '2018 – 2020',
    description:
      'Vestibulum ante ipsum primis in faucibus orci luctus. Donec velit neque, auctor sit amet aliquam vel, ullamcorper sit amet ligula.',
  },
  {
    title: 'Intern',
    company: 'Umbrella LLC',
    period: '2017 – 2018',
    description:
      'Curabitur aliquet quam id dui posuere blandit. Praesent sapien massa, convallis a pellentesque nec, egestas non nisi.',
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
            key={job.title}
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
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
