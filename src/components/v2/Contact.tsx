import React, { useState } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { SiGmail } from 'react-icons/si'
import { useI18n } from '../../i18n'
import { siteCopy, links } from '../../content/site'
import { WEB3FORMS_KEY } from '../../constants/metadata'
import { Roll } from './ui'

export function Contact() {
  const { locale } = useI18n()
  const c = siteCopy[locale].contact
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio inquiry from ${form.name}`,
          from_name: 'Portfolio Contact Form',
          replyto: form.email,
          ...form,
        }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setStatus('ok')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const field =
    'w-full rounded-xl border border-[#3a3835] bg-[#1c1b1a] px-4 py-3 text-[15px] text-[#f6f5f2] placeholder:text-[#8a8780] focus:border-[#f6f5f2] focus:outline-none'

  return (
    <section id="contact" className="p-6">
      <div className="mx-auto flex max-w-[1132px] flex-col items-center gap-5 rounded-[28px] bg-[#111] px-7 py-16 text-center text-[#f6f5f2]">
        <img src="/images/hero/portrait-cutout.webp" alt="" width={64} height={64} loading="lazy" className="h-16 w-16 rounded-full bg-[#2a2825] object-cover object-top" />
        <h2 className="m-0 text-[clamp(32px,5vw,56px)] font-bold leading-[1.08] tracking-[-0.04em]">
          {c.title}
          <br />
          <span className="text-[#e0b98a]">{c.sub}</span>
        </h2>
        <p className="m-0 max-w-[560px] text-[15px] text-[#bdb9b2]">{c.roles}</p>
        <div className="flex flex-wrap justify-center gap-2.5">
          <a href={`mailto:${links.email}`} className="roll inline-flex items-center gap-2.5 rounded-full bg-[#f6f5f2] px-[22px] py-[13px] font-semibold text-[#111] no-underline"><SiGmail aria-hidden="true" className="h-[18px] w-[18px] flex-none text-[#EA4335]" /><Roll>{c.email}</Roll></a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="roll inline-flex items-center gap-2.5 rounded-full border border-[#55524d] px-[22px] py-[13px] text-[#f6f5f2] no-underline hover:border-[#0A66C2]"><span aria-hidden="true" className="flex h-[18px] w-[18px] flex-none items-center justify-center rounded-[4px] bg-[#0A66C2]"><FaLinkedinIn className="h-3 w-3 text-white" /></span><Roll>LinkedIn</Roll></a>
          <a href={links.github} target="_blank" rel="noreferrer" className="roll inline-flex items-center gap-2.5 rounded-full border border-[#55524d] px-[22px] py-[13px] text-[#f6f5f2] no-underline hover:border-[#f6f5f2]"><FaGithub aria-hidden="true" className="h-[18px] w-[18px] flex-none text-[#f6f5f2]" /><Roll>GitHub</Roll></a>
        </div>

        <form onSubmit={submit} className="mt-4 grid w-full max-w-[560px] gap-3 text-start">
          <label className="sr-only" htmlFor="cf-name">{c.form.name}</label>
          <input id="cf-name" required name="name" placeholder={c.form.name} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
          <label className="sr-only" htmlFor="cf-email">{c.form.email}</label>
          <input id="cf-email" required type="email" name="email" placeholder={c.form.email} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} />
          <label className="sr-only" htmlFor="cf-message">{c.form.message}</label>
          <textarea id="cf-message" required name="message" rows={4} placeholder={c.form.message} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={field} />
          <button type="submit" disabled={status === 'sending'} className="rounded-full bg-[#f6f5f2] px-6 py-3.5 font-semibold text-[#111] disabled:opacity-60">
            {status === 'sending' ? c.form.sending : c.form.send}
          </button>
          <p aria-live="polite" className="m-0 min-h-[1.5em] text-center text-sm text-[#bdb9b2]">
            {status === 'ok' ? c.form.ok : status === 'error' ? c.form.error : ''}
          </p>
        </form>
      </div>
      <p className="mono mx-auto mt-6 max-w-[1132px] text-center text-xs text-[#6b6862]">
        © {new Date().getFullYear()} {siteCopy[locale].footer}
      </p>
    </section>
  )
}
