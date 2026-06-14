import Image from 'next/image'

export default function AboutSection() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <h2 className="mb-12 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        About Me
      </h2>
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
        <div className="space-y-6 text-zinc-500">
          <p className="text-base leading-8 sm:text-lg">
            I&apos;m a Full Stack Developer with 5+ years of experience building
            scalable systems across health tech, telecom, insurance, and
            automotive domains. I work across the entire stack — from crafting
            responsive UIs with <strong className="text-foreground">React</strong> and{" "}
            <strong className="text-foreground">Next.js</strong> to designing robust
            back-end services with{" "}
            <strong className="text-foreground">Node.js, NestJS, and Python</strong>
          </p>
          <p className="text-base leading-8 sm:text-lg">
            I care deeply about code quality, reliability, and observability.
            Invest in CI/CD and automated testing,
            and thrive in collaborative cross-functional teams. Whether solving a
            complex integration problem or optimizing system performance, I aim to
            deliver solutions that are clean, secure, and built to last.
          </p>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="relative h-64 w-64 overflow-hidden rounded-2xl sm:h-72 sm:w-72 md:h-80 md:w-80">
            <Image
              src="/personal picture.jpg"
              alt="Eduardo Siqueira"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 256px, (max-width: 768px) 288px, 320px"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
