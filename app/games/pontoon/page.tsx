'use client'
import Link from 'next/link'
import { useState } from 'react'

const sections = ['Shuffle', 'Dealing', 'Bonuses', 'Payments', 'Key Traps']

export default function PontoonPage() {
  const [active, setActive] = useState('Shuffle')

  return (
    <main style={{ maxWidth: 640, margin: '0 auto', padding: '1.5rem 1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.75rem' }}>
        <Link href="/" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: 13 }}>← Back</Link>
        <span style={{ color: 'var(--border)' }}>|</span>
        <span style={{ color: 'var(--green)', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Pontoon</span>
      </div>

      <div style={{ marginBottom: '1.75rem' }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Pontoon <span style={{ color: 'var(--green)' }}>— 6 Decks</span></h1>
        <p style={{ color: 'var(--muted)', fontSize: 14 }}>Max 21 pts · Pontoon pays 2x · Royal Pontoon (7-7-7) pays 3x · No push — ties dealer wins.</p>
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {sections.map(s => (
          <button key={s} onClick={() => setActive(s)} style={{
            padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 500, cursor: 'pointer',
            background: active === s ? 'var(--green)' : 'var(--surface2)',
            color: active === s ? '#000' : 'var(--muted)',
            border: active === s ? 'none' : '0.5px solid var(--border)',
            transition: 'all 0.15s'
          }}>{s}</button>
        ))}
      </div>

      {active === 'Shuffle' && <PontoonShuffle />}
      {active === 'Dealing' && <PontoonDealing />}
      {active === 'Bonuses' && <PontoonBonus />}
      {active === 'Payments' && <PontoonPayments />}
      {active === 'Key Traps' && <PontoonTraps />}
    </main>
  )
}

function PontoonShuffle() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="alert alert-gold">
        <span>♻️</span>
        <span>Pontoon uses the exact same 6-deck shuffle as Blackjack. See Blackjack → Shuffle for full procedure.</span>
      </div>
      <div className="card">
        <h2 style={{ fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Quick shuffle reminder</h2>
        <Row label="Phase 1" value="Face down / up · sort suit by suit (Hearts→Clubs→Diamonds→Spades)" />
        <Row label="Phase 2" value="Semi-shuffle 3 decks × 2 · collect twice · loosen & align" />
        <Row label="Phase 3" value="Form deck alternating R/L hand · shuffle×2 → strip×1 → shuffle · set aside · repeat" />
        <Row label="Phase 4" value="Final: shuffle×2 — NO strip · cutting card down · deck on top" />
        <Row label="Phase 5" value="Client cuts · dealer cuts ≥1 deck · into shoe · 'please place your bets' · 'cards out'" />
      </div>
    </div>
  )
}

function PontoonDealing() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <SectionCard title="Dealing sequence" tag="Step by step" tagColor="tag-amber">
        <Step n={1} text="Deal left to right — client card 1, face up" />
        <Step n={2} text="Dealer card 1 — face up" />
        <Step n={3} text="Client card 2 — face up to each client" />
        <div className="alert alert-red" style={{ marginTop: 4 }}>
          <span>🚫</span>
          <span>Dealer does NOT pull second card yet — check bonuses first</span>
        </div>
      </SectionCard>

      <SectionCard title="Dealer's first card check — Pontoon rules" tag="Different from BJ!" tagColor="tag-red">
        <div className="alert alert-green">
          <span>✓</span>
          <span><strong>Dealer has Ace:</strong> Clients CAN still surrender — but first 2 cards ONLY. No insurance. No even money.</span>
        </div>
        <div style={{ height: 8 }} />
        <div className="alert alert-green">
          <span>✓</span>
          <span><strong>Dealer has normal card:</strong> Clients may also surrender on first 2 cards only.</span>
        </div>
        <div style={{ height: 8 }} />
        <div className="alert alert-red">
          <span>🚫</span>
          <span>NO insurance. NO even money. Ever. This is Pontoon.</span>
        </div>
      </SectionCard>

      <SectionCard title="Client options — Pontoon" tag="Key differences from BJ" tagColor="tag-amber">
        <table>
          <thead><tr><th>Option</th><th>When</th><th>Key rule</th></tr></thead>
          <tbody>
            <tr><td className="amber">Surrender</td><td>First 2 cards only</td><td>Loses half bet. Allowed even if dealer has Ace</td></tr>
            <tr><td className="green">Buying a card</td><td>Any time (not free card)</td><td>Multiple buys allowed. Same or less amount, min 300</td></tr>
            <tr><td style={{ color: 'var(--muted)' }}>Free card</td><td>Client has 11 pts or below</td><td>Card placed FACE UP — no buy needed</td></tr>
            <tr><td style={{ color: 'var(--muted)' }}>No buy / free card</td><td>Client has 1 pt or below</td><td>They win anyway — no action needed</td></tr>
            <tr><td className="amber">Split</td><td>First 2 cards, same value</td><td>Max 3 splits. Equal bet each time</td></tr>
            <tr><td style={{ color: 'var(--muted)' }}>Ace split</td><td>First 2 cards</td><td>Up to 3 times. If Ace+10/J/Q/K — it IS a Pontoon</td></tr>
          </tbody>
        </table>
      </SectionCard>

      <SectionCard title="Five Card Trick" tag="Pontoon only" tagColor="tag-gold">
        <div className="alert alert-gold">
          <span>🃏</span>
          <span>Five Card Trick exists in Pontoon only — not in Blackjack.</span>
        </div>
        <div style={{ height: 8 }} />
        <Step n={1} text="Client has 4 cards — place 5th card FACE DOWN" />
        <Step n={2} text={`Say aloud: "Last card on [total of first 4 cards]" e.g. "Last card on 14"`} />
        <Step n={3} text="Five Card Trick beats all hands EXCEPT Pontoon" />
        <Step n={4} text="Dealer must stand on Five Card Trick even if points don't reach 17" />
        <div className="alert alert-red" style={{ marginTop: 8 }}>
          <span>🚫</span>
          <span>When both client and dealer have Five Card Trick — whoever has higher points wins. No push.</span>
        </div>
      </SectionCard>

      <SectionCard title="Pontoon — immediate pay" tag="Check this first" tagColor="tag-green">
        <div className="alert alert-green">
          <span>✓</span>
          <span>Client has Pontoon + dealer has NO ace/10/J/Q/K → pay immediately at 2 to 1</span>
        </div>
        <div style={{ height: 8 }} />
        <div className="alert alert-red">
          <span>⚠️</span>
          <span>Client has Pontoon + dealer ALSO has ace/10/J/Q/K → wait, dealer may pull Pontoon too</span>
        </div>
        <div style={{ height: 8 }} />
        <div className="alert alert-red">
          <span>🚫</span>
          <span>Ace split + Ace + 10/J/Q/K = still a PONTOON in Pontoon (unlike Blackjack where it's just 21)</span>
        </div>
      </SectionCard>
    </div>
  )
}

