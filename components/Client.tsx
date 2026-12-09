'use client'

import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

export function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.setAttribute('data-shown', ''), io.unobserve(e.target))),
      { threshold: 0.12 },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return null
}

const LINKS = [
  ['Try it', '#try'],
  ['How it works', '#how'],
  ['Pricing', '#pricing'],
]

export function Nav() {
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const check = () => {
      const y = 40
      const hit = [...document.querySelectorAll<HTMLElement>('[data-theme="dark"]')].some((s) => {
        const r = s.getBoundingClientRect()
        return r.top <= y && r.bottom >= y
      })
      setDark(hit)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-4xl items-center justify-between rounded-full border py-2 pl-5 pr-2 shadow-[0_10px_40px_-12px_rgba(11,10,18,.25)] backdrop-blur-xl transition-colors duration-500 ${
          dark ? 'border-white/10 bg-night/70 text-white' : 'border-black/5 bg-white/75 text-night'
        }`}
      >
        <a href="#top" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
          <span className="grid size-7 place-items-center rounded-lg bg-[conic-gradient(from_200deg,#ffb21e,#ff5a36,#f0397e,#7b3cff,#ffb21e)] text-sm text-white">
            k
          </span>
          kasa
        </a>
        <div className={`hidden items-center gap-7 text-sm md:flex ${dark ? 'text-white/70' : 'text-night/65'}`}>
          {LINKS.map(([l, h]) => (
            <a key={h} href={h} className={`transition ${dark ? 'hover:text-white' : 'hover:text-night'}`}>
              {l}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <a
            href="#join"
            className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              dark ? 'bg-white text-night hover:bg-sun' : 'bg-night text-white hover:bg-grape'
            }`}
          >
            Get early access
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-full md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="mx-auto mt-2 max-w-4xl rounded-3xl border border-black/5 bg-white p-3 shadow-xl md:hidden">
          {LINKS.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-medium hover:bg-black/5">
              {l}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
