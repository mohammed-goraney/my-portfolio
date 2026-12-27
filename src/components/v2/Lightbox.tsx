import { useEffect, useRef } from 'react'

export interface LightboxItem {
  image: string
  title: string
  subtitle?: string
  link?: string
  linkLabel?: string
}

/** Accessible full-screen viewer for one certificate image. */
export function Lightbox({ item, onClose, closeLabel }: { item: LightboxItem | null; onClose: () => void; closeLabel: string }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const isOpen = item !== null

  useEffect(() => {
    if (!isOpen) return
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      prev?.focus()
    }
  }, [isOpen, onClose])

  if (!item) return null
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(17,17,17,0.82)] p-4 backdrop-blur-sm"
    >
      <div onClick={(e) => e.stopPropagation()} className="flex max-h-full w-full max-w-[920px] flex-col gap-3 rounded-3xl bg-[#f6f5f2] p-3 sm:p-4">
        <div className="flex items-start justify-between gap-3 px-1">
          <div className="min-w-0 text-start">
            <div className="text-base font-bold leading-snug">{item.title}</div>
            {item.subtitle && <div className="text-[13px] text-[#55524d]">{item.subtitle}</div>}
          </div>
          <button ref={closeRef} type="button" onClick={onClose} className="min-h-[40px] flex-none rounded-full bg-[#111] px-4 text-sm font-semibold text-white">
            {closeLabel}
          </button>
        </div>
        <img src={item.image} alt={item.title} className="max-h-[72vh] w-full rounded-2xl bg-white object-contain" />
        {item.link && (
          <a href={item.link} target="_blank" rel="noreferrer" className="px-1 pb-1 text-sm font-semibold text-[#111]">
            {item.linkLabel}
          </a>
        )}
      </div>
    </div>
  )
}
