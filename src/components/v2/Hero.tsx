import React, { useEffect, useRef, useState } from 'react'
import { useI18n } from '../../i18n'
import { siteCopy, links } from '../../content/site'
import { Roll, useReducedMotion } from './ui'

export function Hero() {
  const { locale } = useI18n()
  const c = siteCopy[locale].hero
  const reduced = useReducedMotion()
  const [p, setP] = useState({ x: 0, y: 0 })
  const img = useRef<HTMLImageElement>(null)
  const [loaded, setLoaded] = useState(false)
  // A cached photo can finish loading before React attaches onLoad.
  useEffect(() => {
    if (img.current?.complete) setLoaded(true)
  }, [])
  const d = (s: number) => ({ '--d': `${s}s` }) as React.CSSProperties

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return
    const r = e.currentTarget.getBoundingClientRect()
    setP({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 })
  }
  const move = (k: number, ky = k) => ({ transform: `translate(${(p.x * k).toFixed(1)}px, ${(p.y * ky).toFixed(1)}px)` })

  return (
    <header id="top" className="mx-auto flex max-w-[1180px] flex-col items-center gap-4 px-5 pb-14 pt-2 text-center sm:gap-5 sm:px-6 sm:pb-16 sm:pt-6">
      <div
        onMouseMove={onMove}
        onMouseLeave={() => setP({ x: 0, y: 0 })}
        className="relative flex h-[300px] w-full max-w-[760px] items-end justify-center overflow-hidden sm:h-[clamp(380px,52vw,520px)]"
      >
        <span
          aria-hidden="true"
          className="intro-fade ease absolute left-1/2 top-[4%] whitespace-nowrap text-[clamp(64px,15vw,170px)] font-extrabold leading-none tracking-[-0.06em] text-[#e2dfd9]"
          style={{ ...d(0), transform: `translate(calc(-50% + ${(-p.x * 18).toFixed(1)}px), ${(-p.y * 8).toFixed(1)}px)` }}
        >
          {c.word}
        </span>
        <img
          ref={img}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          decoding="async"
          src="/images/hero/portrait-cutout.webp"
          alt={c.photoAlt}
          width={640}
          height={672}
          className={`intro-photo ease relative h-[96%] w-auto max-w-full object-contain ${loaded ? 'is-in' : ''}`}
          style={{ ...move(8, 6), WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent)', maskImage: 'linear-gradient(to bottom, #000 78%, transparent)' }}
        />
        <span className="intro ease absolute start-[4%] top-[46%] hidden items-center gap-1.5 rounded-full border border-[#e4e2dd] bg-white px-3 py-1.5 text-xs font-semibold shadow-[0_6px_18px_rgba(0,0,0,0.06)] sm:flex" style={{ ...move(16, 12), ...d(0.65) }}>
          <span className="h-1.5 w-1.5 rounded-full bg-[#c9975e]" />
          {c.chips[0]}
        </span>
        <span className="intro ease absolute end-[4%] top-[62%] hidden items-center gap-1.5 rounded-full border border-[#e4e2dd] bg-white px-3 py-1.5 text-xs font-semibold shadow-[0_6px_18px_rgba(0,0,0,0.06)] sm:flex" style={{ ...move(16, 12), ...d(0.75) }}>
          <span className="h-1.5 w-1.5 rounded-full bg-[#c9975e]" />
          {c.chips[1]}
        </span>
        <span style={d(0.8)} className="intro-fade absolute bottom-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-[#111] p-1 text-xs text-white">
          <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-semibold text-[#111]">
            <span className="ping h-[7px] w-[7px] rounded-full bg-[#c9975e]" />
            {c.open}
          </span>
          <span className="px-3 py-1.5">{c.city}</span>
        </span>
      </div>

      <div style={d(0.35)} className="intro flex flex-wrap justify-center gap-2 text-[13px] text-[#55524d]">
        {c.tags.map((t) => (
          <span key={t} className="rounded-full border border-[#dddad4] px-3.5 py-1.5">{t}</span>
        ))}
      </div>

      <h1 className="m-0 max-w-[900px] text-[clamp(34px,6.6vw,76px)] font-bold leading-[1.05] tracking-[-0.045em] [perspective:600px]">
        {c.line1.map((w, i) => (
          <React.Fragment key={i}>
            <span className="word" style={{ animationDelay: `${0.4 + i * 0.07}s` }}>{w}</span>{' '}
          </React.Fragment>
        ))}
        <br />
        <span className="word text-[#77736c]" style={{ animationDelay: '0.85s' }}>{c.line2}</span>
      </h1>

      <p style={d(0.95)} className="intro m-0 max-w-[620px] text-base leading-relaxed text-[#55524d] sm:text-[17px]">{c.body}</p>

      <div style={d(1.05)} className="intro flex flex-wrap justify-center gap-2.5">
        <a href="#labs" className="roll rounded-full bg-[#111] px-6 py-3.5 text-[15px] font-semibold text-white no-underline">
          <Roll>{c.ctaLabs}</Roll>
        </a>
        <a href={links.cv} download className="roll rounded-full border border-[#dddad4] bg-white px-6 py-3.5 text-[15px] text-[#111] no-underline">
          <Roll>{c.ctaCv}</Roll>
        </a>
      </div>
    </header>
  )
}
