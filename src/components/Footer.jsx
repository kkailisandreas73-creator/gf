import React from 'react'
import { FOOTER } from '../content.js'
import { SleepingTeddy, Garland, Heart } from './Illustrations.jsx'

export default function Footer() {
  return (
    <footer className="relative px-4 pb-10 pt-10">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-[2.5rem] border-2 border-gold-300 bg-gradient-to-b from-cream via-blush-100 to-blush-200 px-5 pb-6 pt-8 text-center shadow-glow">
        <h2 className="font-script text-xl font-bold leading-snug text-rose-600 sm:text-3xl">{FOOTER.heading}</h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-cocoa-600">{FOOTER.message}</p>
        <SleepingTeddy className="mx-auto mt-4 w-full max-w-sm" />
        <p className="mt-2 flex items-center justify-center gap-2 font-script text-base font-semibold text-gold-600 sm:text-xl">
          <Heart className="w-5 animate-beat" />
          {FOOTER.signoff}
          <Heart className="w-5 animate-beat [animation-delay:.5s]" />
        </p>
        <Garland count={7} className="-mx-4 mt-4 overflow-hidden" />
      </div>
    </footer>
  )
}
