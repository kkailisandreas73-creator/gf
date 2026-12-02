import React, { useCallback, useEffect, useRef, useState } from 'react'
import { QUOTES, ROSE_BUTTON } from '../content.js'
import { Rose, Heart, Sparkle, Teddy, TeddyHead } from './Illustrations.jsx'

const PALETTES = ['red', 'pink', 'blush', 'red', 'gold']

function makeParticles(originX, originY, startId) {
  const count = 22
  return Array.from({ length: count }, (_, i) => {
    const kind = i % 3 === 0 ? 'heart' : i % 5 === 0 ? 'teddy' : i % 7 === 0 ? 'sparkle' : 'rose'
    const size = kind === 'rose' ? 26 + Math.random() * 26 : kind === 'teddy' ? 30 + Math.random() * 14 : 16 + Math.random() * 18
    return {
      id: startId + i,
      kind,
      palette: PALETTES[Math.floor(Math.random() * PALETTES.length)],
      heartColor: ['#e0475b', '#f27d9c', '#f9a8bd', '#fdc9d6'][Math.floor(Math.random() * 4)],
      x: originX + (Math.random() - 0.5) * 60,
      y: originY,
      size,
      dx: (Math.random() - 0.5) * Math.min(window.innerWidth, 520) * 0.9,
      dy: -(originY + 120 + Math.random() * 80),
      rot: (Math.random() - 0.5) * 120,
      dur: 1.8 + Math.random() * 1.6,
      delay: Math.random() * 0.35,
    }
  })
}

export default function RoseTap() {
  const [particles, setParticles] = useState([])
  const [quoteIdx, setQuoteIdx] = useState(-1)
  const [pulse, setPulse] = useState(0)
  const order = useRef([])
  const nextId = useRef(0)

  const nextQuote = useCallback(() => {
    if (order.current.length === 0) {
      const idxs = QUOTES.map((_, i) => i)
      for (let i = idxs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[idxs[i], idxs[j]] = [idxs[j], idxs[i]]
      }
      order.current = idxs
    }
    return order.current.pop()
  }, [])

  const burst = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const originX = rect.left + rect.width / 2
    const originY = rect.top + rect.height / 2
    const fresh = makeParticles(originX, originY, nextId.current)
    nextId.current += fresh.length
    setParticles((p) => [...p, ...fresh])
    setQuoteIdx(nextQuote())
    setPulse((n) => n + 1)
    const ids = new Set(fresh.map((f) => f.id))
    window.setTimeout(() => setParticles((p) => p.filter((x) => !ids.has(x.id))), 4200)
  }

  useEffect(() => () => setParticles([]), [])

  return (
    <section id="tap" className="relative px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="section-title">{ROSE_BUTTON.heading}</h2>
        <p className="mt-2 text-cocoa-600">{ROSE_BUTTON.hint}</p>

        <div className="relative mx-auto mt-6 flex flex-col items-center">
          <button
            type="button"
            onClick={burst}
            className="group relative inline-flex max-w-full items-center gap-3 rounded-full bg-gradient-to-r from-rose-500 via-blush-400 to-rose-500 py-3 pl-3 pr-6 text-left font-display text-sm font-bold leading-snug text-white shadow-glow transition active:scale-95 hover:brightness-105 sm:text-base"
          >
            <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full bg-cream ring-4 ring-white/70">
              <Teddy variant="wave" className="mt-3 h-16 w-14 animate-float" />
            </span>
            <span>{ROSE_BUTTON.label}</span>
            <Sparkle color="#fff" className="absolute -right-2 -top-2 w-6 animate-twinkle" />
          </button>
        </div>

        <div className="card-soft relative mx-auto mt-8 min-h-[9.5rem] px-6 py-7" aria-live="polite">
          <Heart className="absolute -left-3 -top-3 w-8 animate-beat" />
          <Rose palette="pink" className="absolute -bottom-4 -right-3 w-12 rotate-12" />
          <p
            key={pulse}
            className={`font-display text-lg font-semibold leading-relaxed text-cocoa-700 sm:text-xl ${pulse ? 'animate-pop' : ''}`}
          >
            {quoteIdx < 0 ? ROSE_BUTTON.firstQuote : `\u201C${QUOTES[quoteIdx]}\u201D`}
          </p>
        </div>
      </div>

      {particles.map((p) => (
        <span
          key={p.id}
          className="burst-particle"
          style={{
            left: p.x - p.size / 2,
            top: p.y - p.size / 2,
            width: p.size,
            height: p.size,
            '--dx': `${p.dx}px`,
            '--dy': `${p.dy}px`,
            '--rot': `${p.rot}deg`,
            '--dur': `${p.dur}s`,
            animationDelay: `${p.delay}s`,
            opacity: 0,
          }}
          aria-hidden="true"
        >
          {p.kind === 'rose' && <Rose palette={p.palette} className="h-full w-full" />}
          {p.kind === 'heart' && <Heart color={p.heartColor} className="h-full w-full" />}
          {p.kind === 'teddy' && <TeddyHead className="h-full w-full" />}
          {p.kind === 'sparkle' && <Sparkle color="#f0c3b0" className="h-full w-full" />}
        </span>
      ))}
    </section>
  )
}
