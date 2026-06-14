'use client'
import Link from 'next/link'
import { useState } from 'react'

const sections = ['Shuffle', 'Dealing', 'Bonuses', 'Payments', 'Key Traps']

export default function BlackjackPage() {
  const [active, setActive] = useState('Shuffle')

  return (
    <main style={{ maxWidth: 640, margin: '0 auto', padding: '1.5rem 1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.75rem' }}>
        <Link href="/" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: 13 }}>← Back</Link>
        <span style={{ color: 'var(--border)' }}>|</span>
        <span style={{ color: 'var(--green)', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Blackjack</span>
      </div>

      <div style={{ marginBottom: '1.75rem' }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Blackjack <span style={{ color: 'var(--green)' }}>— 6 Decks</span></h1>
        <p style={{ color: 'var(--muted)', fontSize: 14 }}>Dealer draws to 16, stands on 17+. BJ pays 1.5x. Min bet 300 / Max 20,000.</p>
      </div>

      {/* Tab nav */}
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

      {active === 'Shuffle' && <ShuffleSection />}
      {active === 'Dealing' && <DealingSection />}
      {active === 'Bonuses' && <BonusSection />}
      {active === 'Payments' && <PaymentsSection />}
      {active === 'Key Traps' && <TrapsSection />}
    </main>
  )
}

function ShuffleSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="alert alert-gold">
        <span>⚡</span>
        <span>Same shuffle procedure for Blackjack and Pontoon. Learn this once.</span>
      </div>

      <SectionCard title="Phase 1 — Table open (no client yet)" tag="Before client arrives" tagColor="tag-amber">
        <Step n={1} text="Face down then face up each deck — confirm all cards present" />
        <Step n={2} text="Collect suit by suit: Hearts → Clubs → Diamonds → Spades" />
        <Step n={3} text="Repeat for all 6 decks and stack them" />
        <Step n={4} text="When client arrives — join suits back and begin semi-shuffle" />
      </SectionCard>

      <SectionCard title="Phase 2 — Semi-shuffle (3 decks at a time)" tag="Do twice" tagColor="tag-green">
        <Step n={1} text="Take 3 decks, spread on table:" />
        <div style={{ marginLeft: 40, marginBottom: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Row label="Deck 1" value="Face UP — right hand, spread left (leave space)" />
          <Row label="Deck 2" value="Face DOWN — spread left to right" />
          <Row label="Deck 3" value="Face DOWN — spread right to left" />
        </div>
        <Step n={2} text="Now all 3 decks are face down → semi-shuffle → set aside" />
        <Step n={3} text="Repeat same steps with remaining 3 decks" />
        <Step n={4} text="Mix both semi-shuffled groups together → collect at least twice" />
        <div className="alert alert-green" style={{ marginTop: 8 }}>
          <span>💡</span>
          <span>Collecting: pick one card → sweep the spread cards twice minimum → loosen grip → let cards settle → thumb on one side → align edges → stack into a pile</span>
        </div>
      </SectionCard>

      <SectionCard title="Phase 3 — Form & shuffle the working deck" tag="Critical" tagColor="tag-red">
        <Step n={1} text="Half the whole deck into 2 piles" />
        <Step n={2} text="Alternate picking — right hand then left hand — to form one complete deck" />
        <Step n={3} text="Shuffle that deck TWICE → strip ONCE → shuffle again → set aside" />
        <Step n={4} text="Repeat Phase 3 with the remaining cards" />
      </SectionCard>

      <SectionCard title="Phase 4 — Final assembly" tag="Last step" tagColor="tag-amber">
        <Step n={1} text="Half the whole deck into 2 again" />
        <Step n={2} text="Pick half a deck from each side" />
        <Step n={3} text="Shuffle TWICE — NO strip this time" />
        <Step n={4} text="Place cutting card down → place finished deck ON TOP of cutting card" />
      </SectionCard>

      <SectionCard title="Phase 5 — Game start" tag="Showtime" tagColor="tag-green">
        <Step n={1} text="Ask client to please cut the deck → follow cutting procedure" />
        <Step n={2} text="Dealer cuts at least one deck" />
        <Step n={3} text="Align cards → place in shoe" />
        <Step n={4} text={`"Please place your bets" → "Any more bets?" → "Cards out" → game begins`} />
      </SectionCard>
    </div>
  )
}

function DealingSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <SectionCard title="Card direction & hand positions" tag="Always" tagColor="tag-green">
        <Row label="Deal order" value="Left to right (dealer's left → dealer's right)" />
        <Row label="Pull cards" value="Left hand pulls, right hand picks" />
        <Row label="Collect order" value="Right to left (winners paid, losers collected)" />
      </SectionCard>

      <SectionCard title="Dealing sequence" tag="Step by step" tagColor="tag-amber">
        <Step n={1} text="Give each client card 1 — face up" />
        <Step n={2} text="Give yourself card 1 — face up" />
        <Step n={3} text="Give each client card 2 — face up" />
        <div className="alert alert-red" style={{ marginTop: 4 }}>
          <span>🚫</span>
          <span>Do NOT pull your second card yet — check bonuses first</span>
        </div>
        <Step n={4} text="Check for pair bonuses on second card (see Bonuses tab)" />
        <Step n={5} text="Handle all client actions (surrender, insurance, double down, split)" />
        <Step n={6} text="Now dealer draws their card(s)" />
        <Step n={7} text="Pay winners right to left, collect losers right to left" />
      </SectionCard>

      <SectionCard title="Dealer's first card check" tag="Do this first" tagColor="tag-red">
        <div className="alert alert-red">
          <span>🚫</span>
          <span><strong>Dealer has Ace:</strong> NO surrender allowed. Offer Insurance and Even Money only.</span>
        </div>
        <div style={{ height: 8 }} />
        <div className="alert alert-green">
          <span>✓</span>
          <span><strong>Dealer has normal card:</strong> Clients may surrender on first 2 cards only.</span>
        </div>
      </SectionCard>

      <SectionCard title="Client options — quick ref" tag="Blackjack only" tagColor="tag-amber">
        <table>
          <thead><tr><th>Option</th><th>When</th><th>Key rule</th></tr></thead>
          <tbody>
            <tr><td className="green">Insurance</td><td>Dealer has Ace</td><td>Min 150, max half bet. Pays 1 to 2</td></tr>
            <tr><td className="green">Even Money</td><td>Dealer has Ace</td><td>Client has BJ. Pays 1 to 1</td></tr>
            <tr><td className="amber">Surrender</td><td>First 2 cards only</td><td>Loses half bet. NOT when dealer has Ace</td></tr>
            <tr><td className="amber">Double Down</td><td>First 2 cards only</td><td>One card only, placed horizontally. Equal bet</td></tr>
            <tr><td className="amber">Split</td><td>First 2 cards, same value</td><td>Max 3 splits. Equal bet each time</td></tr>
            <tr><td style={{ color: 'var(--muted)' }}>Ace Split</td><td>First 2 cards</td><td>Once only. One card each. Placed across</td></tr>
          </tbody>
        </table>
        <div className="alert alert-red" style={{ marginTop: 10 }}>
          <span>⚠️</span>
          <span>After a split — if client gets Ace + 10/J/Q/K, it is <strong>21 not Blackjack.</strong> Pays 1 to 1.</span>
        </div>
      </SectionCard>
    </div>
  )
}

function BonusSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="alert alert-gold">
        <span>⏱️</span>
        <span>Check for bonuses when giving client their SECOND card — not after.</span>
      </div>

      <SectionCard title="Pair bonus payouts" tag="Know these cold" tagColor="tag-gold">
        <table>
          <thead><tr><th>Bonus</th><th>Condition</th><th>Pays</th><th>Multiplier</th></tr></thead>
          <tbody>
            <tr><td className="amber">Mixed Pair</td><td>One red, one black</td><td className="amber">6×</td><td>Know multiples of 6</td></tr>
            <tr><td style={{ color: '#ff9944' }}>Colored Pair</td><td>Same color, different suit</td><td style={{ color: '#ff9944' }}>12×</td><td>Know multiples of 12</td></tr>
            <tr><td className="gold">Perfect Pair</td><td>Same suit</td><td className="gold">25×</td><td>Count hundreds → same no. of 2,500 chips</td></tr>
          </tbody>
        </table>
        <div className="card-highlight" style={{ marginTop: 10 }}>
          <p style={{ fontSize: 13, color: 'var(--green)', fontWeight: 600, marginBottom: 4 }}>Perfect pair hack 💡</p>
          <p style={{ fontSize: 13, color: 'var(--text)' }}>Count how many 100 chips are in the bet → pull the same number of 2,500 chips from float.</p>
          <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>e.g. Bet = 400 (four 100s) → pull 4 × 2,500 = 10,000 ✓</p>
        </div>
      </SectionCard>

      <SectionCard title="Bonus timing procedure" tag="Order matters" tagColor="tag-amber">
        <Step n={1} text="Deal second card → immediately check each client for a pair" />
        <Step n={2} text="Spot a pair? Note it — announce after all cards are dealt" />
        <Step n={3} text="Finish dealing all clients" />
        <Step n={4} text="Collect LOSING bonuses first (right to left)" />
        <Step n={5} text="Announce winning bonuses out loud:" />
        <div className="alert alert-green" style={{ marginTop: 4 }}>
          <span>🗣️</span>
          <span>"Mixed pair bonus wins 500, pays 3,000 — prepare three thousand"</span>
        </div>
        <Step n={6} text="Prepare payout chips from float and pay" />
      </SectionCard>

      <SectionCard title="Bet limits" tag="Min / Max" tagColor="tag-amber">
        <Row label="Ante bet" value="Min 300 · Max 20,000" />
        <Row label="Bonus bet" value="Min 200 · Max 2,000" />
        <Row label="Insurance" value="Min 150 · Max half the actual bet" />
      </SectionCard>
    </div>
  )
}

function PaymentsSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <SectionCard title="Blackjack payout — 1.5x" tag="Most common" tagColor="tag-green">
        <div className="alert alert-green">
          <span>✓</span>
          <span>Client has BJ + dealer has NO ace/10/J/Q/K → pay immediately</span>
        </div>
        <div className="alert alert-red" style={{ marginTop: 8 }}>
          <span>⚠️</span>
          <span>Client has BJ + dealer ALSO has ace/10/J/Q/K → wait, dealer may also have BJ</span>
        </div>
        <div style={{ marginTop: 12 }}>
          <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 8 }}>Breaking down large BJ payments:</p>
          <div className="card-highlight">
            <p style={{ fontSize: 13, color: 'var(--green)', fontWeight: 600, marginBottom: 6 }}>BJ for 1,500 example</p>
            <Row label="BJ for 1,000" value="= 1,500" />
            <Row label="BJ for 500" value="= 750" />
            <Row label="Total paid" value="2,250 ✓" />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Float chips & hacks" tag="Know your float" tagColor="tag-gold">
        <Row label="Denominations" value="100 · 500 · 2,500 · 10,000" />
        <div style={{ height: 8 }} />
        <div className="card-highlight">
          <p style={{ fontSize: 13, color: 'var(--green)', fontWeight: 600, marginBottom: 6 }}>500-chip hack 💡</p>
          <p style={{ fontSize: 13 }}>Amount ÷ 1,000 × 2 = number of 500 chips</p>
          <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>e.g. 4,000 ÷ 1,000 × 2 = <span className="green">8 chips of 500</span></p>
        </div>
        <div style={{ height: 8 }} />
        <div className="card-highlight">
          <p style={{ fontSize: 13, color: 'var(--green)', fontWeight: 600, marginBottom: 6 }}>2,500 chip shortcut 💡</p>
          <p style={{ fontSize: 13 }}>4 × 2,500 chips = 10,000. Use this to quickly swap denominations.</p>
        </div>
        <div style={{ height: 8 }} />
        <Row label="10,000 chips" value="Straightforward — count and pay" />
        <div className="alert alert-amber" style={{ marginTop: 8, background: 'rgba(255,170,0,0.08)', borderColor: 'rgba(255,170,0,0.3)', color: '#ffe0aa' }}>
          <span>✂️</span>
          <span>Always cut chips properly before paying out</span>
        </div>
      </SectionCard>

      <SectionCard title="After a split — payout rules" tag="Easy to forget" tagColor="tag-red">
        <Row label="Normal hand BJ" value="Pays 1.5×" />
        <Row label="BJ after split" value="Pays 1 to 1 — it's 21, not BJ" />
        <div className="alert alert-red" style={{ marginTop: 8 }}>
          <span>🚫</span>
          <span>Never pay 1.5× on a hand that resulted from a split. It becomes 21.</span>
        </div>
      </SectionCard>
    </div>
  )
}

function TrapsSection() {
  const traps = [
    { trap: "Pulling dealer's second card too early", fix: "Wait — check bonuses on client's second card first, then handle all client actions, THEN draw your card" },
    { trap: "Offering surrender when dealer has Ace", fix: "Dealer Ace = Insurance & Even Money only. No surrender in Blackjack." },
    { trap: "Paying 1.5× after a split Blackjack", fix: "After any split, Ace + 10/J/Q/K = 21. Pays 1 to 1 only." },
    { trap: "Forgetting to check bonuses on second card", fix: "The moment you deal the second card to each client — scan for pairs immediately." },
    { trap: "Paying losing bonuses after winners", fix: "Collect losing bonuses first (right to left), then announce and pay winners." },
    { trap: "Wrong dealing direction", fix: "Always deal left to right. Collect and pay right to left." },
    { trap: "Stripping in the final shuffle phase", fix: "Phase 3: shuffle twice, strip once, shuffle again. Phase 4 (final): shuffle twice — NO strip." },
    { trap: "Dealer draws before standing check", fix: "Dealer draws to 16, stands on 17 or higher — no exceptions." },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className="alert alert-red">
        <span>🎯</span>
        <span>These are the most common mistakes at the table. Read them before every shift until they're automatic.</span>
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
