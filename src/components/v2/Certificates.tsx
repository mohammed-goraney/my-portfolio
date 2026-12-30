import { useCallback, useState } from 'react'
import { useI18n } from '../../i18n'
import { siteCopy, certImages } from '../../content/site'
import { coursesData } from '../../data/courses.data'
import { Reveal, SectionHead } from './ui'
import { Lightbox, type LightboxItem } from './Lightbox'

/** Display order for the courses tab, as Mohammed asked: McKinsey, networking, light current, Terre des hommes, then the rest. */
const COURSE_ORDER = [
  'mckinsey-forward',
  'encor-350-401',
  'advanced-routing',
  'network-security-automation',
  'enterprise-network-design',
  'wfp-light-current-systems',
  'unhcr-sport-for-protection-tot',
]
const rank = (id: string) => {
  const i = COURSE_ORDER.indexOf(id)
  return i === -1 ? COURSE_ORDER.length : i
}

interface Card extends LightboxItem {
  key: string
  meta: string
}

export function Certificates() {
  const { locale } = useI18n()
  const copy = siteCopy[locale]
  const c = copy.certsSection
  const [tab, setTab] = useState<'a' | 'b'>('a')
  const [open, setOpen] = useState<LightboxItem | null>(null)
  const close = useCallback(() => setOpen(null), [])

  const networkat: Card[] = copy.certs.map((cert) => ({
    key: cert.id,
    image: certImages[cert.id],
    title: cert.name,
    subtitle: c.issuer,
    meta: cert.area,
  }))
  const courses: Card[] = [...coursesData.courses]
    .sort((a, b) => rank(a.id) - rank(b.id))
    .filter((x) => x.certificateImage)
    .map((x) => ({
      key: x.id,
      image: x.certificateImage as string,
      title: x.name,
      subtitle: `${x.provider} · ${x.date}`,
      meta: x.provider,
      link: x.credentialUrl,
      linkLabel: c.verify,
    }))
  const list = tab === 'a' ? networkat : courses

  return (
    <Reveal id="certs" className="mx-auto max-w-[1180px] px-6 py-16">
      <SectionHead kicker={c.kicker} title={c.title} sub={c.sub} />
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label={c.kicker}>
        {(['a', 'b'] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`min-h-[44px] rounded-full border px-4 text-sm font-semibold transition-colors ${
              tab === t ? 'border-[#c9975e] bg-[#111] text-white' : 'border-[#e4e2dd] bg-white text-[#111] hover:border-[#111]'
            }`}
          >
            {t === 'a' ? c.tabA : c.tabB}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-3.5 [grid-template-columns:repeat(auto-fill,minmax(min(220px,100%),1fr))]">
        {list.map((card) => (
          <button
            key={card.key}
            type="button"
            onClick={() => setOpen(card)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#e4e2dd] bg-white text-start transition-[border-color,transform] hover:-translate-y-0.5 hover:border-[#111]"
          >
            <span className="block aspect-[4/3] overflow-hidden bg-[#eeece8]">
              <img src={card.image} alt="" loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
            </span>
            <span className="flex flex-1 flex-col gap-1 p-3.5">
              <span className="line-clamp-2 text-[15px] font-semibold leading-snug">{card.title}</span>
              <span className="mono line-clamp-1 text-[11px] text-[#6b6862]">{card.meta}</span>
              <span className="mt-auto pt-1 text-[13px] font-semibold">{c.open} →</span>
            </span>
          </button>
        ))}
      </div>
      <Lightbox item={open} onClose={close} closeLabel={c.close} />
    </Reveal>
  )
}
