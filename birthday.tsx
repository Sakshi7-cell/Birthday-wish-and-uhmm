import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, useMemo, useCallback } from 'react'

export const Route = createFileRoute('/birthday')({
  component: BirthdayPage,
  head: () => ({ meta: [{ title: 'Happy Birthday!' }] }),
})

const rand = (min: number, max: number) => min + Math.random() * (max - min)

// ── Confetti ──────────────────────────────────────────────────────────────────

const CONFETTI_COLORS = ['#ffc947', '#ff7b7b', '#6bcb77', '#4db8ff', '#c77dff', '#ff9f43', '#fff']
const CONFETTI_SHAPES = ['rounded-full', 'rounded-sm', 'rounded-none']

function Confetti({ count = 60, active = true }: { count?: number; active?: boolean }) {
  const pieces = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${rand(0, 100)}%`,
      delay: `${rand(0, 3)}s`,
      duration: `${rand(3, 7)}s`,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      drift: `${rand(-100, 100)}px`,
      spin: `${rand(-720, 720)}deg`,
      width: rand(6, 14),
      height: rand(8, 18),
      shape: CONFETTI_SHAPES[i % 3],
    })), [count])

  if (!active) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {pieces.map(p => (
        <div
          key={p.id}
          className={`absolute top-0 ${p.shape}`}
          style={{
            left: p.left,
            width: p.width, height: p.height,
            background: p.color,
            '--drift': p.drift,
            '--spin': p.spin,
            animationName: 'confetti-fall',
            animationDuration: p.duration,
            animationDelay: p.delay,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'linear',
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

// ── Balloons ──────────────────────────────────────────────────────────────────

const BALLOON_COLORS = [
  ['#ff6b6b', '#cc4444'], ['#ffc947', '#cc9900'], ['#6bcb77', '#449955'],
  ['#4db8ff', '#2288cc'], ['#c77dff', '#9944cc'], ['#ff9f43', '#cc6611'],
]

function BalloonSvg({ color, highlight, size = 60, style }: { color: string; highlight: string; size?: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size * 1.5} viewBox="0 0 60 90" style={style}>
      <ellipse cx="30" cy="34" rx="22" ry="26" fill={color} />
      <ellipse cx="22" cy="24" rx="7" ry="9" fill={highlight} opacity="0.5" />
      <path d="M30 60 Q28 66 30 72 Q32 66 30 60" stroke={color} strokeWidth="1.5" fill="none" />
      <polygon points="27,60 30,65 33,60" fill={color} />
      {/* String */}
      <path d="M30 72 Q25 80 30 88" stroke={highlight} strokeWidth="1" fill="none" opacity="0.6" />
    </svg>
  )
}

function FloatingBalloons({ count = 8 }: { count?: number }) {
  const balloons = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${rand(5, 90)}%`,
      delay: `${rand(0, 5)}s`,
      duration: `${rand(6, 11)}s`,
      size: rand(48, 80),
      colors: BALLOON_COLORS[i % BALLOON_COLORS.length],
      tilt: `${rand(-8, 8)}deg`,
    })), [count])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {balloons.map(b => (
        <BalloonSvg
          key={b.id}
          color={b.colors[0]}
          highlight={b.colors[1]}
          size={b.size}
          style={{
            position: 'absolute',
            bottom: '-100px',
            left: b.left,
            '--tilt': b.tilt,
            animationName: 'balloon-rise',
            animationDuration: b.duration,
            animationDelay: b.delay,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'ease-in-out',
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

// ── Cake SVG ──────────────────────────────────────────────────────────────────

function CakeSVG({ candlesLit, onBlow }: { candlesLit: boolean; onBlow: () => void }) {
  const CANDLES = 5
  return (
    <div
      className="flex flex-col items-center gap-4 cursor-pointer"
      onClick={onBlow}
      onTouchStart={onBlow}
      style={{ userSelect: 'none' }}
    >
      <svg width="220" height="180" viewBox="0 0 220 180">
        {/* Bottom tier */}
        <rect x="20" y="115" width="180" height="55" rx="8" fill="#ff7b7b" />
        <rect x="20" y="115" width="180" height="12" rx="4" fill="#ff9f9f" />
        {/* Bottom tier frosting drips */}
        {[35, 65, 95, 125, 155, 185].map((x, i) => (
          <ellipse key={i} cx={x} cy="127" rx="7" ry="10" fill="#fff5f5" opacity="0.85" />
        ))}
        {/* Middle tier */}
        <rect x="42" y="72" width="136" height="48" rx="8" fill="#ffc947" />
        <rect x="42" y="72" width="136" height="12" rx="4" fill="#ffd970" />
        {[55, 85, 115, 145, 170].map((x, i) => (
          <ellipse key={i} cx={x} cy="84" rx="6" ry="9" fill="#fffbe6" opacity="0.85" />
        ))}
        {/* Top tier */}
        <rect x="65" y="38" width="90" height="38" rx="8" fill="#c77dff" />
        <rect x="65" y="38" width="90" height="10" rx="4" fill="#d98fff" />
        {[75, 100, 125, 145].map((x, i) => (
          <ellipse key={i} cx={x} cy="48" rx="5" ry="8" fill="#f5eaff" opacity="0.85" />
        ))}
        {/* Decorative dots */}
        {[40, 80, 120, 160, 190].map((x, i) => (
          <circle key={i} cx={x} cy="142" r="4" fill={['#ffc947','#4db8ff','#6bcb77','#ff7b7b','#c77dff'][i]} />
        ))}
        {/* Candles */}
        {Array.from({ length: CANDLES }, (_, i) => {
          const cx = 73 + i * 19
          return (
            <g key={i}>
              {/* Candle body */}
              <rect x={cx - 4} y="22" width="8" height="18" rx="2"
                fill={['#ff7b7b','#ffc947','#6bcb77','#4db8ff','#c77dff'][i]}
              />
              {/* Wick */}
              <line x1={cx} y1="22" x2={cx} y2="18" stroke="#333" strokeWidth="1.5" />
              {/* Flame */}
              {candlesLit ? (
                <g style={{
                  transformOrigin: `${cx}px 14px`,
                  animationName: 'candle-flicker',
                  animationDuration: `${0.4 + i * 0.07}s`,
                  animationIterationCount: 'infinite',
                  animationTimingFunction: 'ease-in-out',
                }}>
                  <ellipse cx={cx} cy="14" rx="4" ry="6" fill="#ffd000"
                    style={{ animationName: 'flame-glow', animationDuration: '0.8s', animationIterationCount: 'infinite' }}
                  />
                  <ellipse cx={cx} cy="15" rx="2.5" ry="4" fill="#ff9500" />
                  <ellipse cx={cx} cy="16" rx="1.5" ry="2.5" fill="#fff5e0" />
                </g>
              ) : (
                /* Smoke after extinguish */
                <g>
                  <line x1={cx} y1="18" x2={cx} y2="10" stroke="rgba(200,200,200,0.5)" strokeWidth="1.5"
                    style={{ animationName: 'smoke-rise', animationDuration: '1.2s', animationIterationCount: 'infinite', animationTimingFunction: 'ease-out' }}
                  />
                </g>
              )}
            </g>
          )
        })}
      </svg>
      {candlesLit && (
        <p style={{ fontFamily: 'Fredoka, sans-serif', color: 'rgba(255,200,80,0.7)', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase', animationName: 'pulse-slow', animationDuration: '1.5s', animationIterationCount: 'infinite' }}>
          tap the cake to blow out!
        </p>
      )}
    </div>
  )
}

// ── Fireworks ─────────────────────────────────────────────────────────────────

const FW_COLORS = ['#ffc947', '#ff7b7b', '#6bcb77', '#4db8ff', '#c77dff', '#ff9f43']

function Fireworks() {
  const bursts = useMemo(() =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: `${rand(10, 90)}%`,
      top: `${rand(10, 70)}%`,
      delay: `${i * 0.25}s`,
      color: FW_COLORS[i % FW_COLORS.length],
      size: rand(40, 90),
    })), [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {bursts.map(b => (
        <div
          key={b.id}
          className="absolute rounded-full"
          style={{
            left: b.left, top: b.top,
            width: b.size, height: b.size,
            transform: 'translate(-50%, -50%)',
            border: `3px solid ${b.color}`,
            boxShadow: `0 0 8px ${b.color}`,
            animationName: 'firework-burst',
            animationDuration: '0.9s',
            animationDelay: b.delay,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'ease-out',
          }}
        />
      ))}
    </div>
  )
}

// ── Stars ─────────────────────────────────────────────────────────────────────

function Stars() {
  const stars = useMemo(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: `${rand(0, 100)}%`,
      top: `${rand(0, 100)}%`,
      delay: `${rand(0, 4)}s`,
      duration: `${rand(2, 5)}s`,
      size: rand(2, 5),
    })), [])
  return (
    <div className="absolute inset-0 pointer-events-none">
      {stars.map(s => (
        <div key={s.id} className="absolute rounded-full bg-white"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationName: 'star-twinkle', animationDuration: s.duration, animationDelay: s.delay, animationIterationCount: 'infinite' }}
        />
      ))}
    </div>
  )
}

