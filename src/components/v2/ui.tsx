import React, { useEffect, useRef, useState } from 'react'

/** Text that rolls up to a copy of itself on hover (the "letter roll"). */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll-mask">
      <span className="roll-inner">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  )
}

/** Fades a block up the first time it scrolls into view. */
export function Reveal({ children, className = '', id }: {
  children: React.ReactNode
  className?: string
  id?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} id={id} className={`reveal ${shown ? 'in' : ''} ${className}`}>
      {children}
    </div>
  )
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [])
  return reduced
}

export function SectionHead({ kicker, title, sub, center = false }: {
  kicker: string
  title: string
  sub: string
  center?: boolean
}) {
  return (
    <div className={center ? 'text-center' : ''}>
      <p className="mono mb-2 text-xs tracking-wide text-[#6b6862]">{kicker}</p>
      <h2 className="m-0 text-[clamp(30px,4vw,44px)] font-bold leading-[1.15] tracking-[-0.035em]">
        {title}
        <br />
        <span className="text-[#77736c]">{sub}</span>
      </h2>
    </div>
  )
}
