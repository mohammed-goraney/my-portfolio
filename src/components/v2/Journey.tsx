import { useI18n } from '../../i18n'
import { siteCopy } from '../../content/site'
import { Reveal, SectionHead } from './ui'

export function Journey() {
  const { locale } = useI18n()
  const c = siteCopy[locale].journey
  return (
    <Reveal id="journey" className="mx-auto max-w-[1180px] px-6 py-16">
      <SectionHead kicker={c.kicker} title={c.title} sub={c.sub} />
      <div className="mt-10 grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(170px,1fr))]">
        {c.steps.map((s) => (
          <div
            key={s.title}
            className={`flex flex-col gap-1.5 rounded-[18px] p-[18px] ${
              s.done ? 'border border-[#e4e2dd] border-t-[3px] border-t-[#1f9d55] bg-white' : 'border border-dashed border-[#cfcbc4]'
            }`}
          >
            <span className="mono text-[11px] text-[#6b6862]">{s.when}</span>
            <span className="text-[17px] font-bold">{s.title}</span>
            <span className="text-[13px] leading-normal text-[#55524d]">{s.note}</span>
          </div>
        ))}
      </div>
    </Reveal>
  )
}
