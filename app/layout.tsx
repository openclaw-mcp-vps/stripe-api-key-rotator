import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Key Rotator — Auto-rotate Stripe API keys before expiry',
  description: 'Automatically rotate Stripe API keys on schedule, update environment variables across Vercel and Railway, and get alerted before expiration. Built for SaaS founders.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9ec99c5e-a58f-4408-8f0a-ce4449ce484e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
