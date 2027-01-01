import { useCallback, useState } from 'react'
import { useI18n } from '../../i18n'
import { siteCopy, certImages } from '../../content/site'
import { Lightbox } from './Lightbox'
import { Reveal, SectionHead } from './ui'

const ROWS = [22, 78, 134, 190, 246, 302, 358]

export function SkillsMap() {
  const { locale } = useI18n()
  const copy = siteCopy[locale]
  const c = copy.map
  const [sel, setSel] = useState('ccnp')
  const [viewing, setViewing] = useState(false)
  const close = useCallback(() => setViewing(false), [])
  const current = copy.certs.find((x) => x.id === sel) ?? copy.certs[0]
  const flip = locale === 'ar' ? { transform: 'scaleX(-1)' } : undefined

  return (
    <Reveal id="map" className="mx-auto max-w-[1180px] px-6 py-16">
      <SectionHead kicker={c.kicker} title={c.title} sub={c.sub} center />
      <p className="mb-10 mt-3 text-center text-sm text-[#6b6862]">{c.hint}</p>

      <div className="flex flex-wrap items-center rounded-3xl border border-[#e4e2dd] bg-white p-7">
        <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-2" role="group" aria-label={c.kicker}>
          {copy.certs.map((cert) => {
            const on = cert.id === sel
            return (
              <button
                key={cert.id}
                type="button"
                aria-pressed={on}
                onClick={() => setSel(cert.id)}
                className={`flex h-12 items-center justify-between gap-2 rounded-xl border px-3.5 text-start text-sm transition-colors ${
                  on ? 'border-[#111] bg-[#111] text-white shadow-[inset_3px_0_0_#c9975e] rtl:shadow-[inset_-3px_0_0_#c9975e]' : 'border-[#e4e2dd] bg-[#faf9f7] text-[#111] hover:border-[#bdb9b2]'
                }`}
              >
                <span className="font-semibold">{cert.name}</span>
                <span className={`mono text-[10px] ${on ? 'text-[#e0b98a]' : 'text-[#6b6862]'}`}>{cert.area}</span>
              </button>
            )
          })}
        </div>

        <svg className="wires h-[392px] min-w-[80px] flex-[1_1_120px]" viewBox="0 0 160 392" preserveAspectRatio="none" aria-hidden="true" style={flip}>
          {copy.certs.map((cert, i) => {
            const on = cert.id === sel
            return (
              <path
                key={cert.id}
                d={`M0 ${ROWS[i]} C80 ${ROWS[i]} 90 196 160 196`}
                fill="none"
                stroke={on ? '#C9975E' : '#d6d3cd'}
                strokeWidth={on ? 2 : 1.5}
                strokeDasharray={on ? '4 4' : undefined}
                className={on ? 'live' : undefined}
                vectorEffect="non-scaling-stroke"
              />
            )
          })}
        </svg>

        <div className="mx-auto my-4 flex flex-none flex-col items-center gap-2">
          <div className="flex h-28 w-28 items-center justify-center rounded-full border border-dashed border-[#c9975e]">
            <img src="/images/hero/portrait-cutout.webp" alt="" width={92} height={92} loading="lazy" className="h-[92px] w-[92px] rounded-full bg-[#eeece8] object-cover object-top" />
          </div>
          <span className="text-[13px] font-semibold">{c.me}</span>
        </div>

        <svg className="wires h-[392px] min-w-[60px] flex-[1_1_90px]" viewBox="0 0 120 392" preserveAspectRatio="none" aria-hidden="true" style={flip}>
          <path d="M0 196 C60 196 60 110 120 110" fill="none" stroke="#C9975E" strokeWidth={1.5} strokeDasharray="4 4" className="live" vectorEffect="non-scaling-stroke" />
          <path d="M0 196 C60 196 60 282 120 282" fill="none" stroke="#C9975E" strokeWidth={1.5} strokeDasharray="4 4" className="live" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-3.5">
          {copy.labsSide.map((l) => (
            <a key={l.name} href="#labs" className="rounded-2xl border border-[#e4e2dd] p-4 text-inherit no-underline transition-colors hover:border-[#111]">
              <div className="mono text-[10px] text-[#6b6862]">{l.kicker}</div>
              <div className="mt-1 text-[17px] font-bold">{l.name}</div>
              <div className="mt-1 text-[13px] text-[#55524d]">{l.meta}</div>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl bg-[#111] px-5 py-4 text-[#f6f5f2]">
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-1" aria-live="polite">
          <span className="mono text-[11px] text-[#e0b98a]">{current.name} · {c.badge}</span>
          {current.lab && <span className="text-base leading-normal">{current.lab}</span>}
        </div>
        <button
          type="button"
          onClick={() => setViewing(true)}
          className="flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#f6f5f2] py-1 pe-4 ps-1 text-sm font-semibold text-[#111]"
        >
          <img src={certImages[current.id]} alt="" loading="lazy" className="h-9 w-12 rounded-full object-cover" />
          {c.view}
        </button>
      </div>
      <Lightbox
        item={viewing ? { image: certImages[current.id], title: current.name, subtitle: copy.certsSection.issuer } : null}
        onClose={close}
        closeLabel={copy.certsSection.close}
      />
    </Reveal>
  )
}
