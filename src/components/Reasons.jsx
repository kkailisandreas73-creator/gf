import React, { useState } from 'react'
import { Dumbbell, Heart, Sparkles, Car, HeartHandshake } from 'lucide-react'
import { REASONS } from '../content.js'
import { Rose, Sparkle } from './Illustrations.jsx'

const ICONS = { strength: Dumbbell, heart: Heart, beauty: Sparkles, car: Car }
const FRONT_TINTS = [
  'from-blush-100 to-blush-200',
  'from-beige-100 to-gold-300/60',
  'from-cream to-blush-100',
  'from-blush-200 to-beige-100',
]

function FlipCard({ item, index }) {
  const [flipped, setFlipped] = useState(false)
  const Icon = ICONS[item.icon] ?? HeartHandshake
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`${item.title}. Πάτα για να ${flipped ? 'γυρίσεις πίσω' : 'διαβάσεις γιατί'}.`}
      className="perspective group h-72 w-full text-left outline-none focus-visible:ring-4 focus-visible:ring-blush-300 rounded-[2rem]"
    >
      <div className={`preserve-3d relative h-full w-full transition-transform duration-700 ${flipped ? 'rotate-y-180' : ''}`}>
        {/* front */}
        <div className={`backface-hidden absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-[2rem] border-2 border-gold-300 bg-gradient-to-br ${FRONT_TINTS[index % 4]} p-5 text-center shadow-soft`}>
          <Sparkle className="absolute right-4 top-4 w-5 animate-twinkle" />
          <Rose palette={index % 2 ? 'pink' : 'red'} className="absolute -left-3 -top-3 w-12 -rotate-12" />
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-rose-500 shadow-md ring-4 ring-white/60">
            <Icon size={30} strokeWidth={2.2} />
          </span>
          <h3 className="font-display text-lg font-bold leading-snug text-cocoa-700">{item.title}</h3>
          <p className="text-sm text-cocoa-600">{item.front}</p>
          <span className="mt-1 rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-gold-600">{REASONS.flipHint}</span>
        </div>
        {/* back */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-[2rem] border-2 border-rose-500/30 bg-gradient-to-br from-rose-500 to-blush-400 p-6 text-center text-white shadow-glow">
          <Rose palette="blush" className="absolute -bottom-3 -right-3 w-14 rotate-12" />
          <h3 className="font-script text-xl leading-snug">{item.title}</h3>
          <p className="text-[0.95rem] font-semibold leading-relaxed">{item.back}</p>
        </div>
      </div>
    </button>
  )
}

export default function Reasons() {
  return (
    <section id="reasons" className="relative px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <h2 className="section-title">{REASONS.heading}</h2>
        <p className="mt-2 text-center text-cocoa-600">{REASONS.subheading}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {REASONS.items.map((item, i) => (
            <FlipCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
