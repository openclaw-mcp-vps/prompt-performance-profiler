export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          AI Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Profile AI Prompt Performance{' '}
          <span className="text-[#58a6ff]">Across Every Model</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          A/B test your prompts across OpenAI, Anthropic, and more. Track cost, latency, and quality metrics in one dashboard — built for AI product teams.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Access — $39/mo
        </a>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          {[
            { label: 'Models Supported', value: '10+' },
            { label: 'Avg Cost Saved', value: '40%' },
            { label: 'Latency Tracked', value: 'ms precision' }
          ].map((s) => (
            <div key={s.label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{s.value}</div>
              <div className="text-xs text-[#8b949e] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$39</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited prompt experiments',
              'A/B testing across 10+ AI models',
              'Cost, latency & quality dashboards',
              'Batch queue for large-scale tests',
              'Export results as CSV / JSON',
              'Priority support'
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Start Profiling Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Which AI models are supported?',
              a: 'We support OpenAI (GPT-4o, GPT-4, GPT-3.5), Anthropic (Claude 3.5, Claude 3), Mistral, Gemini, and more. New models are added regularly.'
            },
            {
              q: 'How does prompt A/B testing work?',
              a: 'You define prompt variants and select target models. Our queue system runs each combination, then aggregates cost, latency, and quality scores so you can compare results side-by-side.'
            },
            {
              q: 'Do I need to provide my own API keys?',
              a: 'Yes — you connect your own API keys for each provider. Your keys stay encrypted and are never shared. You only pay for what you use on each provider.'
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        &copy; {new Date().getFullYear()} Prompt Performance Profiler. All rights reserved.
      </footer>
    </main>
  )
}