// ── Screens ───────────────────────────────────────────────────────────────────

function WelcomeScreen() {
  return (
    <div className="flex flex-col items-center gap-5 text-center" style={{ animationName: 'fade-bloom', animationDuration: '1s', animationFillMode: 'both' }}>
      <div style={{ fontSize: '72px', animationName: 'bounce-in', animationDuration: '0.8s', animationFillMode: 'both', display: 'inline-block' }}>
        🎉
      </div>
      <h1 style={{ fontFamily: 'Fredoka, sans-serif', color: '#fdf4ef', fontSize: 'clamp(30px, 9vw, 46px)', fontWeight: 600, margin: 0, lineHeight: 1.2 }}>
        A little something<br />just for you...
      </h1>
      <p style={{
        fontFamily: 'Nunito, sans-serif', color: 'rgba(255,200,80,0.7)',
        fontSize: '14px', letterSpacing: '3px', textTransform: 'uppercase',
        animationName: 'pulse-slow', animationDuration: '2s', animationIterationCount: 'infinite',
      }}>
        tap to celebrate
      </p>
    </div>
  )
}

function GreetingScreen() {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div style={{ animationName: 'birthday-text-pop', animationDuration: '0.8s', animationFillMode: 'both' }}>
        <p style={{ fontFamily: 'Fredoka, sans-serif', color: '#ffc947', fontSize: 'clamp(15px, 4vw, 18px)', margin: '0 0 6px 0', letterSpacing: '1px' }}>
          wishing you the happiest of
        </p>
        <h1 style={{
          fontFamily: 'Fredoka, sans-serif',
          color: '#fdf4ef',
          fontSize: 'clamp(38px, 11vw, 60px)',
          fontWeight: 700,
          margin: 0,
          lineHeight: 1.1,
          textShadow: '0 0 40px rgba(255,200,80,0.4)',
        }}>
          Happy Birthday!
        </h1>
      </div>
      <div style={{ animationName: 'slide-up-reveal', animationDuration: '0.7s', animationDelay: '0.5s', animationFillMode: 'both' }}>
        <p style={{ fontFamily: 'Nunito, sans-serif', color: 'rgba(255,220,150,0.7)', fontSize: 'clamp(15px, 4vw, 18px)', margin: 0, lineHeight: 1.6 }}>
          Today is all about you —<br />joy, laughter, and love.
        </p>
      </div>
    </div>
  )
}

