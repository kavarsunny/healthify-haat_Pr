import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, RefreshCw, Shield, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Login = ({ adminOnly = false }) => {
  const navigate = useNavigate();
  const { user, login } = useAuth();

  const [mode, setMode] = useState(adminOnly ? 'email' : 'email-otp'); // 'email-otp' | 'email'
  const [step, setStep] = useState(1);     // Email OTP: step 1 = email, step 2 = verify

  // Redirect if already logged in as superuser
  useEffect(() => {
    if (adminOnly && user?.role === 'superuser') {
      navigate('/admin', { replace: true });
    }
  }, [adminOnly, user, navigate]);

  // Email OTP state
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [isNewUser, setIsNewUser] = useState(false);

  // Email & Password state
  const [email, setEmail] = useState(adminOnly ? 'admin@healthifyhaat.com' : '');
  const [password, setPassword] = useState('');

  // Set Password popup state (for new OTP users)
  const [showSetPwdModal, setShowSetPwdModal] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwdError, setPwdError] = useState('');
  const [pwdSaving, setPwdSaving] = useState(false);
  const [pendingToken, setPendingToken] = useState('');
  const [pendingDest, setPendingDest] = useState('/shop');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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
      const dest = data.user.role === 'superuser' ? '/admin' : '/shop';

      if (data.needsPassword) {
        setPendingToken(data.token);
        setPendingDest(dest);
        setShowSetPwdModal(true);
        return;
      }

      navigate(dest);
    } catch {
      setError('Server error.');
    } finally {
      setLoading(false);
    }
  };

  // ── Set Password Modal Submit ─────────────────────────────
  const handleSetPassword = async (e) => {
    e.preventDefault();
    setPwdError('');
    if (newPassword.length < 6) {
      setPwdError('Password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwdError('Passwords do not match.');
      return;
    }
    setPwdSaving(true);
    try {
      const res = await fetch(`${API}/auth/set-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${pendingToken}`
        },
        body: JSON.stringify({ password: newPassword })
      });
      const data = await res.json();
      if (!data.success) {
        setPwdError(data.message || 'Could not save password.');
        return;
      }
      setShowSetPwdModal(false);
      navigate(pendingDest);
    } catch {
      setPwdError('Server error while saving password.');
    } finally {
      setPwdSaving(false);
    }
  };

  // ── Email + Password Login ────────────────────────────────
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

        {/* ── Email OTP Mode (Brevo) ── */}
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

        {/* ── Email + Password Mode ── */}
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
              {loading ? <RefreshCw size={18} className="spin" /> : <><ArrowRight size={18} /> {adminOnly ? 'Login to Admin Panel' : 'Login with Password'}</>}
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

      {/* ── Set Password Popup for New OTP Users ── */}
      {showSetPwdModal && (
        <div className="pwd-modal-overlay">
          <div className="pwd-modal-card">
            <div className="pwd-modal-icon">
              <Lock size={24} />
            </div>
            <h2>Set Your Password</h2>
            <p className="pwd-modal-sub">
              Welcome to Healthify Haat! Set a password so you can also log in directly anytime.
            </p>

            {pwdError && <div className="login-alert error">{pwdError}</div>}

            <form onSubmit={handleSetPassword} className="login-form">
              <div className="form-group">
                <label htmlFor="new-pwd-input">New Password</label>
                <div className="input-wrap">
                  <Lock size={16} className="input-icon" />
                  <input
                    id="new-pwd-input"
                    type="password"
                    placeholder="Min. 6 characters"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    required
                    minLength={6}
                    autoFocus
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="confirm-pwd-input">Confirm Password</label>
                <div className="input-wrap">
                  <Lock size={16} className="input-icon" />
                  <input
                    id="confirm-pwd-input"
                    type="password"
                    placeholder="Re-enter password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
              </div>

              <button type="submit" className="login-btn" disabled={pwdSaving}>
                {pwdSaving ? <RefreshCw size={18} className="spin" /> : <><ArrowRight size={18} /> Save Password</>}
              </button>

              <button
                type="button"
                className="resend-link"
                onClick={() => { setShowSetPwdModal(false); navigate(pendingDest); }}
              >
                Skip for now
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
