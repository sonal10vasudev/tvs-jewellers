'use client';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/products';

  const [step, setStep] = useState(1); // 1 = email, 2 = otp
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isNewUser, setIsNewUser] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSendOtp(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setIsNewUser(data.isNewUser);
      setStep(2);
    } catch (err) {
      setError(err.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, token: otp, name, phone }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      router.push(redirect);
      router.refresh();
    } catch (err) {
      setError(err.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-icon">T</div>
          <div className="auth-logo-text">
            T Vasudeva Setty &amp; Sons
            <span>Heritage Jewellers since ~1926</span>
          </div>
        </div>

        {step === 1 ? (
          <>
            <div className="auth-header">
              <h1>Welcome Back</h1>
              <p>Enter your email to receive a one-time login code</p>
            </div>
            <form onSubmit={handleSendOtp} className="auth-form">
              <div className="auth-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  autoFocus
                />
              </div>
              {error && <div className="auth-error">{error}</div>}
              <button type="submit" className="btn-primary auth-btn" disabled={loading}>
                {loading ? 'Sending…' : 'Send OTP →'}
              </button>
            </form>
          </>
        ) : (
          <>
            <div className="auth-header">
              <h1>{isNewUser ? 'Create Account' : 'Enter OTP'}</h1>
              <p>
                {isNewUser
                  ? 'First time here! Fill in your details and enter the code sent to'
                  : 'Enter the 6-digit code sent to'}
                {' '}
                <strong style={{ color: 'var(--color-gold)' }}>{email}</strong>
              </p>
            </div>
            <form onSubmit={handleVerifyOtp} className="auth-form">
              {isNewUser && (
                <>
                  <div className="auth-field">
                    <label htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="auth-field">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </>
              )}
              <div className="auth-field">
                <label htmlFor="otp">One-Time Code</label>
                <input
                  id="otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="123456"
                  required
                  autoFocus
                  className="otp-input"
                />
              </div>
              {error && <div className="auth-error">{error}</div>}
              <button type="submit" className="btn-primary auth-btn" disabled={loading}>
                {loading ? 'Verifying…' : 'Verify & Login →'}
              </button>
              <button
                type="button"
                className="auth-back"
                onClick={() => { setStep(1); setError(''); setOtp(''); }}
              >
                ← Use a different email
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
