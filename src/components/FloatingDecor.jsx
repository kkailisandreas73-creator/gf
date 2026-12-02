import React from 'react'
import { Rose, Heart, Sparkle, Teddy, Leaf } from './Illustrations.jsx'

// Fixed, non-interactive layer: teddies, roses, hearts and sparkles floating around the edges.
const ITEMS = [
  { t: 'teddy', top: '9%', left: '-26px', w: 78, anim: 'animate-drift', delay: '0s', hide: false },
  { t: 'teddy', top: '56%', right: '-28px', w: 84, anim: 'animate-drift', delay: '1.5s', flip: true, hide: false },
  { t: 'teddy', top: '82%', left: '-20px', w: 70, anim: 'animate-drift', delay: '3s', hide: true },
  { t: 'teddy', top: '30%', right: '3%', w: 90, anim: 'animate-drift', delay: '2s', hide: true },
  { t: 'rose', p: 'red', top: '20%', right: '-10px', w: 40, anim: 'animate-float', delay: '0.5s' },
  { t: 'rose', p: 'pink', top: '40%', left: '-12px', w: 44, anim: 'animate-float', delay: '1s' },
  { t: 'rose', p: 'blush', top: '70%', right: '-8px', w: 38, anim: 'animate-float', delay: '2.2s' },
  { t: 'rose', p: 'red', top: '92%', left: '8%', w: 36, anim: 'animate-float', delay: '0.8s' },
  { t: 'rose', p: 'pink', top: '5%', right: '8%', w: 34, anim: 'animate-float', delay: '1.7s', hide: true },
  { t: 'rose', p: 'gold', top: '64%', left: '4%', w: 34, anim: 'animate-float', delay: '2.6s', hide: true },
  { t: 'heart', c: '#f9a8bd', top: '14%', left: '10%', w: 18, anim: 'animate-beat', delay: '0s' },
  { t: 'heart', c: '#f27d9c', top: '48%', right: '6%', w: 16, anim: 'animate-beat', delay: '0.6s' },
  { t: 'heart', c: '#fdc9d6', top: '76%', left: '14%', w: 20, anim: 'animate-beat', delay: '1.2s' },
  { t: 'heart', c: '#e0475b', top: '34%', left: '3%', w: 14, anim: 'animate-beat', delay: '1.8s' },
  { t: 'heart', c: '#f9a8bd', top: '88%', right: '12%', w: 18, anim: 'animate-beat', delay: '0.3s' },
  { t: 'sparkle', top: '6%', left: '34%', w: 18, anim: 'animate-twinkle', delay: '0.2s' },
  { t: 'sparkle', top: '24%', right: '22%', w: 22, anim: 'animate-twinkle', delay: '1s' },
  { t: 'sparkle', top: '52%', left: '18%', w: 16, anim: 'animate-twinkle', delay: '1.6s' },
  { t: 'sparkle', top: '68%', right: '28%', w: 20, anim: 'animate-twinkle', delay: '0.7s' },
  { t: 'sparkle', top: '95%', left: '44%', w: 18, anim: 'animate-twinkle', delay: '2.1s' },
  { t: 'sparkle', top: '38%', left: '46%', w: 14, anim: 'animate-twinkle', delay: '2.8s', hide: true },
]

export default function FloatingDecor() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {ITEMS.map((it, i) => {
        const pos = { top: it.top, left: it.left, right: it.right, width: it.w, animationDelay: it.delay }
        const cls = `absolute ${it.anim} ${it.hide ? 'hidden md:block' : ''}`
        let node
        if (it.t === 'teddy') node = <Teddy variant="rose" className={`w-full ${it.flip ? '-scale-x-100' : ''} opacity-80`} />
        else if (it.t === 'rose') node = <Rose palette={it.p} className="w-full opacity-90" />
        else if (it.t === 'heart') node = <Heart color={it.c} className="w-full" />
        else node = <Sparkle className="w-full" />
        return (
          <div key={i} className={cls} style={pos}>
            {node}
          </div>
        )
      })}
      <Leaf className="absolute -left-2 top-[46%] w-10 rotate-12 opacity-70" />
      <Leaf className="absolute -right-2 top-[14%] w-10 -rotate-12 opacity-70" />
    </div>
  )
}
