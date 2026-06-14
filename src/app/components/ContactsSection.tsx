const links = [
  { label: 'Email', value: 'esiqueira.dev@gmail.com', href: 'mailto:esiqueira.dev@gmail.com' },
  { label: 'GitHub', value: 'github.com/esiqueiradev', href: 'https://github.com/esiqueiradev', newWindow: true },
  { label: 'LinkedIn', value: 'linkedin.com/in/esiqueiradev', href: 'https://www.linkedin.com/in/esiqueiradev/', newWindow: true },
  // { label: 'Twitter / X', value: '@example', href: '#' },
]

export default function ContactsSection() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Get in Touch
      </h2>
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.newWindow ? '_blank' : undefined}
            rel={link.newWindow ? 'noopener noreferrer' : undefined}
            className="flex flex-col gap-1 rounded-2xl border border-foreground/10 p-6 transition-colors hover:bg-foreground/5"
          >
            <span className="text-xs font-medium uppercase tracking-widest text-zinc-400">
              {link.label}
            </span>
            <span className="text-sm font-medium text-foreground">
              {link.value}
            </span>
          </a>
        ))}
      </div>
      <p className="mt-16 text-center text-sm text-zinc-400">
        © {new Date().getFullYear()} Eduardo Siqueira. All rights reserved.
      </p>
    </div>
  )
}
