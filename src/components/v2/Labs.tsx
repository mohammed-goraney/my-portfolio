import React, { useEffect, useRef, useState } from 'react'
import { useI18n } from '../../i18n'
import { siteCopy, links, type CaseStudy } from '../../content/site'
import { Reveal, Roll, SectionHead, useReducedMotion } from './ui'
import { Lightbox, type LightboxItem } from './Lightbox'

function CaseStudyPanel({ data, id }: { data: CaseStudy; id: string }) {
  const { locale } = useI18n()
  const c = siteCopy[locale].cases
  const [open, setOpen] = useState(false)
  const block = (label: string, body: React.ReactNode) => (
    <div className="flex flex-col gap-1.5">
      <span className="mono text-[11px] uppercase tracking-wide text-[#6b6862]">{label}</span>
      <div className="text-sm leading-relaxed text-[#2b2a28]">{body}</div>
    </div>
  )
  const list = (items: string[]) => (
    <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
      {items.map((x) => (
        <li key={x} className="flex gap-2"><span aria-hidden="true" className="mt-[9px] h-1 w-1 flex-none rounded-full bg-[#c9975e]" />{x}</li>
      ))}
    </ul>
  )
  return (
    <div className="border-t border-[#eeece8] pt-3">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="flex min-h-[44px] w-full items-center justify-between gap-3 text-start text-sm font-semibold"
      >
        {open ? c.less : c.more}
        <span aria-hidden="true" className={`ease inline-block text-lg ${open ? 'rotate-45' : ''}`}>+</span>
      </button>
      <div id={id} className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden" hidden={!open}>
          <div className="flex flex-col gap-4 pb-2 pt-2">
            {block(c.labels.challenge, data.challenge)}
            {block(c.labels.approach, data.approach)}
            {block(c.labels.architecture, <span className="mono block rounded-xl bg-[#faf9f7] p-3 text-xs leading-relaxed" dir="auto">{data.architecture}</span>)}
            {block(c.labels.decisions, list(data.decisions))}
            {block(c.labels.lessons, list(data.lessons))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Part({ children }: { children: React.ReactNode }) {
  return (
    <span className="mono flex items-center gap-2 text-[11px] uppercase tracking-wide text-[#6b6862]">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#c9975e]" />
      {children}
    </span>
  )
}

type NodeName = 'EDGE' | 'CORE 1' | 'CORE 2' | 'DIST 1' | 'DIST 2' | 'ACCESS 1' | 'ACCESS 2'

const POS: Record<NodeName, [number, number]> = {
  EDGE: [50, 10],
  'CORE 1': [27, 33],
  'CORE 2': [73, 33],
  'DIST 1': [27, 60],
  'DIST 2': [73, 60],
  'ACCESS 1': [27, 88],
  'ACCESS 2': [73, 88],
}

const PAIRS: [NodeName, NodeName][] = [
  ['EDGE', 'CORE 1'], ['EDGE', 'CORE 2'], ['CORE 1', 'CORE 2'],
  ['CORE 1', 'DIST 1'], ['CORE 1', 'DIST 2'], ['CORE 2', 'DIST 1'], ['CORE 2', 'DIST 2'],
  ['DIST 1', 'ACCESS 1'], ['DIST 1', 'ACCESS 2'], ['DIST 2', 'ACCESS 1'], ['DIST 2', 'ACCESS 2'],
]

function CampusLab() {
  const { locale } = useI18n()
  const c = siteCopy[locale].labs.campus
  const [down, setDown] = useState(false)
  const [topo, setTopo] = useState<LightboxItem | null>(null)
  const active: NodeName = down ? 'DIST 2' : 'DIST 1'

  const parts = siteCopy[locale].labs.parts
  const openTopo = () => setTopo({ image: '/images/projects/campus-topology.webp', title: c.name, subtitle: c.topoMeta })
  return (
    <article className="flex flex-col gap-5 rounded-3xl border border-[#e4e2dd] bg-white p-6">
      <div className="flex flex-col gap-1.5">
        <span className="mono text-[11px] text-[#6b6862]">{c.kicker}</span>
        <h3 className="m-0 text-2xl font-bold tracking-[-0.02em]">{c.name}</h3>
      </div>

      <section className="flex flex-col gap-2.5">
        <Part>{parts.overview}</Part>
        <p className="m-0 text-sm leading-relaxed text-[#55524d]">{c.body}</p>
        <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {siteCopy[locale].labs.facts.map((f) => (
            <li key={f} className="mono rounded-full border border-[#e4e2dd] bg-[#faf9f7] px-2.5 py-1 text-[11px] text-[#2b2a28]" dir="auto">{f}</li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-2.5">
        <Part>{parts.topology}</Part>
        <button type="button" onClick={openTopo} aria-label={`${c.topo}: ${c.topoMeta}`} className="group relative overflow-hidden rounded-2xl border border-[#eeece8] bg-[#f6f5f2] p-0 transition-colors hover:border-[#c9975e]">
          <img src="/images/projects/campus-topology.webp" alt="" width={1600} height={1060} loading="lazy" className="block h-auto w-full" />
          <span className="absolute bottom-2.5 end-2.5 rounded-full bg-[#111] px-3 py-1.5 text-[11px] font-semibold text-white opacity-90 transition-opacity group-hover:opacity-100">{parts.enlarge} ↗</span>
        </button>
        <span className="mono text-[11px] text-[#6b6862]">{c.topoMeta}</span>
      </section>

      <section className="flex flex-col gap-2.5">
        <Part>{parts.tryHsrp}</Part>
      <div dir="ltr" role="img" aria-label={down ? c.ariaFailed : c.ariaOk} className="relative h-[250px] rounded-2xl border border-[#eeece8] bg-[#faf9f7]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
          {PAIRS.map(([a, b]) => {
            const dead = down && (a === 'DIST 1' || b === 'DIST 1')
            const hot = !dead && (a === active || b === active) && (b.startsWith('ACCESS') || a.startsWith('CORE'))
            return (
              <line
                key={a + b}
                x1={POS[a][0]} y1={POS[a][1]} x2={POS[b][0]} y2={POS[b][1]}
                stroke={dead ? '#d1453b' : hot ? '#C9975E' : '#cfcbc4'}
                strokeWidth={hot ? 2 : 1.2}
                strokeDasharray={dead ? '3 3' : hot ? '4 4' : undefined}
                className={hot ? 'live' : undefined}
                vectorEffect="non-scaling-stroke"
              />
            )
          })}
        </svg>
        {(Object.keys(POS) as NodeName[]).map((n) => {
          const dead = down && n === 'DIST 1'
          const act = n === active
          return (
            <span
              key={n}
              className={`mono ease absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border px-2 py-1 text-xs ${
                dead ? 'border-[#d1453b] bg-[#fdecea] text-[#b3261e]' : act ? 'border-[#c9975e] bg-[#111] text-white' : 'border-[#dddad4] bg-white text-[#111]'
              }`}
              style={{ left: `${POS[n][0]}%`, top: `${POS[n][1]}%` }}
            >
              {dead ? `${n} ✕` : act ? `${n} · ACTIVE` : n}
            </span>
          )
        })}
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <button type="button" onClick={() => setDown(!down)} className="roll rounded-full bg-[#111] px-[18px] py-[11px] text-sm font-semibold text-white">
          <Roll>{down ? c.restore : c.fail}</Roll>
        </button>
        <span aria-live="polite" className={`text-[13px] font-semibold ${down ? 'text-[#1f7a45]' : 'text-[#55524d]'}`}>
          {down ? c.failed : c.ok}
        </span>
      </div>
      </section>

      <Lightbox item={topo} onClose={() => setTopo(null)} closeLabel={siteCopy[locale].certsSection.close} />
      <CaseStudyPanel data={siteCopy[locale].cases.campus} id="case-campus" />
      <a href={links.campusRepo} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#111]">GitHub →</a>
    </article>
  )
}

const SERVICES = ['vote', 'redis', 'worker', 'postgres', 'result']

function VotingLab() {
  const { locale } = useI18n()
  const c = siteCopy[locale].labs.vote
  const reduced = useReducedMotion()
  const [stage, setStage] = useState(-1)
  const [votes, setVotes] = useState({ a: 12, b: 9 })
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])

  const vote = (side: 'a' | 'b') => {
    if (stage >= 0) return
    if (reduced) {
      setVotes((v) => ({ ...v, [side]: v[side] + 1 }))
      return
    }
    SERVICES.forEach((_, i) => timers.current.push(window.setTimeout(() => setStage(i), i * 480)))
    timers.current.push(
      window.setTimeout(() => {
        setStage(-1)
        setVotes((v) => ({ ...v, [side]: v[side] + 1 }))
      }, SERVICES.length * 480 + 200),
    )
  }
  const busy = stage >= 0

  return (
    <article className="flex flex-col gap-5 rounded-3xl border border-[#e4e2dd] bg-white p-6">
      <div className="flex flex-col gap-1.5">
        <span className="mono text-[11px] text-[#6b6862]">{c.kicker}</span>
        <h3 className="m-0 text-2xl font-bold tracking-[-0.02em]">{c.name}</h3>
      </div>
      <section className="flex flex-col gap-2.5">
        <Part>{siteCopy[locale].labs.parts.overview}</Part>
        <p className="m-0 text-sm leading-relaxed text-[#55524d]">{c.body}</p>
      </section>
      <section className="flex flex-col gap-2.5">
        <Part>{siteCopy[locale].labs.parts.tryVote}</Part>
      <div dir="ltr" className="rounded-2xl border border-[#eeece8] bg-[#faf9f7] px-[18px] pb-[22px] pt-9">
        <div className="relative mx-[6%] h-0.5 bg-[#dddad4]">
          <span
            className="absolute -top-1.5 -ml-[7px] h-3.5 w-3.5 rounded-full bg-[#c9975e] shadow-[0_0_0_5px_rgba(201,151,94,0.18)] transition-[left] duration-[420ms]"
            style={{ left: `${busy ? stage * 25 : 0}%`, opacity: busy ? 1 : 0.25 }}
          />
        </div>
        <div className="mono mt-4 grid grid-cols-5 text-center text-[11px] sm:text-xs">
          {SERVICES.map((s, i) => (
            <span key={s} className={`rounded-lg py-1.5 transition-colors ${stage === i ? 'bg-[#111] text-[#e0b98a]' : 'text-[#55524d]'}`}>{s}</span>
          ))}
        </div>
        <div className="mt-5 flex justify-center gap-7 text-center" aria-live="polite">
          <span><span className="block text-[34px] font-extrabold tracking-[-0.03em]">{votes.a}</span><span className="text-xs text-[#6b6862]">{c.a}</span></span>
          <span><span className="block text-[34px] font-extrabold tracking-[-0.03em]">{votes.b}</span><span className="text-xs text-[#6b6862]">{c.b}</span></span>
        </div>
      </div>
      <div className="flex flex-wrap gap-2.5">
        <button type="button" disabled={busy} onClick={() => vote('a')} className="rounded-full bg-[#111] px-[18px] py-[11px] text-sm font-semibold text-white disabled:opacity-60">{c.voteA}</button>
        <button type="button" disabled={busy} onClick={() => vote('b')} className="rounded-full border border-[#dddad4] bg-white px-[18px] py-2.5 text-sm font-semibold text-[#111] disabled:opacity-60">{c.voteB}</button>
      </div>
      </section>
      <CaseStudyPanel data={siteCopy[locale].cases.vote} id="case-vote" />
      <a href={links.votingRepo} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#111]">GitHub →</a>
    </article>
  )
}

export function Labs() {
  const { locale } = useI18n()
  const c = siteCopy[locale].labs
  return (
    <Reveal id="labs" className="mx-auto max-w-[1180px] px-6 py-16">
      <SectionHead kicker={c.kicker} title={c.title} sub={c.sub} />
      <div className="mt-9 grid items-start gap-[18px] [grid-template-columns:repeat(auto-fit,minmax(min(330px,100%),1fr))]">
        <CampusLab />
        <VotingLab />
      </div>
    </Reveal>
  )
}
