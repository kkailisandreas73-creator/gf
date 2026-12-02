import React from 'react'
import { ChevronDown, Sparkles } from 'lucide-react'
import { HERO } from '../content.js'
import { Teddy, Rose, Heart, Sparkle, Garland } from './Illustrations.jsx'

export default function Hero() {
  return (
    <header className="relative px-4 pt-6 pb-10 sm:pt-10">
      <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2.5rem] border-2 border-gold-300 bg-gradient-to-b from-blush-100 via-cream to-beige-100 px-5 pb-10 pt-6 text-center shadow-glow sm:px-10">
        <Garland count={7} className="-mx-4 mb-2 overflow-hidden" />

        <span className="inline-flex items-center gap-2 rounded-full border border-gold-300 bg-white/80 px-4 py-1.5 font-display text-sm font-bold text-gold-600 shadow-sm">
          <Sparkles size={16} className="text-gold-500" />
          <span>{HERO.badge}</span>
        </span>

        <div className="relative mx-auto mt-4 w-56 sm:w-72">
          <div className="absolute inset-0 -z-0 scale-110 rounded-full bg-blush-200/60 blur-2xl" />
          <Teddy variant="bouquet" className="relative z-10 w-full animate-float drop-shadow-xl" />
          <Heart className="absolute -left-2 top-4 z-10 w-8 animate-beat" />
          <Heart color="#e0475b" className="absolute -right-1 top-14 z-10 w-6 animate-beat [animation-delay:.8s]" />
          <Sparkle className="absolute -right-4 top-0 z-10 w-8 animate-twinkle" />
          <Sparkle color="#f9a8bd" className="absolute -left-6 top-24 z-10 w-6 animate-twinkle [animation-delay:1.2s]" />
          <Rose palette="pink" className="absolute -left-5 bottom-8 z-10 w-12 animate-float [animation-delay:.4s]" />
          <Rose palette="red" className="absolute -right-6 bottom-12 z-10 w-10 animate-float [animation-delay:1.1s]" />
        </div>

        <h1 className="mt-6">
          <span className="mx-auto block max-w-md font-display text-lg font-bold leading-snug text-gold-600 sm:text-2xl">{HERO.titleTop}</span>
          <span className="mt-3 block font-script text-[1.7rem] font-bold leading-[1.35] text-rose-600 sm:text-4xl" style={{ textShadow: '0 2px 0 #fff, 0 8px 20px rgba(249,168,189,.6)' }}>
            {HERO.title}
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base font-medium leading-relaxed text-cocoa-600 sm:text-lg">{HERO.subtitle}</p>

        <a
          href="#letter"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-3 font-display font-bold text-white shadow-soft transition active:scale-95 hover:brightness-105"
        >
          {HERO.scrollLabel}
          <ChevronDown size={18} className="animate-bounce" />
        </a>
      </div>
    </header>
  )
}
