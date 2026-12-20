import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Phone, Mail, Lock, ArrowRight, RefreshCw, Leaf, Shield, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Login = ({ adminOnly = false }) => {
  const navigate = useNavigate();
  const { user, login } = useAuth();

  const [mode, setMode] = useState(adminOnly ? 'email' : 'email-otp'); // 'email-otp' | 'otp' | 'email'
  const [step, setStep] = useState(1);     // OTP: step 1 = contact, step 2 = verify

  // Redirect if already logged in as superuser
  useEffect(() => {
    if (adminOnly && user?.role === 'superuser') {
      navigate('/admin', { replace: true });
    }
  }, [adminOnly, user, navigate]);

  // OTP form
  const [phone, setPhone] = useState(adminOnly ? '9999999999' : '');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [isNewUser, setIsNewUser] = useState(false);

  // Email form
  const [email, setEmail] = useState(adminOnly ? 'admin@healthifyhaat.com' : '');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // ── OTP: Request ──────────────────────────────────────────
  const handleRequestOTP = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await fetch(`${API}/auth/otp/request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone })
      });
      const data = await res.json();
      if (!data.success) { setError(data.message); return; }
      setIsNewUser(data.isNewUser);
      setSuccess('OTP sent to your mobile via SMS!');
      setStep(2);
    } catch {
      setError('Server error. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  // ── OTP: Verify ───────────────────────────────────────────
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await fetch(`${API}/auth/otp/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp, name: name || undefined })
      });
      const data = await res.json();
      if (!data.success) { setError(data.message); return; }

      if (adminOnly && data.user?.role !== 'superuser') {
        setError('Access denied. This portal is for Super Admin accounts only.');
        return;
      }

      login(data.token, data.user);
      navigate(data.user.role === 'superuser' ? '/admin' : '/shop');
    } catch {
      setError('Server error.');
    } finally {
      setLoading(false);
    }
  };

  // ── Email OTP: Request ────────────────────────────────────
  const handleRequestEmailOTP = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000);
    try {
      const res = await fetch(`${API}/auth/email-otp/request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
        signal: controller.signal
      });
      const data = await res.json();
      if (!data.success) { setError(data.message || 'Failed to send OTP.'); return; }
      setIsNewUser(data.isNewUser);
      setSuccess('OTP sent to your email! Check your inbox.');
      setStep(2);
    } catch (err) {
      if (err.name === 'AbortError') {
        setError('Request timed out. Please check server SMTP/Brevo settings or try again.');
      } else {
        setError('Server error. Make sure the backend is running.');
      }
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  // ── Email OTP: Verify ─────────────────────────────────────
  const handleVerifyEmailOTP = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await fetch(`${API}/auth/email-otp/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, name: name || undefined })
      });
      const data = await res.json();
      if (!data.success) { setError(data.message); return; }

      if (adminOnly && data.user?.role !== 'superuser') {
        setError('Access denied. This portal is for Super Admin accounts only.');
        return;
      }

      login(data.token, data.user);
      navigate(data.user.role === 'superuser' ? '/admin' : '/shop');
    } catch {
      setError('Server error.');
    } finally {
      setLoading(false);
    }
  };

  // ── Email Login ───────────────────────────────────────────
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!data.success) { setError(data.message); return; }

      if (adminOnly && data.user?.role !== 'superuser') {
        setError('Access denied. This portal is for Super Admin accounts only.');
        return;
      }

      login(data.token, data.user);
      navigate(data.user.role === 'superuser' ? '/admin' : '/shop');
    } catch {
      setError('Server error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`login-bg ${adminOnly ? 'admin-login-layout' : ''}`}>
      {/* Upper Side Admin Badge */}
      {adminOnly && (
        <div className="admin-upper-banner">
          <div className="admin-upper-badge">
            <Shield size={16} />
            <span>👑 SUPER ADMIN ACCESS PORTAL</span>
          </div>
        </div>
      )}

      <div className="login-card">
        {/* Upper Badge Inside Card */}
        {adminOnly && (
          <div className="admin-card-badge">
            <KeyRound size={14} />
            <span>👑 RESTRICTED ADMIN SYSTEM</span>
          </div>
        )}

        {/* Header */}
        <div className="login-header">
          <Link to="/" className="login-brand-logo-link" title="Healthify Haat Home">
            <img src="/image/logo.png" alt="Healthify Haat Logo" className="login-original-logo" />
          </Link>
          <h1 className="login-title">
            {adminOnly ? 'Super Admin Portal' : 'Welcome to Healthify Haat'}
          </h1>
          <p className="login-subtitle">
            {adminOnly
              ? 'Enter administrator credentials to manage inventory, orders, and system settings.'
              : 'Log in to shop fresh organic products directly from farmers & sellers'}
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="login-tabs">
          <button
            id="tab-email-otp"
            className={`login-tab ${mode === 'email-otp' ? 'active' : ''}`}
            onClick={() => { setMode('email-otp'); setStep(1); setOtp(''); setError(''); setSuccess(''); }}
          >
            <Mail size={16} /> Email OTP
          </button>
          <button
            id="tab-otp"
            className={`login-tab ${mode === 'otp' ? 'active' : ''}`}
            onClick={() => { setMode('otp'); setStep(1); setOtp(''); setError(''); setSuccess(''); }}
          >
            <Phone size={16} /> Mobile OTP
          </button>
          <button
            id="tab-email"
            className={`login-tab ${mode === 'email' ? 'active' : ''}`}
            onClick={() => { setMode('email'); setError(''); setSuccess(''); }}
          >
            <Lock size={16} /> Password
          </button>
        </div>

        {/* Error / Success */}
        {error && <div className="login-alert error">{error}</div>}
        {success && <div className="login-alert success">{success}</div>}

        {/* ── Email OTP Mode (Brevo SMTP) ── */}
        {mode === 'email-otp' && (
          <>
            {step === 1 && (
              <form onSubmit={handleRequestEmailOTP} className="login-form">
                <div className="form-group">
                  <label htmlFor="email-otp-input">Email Address</label>
                  <div className="input-wrap">
                    <Mail size={16} className="input-icon" />
                    <input
                      id="email-otp-input"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <span className="form-hint">We will send a 6-digit verification OTP to your email</span>
                </div>
                <button id="send-email-otp-btn" type="submit" className="login-btn" disabled={loading || !email.includes('@')}>
                  {loading ? <RefreshCw size={18} className="spin" /> : <><ArrowRight size={18} /> Send Email OTP</>}
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleVerifyEmailOTP} className="login-form">
                <div className="otp-phone-show">
                  OTP sent to <strong>{email}</strong>
                  <button type="button" onClick={() => { setStep(1); setSuccess(''); setOtp(''); }} className="change-link">Change</button>
                </div>

                {isNewUser && (
                  <div className="form-group">
                    <label htmlFor="email-name-input">Your Name</label>
                    <input
                      id="email-name-input"
                      type="text"
                      placeholder="e.g. Ananya Sharma"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      required
                    />
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="email-otp-code">Enter OTP</label>
                  <input
                    id="email-otp-code"
                    type="text"
                    placeholder="6-digit OTP"
                    value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    required
                    maxLength={6}
                    className="otp-input"
                    autoFocus
                  />
                </div>

                <button id="verify-email-otp-btn" type="submit" className="login-btn" disabled={loading || otp.length !== 6}>
                  {loading ? <RefreshCw size={18} className="spin" /> : <><ArrowRight size={18} /> Verify &amp; Login</>}
                </button>

                <button type="button" className="resend-link" onClick={handleRequestEmailOTP} disabled={loading}>
                  Resend OTP
                </button>
              </form>
            )}
          </>
        )}

        {/* ── OTP Mode ── */}
        {mode === 'otp' && (
          <>
            {step === 1 && (
              <form onSubmit={handleRequestOTP} className="login-form">
                <div className="form-group">
                  <label htmlFor="phone-input">Mobile Number</label>
                  <div className="input-wrap">
                    <span className="input-prefix">+91</span>
                    <input
                      id="phone-input"
                      type="tel"
                      placeholder="9876543210"
                      value={phone}
                      onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      required
                      maxLength={10}
                      pattern="[6-9][0-9]{9}"
                    />
                  </div>
                  <span className="form-hint">Enter your 10-digit Indian mobile number</span>
                </div>
                <button id="send-otp-btn" type="submit" className="login-btn" disabled={loading || phone.length !== 10}>
                  {loading ? <RefreshCw size={18} className="spin" /> : <><ArrowRight size={18} /> Send OTP</>}
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleVerifyOTP} className="login-form">
                <div className="otp-phone-show">
                  OTP sent to <strong>+91 {phone}</strong>
                  <button type="button" onClick={() => { setStep(1); setSuccess(''); setOtp(''); }} className="change-link">Change</button>
                </div>

                {isNewUser && (
                  <div className="form-group">
                    <label htmlFor="name-input">Your Name</label>
                    <input
                      id="name-input"
                      type="text"
                      placeholder="e.g. Ananya Sharma"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      required
                    />
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="otp-input">Enter OTP</label>
                  <input
                    id="otp-input"
                    type="text"
                    placeholder="6-digit OTP"
                    value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    required
                    maxLength={6}
                    className="otp-input"
                    autoFocus
                  />
                  <span className="form-hint">Enter the 6-digit OTP sent to your mobile number</span>
                </div>

                <button id="verify-otp-btn" type="submit" className="login-btn" disabled={loading || otp.length !== 6}>
                  {loading ? <RefreshCw size={18} className="spin" /> : <><ArrowRight size={18} /> Verify & Login</>}
                </button>

                <button type="button" className="resend-link" onClick={handleRequestOTP} disabled={loading}>
                  Resend OTP
                </button>
              </form>
            )}
          </>
        )}

        {/* ── Email Mode ── */}
        {mode === 'email' && (
          <form onSubmit={handleEmailLogin} className="login-form">
            <div className="form-group">
              <label htmlFor="email-input">Email Address</label>
              <div className="input-wrap">
                <Mail size={16} className="input-icon" />
                <input
                  id="email-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="password-input">Password</label>
              <div className="input-wrap">
                <Lock size={16} className="input-icon" />
                <input
                  id="password-input"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <button id="email-login-btn" type="submit" className="login-btn" disabled={loading}>
              {loading ? <RefreshCw size={18} className="spin" /> : <><ArrowRight size={18} /> Login to Admin Panel</>}
            </button>
          </form>
        )}

        {adminOnly && (
          <div className="admin-quick-creds">
            <div className="admin-quick-title">⚡ Default Admin Credentials:</div>
            <div className="admin-quick-body">
              <span>admin@healthifyhaat.com | Admin@123</span>
              <button
                type="button"
                className="admin-quick-fill-btn"
                onClick={() => {
                  setEmail('admin@healthifyhaat.com');
                  setPassword('Admin@123');
                }}
              >
                Auto-fill
              </button>
            </div>
          </div>
        )}

        <p className="login-footer-note">
          By logging in, you agree to our <Link to="/terms">Terms</Link> & <Link to="/privacy">Privacy Policy</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
