'use client'
import Link from 'next/link'

const games = [
  { id: 'blackjack', name: 'Blackjack', tagline: '6 decks · 1.5x BJ · Insurance on Ace', status: 'ready', href: '/games/blackjack', icon: '🂡' },
  { id: 'pontoon', name: 'Pontoon', tagline: '6 decks · 2x Pontoon · No push · Five card trick', status: 'ready', href: '/games/pontoon', icon: '🂮' },
  { id: 'caribbean', name: 'Caribbean Stud', tagline: 'Five card · Ante + Bonus', status: 'soon', href: '#', icon: '🂭' },
  { id: 'easy', name: 'Easy Poker', tagline: 'Flop · Turn · River wagers', status: 'soon', href: '#', icon: '🂫' },
  { id: 'holdem', name: "Hold 'Em Poker", tagline: 'Dealer qualifies pair of fours or better', status: 'soon', href: '#', icon: '🂪' },
]

export default function Home() {
  return (
    <main style={{ maxWidth: 640, margin: '0 auto', padding: '2rem 1rem' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <p style={{ color: 'var(--green)', fontSize: 12, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>School of Bravin</p>
        <h1 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.15, marginBottom: 10 }}>Dealer Training<br /><span style={{ color: 'var(--green)' }}>Reference Guide</span></h1>
        <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.6 }}>Key details, small traps, and dealer hacks. Pick a game to get started.</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {games.map((game) => {
          const isReady = game.status === 'ready'
          return isReady ? (
            <Link key={game.id} href={game.href} style={{ textDecoration: 'none' }}>
              <div className="card" style={{ cursor: 'pointer', transition: 'border-color 0.15s', display: 'flex', alignItems: 'center', gap: 16 }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--green-dim)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}>
                <div style={{ fontSize: 32, lineHeight: 1 }}>{game.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, fontSize: 17 }}>{game.name}</span>
                    <span className="tag tag-green">Ready</span>
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: 13 }}>{game.tagline}</p>
                </div>
                <span style={{ color: 'var(--green)', fontSize: 20 }}>→</span>
              </div>
            </Link>
          ) : (
            <div key={game.id} className="card" style={{ opacity: 0.45, display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ fontSize: 32, lineHeight: 1 }}>{game.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontWeight: 600, fontSize: 17 }}>{game.name}</span>
                  <span className="tag" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--muted)' }}>Coming soon</span>
                </div>
                <p style={{ color: 'var(--muted)', fontSize: 13 }}>{game.tagline}</p>
              </div>
            </div>
          )
        })}
      </div>
      <p style={{ color: 'var(--muted)', fontSize: 12, textAlign: 'center', marginTop: '2.5rem' }}>Phase 1 · Blackjack & Pontoon · More games coming</p>
    </main>
  )
}
