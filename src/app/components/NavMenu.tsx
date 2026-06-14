'use client'

import { useState, useEffect, useRef } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'

const sectionIds = ['home', 'about', 'skills', 'experience', 'projects', 'contacts'] as const

const btnClass =
  'fixed right-6 top-6 z-50 flex h-10 w-10 flex-col items-center justify-center gap-[6px] rounded-full bg-foreground/10 backdrop-blur-sm transition-colors hover:bg-foreground/20'

export default function NavMenu() {
  const [open, setOpen] = useState(false)
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (open) dialogRef.current?.showModal()
  }, [open])

  const close = () => setOpen(false)

  const handleTransitionEnd = () => {
    if (!open && dialogRef.current?.open) dialogRef.current.close()
  }

  return (
    <>
      {/* Open button — lives outside the dialog so it's always reachable */}
      <button
        onClick={() => setOpen(true)}
        aria-label={t('open')}
        className={btnClass}
        style={{ visibility: open ? 'hidden' : 'visible' }}
      >
        <span className="block h-px w-5 bg-foreground" />
        <span className="block h-px w-5 bg-foreground" />
        <span className="block h-px w-5 bg-foreground" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={t('navigate')}
        className="m-0 h-dvh w-full max-h-none max-w-none bg-transparent p-0 [&::backdrop]:bg-black/20 [&::backdrop]:backdrop-blur-sm [&::backdrop]:transition-opacity [&::backdrop]:duration-150 [&::backdrop]:ease-in-out"
        onCancel={(e) => { e.preventDefault(); close() }}
        onClick={(e) => { if (e.target === e.currentTarget) close() }}
      >
        {/* Close button — inside the dialog so it receives pointer events */}
        <button
          onClick={close}
          aria-label={t('close')}
          className={btnClass}
        >
          <span className="block h-px w-5 bg-foreground" style={{ transform: 'translateY(7px) rotate(45deg)' }} />
          <span className="block h-px w-5 bg-foreground opacity-0" />
          <span className="block h-px w-5 bg-foreground" style={{ transform: 'translateY(-7px) rotate(-45deg)' }} />
        </button>

        <nav
          className="absolute right-0 top-0 flex h-full w-64 flex-col justify-center gap-2 bg-background px-8 shadow-2xl transition-transform duration-300 ease-in-out sm:w-72"
          style={{ transform: open ? 'translateX(0)' : 'translateX(100%)' }}
          onTransitionEnd={handleTransitionEnd}
        >
          <p className="mb-6 text-xs font-medium uppercase tracking-widest text-zinc-400">
            {t('navigate')}
          </p>
          {sectionIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={close}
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
      </dialog>
    </>
  )
}
