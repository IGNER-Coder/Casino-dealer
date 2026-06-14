import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bravin Dealer Guide',
  description: 'Casino dealer training reference — School of Bravin',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
