import React, { useId } from 'react'

export const ROSE_PALETTES = {
  red: { base: '#e0475b', mid: '#f06278', light: '#b92f45' },
  pink: { base: '#f4a0b5', mid: '#f9bccb', light: '#d9748f' },
  blush: { base: '#fbc3d0', mid: '#fde2e8', light: '#e79bb0' },
  gold: { base: '#e8b4a0', mid: '#f6d3c3', light: '#c98770' },
}

export function Rose({ palette = 'red', className = '', style }) {
  const c = ROSE_PALETTES[palette] ?? ROSE_PALETTES.red
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      <g fill={c.light}>
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={50 + 33 * Math.cos(((a - 90) * Math.PI) / 180)} cy={50 + 33 * Math.sin(((a - 90) * Math.PI) / 180)} r="17" />
        ))}
      </g>
      <g fill={c.base}>
        {[36, 108, 180, 252, 324].map((a) => (
          <circle key={a} cx={50 + 28 * Math.cos(((a - 90) * Math.PI) / 180)} cy={50 + 28 * Math.sin(((a - 90) * Math.PI) / 180)} r="15" />
        ))}
      </g>
      <circle cx="50" cy="50" r="30" fill={c.mid} />
      <g fill="none" stroke={c.light} strokeWidth="3.4" strokeLinecap="round">
        <path d="M50 50 m-22 2 a22 22 0 1 1 22 22" />
        <path d="M50 50 m-13 0 a13 13 0 1 1 13 13" />
        <path d="M50 50 m-5 0 a5 5 0 1 1 5 5" />
      </g>
      <path d="M32 36 q8 -10 20 -9" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function Leaf({ className = '', style }) {
  return (
    <svg viewBox="0 0 40 24" className={className} style={style} aria-hidden="true">
      <path d="M2 12 C12 0 30 0 38 12 C30 24 12 24 2 12Z" fill="#9fcfa9" />
      <path d="M4 12 H34" stroke="#79b388" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function Heart({ className = '', style, color = '#f27d9c' }) {
  return (
    <svg viewBox="0 0 32 30" className={className} style={style} aria-hidden="true">
      <path d="M16 29C3 20 0 12 3.5 6.5 7 1.5 13.5 2 16 7c2.5-5 9-5.500 12.500-.5C32 12 29 20 16 29z" fill={color} />
      <path d="M8 8 q2-3 5-2.5" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function Sparkle({ className = '', style, color = '#f0c3b0' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill={color} />
    </svg>
  )
}

export function Bow({ className = '', style }) {
  return (
    <svg viewBox="0 0 60 36" className={className} style={style} aria-hidden="true">
      <path d="M30 18 C20 2 2 2 4 18 C2 34 20 34 30 18Z" fill="#f9a8bd" stroke="#e0475b" strokeWidth="1.5" />
      <path d="M30 18 C40 2 58 2 56 18 C58 34 40 34 30 18Z" fill="#f9a8bd" stroke="#e0475b" strokeWidth="1.5" />
      <circle cx="30" cy="18" r="6" fill="#e0475b" />
    </svg>
  )
}

/**
 * Cute teddy bear.
 * variant: 'bouquet' (holds a big bouquet) | 'rose' (holds a single rose) | 'wave'
 */
export function Teddy({ variant = 'bouquet', className = '', style }) {
  const uid = useId().replace(/:/g, '')
  const fur = '#e9b78f'
  const furLight = '#fbe3cf'
  const furDark = '#d89c72'
  return (
    <svg viewBox="0 0 220 270" className={className} style={style} role="img" aria-label="Χαριτωμένο αρκουδάκι">
      <defs>
        <radialGradient id={`fur-${uid}`} cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#f6cfaa" />
          <stop offset="100%" stopColor={fur} />
        </radialGradient>
      </defs>
      <ellipse cx="110" cy="260" rx="70" ry="8" fill="#e4c7a8" opacity=".5" />

      {/* feet */}
      <g>
        <ellipse cx="76" cy="240" rx="26" ry="18" fill={`url(#fur-${uid})`} />
        <ellipse cx="144" cy="240" rx="26" ry="18" fill={`url(#fur-${uid})`} />
        <ellipse cx="76" cy="244" rx="14" ry="9" fill={furLight} />
        <ellipse cx="144" cy="244" rx="14" ry="9" fill={furLight} />
      </g>

      {/* body */}
      <ellipse cx="110" cy="188" rx="56" ry="60" fill={`url(#fur-${uid})`} />
      <ellipse cx="110" cy="198" rx="36" ry="42" fill={furLight} />

      {/* head ears */}
      <circle cx="58" cy="52" r="24" fill={furDark} />
      <circle cx="162" cy="52" r="24" fill={furDark} />
      <circle cx="58" cy="54" r="13" fill="#f7c9c0" />
      <circle cx="162" cy="54" r="13" fill="#f7c9c0" />

      {/* head */}
      <ellipse cx="110" cy="88" rx="62" ry="54" fill={`url(#fur-${uid})`} />

      {/* bow on ear */}
      <svg x="136" y="14" width="40" height="24" viewBox="0 0 60 36" overflow="visible"><g transform="rotate(18 30 18)"><Bow /></g></svg>

      {/* face */}
      <ellipse cx="110" cy="104" rx="27" ry="20" fill={furLight} />
      <ellipse cx="110" cy="94" rx="8.500" ry="6" fill="#6e4032" />
      <ellipse cx="108" cy="92" rx="2.500" ry="1.600" fill="#fff" opacity=".7" />
      <path d="M110 100 v5 M110 105 q-7 8 -14 2 M110 105 q7 8 14 2" fill="none" stroke="#6e4032" strokeWidth="2.600" strokeLinecap="round" />
      <g fill="#4a2c22">
        <ellipse cx="83" cy="80" rx="6.500" ry="8" />
        <ellipse cx="137" cy="80" rx="6.500" ry="8" />
      </g>
      <circle cx="85" cy="77" r="2.600" fill="#fff" />
      <circle cx="139" cy="77" r="2.600" fill="#fff" />
      <circle cx="81" cy="83" r="1.200" fill="#fff" />
      <circle cx="135" cy="83" r="1.200" fill="#fff" />
      <ellipse cx="68" cy="102" rx="11" ry="7" fill="#ff9fb5" opacity=".65" />
      <ellipse cx="152" cy="102" rx="11" ry="7" fill="#ff9fb5" opacity=".65" />

      {variant === 'bouquet' && (
        <g>
          {/* bouquet */}
          <path d="M110 246 L68 178 Q110 158 152 178 Z" fill="#fde2e8" stroke="#f27d9c" strokeWidth="2" strokeLinejoin="round" />
          <path d="M110 246 L90 174 M110 246 L130 174" stroke="#f9a8bd" strokeWidth="2" fill="none" />
          <svg x="54" y="136" width="40" height="24" viewBox="0 0 40 24" overflow="visible"><g transform="rotate(-25 20 12)"><Leaf /></g></svg>
          <svg x="126" y="132" width="40" height="24" viewBox="0 0 40 24" overflow="visible"><g transform="rotate(25 20 12)"><Leaf /></g></svg>
          <svg x="72" y="136" width="40" height="40" viewBox="0 0 100 100"><Rose palette="pink" /></svg>
          <svg x="108" y="136" width="40" height="40" viewBox="0 0 100 100"><Rose palette="blush" /></svg>
          <svg x="90" y="124" width="42" height="42" viewBox="0 0 100 100"><Rose palette="red" /></svg>
          <svg x="68" y="152" width="34" height="34" viewBox="0 0 100 100"><Rose palette="red" /></svg>
          <svg x="118" y="152" width="34" height="34" viewBox="0 0 100 100"><Rose palette="pink" /></svg>
          <svg x="92" y="178" width="36" height="22" viewBox="0 0 60 36"><Bow /></svg>
        </g>
      )}
      {variant !== 'bouquet' && (
        <>
          <path d="M150 196 C150 170 156 150 164 132" stroke="#79b388" strokeWidth="5" fill="none" strokeLinecap="round" />
          <svg x="146" y="150" width="28" height="17" viewBox="0 0 40 24"><Leaf /></svg>
          <svg x="140" y="104" width="52" height="52" viewBox="0 0 100 100"><Rose palette="red" /></svg>
        </>
      )}

      {/* arms */}
      <g>
        <ellipse cx="62" cy="180" rx="17" ry="34" transform="rotate(32 62 180)" fill={`url(#fur-${uid})`} />
        {variant === 'bouquet' ? (
          <ellipse cx="158" cy="180" rx="17" ry="34" transform="rotate(-32 158 180)" fill={`url(#fur-${uid})`} />
        ) : (
          <ellipse cx="164" cy="168" rx="16" ry="32" transform="rotate(-18 164 168)" fill={`url(#fur-${uid})`} />
        )}
        <circle cx="80" cy="205" r="9" fill={furLight} />
        {variant === 'bouquet' ? <circle cx="140" cy="205" r="9" fill={furLight} /> : <circle cx="170" cy="140" r="9" fill={furLight} />}
      </g>

      {/* belly heart */}
      {variant !== 'bouquet' && (
        <svg x="94" y="186" width="32" height="30" viewBox="0 0 32 30">
          <Heart />
        </svg>
      )}
    </svg>
  )
}

/** Just the teddy face, used for bursting particles and icons. */
export function TeddyHead({ className = '', style }) {
  return (
    <svg viewBox="0 0 100 92" className={className} style={style} aria-hidden="true">
      <circle cx="20" cy="22" r="15" fill="#d89c72" />
      <circle cx="80" cy="22" r="15" fill="#d89c72" />
      <circle cx="20" cy="23" r="8" fill="#f7c9c0" />
      <circle cx="80" cy="23" r="8" fill="#f7c9c0" />
      <ellipse cx="50" cy="52" rx="40" ry="37" fill="#e9b78f" />
      <ellipse cx="50" cy="63" rx="17" ry="13" fill="#fbe3cf" />
      <ellipse cx="50" cy="57" rx="6" ry="4.500" fill="#6e4032" />
      <path d="M50 61 q-6 7 -11 1 M50 61 q6 7 11 1" fill="none" stroke="#6e4032" strokeWidth="2.200" strokeLinecap="round" />
      <circle cx="34" cy="44" r="4.500" fill="#4a2c22" />
      <circle cx="66" cy="44" r="4.500" fill="#4a2c22" />
      <circle cx="35.500" cy="42.500" r="1.600" fill="#fff" />
      <circle cx="67.500" cy="42.500" r="1.600" fill="#fff" />
      <ellipse cx="22" cy="60" rx="7" ry="4.500" fill="#ff9fb5" opacity=".7" />
      <ellipse cx="78" cy="60" rx="7" ry="4.500" fill="#ff9fb5" opacity=".7" />
    </svg>
  )
}

/** Teddy sleeping on a bed of roses, with a blanket and floating Zzz. */
export function SleepingTeddy({ className = '', style }) {
  const uid = useId().replace(/:/g, '')
  const fur = '#e9b78f'
  const roses = [
    [4, 108, 'pink', 40], [34, 118, 'red', 44], [68, 122, 'blush', 40], [100, 128, 'pink', 42],
    [134, 124, 'red', 46], [170, 130, 'blush', 40], [202, 124, 'pink', 44], [236, 126, 'red', 40],
    [266, 116, 'blush', 44], [292, 108, 'pink', 40],
  ]
  return (
    <svg viewBox="0 0 340 190" className={className} style={style} role="img" aria-label="Αρκουδάκι που κοιμάται σε κρεβάτι από τριαντάφυλλα">
      <defs>
        <radialGradient id={`fur-${uid}`} cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#f6cfaa" />
          <stop offset="100%" stopColor={fur} />
        </radialGradient>
      </defs>
      {/* bed base */}
      <ellipse cx="170" cy="150" rx="165" ry="30" fill="#f9bccb" />
      <ellipse cx="170" cy="144" rx="150" ry="24" fill="#fde2e8" />
      {/* pillow */}
      <g>
        <rect x="46" y="76" width="96" height="52" rx="22" fill="#fff" stroke="#fdc9d6" strokeWidth="3" />
        <path d="M60 90 q20 -6 40 0" stroke="#fdc9d6" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>
      {/* teddy body */}
      <ellipse cx="205" cy="104" rx="76" ry="38" fill={`url(#fur-${uid})`} />
      {/* feet */}
      <ellipse cx="282" cy="98" rx="16" ry="20" fill={`url(#fur-${uid})`} />
      <ellipse cx="284" cy="98" rx="8" ry="11" fill="#fbe3cf" />
      {/* head */}
      <circle cx="82" cy="76" r="14" fill="#d89c72" />
      <circle cx="126" cy="68" r="14" fill="#d89c72" />
      <circle cx="82" cy="76" r="7" fill="#f7c9c0" />
      <circle cx="126" cy="68" r="7" fill="#f7c9c0" />
      <ellipse cx="104" cy="96" rx="40" ry="36" fill={`url(#fur-${uid})`} />
      <ellipse cx="104" cy="108" rx="17" ry="12" fill="#fbe3cf" />
      <ellipse cx="104" cy="103" rx="5.500" ry="4" fill="#6e4032" />
      <path d="M104 107 q-5 6 -10 1 M104 107 q5 6 10 1" fill="none" stroke="#6e4032" strokeWidth="2" strokeLinecap="round" />
      <path d="M81 90 q7 7 14 0 M113 90 q7 7 14 0" fill="none" stroke="#4a2c22" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="78" cy="104" rx="8" ry="5" fill="#ff9fb5" opacity=".65" />
      <ellipse cx="130" cy="104" rx="8" ry="5" fill="#ff9fb5" opacity=".65" />
      {/* blanket */}
      <path d="M150 84 C170 70 250 70 270 90 L272 140 C230 150 190 150 148 140 C140 120 144 100 150 84Z" fill="#f9a8bd" />
      <path d="M150 84 C170 70 250 70 270 90" stroke="#fdc9d6" strokeWidth="6" fill="none" strokeLinecap="round" />
      <g fill="#fff" opacity=".7">
        {[170, 195, 220, 245].map((x) => (
          <circle key={x} cx={x} cy={110} r="3.500" />
        ))}
        {[182, 207, 232, 257].map((x) => (
          <circle key={x} cx={x} cy={128} r="3.500" />
        ))}
      </g>
      {/* arm resting */}
      <ellipse cx="146" cy="104" rx="20" ry="11" fill={`url(#fur-${uid})`} transform="rotate(-10 146 104)" />
      {/* Zzz */}
      <g fontFamily="Playpen Sans, cursive" fill="#c98770">
        <text x="136" y="48" fontSize="22" className="animate-zzz" style={{ transformBox: 'fill-box' }}>z</text>
        <text x="156" y="34" fontSize="28" className="animate-zzz" style={{ animationDelay: '1s', transformBox: 'fill-box' }}>z</text>
        <text x="182" y="20" fontSize="34" className="animate-zzz" style={{ animationDelay: '2s', transformBox: 'fill-box' }}>Z</text>
      </g>
      {/* roses bed front */}
      {roses.map(([x, y, p, s], i) => (
        <svg key={i} x={x} y={y} width={s} height={s} viewBox="0 0 100 100">
          <Rose palette={p} />
        </svg>
      ))}
      <svg x="6" y="138" width="30" height="18" viewBox="0 0 40 24"><Leaf /></svg>
      <svg x="304" y="138" width="30" height="18" viewBox="0 0 40 24"><Leaf /></svg>
    </svg>
  )
}

/** A row of roses and leaves used as a decorative border. */
export function Garland({ count = 9, className = '' }) {
  const palettes = ['pink', 'red', 'blush', 'pink', 'gold']
  return (
    <div className={`flex items-center justify-center gap-1 ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <React.Fragment key={i}>
          <Leaf className="w-5 h-3 shrink-0 opacity-90" style={{ transform: `rotate(${i % 2 ? 10 : -10}deg)` }} />
          <Rose palette={palettes[i % palettes.length]} className="w-8 h-8 shrink-0" />
        </React.Fragment>
      ))}
      <Leaf className="w-5 h-3 shrink-0" />
    </div>
  )
}
