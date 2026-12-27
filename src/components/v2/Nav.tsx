import { useI18n } from '../../i18n'
import { siteCopy } from '../../content/site'
import { Roll } from './ui'

export function Nav() {
  const { locale, setLocale } = useI18n()
  const c = siteCopy[locale].nav
  const items: [string, string][] = [
    ['#map', c.map],
    ['#labs', c.labs],
    ['#tools', c.tools],
    ['#contact', c.contact],
  ]
  return (
    <nav className="sticky top-0 z-20 bg-[rgba(246,245,242,0.85)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-3 px-6 py-3.5">
        <a href="#top" className="flex items-center gap-2.5 no-underline text-inherit">
          <img
            src="/images/hero/portrait-cutout.webp"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full bg-[#e2dfd9] object-cover object-top"
          />
          <span className="text-[15px] font-semibold">{siteCopy[locale].footer}</span>
        </a>
        <div className="mx-auto hidden flex-wrap gap-1 rounded-full border border-[#e4e2dd] bg-white p-1 text-[13px] md:flex">
          {items.map(([href, label]) => (
            <a key={href} href={href} className="roll rounded-full px-3.5 py-1.5 text-[#55524d] no-underline hover:text-[#111]">
              <Roll>{label}</Roll>
            </a>
          ))}
        </div>
        <div className="ms-auto flex gap-2 md:ms-0">
          <button
            type="button"
            onClick={() => setLocale(locale === 'ar' ? 'en' : 'ar')}
            className="rounded-full border border-[#e4e2dd] bg-white px-3.5 py-2 text-[13px]"
          >
            {c.lang}
          </button>
          <a href="#contact" className="roll rounded-full bg-[#111] px-4 py-2 text-[13px] text-white no-underline">
            <Roll>{c.talk}</Roll>
          </a>
        </div>
      </div>
    </nav>
  )
}