function WishScreen() {
  return (
    <div className="flex flex-col items-center gap-5 text-center px-4">
      <div style={{ animationName: 'text-rise', animationDuration: '0.8s', animationFillMode: 'both' }}>
        <p style={{ fontFamily: 'Nunito, sans-serif', color: 'rgba(255,200,80,0.6)', fontSize: '14px', letterSpacing: '2px', textTransform: 'uppercase', margin: '0 0 10px 0' }}>
          close your eyes &
        </p>
        <h2 style={{ fontFamily: 'Fredoka, sans-serif', color: '#fdf4ef', fontSize: 'clamp(30px, 8vw, 42px)', fontWeight: 600, margin: 0, lineHeight: 1.2 }}>
          Make a Wish
        </h2>
      </div>
      <div style={{ animationName: 'slide-up-reveal', animationDuration: '0.7s', animationDelay: '0.4s', animationFillMode: 'both' }}>
        <p style={{ fontFamily: 'Nunito, sans-serif', color: 'rgba(255,220,150,0.65)', fontSize: 'clamp(15px, 4vw, 18px)', margin: 0, lineHeight: 1.7 }}>
          May every dream you carry<br />find its way to you this year.
        </p>
      </div>
    </div>
  )
}

function FinalScreen() {
  return (
    <div className="flex flex-col items-center gap-5 text-center relative">
      <Fireworks />
      <div style={{ animationName: 'birthday-text-pop', animationDuration: '0.8s', animationDelay: '0.3s', animationFillMode: 'both', position: 'relative', zIndex: 10 }}>
        <div style={{ fontSize: '52px', animationName: 'wave', animationDuration: '1s', animationDelay: '1s', animationIterationCount: '3', display: 'inline-block' }}>
          🎂
        </div>
        <h2 style={{ fontFamily: 'Fredoka, sans-serif', color: '#fdf4ef', fontSize: 'clamp(26px, 7vw, 36px)', fontWeight: 700, margin: '8px 0 12px 0' }}>
          May all your wishes come true!
        </h2>
        <p style={{ fontFamily: 'Nunito, sans-serif', color: 'rgba(255,220,150,0.75)', fontSize: 'clamp(16px, 4.5vw, 20px)', margin: 0, lineHeight: 1.6 }}>
          You deserve every<br />beautiful thing life has to offer.
        </p>
        <p style={{ fontFamily: 'Dancing Script, cursive', color: '#ffc947', fontSize: 'clamp(20px, 5vw, 26px)', margin: '16px 0 0 0' }}>
          Happy Birthday ♥
        </p>
      </div>
      <Link
        to="/"
        style={{
          fontFamily: 'Nunito, sans-serif',
          color: 'rgba(255,200,80,0.4)',
          fontSize: '13px',
          textDecoration: 'none',
          letterSpacing: '1px',
          marginTop: '8px',
          animationName: 'fade-bloom',
          animationDuration: '1s',
          animationDelay: '1.5s',
          animationFillMode: 'both',
          display: 'block',
        }}
      >
        ← back to start
      </Link>
    </div>
  )
}

