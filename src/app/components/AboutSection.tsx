import Image from 'next/image'
import { getTranslations } from 'next-intl/server'

export default async function AboutSection() {
  const t = await getTranslations('about')
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <h2 className="mb-12 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {t('title')}
      </h2>
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
        <div className="space-y-6 text-zinc-500">
          <p className="text-base leading-8 sm:text-lg">
            {t('p1')}
          </p>
          <p className="text-base leading-8 sm:text-lg">
            {t('p2')}
          </p>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="relative h-64 w-64 overflow-hidden rounded-2xl sm:h-72 sm:w-72 md:h-80 md:w-80">
            <Image
              src="/personal picture.jpg"
              alt={t('imageAlt')}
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
