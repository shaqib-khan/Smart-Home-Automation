import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Sun, Moon, Bell, ShieldCheck, User, LogOut,
  CloudSun, Zap, ShieldAlert, MapPin, Sparkles, Trash2, Menu, X, Leaf
} from 'lucide-react';

export const Navbar = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  const {
    theme, setTheme, user, handleLogout,
    setShowAuthModal, setAuthMode, notifications, clearNotifications, security
  } = useApp();

  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const isLight = theme === 'light';

  return (
    <header style={{
      background: isLight ? 'rgba(254,250,243,0.97)' : 'rgba(11,17,32,0.92)',
      borderBottom: isLight ? '1px solid rgba(184,207,179,0.5)' : '1px solid rgba(56,189,248,0.2)',
      backdropFilter: 'blur(12px)',
      boxShadow: isLight ? '0 2px 20px rgba(45,58,46,0.07)' : '0 4px 24px rgba(0,0,0,0.4)',
    }} className="sticky top-0 z-40 w-full px-3 sm:px-8 py-3 mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-3 transition-all duration-300">

      {/* Brand & Mobile Toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl transition-all"
          style={{
            background: isLight ? 'rgba(184,207,179,0.25)' : 'rgba(30,41,59,0.8)',
            border: isLight ? '1px solid rgba(132,162,130,0.4)' : '1px solid rgba(71,85,105,0.6)',
            color: isLight ? '#84A282' : '#67e8f9',
          }}
          title="Toggle Navigation Menu"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <div className="flex items-center gap-3">
          <div className="relative p-0.5 rounded-2xl flex-shrink-0" style={{
            background: isLight
              ? 'linear-gradient(135deg, #B8CFB3, #84A282)'
              : 'linear-gradient(135deg, #06b6d4, #3b82f6)',
            boxShadow: isLight ? '0 4px 16px rgba(132,162,130,0.30)' : '0 4px 16px rgba(6,182,212,0.25)',
          }}>
            <img src="/alexus-logo.jpg" alt="Nexus Logo" className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl object-cover" />
            <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full animate-ping"
              style={{ background: isLight ? '#84A282' : '#34d399' }} />
          </div>
          <div>
            <h1 className="hud-title text-lg sm:text-2xl font-black tracking-wider flex items-center gap-1.5 sm:gap-2"
              style={{ color: isLight ? '#2d3a2e' : '#f0f9ff' }}>
              <span style={{
                background: isLight
                  ? 'linear-gradient(135deg, #84A282, #6a8a68)'
                  : 'linear-gradient(135deg, #0284c7, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>NEXUS</span>
              <span className="text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full font-sans tracking-normal font-bold"
                style={{
                  background: isLight ? 'rgba(246,226,233,0.70)' : 'rgba(6,182,212,0.15)',
                  border: isLight ? '1px solid rgba(246,226,233,0.90)' : '1px solid rgba(6,182,212,0.35)',
                  color: isLight ? '#84A282' : '#67e8f9',
                  WebkitTextFillColor: 'initial',
                }}>v2.4</span>
            </h1>
            <p className="text-[10px] sm:text-xs font-medium hidden xs:block"
              style={{ color: isLight ? '#7a8f7b' : '#94a3b8' }}>
              Smart Home Automation System
            </p>
          </div>
        </div>
      </div>

      {/* Weather & Clock Widget */}
      <div className="hidden md:flex items-center gap-5 px-5 py-2.5 rounded-2xl"
        style={{
          background: isLight ? 'rgba(184,207,179,0.15)' : 'rgba(15,23,42,0.60)',
          border: isLight ? '1px solid rgba(184,207,179,0.45)' : '1px solid rgba(71,85,105,0.55)',
        }}>
        <div className="flex items-center gap-2.5 pr-5" style={{ borderRight: isLight ? '1px solid rgba(184,207,179,0.50)' : '1px solid rgba(71,85,105,0.55)' }}>
          <div className="p-2 rounded-xl" style={{
            background: isLight ? 'rgba(196,151,78,0.15)' : 'rgba(245,158,11,0.15)',
            border: isLight ? '1px solid rgba(196,151,78,0.30)' : '1px solid rgba(245,158,11,0.25)',
          }}>
            <CloudSun className="w-5 h-5 animate-bounce" style={{ color: isLight ? '#a06d28' : '#fbbf24' }} />
          </div>
          <div>
            <div className="text-sm font-extrabold flex items-center gap-1.5" style={{ color: isLight ? '#1e2e1f' : '#f1f5f9' }}>
              <span>32°C</span>
              <span className="text-xs font-semibold" style={{ color: isLight ? '#a06d28' : '#fbbf24' }}>Sunny</span>
            </div>
            <div className="text-[11px] font-bold flex items-center gap-1" style={{ color: isLight ? '#84A282' : '#67e8f9' }}>
              <MapPin className="w-3 h-3" style={{ color: isLight ? '#c0687b' : '#fb7185' }} />
              <span>Lucknow, UP, India 🇮🇳</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="hud-title text-sm font-black tracking-wider" style={{ color: isLight ? '#84A282' : '#67e8f9' }}>
            {currentTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}
          </div>
          <div className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: isLight ? '#7a8f7b' : '#94a3b8' }}>
            {currentTime.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })} IST
          </div>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2.5">
        {/* Security Badge */}
        <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
          security.motionDetected
            ? 'animate-pulse'
            : ''
        }`} style={{
          background: security.motionDetected || security.alarmActive
            ? (isLight ? 'rgba(246,226,233,0.60)' : 'rgba(244,63,94,0.15)')
            : (isLight ? 'rgba(184,207,179,0.25)' : 'rgba(16,185,129,0.10)'),
          border: security.motionDetected || security.alarmActive
            ? (isLight ? '1px solid rgba(192,104,123,0.5)' : '1px solid rgba(244,63,94,0.5)')
            : (isLight ? '1px solid rgba(132,162,130,0.45)' : '1px solid rgba(16,185,129,0.4)'),
          color: security.motionDetected || security.alarmActive
            ? (isLight ? '#b05068' : '#fb7185')
            : (isLight ? '#6a8a68' : '#34d399'),
        }}>
          {security.motionDetected
            ? <ShieldAlert className="w-4 h-4" />
            : <ShieldCheck className="w-4 h-4" />}
          <span>{security.motionDetected ? 'ALERT' : security.doorLocked ? 'SECURE' : 'UNLOCKED'}</span>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2.5 rounded-xl transition-all hover:scale-105"
          style={{
            background: isLight ? 'rgba(184,207,179,0.20)' : 'rgba(15,23,42,0.60)',
            border: isLight ? '1px solid rgba(132,162,130,0.40)' : '1px solid rgba(71,85,105,0.55)',
          }}
          title="Toggle Theme"
        >
          {isLight
            ? <Moon className="w-5 h-5" style={{ color: '#6a8a68' }} />
            : <Sun className="w-5 h-5" style={{ color: '#fbbf24' }} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 rounded-xl transition-all relative"
            style={{
              background: isLight ? 'rgba(184,207,179,0.20)' : 'rgba(15,23,42,0.60)',
              border: isLight ? '1px solid rgba(132,162,130,0.40)' : '1px solid rgba(71,85,105,0.55)',
              color: isLight ? '#5a6b5b' : '#94a3b8',
            }}
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 font-black text-[10px] rounded-full flex items-center justify-center border-2 shadow-md"
                style={{
                  background: isLight ? '#84A282' : '#06b6d4',
                  color: '#fff',
                  borderColor: isLight ? '#FEFAF3' : '#0f172a',
                }}>
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <>
              <div className="sm:hidden fixed inset-0 backdrop-blur-sm z-40" style={{ background: 'rgba(30,46,31,0.30)' }}
                onClick={() => setShowNotifications(false)} />
              <div className="fixed inset-x-4 top-20 sm:absolute sm:top-full sm:right-0 sm:inset-x-auto sm:mt-3 sm:w-96 rounded-2xl p-4 sm:p-5 z-50 border shadow-2xl max-h-[75vh] overflow-hidden flex flex-col"
                style={{
                  background: isLight ? 'rgba(254,250,243,0.98)' : 'rgba(11,17,32,0.96)',
                  border: isLight ? '1px solid rgba(184,207,179,0.55)' : '1px solid rgba(56,189,248,0.25)',
                  backdropFilter: 'blur(16px)',
                }}>
                <div className="flex items-center justify-between pb-3 mb-3" style={{ borderBottom: isLight ? '1px solid rgba(184,207,179,0.45)' : '1px solid rgba(71,85,105,0.55)' }}>
                  <h4 className="hud-title text-xs font-bold flex items-center gap-2" style={{ color: isLight ? '#84A282' : '#67e8f9' }}>
                    <Sparkles className="w-4 h-4" /> Activity Stream
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold" style={{ color: isLight ? '#7a8f7b' : '#94a3b8' }}>{notifications.length} recent</span>
                    {notifications.length > 0 && (
                      <button onClick={(e) => { e.stopPropagation(); clearNotifications(); setShowNotifications(false); }}
                        className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold border transition-all"
                        style={{
                          background: isLight ? 'rgba(246,226,233,0.55)' : 'rgba(244,63,94,0.15)',
                          border: isLight ? '1px solid rgba(192,104,123,0.40)' : '1px solid rgba(244,63,94,0.30)',
                          color: isLight ? '#b05068' : '#fb7185',
                        }}>
                        <Trash2 className="w-3 h-3" /> Clear All
                      </button>
                    )}
                    <button onClick={() => setShowNotifications(false)} className="sm:hidden p-1 rounded-lg" style={{ color: isLight ? '#7a8f7b' : '#94a3b8' }}>
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 max-h-72">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-center py-4" style={{ color: isLight ? '#7a8f7b' : '#94a3b8' }}>No recent notifications</p>
                  ) : (
                    notifications.map((n, i) => (
                      <div key={n._id || i} className="p-3 rounded-xl text-xs border" style={{
                        background: n.type === 'SECURITY'
                          ? (isLight ? 'rgba(246,226,233,0.55)' : 'rgba(244,63,94,0.08)')
                          : (isLight ? 'rgba(184,207,179,0.15)' : 'rgba(15,23,42,0.80)'),
                        border: n.type === 'SECURITY'
                          ? (isLight ? '1px solid rgba(192,104,123,0.40)' : '1px solid rgba(244,63,94,0.35)')
                          : (isLight ? '1px solid rgba(184,207,179,0.40)' : '1px solid rgba(71,85,105,0.45)'),
                        color: isLight ? '#2d3a2e' : '#cbd5e1',
                      }}>
                        <div className="font-semibold">{n.message}</div>
                        <div className="text-[10px] mt-1" style={{ color: isLight ? '#7a8f7b' : '#64748b' }}>
                          {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Account */}
        {user ? (
          <div className="flex items-center gap-2.5 pl-2" style={{ borderLeft: isLight ? '1px solid rgba(184,207,179,0.45)' : '1px solid rgba(71,85,105,0.55)' }}>
            <div className="w-9 h-9 rounded-xl p-0.5 shadow-md" style={{
              background: isLight ? 'linear-gradient(135deg, #B8CFB3, #84A282)' : 'linear-gradient(135deg, #06b6d4, #3b82f6)',
            }}>
              <div className="w-full h-full rounded-[10px] flex items-center justify-center font-bold text-sm" style={{
                background: isLight ? '#FEFAF3' : '#0f172a',
                color: isLight ? '#84A282' : '#67e8f9',
              }}>
                {user.name?.charAt(0) || 'N'}
              </div>
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-xs font-bold" style={{ color: isLight ? '#1e2e1f' : '#f1f5f9' }}>{user.name}</div>
              <div className="text-[10px] uppercase tracking-wider font-extrabold" style={{ color: isLight ? '#84A282' : '#67e8f9' }}>{user.role}</div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg transition-colors ml-1"
              style={{ color: isLight ? '#7a8f7b' : '#94a3b8' }}
              title="Logout"
              onMouseEnter={e => { e.currentTarget.style.color = isLight ? '#b05068' : '#fb7185'; e.currentTarget.style.background = isLight ? 'rgba(246,226,233,0.50)' : 'rgba(244,63,94,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = isLight ? '#7a8f7b' : '#94a3b8'; e.currentTarget.style.background = 'transparent'; }}
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => { setAuthMode('login'); setShowAuthModal(true); }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-extrabold text-xs shadow-lg transition-all hover:scale-105"
            style={{
              background: isLight ? 'linear-gradient(135deg, #84A282, #B8CFB3)' : 'linear-gradient(135deg, #06b6d4, #3b82f6)',
              color: '#ffffff',
              boxShadow: isLight ? '0 4px 16px rgba(132,162,130,0.30)' : '0 4px 16px rgba(6,182,212,0.25)',
            }}
          >
            <User className="w-4 h-4" />
            <span>Sign In</span>
          </button>
        )}
      </div>
    </header>
  );
};
