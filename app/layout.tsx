import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Performance Profiler — A/B Test AI Prompts Across Models',
  description: 'Profile AI prompt performance across OpenAI, Anthropic, and more. Track cost, latency, and quality metrics for your AI product team.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="346e7bf8-cfa8-49f8-9fa9-b5799fce8e14"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
