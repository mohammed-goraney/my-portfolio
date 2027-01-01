import { useEffect, useState } from 'react'
import { useI18n } from '../../i18n'
import { siteCopy } from '../../content/site'
import { Roll } from './ui'

export function Nav() {
  const { locale, setLocale } = useI18n()
  const c = siteCopy[locale].nav
  const [open, setOpen] = useState(false)
  const items: [string, string][] = [
    ['#map', c.map],
    ['#certs', c.certs],
    ['#labs', c.labs],
    ['#tools', c.tools],
    ['#contact', c.contact],
  ]

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <nav className="intro-fade sticky top-0 z-20 bg-[rgba(246,245,242,0.9)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-3 px-5 py-3 md:px-6 md:py-3.5">
        <a href="#top" className="flex items-center gap-2.5 text-inherit no-underline">
          <img
            src="/images/hero/portrait-cutout.webp"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full bg-[#e2dfd9] object-cover object-top"
          />
          <span className="text-[15px] font-semibold">{siteCopy[locale].footer}</span>
          <span aria-hidden="true" className="ping h-1.5 w-1.5 rounded-full bg-[#c9975e]" />
        </a>
        <div className="mx-auto hidden flex-wrap gap-1 rounded-full border border-[#e4e2dd] bg-white p-1 text-[13px] md:flex">
          {items.map(([href, label]) => (
            <a key={href} href={href} className="roll rounded-full px-3.5 py-1.5 text-[#55524d] no-underline hover:text-[#111]">
              <Roll>{label}</Roll>
            </a>
          ))}
        </div>
        <div className="ms-auto flex items-center gap-2 md:ms-0">
          <button
            type="button"
            onClick={() => setLocale(locale === 'ar' ? 'en' : 'ar')}
            className="min-h-[40px] rounded-full border border-[#e4e2dd] bg-white px-3.5 text-[13px]"
          >
            {c.lang}
          </button>
          <a href="#contact" className="roll hidden rounded-full bg-[#111] px-4 py-2 text-[13px] text-white no-underline md:inline-block">
            <Roll>{c.talk}</Roll>
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111] text-white md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {open ? (
                <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3 6h12M3 12h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-[#e4e2dd] bg-[#f6f5f2] px-5 pb-5 pt-2 md:hidden"
      >
        {items.map(([href, label]) => (
          <a
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="flex min-h-[52px] items-center justify-between border-b border-[#e4e2dd] text-[22px] font-semibold tracking-[-0.02em] text-[#111] no-underline"
          >
            {label}
            <span aria-hidden="true" className="text-[#6b6862]">{locale === 'ar' ? '←' : '→'}</span>
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="mt-4 flex min-h-[48px] items-center justify-center rounded-full bg-[#111] text-[15px] font-semibold text-white no-underline"
        >
          {c.talk}
        </a>
      </div>
    </nav>
  )
}
