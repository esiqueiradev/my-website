import { getTranslations } from 'next-intl/server'

export default async function HomeSection() {
  const t = await getTranslations('home')
  return (
    <div className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
        Eduardo Siqueira
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-500 sm:text-xl md:text-2xl">
        {t('subtitle')}
      </p>
    </div>
  )
}
