import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Lock, Mail, User as UserIcon, ArrowRight, ScanFace, ShieldCheck } from 'lucide-react';
import { P, modalOverlay, inputStyle, btnPrimary } from '../../utils/palette';

export const AuthModal = ({ fullScreen = false }) => {
  const { showAuthModal, setShowAuthModal, authMode, setAuthMode, handleLogin, addToast, theme, setTheme } = useApp();
  const isLight = theme === 'light';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('user');
  const [errorMsg, setErrorMsg] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    if (!fullScreen) return;
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, [fullScreen]);

  if (!fullScreen && !showAuthModal) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsScanning(true);

    try {
      if (authMode === 'login') {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        setIsScanning(false);
        if (res.ok && data.user && data.token) {
          handleLogin(data.user, data.token);
        } else {
          setErrorMsg(data.message || 'Invalid email or password');
        }
      } else if (authMode === 'register') {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password, role })
        });
        const data = await res.json();
        setIsScanning(false);
        if (res.ok && data.user && data.token) {
          handleLogin(data.user, data.token);
        } else {
          setErrorMsg(data.message || 'Registration failed');
        }
      } else if (authMode === 'forgot') {
        const res = await fetch('/api/auth/forgot-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
        const data = await res.json();
        setIsScanning(false);
        if (res.ok) {
          addToast(data.message, 'success');
          if (fullScreen) {
            setAuthMode('login');
          } else {
            setShowAuthModal(false);
          }
        } else {
          setErrorMsg(data.message || 'Failed to send reset email');
        }
      }
    } catch (e) {
      setIsScanning(false);
      setErrorMsg('Network error connecting to authentication server');
    }
  };

  const handleFillDemo = (demoType) => {
    setErrorMsg('');
    if (demoType === 'admin') {
      setEmail('admin@nexus.io');
      setPassword('admin123');
    } else {
      setEmail('user@nexus.io');
      setPassword('user123');
    }
  };

  const cardContent = (
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        backgroundColor: isLight ? 'rgba(255, 255, 255, 0.88)' : 'rgba(29, 29, 31, 0.88)',
        borderColor: isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.12)',
        boxShadow: isLight
          ? '0 24px 64px rgba(0, 0, 0, 0.10)'
          : '0 24px 64px rgba(0, 0, 0, 0.65)',
        backdropFilter: 'saturate(180%) blur(24px)',
        WebkitBackdropFilter: 'saturate(180%) blur(24px)',
      }}
      className="p-6 sm:p-8 w-full max-w-md border rounded-[28px] relative ios-spring-in"
    >
      {!fullScreen && (
        <button
          onClick={() => setShowAuthModal(false)}
          className="absolute top-4 right-4 p-2 rounded-full transition-colors"
          style={{
            background: isLight ? '#F5F5F7' : P.darkElevated,
            color: isLight ? P.textMuted : P.darkTextMuted,
          }}
        >
          <X className="w-4 h-4" />
        </button>
      )}

      {/* Face ID / Apple Lock Header */}
      <div className="text-center mb-5 flex flex-col items-center">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 transition-all duration-300 ${isScanning ? 'scale-110' : ''}`}
          style={{
            background: isLight ? 'rgba(0, 113, 227, 0.10)' : 'rgba(10, 132, 255, 0.18)',
            border: isScanning
              ? `2px solid ${isLight ? P.olive : P.oliveLight}`
              : `1px solid ${isLight ? 'rgba(0, 113, 227, 0.22)' : 'rgba(10, 132, 255, 0.30)'}`,
            color: isLight ? P.olive : P.oliveLight,
          }}>
          <ScanFace className={`w-8 h-8 ${isScanning ? 'animate-pulse' : ''}`} />
        </div>
        <h2
          style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}
          className="text-xl font-semibold tracking-tight"
        >
          {authMode === 'login' && 'Sign in to NEXUS'}
          {authMode === 'register' && 'Create NEXUS ID'}
          {authMode === 'forgot' && 'Reset Password'}
        </h2>
        <p
          style={{ color: isLight ? P.textMuted : P.darkTextMuted }}
          className="text-xs mt-1"
        >
          {isScanning ? 'Verifying credentials…' : 'Protected by JWT & Role-Based Access'}
        </p>
      </div>

      {/* Apple Segmented Mode Switcher */}
      {authMode !== 'forgot' && (
        <div className="grid grid-cols-2 p-1 rounded-full mb-5" style={{
          background: isLight ? '#E8E8ED' : P.darkElevated,
        }}>
          {[
            { id: 'login', label: 'Sign In' },
            { id: 'register', label: 'Create Account' },
          ].map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => { setAuthMode(tab.id); setErrorMsg(''); }}
              className="py-1.5 rounded-full text-xs font-medium transition-all"
              style={{
                background: authMode === tab.id ? (isLight ? '#FFFFFF' : '#3A3A3C') : 'transparent',
                color: authMode === tab.id ? (isLight ? P.textPrimary : '#FFFFFF') : (isLight ? P.textMuted : P.darkTextMuted),
                boxShadow: authMode === tab.id ? '0 1px 4px rgba(0, 0, 0, 0.12)' : 'none',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Demo Quick Fill Pills */}
      {authMode === 'login' && (
        <div
          style={{
            backgroundColor: isLight ? '#F5F5F7' : P.darkElevated,
            borderColor: isLight ? P.borderLightSubtle : P.darkBorder
          }}
          className="flex items-center justify-between gap-2 mb-4 p-2.5 rounded-2xl border"
        >
          <span
            style={{ color: isLight ? P.textMuted : P.darkTextMuted }}
            className="text-[11px] font-medium pl-1"
          >
            Quick Demo:
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleFillDemo('admin')}
              style={{
                backgroundColor: isLight ? 'rgba(0, 113, 227, 0.10)' : 'rgba(10, 132, 255, 0.20)',
                color: isLight ? P.olive : P.oliveLight,
              }}
              className="px-3 py-1 rounded-full text-[11px] font-medium transition-all active:scale-95"
            >
              Admin
            </button>
            <button
              type="button"
              onClick={() => handleFillDemo('user')}
              style={{
                backgroundColor: isLight ? 'rgba(52, 199, 89, 0.12)' : 'rgba(48, 209, 88, 0.20)',
                color: isLight ? P.sageDark : '#30D158',
              }}
              className="px-3 py-1 rounded-full text-[11px] font-medium transition-all active:scale-95"
            >
              Resident
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {authMode === 'register' && (
          <div>
            <label htmlFor="auth-name" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }} className="text-xs font-medium block mb-1">
              Full Name
            </label>
            <div className="relative">
              <UserIcon style={{ color: isLight ? P.textMuted : P.darkTextMuted }} className="w-4 h-4 absolute left-3.5 top-3" />
              <input
                id="auth-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Alex Mercer"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={inputStyle(isLight)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-xs focus:outline-none transition-all"
              />
            </div>
          </div>
        )}

        <div>
          <label htmlFor="auth-email" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }} className="text-xs font-medium block mb-1">
            Email Address
          </label>
          <div className="relative">
            <Mail style={{ color: isLight ? P.textMuted : P.darkTextMuted }} className="w-4 h-4 absolute left-3.5 top-3" />
            <input
              id="auth-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="admin@nexus.io"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle(isLight)}
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-xs focus:outline-none transition-all"
            />
          </div>
        </div>

        {authMode !== 'forgot' && (
          <div>
            <label htmlFor="auth-password" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }} className="text-xs font-medium block mb-1">
              Password
            </label>
            <div className="relative">
              <Lock style={{ color: isLight ? P.textMuted : P.darkTextMuted }} className="w-4 h-4 absolute left-3.5 top-3" />
              <input
                id="auth-password"
                name="password"
                type="password"
                required
                autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={inputStyle(isLight)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-xs focus:outline-none transition-all"
              />
            </div>
          </div>
        )}

        {authMode === 'register' && (
          <div>
            <label htmlFor="auth-role" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }} className="text-xs font-medium block mb-1">
              Account Role
            </label>
            <select
              id="auth-role"
              name="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={inputStyle(isLight)}
              className="w-full px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none transition-all"
            >
              <option value="user">Resident (Standard Access)</option>
              <option value="admin">Administrator (Full Access)</option>
            </select>
          </div>
        )}

        {errorMsg && (
          <p style={{ color: P.rose }} className="text-xs text-center font-medium py-1">
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={isScanning}
          style={btnPrimary(isLight)}
          className="w-full py-3 rounded-full font-medium text-xs shadow-lg flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.97] transition-all"
        >
          <span>
            {isScanning
              ? 'Authenticating…'
              : authMode === 'login'
                ? 'Unlock NEXUS'
                : authMode === 'register'
                  ? 'Create Account'
                  : 'Send Reset Link'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      <div
        style={{ borderColor: isLight ? P.borderLightSubtle : P.darkBorder }}
        className="mt-5 pt-4 border-t text-center text-xs"
      >
        {authMode === 'login' && (
          <button
            type="button"
            onClick={() => { setAuthMode('forgot'); setErrorMsg(''); }}
            style={{ color: isLight ? P.olive : P.oliveLight }}
            className="hover:underline text-xs font-medium"
          >
            Forgot password?
          </button>
        )}
        {authMode === 'forgot' && (
          <button
            type="button"
            onClick={() => { setAuthMode('login'); setErrorMsg(''); }}
            style={{ color: isLight ? P.olive : P.oliveLight }}
            className="hover:underline text-xs font-medium"
          >
            Back to Sign In
          </button>
        )}
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div
        className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 20% 20%, #E8F2FF 0%, #F5F5F7 55%, #ECECF2 100%)'
            : 'radial-gradient(circle at 20% 20%, #0A2540 0%, #000000 60%, #111113 100%)',
        }}
      >
        {/* iPhone Lock Screen Top Status & Clock */}
        <div className="text-center mb-6 select-none ios-spring-in">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium mb-3"
            style={{
              background: isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.10)',
              color: isLight ? P.textSecondary : P.darkTextSecondary,
            }}>
            <ShieldCheck className="w-3.5 h-3.5" style={{ color: isLight ? P.olive : P.oliveLight }} />
            <span>NEXUS Home Security</span>
          </div>
          <div className="text-xs font-medium mb-1" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>
            {now.toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>
          <div className="text-5xl sm:text-6xl font-semibold tracking-tight tabular-nums" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
            {now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false })}
          </div>
        </div>

        {cardContent}

        {/* Theme Switcher Pill */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="mt-5 px-4 py-1.5 rounded-full text-[11px] font-medium transition-all active:scale-95"
          style={{
            background: isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.10)',
            color: isLight ? P.textSecondary : P.darkTextSecondary,
          }}
        >
          Switch to {isLight ? 'Dark' : 'Light'} Appearance
        </button>
      </div>
    );
  }

  return (
    <div
      onClick={() => setShowAuthModal(false)}
      style={modalOverlay(isLight)}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {cardContent}
    </div>
  );
};
