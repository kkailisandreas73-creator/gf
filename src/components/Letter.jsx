import React from 'react'
import { Heart as HeartIcon } from 'lucide-react'
import { LETTER } from '../content.js'
import { Rose, Leaf, Heart } from './Illustrations.jsx'

export default function Letter() {
  return (
    <section id="letter" className="relative px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-2xl">
        <h2 className="section-title mb-6">{LETTER.title}</h2>

        <div className="relative">
          <div className="absolute -left-2 -top-5 z-20 w-14 rotate-[-12deg] sm:-left-6 sm:w-16">
            <Rose palette="red" className="w-full" />
            <Leaf className="absolute -right-4 top-6 w-8 rotate-12" />
          </div>
          <div className="absolute -right-2 -top-4 z-20 w-12 rotate-12 sm:-right-5 sm:w-14">
            <Rose palette="pink" className="w-full" />
          </div>

          <article className="relative overflow-hidden rounded-[2rem] border-2 border-gold-300 bg-[#fffaf3] shadow-glow">
            <div className="h-3 bg-[repeating-linear-gradient(135deg,#fdc9d6_0_14px,#fff8f0_14px_22px,#f0c3b0_22px_36px,#fff8f0_36px_44px)]" />
            <div className="paper-lines px-5 pb-8 pt-7 sm:px-10 sm:pt-9">
              <h3 className="font-script text-xl font-bold text-rose-600 sm:text-3xl">{LETTER.heading}</h3>
              <div className="mt-5 space-y-5 text-base leading-8 text-cocoa-700 sm:text-lg">
                {LETTER.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display font-semibold text-cocoa-600">{LETTER.closing}</p>
                  <p className="mt-1 font-script text-xl font-bold text-gold-600 sm:text-3xl">{LETTER.signature}</p>
                </div>
                <div className="relative grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-rose-500 to-rose-700 shadow-lg ring-4 ring-rose-500/20">
                  <HeartIcon className="animate-beat text-white" size={26} fill="currentColor" />
                </div>
              </div>
              <p className="mt-6 flex items-start gap-2 rounded-2xl bg-blush-100/80 px-4 py-3 text-sm italic text-cocoa-600">
                <Heart className="mt-0.5 w-4 shrink-0" />
                <span>{LETTER.ps}</span>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
