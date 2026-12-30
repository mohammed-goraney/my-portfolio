import { useState } from 'react'
import { useI18n } from '../../i18n'
import { siteCopy } from '../../content/site'
import { Reveal, SectionHead } from './ui'

const TICKS = Array.from({ length: 48 }, (_, i) => i)

export function Toolkit() {
  const { locale } = useI18n()
  const c = siteCopy[locale].tools
  const [i, setI] = useState(0)
  const tool = c.list[i]

  return (
    <Reveal id="tools" className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-12 px-6 py-16">
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5">
        <SectionHead kicker={c.kicker} title={c.title} sub={c.sub} />
        <p className="m-0 text-base leading-relaxed text-[#55524d]">{c.hint}</p>
        <div className="flex items-center gap-3.5 rounded-2xl bg-[#111] px-5 py-4 text-[#f6f5f2]" aria-live="polite">
          <span className="mono flex h-[42px] w-[42px] flex-none items-center justify-center rounded-[10px] bg-[#f6f5f2] text-xs font-medium text-[#111]" dir="ltr">
            {tool.short}
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="mono text-[11px] text-[#e0b98a]">{tool.tag}</span>
            <span className="text-base font-semibold">{tool.name}</span>
            <span className="text-sm leading-normal text-[#bdb9b2]">{tool.what}</span>
          </span>
        </div>
      </div>

      <div className="flex w-full flex-wrap gap-2 sm:hidden">
        {c.list.map((t, k) => (
          <button
            key={t.name}
            type="button"
            aria-pressed={k === i}
            onClick={() => setI(k)}
            className={`min-h-[44px] rounded-full border px-4 text-sm font-semibold transition-colors ${
              k === i ? 'border-[#c9975e] bg-[#111] text-white' : 'border-[#e4e2dd] bg-white text-[#111]'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="hidden flex-[1_1_360px] justify-center sm:flex">
        <div className="dial-wrap relative aspect-square w-[380px] max-w-full" dir="ltr">
          <div className="dial absolute inset-[6%]" aria-hidden="true">
            {TICKS.map((t) => (
              <span key={t} className="absolute inset-0" style={{ transform: `rotate(${t * 7.5}deg)` }}>
                <span
                  className="absolute left-1/2 top-0 w-px"
                  style={{ height: t % 4 === 0 ? 12 : 6, background: t % 4 === 0 ? '#c9975e' : '#bdb9b2' }}
                />
              </span>
            ))}
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[56px] font-extrabold leading-none tracking-[-0.04em]">{c.count}</span>
            <span className="max-w-[120px] text-[13px] leading-snug text-[#55524d]">{c.countSub}</span>
          </div>
          <div className="dial absolute inset-0">
            {c.list.map((t, k) => {
              const a = (k / c.list.length) * 2 * Math.PI - Math.PI / 2
              const on = k === i
              return (
                <div
                  key={t.name}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${50 + 40 * Math.cos(a)}%`, top: `${50 + 40 * Math.sin(a)}%` }}
                >
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setI(k)}
                    className={`dial-chip inline-block whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-colors ${
                      on ? 'border-[#c9975e] bg-[#111] text-white' : 'border-[#e4e2dd] bg-white text-[#111] hover:border-[#111]'
                    }`}
                  >
                    {t.name}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Reveal>
  )
}
