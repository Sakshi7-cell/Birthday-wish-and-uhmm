import { Link, createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/')({
  component: LandingPage,
  head: () => ({ meta: [{ title: 'For You — With Love' }] }),
})

const STARS = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  delay: `${Math.random() * 4}s`,
  duration: `${2 + Math.random() * 3}s`,
  size: `${2 + Math.random() * 3}px`,
}))

function LandingPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setTimeout(() => setMounted(true), 100) }, [])

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 30% 20%, #1a0d2e 0%, #0a0514 50%, #0d0a1a 100%)' }}
    >
      {/* Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {STARS.map(s => (
          <div
            key={s.id}
            className="absolute rounded-full bg-white"
            style={{
              left: s.left, top: s.top,
              width: s.size, height: s.size,
              animationName: 'star-twinkle',
              animationDuration: s.duration,
              animationDelay: s.delay,
              animationIterationCount: 'infinite',
              animationTimingFunction: 'ease-in-out',
            }}
          />
        ))}
      </div>

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(180,60,120,0.18) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(100,60,180,0.15) 0%, transparent 70%)' }} />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 py-12 gap-8">

        {/* Header */}
        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(-30px)',
            transition: 'opacity 1s ease, transform 1s ease',
            textAlign: 'center',
          }}
        >
          <p style={{ fontFamily: 'Dancing Script, cursive', color: '#c8a0d4', fontSize: '18px', letterSpacing: '1px', marginBottom: '8px' }}>
            something special
          </p>
          <h1 style={{ fontFamily: 'Playfair Display, serif', color: '#fdf4ef', fontSize: 'clamp(36px, 10vw, 54px)', fontWeight: 700, lineHeight: 1.1, margin: 0 }}>
            For You
          </h1>
          <p style={{ fontFamily: 'Nunito, sans-serif', color: 'rgba(255,230,220,0.5)', fontSize: '14px', marginTop: '10px', letterSpacing: '1px' }}>
            choose your moment
          </p>
        </div>

        {/* Cards */}
        <div className="w-full max-w-sm flex flex-col gap-5">

          {/* Proposal Card */}
          <Link to="/proposal" className="block no-underline">
            <div
              className="relative overflow-hidden rounded-3xl cursor-pointer"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'translateY(0)' : 'translateY(40px)',
                transition: 'opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s',
                background: 'linear-gradient(135deg, #2d0d1f 0%, #1a0a14 60%, #280c1c 100%)',
                border: '1px solid rgba(200,100,130,0.3)',
                boxShadow: '0 8px 40px rgba(180,60,100,0.2), inset 0 1px 0 rgba(255,200,220,0.1)',
                padding: '28px 24px',
              }}
            >
              {/* Shimmer border */}
              <div className="absolute inset-0 rounded-3xl pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(212,175,100,0.08) 0%, transparent 50%, rgba(212,175,100,0.05) 100%)' }} />

              <div className="flex items-center gap-4">
                <div style={{ fontSize: '42px', lineHeight: 1, animationName: 'heartbeat', animationDuration: '1.8s', animationIterationCount: 'infinite', animationTimingFunction: 'ease-in-out', display: 'inline-block' }}>
                  💍
                </div>
                <div>
                  <p style={{ fontFamily: 'Dancing Script, cursive', color: '#f0a0b5', fontSize: '13px', margin: '0 0 4px 0', letterSpacing: '0.5px' }}>a question awaits</p>
                  <h2 style={{ fontFamily: 'Playfair Display, serif', color: '#fdf4ef', fontSize: '22px', fontWeight: 700, margin: 0 }}>The Proposal</h2>
                  <p style={{ fontFamily: 'Nunito, sans-serif', color: 'rgba(255,200,215,0.6)', fontSize: '13px', margin: '6px 0 0 0' }}>Tap through each moment →</p>
                </div>
              </div>

              <div className="absolute right-5 top-1/2 -translate-y-1/2" style={{ color: 'rgba(212,175,100,0.4)', fontSize: '24px' }}>›</div>
            </div>
          </Link>

          {/* Birthday Card */}
          <Link to="/birthday" className="block no-underline">
            <div
              className="relative overflow-hidden rounded-3xl cursor-pointer"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'translateY(0)' : 'translateY(40px)',
                transition: 'opacity 0.9s ease 0.5s, transform 0.9s ease 0.5s',
                background: 'linear-gradient(135deg, #0d1a2d 0%, #0a1220 60%, #0f1c30 100%)',
                border: '1px solid rgba(80,160,255,0.25)',
                boxShadow: '0 8px 40px rgba(60,120,220,0.15), inset 0 1px 0 rgba(180,220,255,0.08)',
                padding: '28px 24px',
              }}
            >
              <div className="absolute inset-0 rounded-3xl pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(255,200,80,0.06) 0%, transparent 50%, rgba(80,200,255,0.04) 100%)' }} />

              <div className="flex items-center gap-4">
                <div style={{ fontSize: '42px', lineHeight: 1, animationName: 'float-gentle', animationDuration: '2.5s', animationIterationCount: 'infinite', animationTimingFunction: 'ease-in-out', display: 'inline-block' }}>
                  🎂
                </div>
                <div>
                  <p style={{ fontFamily: 'Fredoka, sans-serif', color: '#7bbfff', fontSize: '13px', margin: '0 0 4px 0', letterSpacing: '0.5px', fontWeight: 400 }}>it's your special day</p>
                  <h2 style={{ fontFamily: 'Fredoka, sans-serif', color: '#fdf4ef', fontSize: '22px', fontWeight: 600, margin: 0 }}>Birthday Wishes</h2>
                  <p style={{ fontFamily: 'Nunito, sans-serif', color: 'rgba(180,220,255,0.5)', fontSize: '13px', margin: '6px 0 0 0' }}>Make a wish & celebrate →</p>
                </div>
              </div>

              <div className="absolute right-5 top-1/2 -translate-y-1/2" style={{ color: 'rgba(80,180,255,0.4)', fontSize: '24px' }}>›</div>
            </div>
          </Link>
        </div>

        {/* Footer */}
        <p
          style={{
            fontFamily: 'Dancing Script, cursive',
            color: 'rgba(255,210,220,0.35)',
            fontSize: '16px',
            opacity: mounted ? 1 : 0,
            transition: 'opacity 1.5s ease 1s',
          }}
        >
          made with love
        </p>
      </div>
    </div>
  )
}