// ── Progress Dots ─────────────────────────────────────────────────────────────

function ProgressDots({ step, total }: { step: number; total: number }) {
  return (
    <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 pointer-events-none">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className="rounded-full transition-all duration-500" style={{
          width: i === step ? '20px' : '6px', height: '6px',
          background: i === step ? '#ffc947' : 'rgba(255,200,80,0.2)',
        }} />
      ))}
    </div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────

const TOTAL_STEPS = 6

export function BirthdayPage() {
  const [step, setStep] = useState(0)
  const [animKey, setAnimKey] = useState(0)
  const [candlesLit, setCandlesLit] = useState(true)
  const [blowing, setBlowing] = useState(false)

  const advance = useCallback(() => {
    if (step < TOTAL_STEPS - 2) {
      setStep(s => s + 1)
      setAnimKey(k => k + 1)
    }
  }, [step])

  const handleBlow = useCallback(() => {
    if (step === 3 && candlesLit && !blowing) {
      setBlowing(true)
      setCandlesLit(false)
      setTimeout(() => {
        setStep(4)
        setAnimKey(k => k + 1)
        setBlowing(false)
      }, 1200)
    }
  }, [step, candlesLit, blowing])

  const canTap = step < TOTAL_STEPS - 2 && step !== 3

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 40% 25%, #1a1040 0%, #0a0e2e 50%, #0f0b28 100%)',
        cursor: canTap ? 'pointer' : 'default',
        userSelect: 'none',
      }}
      onClick={canTap ? advance : undefined}
    >
      {/* Background */}
      <Stars />
      {(step >= 1 || step === TOTAL_STEPS - 1) && (
        <Confetti count={step >= 4 ? 80 : 40} active />
      )}
      {step >= 1 && step < 4 && <FloatingBalloons count={step >= 2 ? 10 : 6} />}

      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 40%, rgba(255,200,80,0.06) 0%, transparent 70%)' }} />

      {/* Back link */}
      <Link
        to="/"
        onClick={e => e.stopPropagation()}
        className="absolute top-5 left-5 z-20 no-underline"
        style={{ fontFamily: 'Nunito, sans-serif', color: 'rgba(255,200,80,0.4)', fontSize: '13px', letterSpacing: '1px' }}
      >
        ← back
      </Link>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-8">
        {step === 0 && <WelcomeScreen key={animKey} />}
        {step === 1 && <GreetingScreen key={animKey} />}
        {step === 2 && <WishScreen key={animKey} />}
        {step === 3 && (
          <CakeSVG key={animKey} candlesLit={candlesLit} onBlow={handleBlow} />
        )}
        {step >= 4 && step < TOTAL_STEPS - 1 && (
          <div key={animKey} className="flex flex-col items-center gap-4 text-center">
            <CakeSVG candlesLit={false} onBlow={() => {}} />
            <div style={{ animationName: 'bounce-in', animationDuration: '0.7s', animationDelay: '0.3s', animationFillMode: 'both' }}>
              <h2 style={{ fontFamily: 'Fredoka, sans-serif', color: '#ffc947', fontSize: 'clamp(26px, 7vw, 36px)', margin: 0 }}>
                Your wish is sent!
              </h2>
              <p style={{ fontFamily: 'Nunito, sans-serif', color: 'rgba(255,220,150,0.65)', fontSize: '16px', margin: '8px 0 0 0' }}>
                The universe heard it.
              </p>
            </div>
          </div>
        )}
        {step === TOTAL_STEPS - 1 && <FinalScreen key={animKey} />}
      </div>

      {/* Tap hint */}
      {canTap && step > 0 && (
        <p className="absolute bottom-16 left-0 right-0 text-center pointer-events-none"
          style={{ fontFamily: 'Nunito, sans-serif', color: 'rgba(255,200,80,0.35)', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase' }}
        >
          tap to continue
        </p>
      )}

      {/* Progress dots */}
      {step < TOTAL_STEPS - 1 && <ProgressDots step={step} total={TOTAL_STEPS - 1} />}
    </div>
  )
}
