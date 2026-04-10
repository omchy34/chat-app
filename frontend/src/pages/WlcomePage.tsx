import React, { useEffect, useState } from 'react'


import { Link } from 'react-router-dom'

const taglines = [
  'Connect instantly.',
  'Chat freely.',
  'Stay close.',
]

const WelcomePage: React.FC = () => {
  const [taglineIndex, setTaglineIndex] = useState(0)
  const [visible, setVisible] = useState(true)


  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setTaglineIndex((prev) => (prev + 1) % taglines.length)
        setVisible(true)
      }, 400)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  return (

    <div className="min-h-screen bg-[#0e0e10] text-white font-sans flex flex-col overflow-hidden relative">

      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Glow blob */}
      <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-violet-600 opacity-10 blur-[120px] pointer-events-none" />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-violet-500 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 3.5C2 2.67 2.67 2 3.5 2h4C8.33 2 9 2.67 9 3.5v2C9 6.33 8.33 7 7.5 7H6l-2 2V7h-.5C2.67 7 2 6.33 2 5.5v-2Z" fill="white" fillOpacity="0.9"/>
              <path d="M7 8.5C7 7.67 7.67 7 8.5 7h4C13.33 7 14 7.67 14 8.5v2c0 .83-.67 1.5-1.5 1.5H12l-2 2v-2h-.5C8.67 14 8 13.33 8 12.5V8.5Z" fill="white" fillOpacity="0.5"/>
            </svg>
          </div>
          <span className="text-sm font-semibold tracking-tight text-white/90">Vibe</span>
        </div>
        <div className="flex items-center gap-3">
          
          <Link to="/Login" className="text-sm bg-violet-600 hover:bg-violet-500 transition-colors text-white px-4 py-1.5 rounded-lg font-medium">
            Sign in
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pb-24">

        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-white/60">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Now in open beta
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter leading-[1.05] mb-4 text-white">
          Messaging,
          <br />
          <span className="text-violet-400">reimagined.</span>
        </h1>

        {/* Animated tagline */}
        <p
          className="text-lg sm:text-xl text-white/40 mb-10 h-7 transition-opacity duration-300"
          style={{ opacity: visible ? 1 : 0 }}
        >
          {taglines[taglineIndex]}
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-violet-900/40">
            Start chatting — it's free
          </button>
          <button className="px-6 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white font-medium text-sm transition-all">
            See how it works
          </button>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-2 mt-12">
          {['End-to-end encrypted', 'Real-time', 'No ads', 'Cross-platform'].map((f) => (
            <span
              key={f}
              className="px-3 py-1 rounded-full text-xs text-white/40 border border-white/8 bg-white/[0.03]"
            >
              {f}
            </span>
          ))}
        </div>

        {/* Mock chat preview */}
        <div className="mt-16 w-full max-w-sm bg-white/[0.04] border border-white/10 rounded-2xl p-4 text-left space-y-3 backdrop-blur-sm">
          {[
            { from: 'Alex', text: 'Hey, are you free tonight?', align: 'left' },
            { from: 'You', text: 'Yeah! What did you have in mind? 😄', align: 'right' },
            { from: 'Alex', text: 'Movie night at mine 🍿', align: 'left' },
          ].map((msg, i) => (
            <div key={i} className={`flex ${msg.align === 'right' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-snug ${
                  msg.align === 'right'
                    ? 'bg-violet-600 text-white rounded-br-sm'
                    : 'bg-white/10 text-white/80 rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {/* Typing indicator */}
          <div className="flex justify-start">
            <div className="bg-white/10 px-3 py-2.5 rounded-2xl rounded-bl-sm flex gap-1 items-center">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-white/40 animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 text-xs text-white/20">
        © {new Date().getFullYear()} Vibe · Made with care
      </footer>
    </div>
  )
}

export default WelcomePage