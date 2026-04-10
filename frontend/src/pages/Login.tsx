import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

type Step = 'email' | 'otp'

const Login: React.FC = () => {
  const navigate = useNavigate()

  const [step, setStep] = useState<Step>('email')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [shake, setShake] = useState(false)
  const [otpError, setOtpError] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (step === 'otp') {
      inputRefs.current[0]?.focus()
    }
  }, [step])

  const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

  const handleEmailSubmit = () => {
    if (!isValidEmail(email)) {
      setShake(true)
      setTimeout(() => setShake(false), 500)
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setStep('otp')
    }, 1200)
  }

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return
    setOtpError(false)
    const updated = [...otp]
    updated[index] = value.slice(-1)
    setOtp(updated)
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (pasted.length === 6) {
      setOtp(pasted.split(''))
      inputRefs.current[5]?.focus()
    }
  }

  const otpFilled = otp.every((d) => d !== '')

  const handleVerify = () => {
    if (!otpFilled) return
    const entered = otp.join('')
    if (entered !== '123456') {
      setOtpError(true)
      setShake(true)
      setTimeout(() => setShake(false), 500)
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/feed')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-[#0e0e10] flex items-center justify-center px-4 relative overflow-hidden">

      {/* Grid bg */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Glow */}
      <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-violet-600 opacity-10 blur-[100px] pointer-events-none" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-sm">

        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-violet-500 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                <path d="M2 3.5C2 2.67 2.67 2 3.5 2h4C8.33 2 9 2.67 9 3.5v2C9 6.33 8.33 7 7.5 7H6l-2 2V7h-.5C2.67 7 2 6.33 2 5.5v-2Z" fill="white" fillOpacity="0.9"/>
                <path d="M7 8.5C7 7.67 7.67 7 8.5 7h4C13.33 7 14 7.67 14 8.5v2c0 .83-.67 1.5-1.5 1.5H12l-2 2v-2h-.5C8.67 14 8 13.33 8 12.5V8.5Z" fill="white" fillOpacity="0.5"/>
              </svg>
            </div>
            <span className="text-white font-semibold text-base tracking-tight">Vibe</span>
          </div>
        </div>

        {/* Panel */}
        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-7 backdrop-blur-sm">

          {step === 'email' ? (
            <div
              key="email-step"
              className={shake ? 'animate-[shake_0.4s_ease]' : ''}
            >
              <h2 className="text-white text-xl font-semibold tracking-tight mb-1">Welcome back</h2>
              <p className="text-white/40 text-sm mb-6">Enter your email to continue</p>

              <label className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleEmailSubmit()}
                placeholder="you@example.com"
                className="w-full bg-white/[0.06] border border-white/10 focus:border-violet-500 outline-none rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 transition-colors"
              />

              <button
                onClick={handleEmailSubmit}
                disabled={loading}
                className="mt-4 w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold transition-all hover:scale-[1.01] active:scale-[0.98]"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="white" strokeOpacity="0.3" strokeWidth="3"/>
                      <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                    </svg>
                    Sending code…
                  </span>
                ) : 'Continue with email'}
              </button>
            </div>

          ) : (
            <div key="otp-step" className={shake ? 'animate-[shake_0.4s_ease]' : ''}>
              {/* Back */}
              <button
                onClick={() => { setStep('email'); setOtp(['','','','','','']); setOtpError(false) }}
                className="flex items-center gap-1.5 text-white/40 hover:text-white/70 text-xs mb-5 transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M19 12H5M12 5l-7 7 7 7"/>
                </svg>
                Back
              </button>

              <h2 className="text-white text-xl font-semibold tracking-tight mb-1">Check your inbox</h2>
              <p className="text-white/40 text-sm mb-1">We sent a 6-digit code to</p>
              <p className="text-violet-400 text-sm font-medium mb-6 truncate">{email}</p>

              {/* OTP boxes */}
              <div className="flex gap-2 justify-between mb-2" onPaste={handleOtpPaste}>
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => { inputRefs.current[i] = el }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(i, e)}
                    className={`w-11 text-center text-lg font-semibold rounded-xl border outline-none transition-all bg-white/[0.06] text-white
                      ${otpError
                        ? 'border-red-500/60 bg-red-500/10'
                        : digit
                          ? 'border-violet-500 bg-violet-500/10'
                          : 'border-white/10 focus:border-violet-400'
                      }`}
                    style={{ height: '52px' }}
                  />
                ))}
              </div>

              {/* Error message */}
              <div className={`mb-4 transition-all duration-200 ${otpError ? 'opacity-100' : 'opacity-0'}`}>
                <p className="text-xs text-red-400 text-center">Incorrect code. Try <span className="font-semibold">123456</span>.</p>
              </div>

              <button
                onClick={handleVerify}
                disabled={!otpFilled || loading}
                className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition-all hover:scale-[1.01] active:scale-[0.98]"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="white" strokeOpacity="0.3" strokeWidth="3"/>
                      <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                    </svg>
                    Verifying…
                  </span>
                ) : 'Verify & sign in'}
              </button>

              <p className="mt-4 text-center text-xs text-white/25">
                Didn't get it?{' '}
                <span
                  className="text-violet-400 cursor-pointer hover:text-violet-300 transition-colors"
                  onClick={() => { setOtp(['','','','','','']); setOtpError(false) }}
                >
                  Resend code
                </span>
              </p>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-white/20">
          By continuing you agree to our{' '}
          <span className="text-white/40 hover:text-white/60 cursor-pointer transition-colors">Terms</span>
          {' & '}
          <span className="text-white/40 hover:text-white/60 cursor-pointer transition-colors">Privacy</span>
        </p>
      </div>

      {/* Shake keyframe */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
      `}</style>
    </div>
  )
}

export default Login