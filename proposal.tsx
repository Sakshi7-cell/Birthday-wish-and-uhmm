import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, useEffect, useMemo, useCallback } from 'react'

export const Route = createFileRoute('/proposal')({
  component: ProposalPage,
  head: () => ({ meta: [{ title: 'A Special Moment...' }] }),
})

// ── Helpers ──────────────────────────────────────────────────────────────────

const rand = (min: number, max: number) => min + Math.random() * (max - min)

// ── Floating Petals ───────────────────────────────────────────────────────────

const PETAL_COLORS = ['#f0a0b5', '#e8758a', '#d4af6a', '#f7d6e0', '#e0b4c8']

function FloatingPetals({ density = 10 }: { density?: number }) {
  const petals = useMemo(() =>
    Array.from({ length: density }, (_, i) => ({
      id: i,
      left: `${rand(0, 100)}%`,
      delay: `${rand(0, 6)}s`,
      duration: `${rand(6, 12)}s`,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      drift: `${rand(-80, 80)}px`,
      size: rand(8, 18),
    })), [density])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {petals.map(p => (
        <div
          key={p.id}
          className="absolute top-0"
          style={{
            left: p.left,
            width: p.size, height: p.size,
            borderRadius: '50% 0 50% 0',
            background: `radial-gradient(circle at 30% 30%, ${p.color}, ${p.color}88)`,
            '--drift': p.drift,
            animationName: 'petal-fall',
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

// ── Floating Hearts ───────────────────────────────────────────────────────────

function FloatingHearts({ count = 8 }: { count?: number }) {
  const hearts = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${rand(5, 95)}%`,
      delay: `${rand(0, 5)}s`,
      duration: `${rand(5, 10)}s`,
      size: rand(14, 28),
      r: `${rand(-30, 30)}deg`,
      opacity: rand(0.3, 0.7),
    })), [count])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {hearts.map(h => (
        <svg
          key={h.id}
          className="absolute bottom-0"
          width={h.size} height={h.size}
          viewBox="0 0 24 24"
          fill="#e8758a"
          style={{
            left: h.left,
            opacity: h.opacity,
            '--r': h.r,
            animationName: 'float-heart',
            animationDuration: h.duration,
            animationDelay: h.delay,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'ease-in-out',
          } as React.CSSProperties}
        >
          <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
        </svg>
      ))}
    </div>
  )
}

// ── Sparkles ──────────────────────────────────────────────────────────────────

function Sparkles() {
  const sparks = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${rand(10, 90)}%`,
      top: `${rand(10, 90)}%`,
      delay: `${rand(0, 3)}s`,
      duration: `${rand(1.2, 2.5)}s`,
      size: rand(8, 20),
    })), [])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {sparks.map(s => (
        <svg
          key={s.id}
          className="absolute"
          width={s.size} height={s.size}
          viewBox="0 0 24 24"
          fill="#d4af6a"
          style={{
            left: s.left, top: s.top,
            animationName: 'sparkle-pop',
            animationDuration: s.duration,
            animationDelay: s.delay,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'ease-in-out',
          }}
        >
          <path d="M12 0 L13.5 10.5 L24 12 L13.5 13.5 L12 24 L10.5 13.5 L0 12 L10.5 10.5 Z" />
        </svg>
      ))}
    </div>
  )
}

// ── Step 0: Welcome ───────────────────────────────────────────────────────────

function WelcomeScreen() {
  return (
    <div className="flex flex-col items-center gap-6 text-center" style={{ animationName: 'fade-bloom', animationDuration: '1.2s', animationFillMode: 'both' }}>
      <div style={{ fontSize: '64px', animationName: 'heartbeat', animationDuration: '2s', animationIterationCount: 'infinite' }}>
        <svg width="72" height="72" viewBox="0 0 24 24" fill="#e8758a">
          <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
        </svg>
      </div>
      <h1 style={{ fontFamily: 'Dancing Script, cursive', color: '#fdf4ef', fontSize: 'clamp(32px, 9vw, 48px)', fontWeight: 700, margin: 0, lineHeight: 1.2 }}>
        I have something<br />to tell you...
      </h1>
      <p style={{
        fontFamily: 'Nunito, sans-serif', color: 'rgba(212,175,100,0.7)',
        fontSize: '14px', letterSpacing: '3px', textTransform: 'uppercase',
        animationName: 'pulse-slow', animationDuration: '2s', animationIterationCount: 'infinite',
      }}>
        tap anywhere to begin
      </p>
    </div>
  )
}

// ── Step 1–3: Message ─────────────────────────────────────────────────────────

function MessageScreen({ text, sub, delay = 0 }: { text: string; sub: string; delay?: number }) {
  return (
    <div className="flex flex-col items-center gap-5 text-center px-4">
      <div style={{ animationName: 'text-rise', animationDuration: '0.9s', animationFillMode: 'both', animationDelay: `${delay}s` }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#fdf4ef', fontSize: 'clamp(26px, 8vw, 38px)', fontWeight: 700, fontStyle: 'italic', margin: 0, lineHeight: 1.3 }}>
          {text}
        </h2>
      </div>
      <div style={{ animationName: 'text-rise', animationDuration: '0.9s', animationDelay: '0.3s', animationFillMode: 'both' }}>
        <p style={{ fontFamily: 'Dancing Script, cursive', color: '#d4af6a', fontSize: 'clamp(18px, 5vw, 24px)', margin: 0 }}>
          {sub}
        </p>
      </div>
      <div style={{ width: '60px', height: '2px', background: 'linear-gradient(90deg, transparent, #d4af6a, transparent)', animationName: 'fade-bloom', animationDuration: '1s', animationDelay: '0.6s', animationFillMode: 'both' }} />
    </div>
  )
}

// ── Step 4: Ring ──────────────────────────────────────────────────────────────

function RingScreen() {
  return (
    <div className="flex flex-col items-center gap-6 text-center" style={{ animationName: 'fade-bloom', animationDuration: '0.8s', animationFillMode: 'both' }}>
      <div style={{ position: 'relative', width: 180, height: 180 }}>
        {/* Ring circle */}
        <svg
          width="180" height="180"
          viewBox="0 0 160 160"
          style={{
            animationName: 'ring-glow-pulse',
            animationDuration: '2s',
            animationIterationCount: 'infinite',
          }}
        >
          {/* Outer ring band */}
          <circle cx="80" cy="90" r="52" fill="none" stroke="#c8a050" strokeWidth="12"
            strokeDasharray="327" strokeDashoffset="327"
            style={{ animationName: 'ring-draw', animationDuration: '1.5s', animationFillMode: 'forwards', animationTimingFunction: 'ease-out' }}
          />
          {/* Inner ring highlight */}
          <circle cx="80" cy="90" r="52" fill="none" stroke="rgba(255,230,150,0.3)" strokeWidth="4"
            strokeDasharray="327" strokeDashoffset="327"
            style={{ animationName: 'ring-draw', animationDuration: '1.5s', animationDelay: '0.3s', animationFillMode: 'forwards', animationTimingFunction: 'ease-out' }}
          />
          {/* Diamond */}
          <g style={{ animationName: 'diamond-reveal', animationDuration: '0.8s', animationDelay: '1.4s', animationFillMode: 'both', transformOrigin: '80px 38px' }}>
            <polygon points="80,12 100,32 80,52 60,32" fill="#e8f4ff" stroke="#d4af6a" strokeWidth="1.5" />
            <polygon points="80,12 100,32 80,28" fill="rgba(255,255,255,0.8)" />
            <polygon points="80,12 60,32 80,28" fill="rgba(200,230,255,0.6)" />
            <polygon points="100,32 80,52 80,28" fill="rgba(160,200,240,0.5)" />
            <polygon points="60,32 80,52 80,28" fill="rgba(180,210,250,0.4)" />
          </g>
        </svg>
      </div>
      <div style={{ animationName: 'text-rise', animationDuration: '0.8s', animationDelay: '1.6s', animationFillMode: 'both' }}>
        <p style={{ fontFamily: 'Playfair Display, serif', color: '#d4af6a', fontSize: 'clamp(18px, 5vw, 22px)', fontStyle: 'italic', margin: 0 }}>
          I've been holding this close...
        </p>
      </div>
    </div>
  )
}

// ── Step 5: The Question ──────────────────────────────────────────────────────

const NO_POSITIONS = [
  { top: '12%', left: '60%' }, { top: '20%', left: '10%' },
  { top: '75%', left: '70%' }, { top: '15%', left: '35%' },
  { top: '80%', left: '8%'  }, { top: '60%', left: '5%'  },
  { top: '55%', left: '72%' }, { top: '30%', left: '75%' },
  { top: '85%', left: '50%' }, { top: '10%', left: '80%' },
]

function QuestionScreen({
  onYes,
  noPos,
  noEscapeCount,
  onNoEscape,
}: {
  onYes: (e: React.MouseEvent | React.TouchEvent) => void
  noPos: { top: string; left: string }
  noEscapeCount: number
  onNoEscape: (e: React.MouseEvent | React.TouchEvent) => void
}) {
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <div style={{ animationName: 'text-rise', animationDuration: '0.8s', animationFillMode: 'both' }}>
        <p style={{ fontFamily: 'Dancing Script, cursive', color: '#d4af6a', fontSize: 'clamp(16px, 4vw, 20px)', margin: '0 0 8px 0' }}>
          my love,
        </p>
        <h2 style={{
          fontFamily: 'Playfair Display, serif',
          color: '#fdf4ef',
          fontSize: 'clamp(30px, 9vw, 46px)',
          fontWeight: 700,
          margin: 0,
          lineHeight: 1.2,
          textShadow: '0 0 40px rgba(212,175,100,0.3)',
        }}>
          Will you marry me?
        </h2>
      </div>

      {/* YES button */}
      <button
        onClick={onYes}
        onTouchStart={onYes}
        style={{
          animationName: 'bounce-in',
          animationDuration: '0.7s',
          animationDelay: '0.5s',
          animationFillMode: 'both',
          fontFamily: 'Playfair Display, serif',
          fontSize: '22px',
          fontWeight: 700,
          color: '#0d0814',
          background: 'linear-gradient(135deg, #d4af6a 0%, #f0d090 50%, #c89848 100%)',
          backgroundSize: '200% auto',
          border: 'none',
          borderRadius: '50px',
          padding: '18px 56px',
          cursor: 'pointer',
          boxShadow: '0 4px 24px rgba(212,175,100,0.5), 0 0 0 3px rgba(212,175,100,0.2)',
          letterSpacing: '1px',
        }}
      >
        Yes, forever ♥
      </button>

      {/* NO button – escapes on interaction */}
      {noEscapeCount < 6 && (
        <button
          onMouseEnter={onNoEscape as React.MouseEventHandler}
          onTouchStart={onNoEscape as React.TouchEventHandler}
          onClick={onNoEscape as React.MouseEventHandler}
          style={{
            position: 'fixed',
            top: noPos.top,
            left: noPos.left,
            transform: 'translate(-50%, -50%)',
            transition: 'top 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), left 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
            fontFamily: 'Nunito, sans-serif',
            fontSize: `${Math.max(10, 16 - noEscapeCount * 1.5)}px`,
            color: 'rgba(255,200,215,0.4)',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,200,215,0.15)',
            borderRadius: '50px',
            padding: `${Math.max(6, 10 - noEscapeCount)}px ${Math.max(12, 20 - noEscapeCount * 2)}px`,
            cursor: 'pointer',
            zIndex: 50,
            whiteSpace: 'nowrap',
          }}
        >
          {noEscapeCount === 0 ? 'No' : noEscapeCount < 3 ? 'No...' : noEscapeCount < 5 ? 'Please no' : 'Fine... no'}
        </button>
      )}
    </div>
  )
}