function PontoonBonus() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="alert alert-gold">
        <span>⏱️</span>
        <span>Check bonuses when giving client their SECOND card — same as Blackjack.</span>
      </div>

      <SectionCard title="Pair bonus payouts" tag="Same as Blackjack" tagColor="tag-gold">
        <table>
          <thead><tr><th>Bonus</th><th>Condition</th><th>Pays</th></tr></thead>
          <tbody>
            <tr><td className="amber">Mixed Pair</td><td>One red, one black</td><td className="amber">6×</td></tr>
            <tr><td style={{ color: '#ff9944' }}>Colored Pair</td><td>Same color, different suit</td><td style={{ color: '#ff9944' }}>12×</td></tr>
            <tr><td className="gold">Perfect Pair</td><td>Same suit</td><td className="gold">25×</td></tr>
          </tbody>
        </table>
      </SectionCard>

      <SectionCard title="Special hands" tag="Pontoon only" tagColor="tag-green">
        <Row label="Pontoon" value="Ace + 10 / J / Q / K — pays 2 to 1" />
        <Row label="Royal Pontoon" value="7 + 7 + 7 — pays 3 to 1" />
        <Row label="Five Card Trick" value="Any 5 cards without bust — pays 1.5×" />
      </SectionCard>

      <SectionCard title="Bonus timing" tag="Order matters" tagColor="tag-amber">
        <Step n={1} text="Deal second card → check each client for pairs immediately" />
        <Step n={2} text="Finish all cards" />
        <Step n={3} text="Collect LOSING bonuses first (right to left)" />
        <Step n={4} text="Announce winners out loud — prepare payout before paying" />
        <Step n={5} text="Stack payments for clients who bought cards — easier to track" />
      </SectionCard>
    </div>
  )
}

