import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, UserCheck, KeyRound, Shield, Cpu, CloudSun, 
  MapPin, ArrowRight, Zap, Play, Lock, CheckCircle2 
} from 'lucide-react';
import { P, panel, subPanel, btnPrimary, btnSecondary } from '../../utils/palette';

export const WelcomeNote = () => {
  const { user, setShowAuthModal, setAuthMode, weatherData, setActiveTab, theme } = useApp();
  const isLight = theme === 'light';

  return (
    <div 
      style={panel(isLight)}
      className="p-6 sm:p-8 lg:p-10 border relative overflow-hidden shadow-2xl mb-8 rounded-3xl"
    >
      {/* Dynamic Background Accents */}
      <div 
        style={{
          background: isLight 
            ? 'radial-gradient(circle, rgba(0, 113, 227, 0.35) 0%, rgba(0, 0, 0, 0.15) 50%, transparent 80%)'
            : 'radial-gradient(circle, rgba(0, 113, 227, 0.15) 0%, rgba(38, 58, 46, 0.3) 50%, transparent 80%)'
        }}
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl -z-10 pointer-events-none"
      />
      <div 
        style={{
          background: isLight 
            ? 'radial-gradient(circle, rgba(0, 0, 0, 0.25) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(0, 113, 227, 0.08) 0%, transparent 70%)'
        }}
        className="absolute -bottom-10 -left-10 w-80 h-80 rounded-full blur-2xl -z-10 pointer-events-none"
      />

      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        
        {/* Left Welcome Copy */}
        <div className="space-y-4 max-w-2xl">
          {/* Top Tagline Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span 
              style={{
                backgroundColor: isLight ? 'rgba(0, 113, 227, 0.85)' : 'rgba(0, 113, 227, 0.16)',
                borderColor: isLight ? '#E6A8B8' : 'rgba(0, 113, 227, 0.35)',
                color: isLight ? '#6B1D2F' : '#F6E2E9'
              }}
              className="inline-flex items-center gap-1.5 text-[11px] font-black tracking-widest hud-title px-3 py-1 rounded-full border shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
              WELCOME TO NEXUS SMART HOME
            </span>
            <span 
              style={{
                backgroundColor: isLight ? 'rgba(0, 0, 0, 0.35)' : 'rgba(0, 0, 0, 0.15)',
                borderColor: isLight ? '#0071E3' : 'rgba(0, 0, 0, 0.3)',
                color: isLight ? '#1D1D1F' : '#FFFFFF'
              }}
              className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full border"
            >
              <MapPin className="w-3.5 h-3.5 text-rose-500" />
              Lucknow Node, India
            </span>
            {weatherData && (
              <span 
                style={{
                  backgroundColor: isLight ? 'rgba(0, 113, 227, 0.2)' : 'rgba(0, 113, 227, 0.18)',
                  borderColor: isLight ? '#0071E3' : 'rgba(0, 113, 227, 0.35)',
                  color: isLight ? '#2B4A29' : '#0A84FF'
                }}
                className="inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1 rounded-full border"
              >
                <CloudSun className="w-3.5 h-3.5" />
                Live {weatherData.temp}°C • {weatherData.condition}
              </span>
            )}
          </div>

          {/* Heading */}
          <h1 
            style={{ color: isLight ? '#1D1D1F' : '#FFFFFF' }}
            className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight"
          >
            {user ? (
              <>Hello, <span style={{ color: '#0071E3' }}>{user.name}</span>! Welcome Home</>
            ) : (
              <>Welcome, <span style={{ color: '#0071E3' }}>Resident & Guest</span>!</>
            )}
          </h1>

          {/* Welcome Description */}
          <p 
            style={{ color: isLight ? '#424245' : '#0A84FF' }}
            className="text-sm sm:text-base font-normal leading-relaxed"
          >
            {user ? (
              <>Your smart villa in Lucknow is fully online. Control appliances, view 3D floor plans, monitor power consumption, and issue voice commands in real-time.</>
            ) : (
              <>
                Are you ready to experience the next-generation AI Smart Home automation HUD? 
                Sign in to customize room scenes, activate 24/7 security perimeter locks, interact with AI Voice Assistant, and monitor live telemetry for your Lucknow residence.
              </>
            )}
          </p>

          {/* Key Quick Feature Highlights */}
          {!user && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div 
                style={subPanel(isLight)}
                className="flex items-center gap-2 text-xs font-semibold p-2.5 rounded-xl border"
              >
                <CheckCircle2 style={{ color: '#0071E3' }} className="w-4 h-4 flex-shrink-0" />
                <span style={{ color: isLight ? '#1D1D1F' : '#FFFFFF' }}>3D Interactive Floor Plan</span>
              </div>
              <div 
                style={subPanel(isLight)}
                className="flex items-center gap-2 text-xs font-semibold p-2.5 rounded-xl border"
              >
                <CheckCircle2 style={{ color: '#0071E3' }} className="w-4 h-4 flex-shrink-0" />
                <span style={{ color: isLight ? '#1D1D1F' : '#FFFFFF' }}>AI Female Voice Assistant</span>
              </div>
              <div 
                style={subPanel(isLight)}
                className="flex items-center gap-2 text-xs font-semibold p-2.5 rounded-xl border"
              >
                <CheckCircle2 style={{ color: '#0071E3' }} className="w-4 h-4 flex-shrink-0" />
                <span style={{ color: isLight ? '#1D1D1F' : '#FFFFFF' }}>Live Lucknow Weather</span>
              </div>
            </div>
          )}
        </div>

        {/* Right CTA Action Card for Login / Account Access */}
        <div 
          style={{
            backgroundColor: isLight ? 'rgba(255, 255, 255, 0.96)' : 'rgba(30, 48, 38, 0.95)',
            borderColor: isLight ? 'rgba(0, 0, 0, 0.65)' : 'rgba(0, 0, 0, 0.25)',
            boxShadow: isLight 
              ? '0 20px 40px -10px rgba(0, 113, 227, 0.2)' 
              : '0 20px 40px -10px rgba(10, 18, 14, 0.6)'
          }}
          className="w-full lg:w-auto flex-shrink-0 p-6 rounded-3xl border shadow-xl flex flex-col gap-4 text-center lg:text-left min-w-[280px]"
        >
          <div>
            <div 
              style={{ color: isLight ? '#6E6E73' : '#86868B' }}
              className="text-xs font-black uppercase tracking-wider hud-title mb-1"
            >
              {user ? 'Account Session' : 'New User Access'}
            </div>
            <div 
              style={{ color: isLight ? '#1D1D1F' : '#FFFFFF' }}
              className="text-sm font-bold"
            >
              {user ? `Logged in as ${user.role}` : 'Sign In to Unlock Full Controls'}
            </div>
          </div>

          {!user ? (
            <div className="space-y-3">
              <button
                onClick={() => {
                  setAuthMode('login');
                  setShowAuthModal(true);
                }}
                style={btnPrimary(isLight)}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-black text-xs shadow-xl transition-all hover:scale-[1.03]"
              >
                <KeyRound className="w-4 h-4" />
                <span>Sign In to Your Account</span>
                <ArrowRight className="w-4 h-4 ml-auto" />
              </button>

              <button
                onClick={() => {
                  setAuthMode('register');
                  setShowAuthModal(true);
                }}
                style={btnSecondary(isLight)}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs transition-all hover:scale-[1.02]"
              >
                <UserCheck className="w-4 h-4" />
                <span>Create New Account</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => setActiveTab('floorplan')}
              style={btnPrimary(isLight)}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-black text-xs shadow-xl transition-all hover:scale-[1.03]"
            >
              <span>Launch 3D Villa Floor Plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {/* Quick Demo Credentials Reminder */}
          {!user && (
            <div 
              style={subPanel(isLight)}
              className="p-3 rounded-xl border text-[11px] space-y-1 text-left"
            >
              <div 
                style={{ color: isLight ? '#2B4A29' : '#0A84FF' }}
                className="font-bold flex items-center gap-1"
              >
                <Zap className="w-3 h-3 text-amber-500" /> Quick Demo Credentials:
              </div>
              <div style={{ color: isLight ? '#6E6E73' : '#86868B' }}>
                • Email: <span className="font-mono font-semibold" style={{ color: isLight ? '#1D1D1F' : '#FFFFFF' }}>admin@smarthome.io</span>
              </div>
              <div style={{ color: isLight ? '#6E6E73' : '#86868B' }}>
                • Pass: <span className="font-mono font-semibold" style={{ color: isLight ? '#1D1D1F' : '#FFFFFF' }}>admin123</span>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