// ── Step 6: Celebration ───────────────────────────────────────────────────────

const BURST_COLORS = ['#f0a0b5', '#d4af6a', '#e8758a', '#f7d6e0', '#ffc0cb', '#ffe066']

function CelebrationBurst() {
  const particles = useMemo(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      angle: (i / 40) * 360,
      distance: rand(60, 140),
      color: BURST_COLORS[i % BURST_COLORS.length],
      size: rand(4, 10),
      delay: `${rand(0, 0.3)}s`,
    })), [])

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
      {particles.map(p => {
        const rad = (p.angle * Math.PI) / 180
        const bx = Math.cos(rad) * p.distance
        const by = Math.sin(rad) * p.distance
        return (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              width: p.size, height: p.size,
              background: p.color,
              '--bx': `${bx}px`,
              '--by': `${by}px`,
              animationName: 'burst-particle',
              animationDuration: `${rand(0.8, 1.4)}s`,
              animationDelay: p.delay,
              animationFillMode: 'both',
              animationTimingFunction: 'ease-out',
            } as React.CSSProperties}
          />
        )
      })}
      {/* Rings */}
      {[0, 0.15, 0.3].map((d, i) => (
        <div
          key={i}
          className="absolute rounded-full border-2"
          style={{
            width: '80px', height: '80px',
            borderColor: BURST_COLORS[i * 2],
            animationName: 'celebration-ring',
            animationDuration: '1.2s',
            animationDelay: `${d}s`,
            animationFillMode: 'both',
            animationTimingFunction: 'ease-out',
          }}
        />
      ))}
    </div>
  )
}

