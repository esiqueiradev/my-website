export default function AboutSection() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <h2 className="mb-12 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        About Me
      </h2>
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
        <div className="space-y-6 text-zinc-500">
          <p className="text-base leading-8 sm:text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
            euismod, nisl eget ultricies ultricies, nunc nisl ultricies nunc,
            nec ultricies nisl nunc euismod nisl.
          </p>
          <p className="text-base leading-8 sm:text-lg">
            Phasellus euismod, nisl eget ultricies ultricies, nunc nisl
            ultricies nunc, nec ultricies nisl nunc euismod nisl. Sed euismod
            nisl eget ultricies ultricies.
          </p>
          <p className="text-base leading-8 sm:text-lg">
            Vestibulum ante ipsum primis in faucibus orci luctus et ultrices
            posuere cubilia curae; Donec velit neque, auctor sit amet aliquam
            vel, ullamcorper sit amet ligula.
          </p>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="h-64 w-64 rounded-2xl bg-zinc-200 dark:bg-zinc-800 sm:h-72 sm:w-72 md:h-80 md:w-80" />
        </div>
      </div>
    </div>
  )
}