function PontoonPayments() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <SectionCard title="Payout summary" tag="Pontoon rates" tagColor="tag-green">
        <table>
          <thead><tr><th>Hand</th><th>Pays</th></tr></thead>
          <tbody>
            <tr><td className="gold">Pontoon</td><td className="gold">2 to 1</td></tr>
            <tr><td className="green">Royal Pontoon (7-7-7)</td><td className="green">3 to 1</td></tr>
            <tr><td className="amber">Five Card Trick</td><td className="amber">1.5× (hit full bet + half)</td></tr>
            <tr><td>All other wins</td><td>1 to 1</td></tr>
            <tr><td className="red">Push / tie</td><td className="red">Dealer wins. No push in Pontoon.</td></tr>
          </tbody>
        </table>
      </SectionCard>

      <SectionCard title="Five Card Trick payment" tag="Pontoon only" tagColor="tag-gold">
        <div className="card-highlight">
          <p style={{ fontSize: 13, color: 'var(--green)', fontWeight: 600, marginBottom: 8 }}>Hit & halve method 💡</p>
          <Step n={1} text="Pick 100 chips from float — hit their initial bet (match it)" />
          <Step n={2} text="Half the amount you just paid — hit again" />
          <Row label="Example: bet 600" value="Pay 600 + 300 = 900 total (1.5×) ✓" />
        </div>
        <div className="alert alert-amber" style={{ marginTop: 8, background: 'rgba(255,170,0,0.08)', borderColor: 'rgba(255,170,0,0.3)', color: '#ffe0aa' }}>
          <span>⚠️</span>
          <span>If client used different color chips — calculate total and prepare payout yourself. Client does not prepare it.</span>
        </div>
        <div className="alert alert-amber" style={{ marginTop: 8, background: 'rgba(255,170,0,0.08)', borderColor: 'rgba(255,170,0,0.3)', color: '#ffe0aa' }}>
          <span>📦</span>
          <span>Stack payments for clients who bought cards before paying — makes it much easier to track what's owed.</span>
        </div>
      </SectionCard>

      <SectionCard title="Float hacks" tag="Same as Blackjack" tagColor="tag-gold">
        <Row label="Float chips" value="100 · 500 · 2,500 · 10,000" />
        <div className="card-highlight" style={{ marginTop: 10 }}>
          <p style={{ fontSize: 13, color: 'var(--green)', fontWeight: 600, marginBottom: 4 }}>500-chip hack 💡</p>
          <p style={{ fontSize: 13 }}>Amount ÷ 1,000 × 2 = number of 500 chips needed</p>
        </div>
        <div className="card-highlight" style={{ marginTop: 8 }}>
          <p style={{ fontSize: 13, color: 'var(--green)', fontWeight: 600, marginBottom: 4 }}>Perfect pair hack 💡</p>
          <p style={{ fontSize: 13 }}>Count 100 chips in bet → pull same number of 2,500 chips</p>
        </div>
      </SectionCard>
    </div>
  )
}

function PontoonTraps() {
  const traps = [
    { trap: "Offering insurance or even money", fix: "These do not exist in Pontoon. Only surrender is offered (even when dealer has Ace)." },
    { trap: "Not paying Ace split as Pontoon", fix: "In Pontoon — Ace split + 10/J/Q/K = Pontoon (2 to 1). Unlike Blackjack where it's just 21." },
    { trap: "Pushing on a tie", fix: "NO push in Pontoon. Same points = dealer wins. Always." },
    { trap: "Giving free card to client with 12+ points", fix: "Free card is only for 11 points and below. 12+ must buy." },
    { trap: "Making client buy when they have 1 point or below", fix: "1 point or below — they win anyway. No buy, no free card needed." },
    { trap: "Dealer draws on Five Card Trick", fix: "Dealer MUST stand on Five Card Trick even if total is under 17." },
    { trap: "Paying Five Card Trick at 2 to 1", fix: "Five Card Trick pays 1.5× only (hit & halve). 2 to 1 is for Pontoon." },
    { trap: "Forgetting to say 'last card on X'", fix: "When placing the 5th card face down — always announce the total of the first 4 cards out loud." },
    { trap: "Not stacking bought-card payments", fix: "Stack payments as clients buy cards throughout — chaos at payout time if you don't." },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className="alert alert-red">
        <span>🎯</span>
        <span>Pontoon has more traps than Blackjack. The no-push rule and Ace-split Pontoon catch most dealers off guard.</span>
      </div>
      {traps.map((t, i) => (
        <div key={i} className="card" style={{ borderLeft: '3px solid var(--red)', borderRadius: '0 12px 12px 0' }}>
          <p style={{ fontSize: 13, color: 'var(--red)', fontWeight: 600, marginBottom: 6 }}>⚠ {t.trap}</p>
          <p style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6 }}>{t.fix}</p>
        </div>
      ))}
    </div>
  )
}

function SectionCard({ title, tag, tagColor, children }: { title: string; tag: string; tagColor: string; children: React.ReactNode }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, flex: 1 }}>{title}</h2>
        <span className={`tag ${tagColor}`}>{tag}</span>
      </div>
      {children}
    </div>
  )
}

function Step({ n, text }: { n: number; text: string }) {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 10 }}>
      <div className="step-num">{n}</div>
      <p style={{ fontSize: 14, lineHeight: 1.6, paddingTop: 4 }}>{text}</p>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '0.5px solid var(--border)', gap: 12 }}>
      <span style={{ fontSize: 13, color: 'var(--muted)', flexShrink: 0 }}>{label}</span>
      <span style={{ fontSize: 13, textAlign: 'right' }}>{value}</span>
    </div>
  )
}