function CelebrationScreen() {
  return (
    <div className="relative flex flex-col items-center gap-6 text-center">
      <CelebrationBurst />
      <div style={{ animationName: 'birthday-text-pop', animationDuration: '0.8s', animationDelay: '0.4s', animationFillMode: 'both', position: 'relative', zIndex: 10 }}>
        <h2 style={{ fontFamily: 'Dancing Script, cursive', color: '#d4af6a', fontSize: 'clamp(20px, 6vw, 28px)', margin: '0 0 8px 0' }}>
          She said
        </h2>
        <h1 style={{
          fontFamily: 'Playfair Display, serif',
          color: '#fdf4ef',
          fontSize: 'clamp(52px, 15vw, 80px)',
          fontWeight: 700,
          margin: 0,
          lineHeight: 1,
          textShadow: '0 0 60px rgba(212,175,100,0.6)',
        }}>
          YES!
        </h1>
        <p style={{ fontFamily: 'Dancing Script, cursive', color: '#f0a0b5', fontSize: 'clamp(20px, 5vw, 26px)', margin: '12px 0 0 0' }}>
          the adventure begins...
        </p>
      </div>
      <Link
        to="/"
        style={{
          fontFamily: 'Nunito, sans-serif',
          color: 'rgba(212,175,100,0.5)',
          fontSize: '13px',
          textDecoration: 'none',
          letterSpacing: '1px',
          marginTop: '16px',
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

// ── Progress dots ─────────────────────────────────────────────────────────────

function ProgressDots({ step, total }: { step: number; total: number }) {
  return (
    <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 pointer-events-none">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className="rounded-full transition-all duration-500"
          style={{
            width: i === step ? '20px' : '6px',
            height: '6px',
            background: i === step ? '#d4af6a' : 'rgba(212,175,100,0.25)',
          }}
        />
      ))}
    </div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────

const MESSAGES = [
  { text: 'From the moment I first saw you...', sub: 'I felt something I had never known before.' },
  { text: 'Every day with you is a blessing,', sub: 'and every night, a dream I never want to leave.' },
  { text: 'You are my calm in chaos,', sub: 'my laughter, my light, my home.' },
]

const TOTAL_STEPS = 7 // 0: welcome, 1-3: messages, 4: ring, 5: question, 6: celebration

export function ProposalPage() {
  const [step, setStep] = useState(0)
  const [animKey, setAnimKey] = useState(0)
  const [noPos, setNoPos] = useState({ top: '82%', left: '30%' })
  const [noEscapeCount, setNoEscapeCount] = useState(0)

  const advance = useCallback(() => {
    if (step < 5) {
      setStep(s => s + 1)
      setAnimKey(k => k + 1)
    }
  }, [step])

  const handleYes = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation()
    setStep(6)
    setAnimKey(k => k + 1)
  }, [])

  const handleNoEscape = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation()
    const count = noEscapeCount + 1
    setNoEscapeCount(count)
    if (count >= 6) return
    const pos = NO_POSITIONS[Math.floor(Math.random() * NO_POSITIONS.length)]
    setNoPos(pos)
  }, [noEscapeCount])

  const canTap = step < 5 && step !== 6

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 40% 30%, #2a0d20 0%, #0d0814 55%, #14081c 100%)',
        cursor: canTap ? 'pointer' : 'default',
        userSelect: 'none',
      }}
      onClick={canTap ? advance : undefined}
    >
      {/* Background layers */}
      {step >= 1 && <FloatingPetals density={step >= 4 ? 18 : 10} />}
      {step >= 2 && <FloatingHearts count={step >= 4 ? 14 : 6} />}
      {step >= 4 && <Sparkles />}

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(180,60,100,0.08) 0%, transparent 70%)' }} />

      {/* Back link */}
      <Link
        to="/"
        onClick={e => e.stopPropagation()}
        className="absolute top-5 left-5 z-20 no-underline"
        style={{ fontFamily: 'Nunito, sans-serif', color: 'rgba(212,175,100,0.4)', fontSize: '13px', letterSpacing: '1px' }}
      >
        ← back
      </Link>

      {/* Main content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-8">
        {step === 0 && <WelcomeScreen key={animKey} />}
        {step >= 1 && step <= 3 && (
          <MessageScreen
            key={animKey}
            text={MESSAGES[step - 1].text}
            sub={MESSAGES[step - 1].sub}
          />
        )}
        {step === 4 && <RingScreen key={animKey} />}
        {step === 5 && (
          <QuestionScreen
            key={animKey}
            onYes={handleYes}
            noPos={noPos}
            noEscapeCount={noEscapeCount}
            onNoEscape={handleNoEscape}
          />
        )}
        {step === 6 && <CelebrationScreen key={animKey} />}
      </div>

      {/* Tap hint */}
      {canTap && step > 0 && (
        <p
          className="absolute bottom-16 left-0 right-0 text-center pointer-events-none"
          style={{ fontFamily: 'Nunito, sans-serif', color: 'rgba(212,175,100,0.4)', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase' }}
        >
          tap to continue
        </p>
      )}

      {/* Progress dots */}
      {step < 6 && <ProgressDots step={step} total={6} />}
    </div>
  )
}
