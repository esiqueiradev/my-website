'use client'

import { useState, useEffect } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'

const sectionIds = ['home', 'about', 'skills', 'experience', 'projects', 'contacts'] as const

export default function NavMenu() {
  const [open, setOpen] = useState(false)
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t('close') : t('open')}
        className="fixed right-6 top-6 z-50 flex h-10 w-10 flex-col items-center justify-center gap-[6px] rounded-full bg-foreground/10 backdrop-blur-sm transition-colors hover:bg-foreground/20"
      >
        <span
          className="block h-px w-5 bg-foreground transition-transform duration-300"
          style={{ transform: open ? 'translateY(7px) rotate(45deg)' : 'none' }}
        />
        <span
          className="block h-px w-5 bg-foreground transition-opacity duration-300"
          style={{ opacity: open ? 0 : 1 }}
        />
        <span
          className="block h-px w-5 bg-foreground transition-transform duration-300"
          style={{ transform: open ? 'translateY(-7px) rotate(-45deg)' : 'none' }}
        />
      </button>

      <div
        className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity duration-300 ease-in-out"
        style={{ opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none' }}
        onClick={() => setOpen(false)}
      />

      <nav
        aria-hidden={!open}
        className="fixed right-0 top-0 z-40 flex h-full w-64 flex-col justify-center gap-2 bg-background px-8 shadow-2xl transition-transform duration-300 ease-in-out sm:w-72"
        style={{ transform: open ? 'translateX(0)' : 'translateX(100%)' }}
      >
        <p className="mb-6 text-xs font-medium uppercase tracking-widest text-zinc-400">
          {t('navigate')}
        </p>
        {sectionIds.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setOpen(false)}
            className="text-2xl font-semibold text-foreground transition-opacity hover:opacity-50 sm:text-3xl"
          >
            {t(id)}
          </a>
        ))}

        <div className="mt-8 flex gap-3 text-sm font-medium text-zinc-400">
          <Link
            href={pathname}
            locale="en"
            scroll={false}
            className={locale === 'en' ? 'text-foreground' : 'hover:text-foreground/70 transition-colors'}
          >
            EN
          </Link>
          <span>/</span>
          <Link
            href={pathname}
            locale="pt-BR"
            scroll={false}
            className={locale === 'pt-BR' ? 'text-foreground' : 'hover:text-foreground/70 transition-colors'}
          >
            PT
          </Link>
        </div>
      </nav>
    </>
  )
}
