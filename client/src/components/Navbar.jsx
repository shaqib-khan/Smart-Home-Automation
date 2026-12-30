import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Sun, Moon, Bell, ShieldCheck, User, LogOut,
  CloudSun, ShieldAlert, MapPin, Sparkles, Trash2, Menu, X, Zap, Lock, Settings, PanelLeftOpen, PanelLeftClose
} from 'lucide-react';
import { P } from '../utils/palette';

export const Navbar = ({ mobileMenuOpen, setMobileMenuOpen, sidebarCollapsed, setSidebarCollapsed }) => {
  const {
    theme, setTheme, user, handleLogout,
    setShowAuthModal, setAuthMode, notifications, clearNotifications, security,
    devices, toggleDevice, setActiveTab, setIsAdminPortal
  } = useApp();

  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);
  const [islandExpanded, setIslandExpanded] = useState(false);

  const activeDevices = devices.filter(d => d.state);
  const activeWatts = devices.reduce((sum, d) => sum + (d.state ? (d.powerWatts || 0) : 0), 0);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;
  const isLight = theme === 'light';

  return (
    <header style={{
      background: isLight ? 'rgba(255, 255, 255, 0.78)' : 'rgba(22, 22, 23, 0.80)',
      borderBottom: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
      backdropFilter: 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: 'saturate(180%) blur(20px)',
    }} className="sticky top-0 z-40 w-full px-3 sm:px-8 py-3 mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-3 transition-colors duration-300">

      {/* Brand & Sidebar Toggle */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-full transition-all active:scale-95"
          style={{
            background: isLight ? '#F5F5F7' : P.darkCard,
            border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
            color: isLight ? P.textPrimary : P.darkTextPrimary,
          }}
          title="Toggle Navigation Menu"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {setSidebarCollapsed && (
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden lg:flex p-2 rounded-full transition-all active:scale-95 hover:opacity-80"
            style={{
              background: isLight ? '#F5F5F7' : P.darkCard,
              border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
              color: isLight ? P.textPrimary : P.darkTextPrimary,
            }}
            title={sidebarCollapsed ? 'Show Sidebar' : 'Hide Sidebar'}
            aria-label={sidebarCollapsed ? 'Show Sidebar' : 'Hide Sidebar'}
          >
            {sidebarCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        )}

        <div className="flex items-center gap-3">
          <div className="relative flex-shrink-0">
            <img src="/alexus-logo.jpg" alt="Nexus Logo" className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover shadow-sm"
              style={{ border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}` }} />
          </div>
          <div>
            <h1 className="hud-title text-lg sm:text-xl font-semibold tracking-tight flex items-center gap-2"
              style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
              <span>NEXUS</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-sans font-medium"
                style={{
                  background: isLight ? 'rgba(0, 113, 227, 0.10)' : 'rgba(10, 132, 255, 0.18)',
                  color: isLight ? P.olive : P.oliveLight,
                }}>v2.4</span>
            </h1>
            <p className="text-[11px] font-normal hidden xs:block"
              style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>
              Smart Home Automation
            </p>
          </div>
        </div>
      </div>

      {/* iPhone Dynamic Island Live Activity */}
      <div className="relative hidden lg:flex items-center">
        <button
          onClick={() => setIslandExpanded(!islandExpanded)}
          className="flex items-center gap-3 px-4 py-1.5 rounded-full text-[11px] font-medium transition-all duration-300 active:scale-95"
          style={{
            background: '#000000',
            color: '#FFFFFF',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            boxShadow: islandExpanded
              ? '0 8px 28px rgba(0, 113, 227, 0.28)'
              : '0 4px 14px rgba(0, 0, 0, 0.18)',
          }}
          title="Dynamic Island — Quick iPhone Controls"
        >
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: security.motionDetected ? '#FF3B30' : '#34C759' }} />
          <span className="tabular-nums font-semibold">{activeDevices.length} ON</span>
          <span className="text-white/40">•</span>
          <span className="tabular-nums text-white/80">{activeWatts} W</span>
          <span className="text-white/40">•</span>
          <span className="text-[#64D2FF]">{security.doorLocked ? 'Locked' : 'Open'}</span>
        </button>

        {islandExpanded && (
          <div
            className="absolute top-full left-1/2 -translate-x-1/2 mt-2.5 w-72 rounded-[26px] p-4 z-50 ios-spring-in"
            style={{
              background: 'rgba(18, 18, 20, 0.94)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              boxShadow: '0 20px 48px rgba(0, 0, 0, 0.55)',
              backdropFilter: 'saturate(180%) blur(24px)',
              WebkitBackdropFilter: 'saturate(180%) blur(24px)',
              color: '#FFFFFF',
            }}
          >
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Zap className="w-3.5 h-3.5 text-[#30D158]" />
                <span>Live Activity</span>
              </div>
              <span className="text-[10px] text-white/60 tabular-nums">{activeDevices.length}/{devices.length} active</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  activeDevices.forEach(d => toggleDevice(d._id));
                  setIslandExpanded(false);
                }}
                className="p-2.5 rounded-2xl text-left text-[11px] font-medium bg-white/10 hover:bg-white/15 transition-all active:scale-95"
              >
                <div className="font-semibold text-[#FF9F0A]">All Standby</div>
                <div className="text-[10px] text-white/60">Turn off {activeDevices.length}</div>
              </button>
              <button
                onClick={() => {
                  setIsAdminPortal(false);
                  setActiveTab('security');
                  setIslandExpanded(false);
                }}
                className="p-2.5 rounded-2xl text-left text-[11px] font-medium bg-white/10 hover:bg-white/15 transition-all active:scale-95"
              >
                <div className="font-semibold text-[#30D158] flex items-center gap-1"><Lock className="w-3 h-3" />Security</div>
                <div className="text-[10px] text-white/60">{security.doorLocked ? 'Armed' : 'Unlocked'}</div>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Weather & Clock Pill */}
      <div className="hidden md:flex items-center gap-5 px-5 py-2 rounded-full transition-colors"
        style={{
          background: isLight ? '#F5F5F7' : P.darkCard,
          border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
        }}>
        <div className="flex items-center gap-2.5 pr-5" style={{
          borderRight: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`
        }}>
          <CloudSun className="w-4 h-4" style={{ color: isLight ? P.amber : '#FF9F0A' }} />
          <div>
            <div className="text-xs font-semibold flex items-center gap-1.5 tabular-nums" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
              <span>32°C</span>
              <span className="font-normal" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>Sunny</span>
            </div>
            <div className="text-[10px] font-medium flex items-center gap-1" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>
              <MapPin className="w-3 h-3" style={{ color: P.olive }} />
              <span>Lucknow, India</span>
            </div>
          </div>
        </div>
        <div className="text-right tabular-nums">
          <div className="text-xs font-semibold tracking-tight" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
            {currentTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}
          </div>
          <div className="text-[10px]" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>
            {currentTime.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })} IST
          </div>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2.5">
        {/* Security Badge */}
        <div className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition-all ${
          security.motionDetected ? 'animate-pulse' : ''
        }`} style={{
          background: security.motionDetected || security.alarmActive
            ? (isLight ? 'rgba(255, 59, 48, 0.10)' : 'rgba(255, 69, 58, 0.20)')
            : (isLight ? 'rgba(52, 199, 89, 0.12)' : 'rgba(48, 209, 88, 0.18)'),
          color: security.motionDetected || security.alarmActive
            ? (isLight ? P.roseDark : '#FF453A')
            : (isLight ? P.sageDark : '#30D158'),
        }}>
          {security.motionDetected
            ? <ShieldAlert className="w-3.5 h-3.5" />
            : <ShieldCheck className="w-3.5 h-3.5" />}
          <span>{security.motionDetected ? 'Alert' : security.doorLocked ? 'Secure' : 'Unlocked'}</span>
        </div>

        {/* Admin Portal Quick Switcher (Admin Role Only) */}
        {user?.role === 'admin' && (
          <button
            onClick={() => setIsAdminPortal(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition-all active:scale-95"
            style={{
              background: isLight ? 'rgba(0, 113, 227, 0.10)' : 'rgba(10, 132, 255, 0.18)',
              color: isLight ? P.olive : P.oliveLight,
            }}
            title="Open Separate Admin Console"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Admin</span>
          </button>
        )}

        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-full transition-all hover:opacity-80"
          style={{
            background: isLight ? '#F5F5F7' : P.darkCard,
            border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
          }}
          title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        >
          {isLight
            ? <Moon className="w-4 h-4" style={{ color: P.textPrimary }} />
            : <Sun className="w-4 h-4" style={{ color: '#FF9F0A' }} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-full transition-all relative hover:opacity-80"
            style={{
              background: isLight ? '#F5F5F7' : P.darkCard,
              border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
              color: isLight ? P.textPrimary : P.darkTextPrimary,
            }}
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 font-semibold text-[9px] rounded-full flex items-center justify-center"
                style={{
                  background: P.rose,
                  color: '#FFFFFF',
                }}>
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <>
              <div className="sm:hidden fixed inset-0 backdrop-blur-md z-40" style={{
                background: isLight ? 'rgba(0, 0, 0, 0.25)' : 'rgba(0, 0, 0, 0.65)'
              }} onClick={() => setShowNotifications(false)} />

              <div className="fixed inset-x-4 top-20 sm:absolute sm:top-full sm:right-0 sm:inset-x-auto sm:mt-3 sm:w-96 rounded-2xl p-4 sm:p-5 z-50 border shadow-2xl max-h-[75vh] overflow-hidden flex flex-col"
                style={{
                  background: isLight ? 'rgba(255, 255, 255, 0.92)' : 'rgba(29, 29, 31, 0.92)',
                  border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
                  backdropFilter: 'saturate(180%) blur(20px)',
                  WebkitBackdropFilter: 'saturate(180%) blur(20px)',
                }}>
                <div className="flex items-center justify-between pb-3 mb-3" style={{
                  borderBottom: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`
                }}>
                  <h4 className="text-xs font-semibold flex items-center gap-2" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
                    <Sparkles className="w-3.5 h-3.5" style={{ color: P.olive }} /> Activity Stream
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px]" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>{notifications.length} recent</span>
                    {notifications.length > 0 && (
                      <button onClick={(e) => { e.stopPropagation(); clearNotifications(); setShowNotifications(false); }}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-medium transition-all"
                        style={{
                          background: isLight ? 'rgba(255, 59, 48, 0.10)' : 'rgba(255, 69, 58, 0.20)',
                          color: isLight ? P.roseDark : '#FF453A',
                        }}>
                        <Trash2 className="w-3 h-3" /> Clear
                      </button>
                    )}
                    <button onClick={() => setShowNotifications(false)} className="sm:hidden p-1 rounded-full" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto space-y-2 pr-1 max-h-72">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-center py-4" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>No recent notifications</p>
                  ) : (
                    notifications.map((n, i) => (
                      <div key={n._id || i} className="p-3 rounded-xl text-xs border" style={{
                        background: n.type === 'SECURITY'
                          ? (isLight ? 'rgba(255, 59, 48, 0.08)' : 'rgba(255, 69, 58, 0.16)')
                          : (isLight ? '#F5F5F7' : P.darkElevated),
                        border: n.type === 'SECURITY'
                          ? (isLight ? '1px solid rgba(255, 59, 48, 0.25)' : '1px solid rgba(255, 69, 58, 0.35)')
                          : (isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`),
                        color: isLight ? P.textPrimary : P.darkTextPrimary,
                      }}>
                        <div className="font-medium">{n.message}</div>
                        <div className="text-[10px] mt-1" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>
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
          <div className="flex items-center gap-2.5 pl-2.5" style={{
            borderLeft: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`
          }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center font-semibold text-xs" style={{
              background: isLight ? '#0071E3' : '#0A84FF',
              color: '#FFFFFF',
            }}>
              {user.name?.charAt(0) || 'N'}
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-xs font-semibold" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>{user.name}</div>
              <div className="text-[10px] capitalize" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>{user.role}</div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-full transition-colors ml-1"
              style={{ color: isLight ? P.textMuted : P.darkTextMuted }}
              title="Logout"
              onMouseEnter={e => {
                e.currentTarget.style.color = P.rose;
                e.currentTarget.style.background = isLight ? 'rgba(255, 59, 48, 0.10)' : 'rgba(255, 69, 58, 0.18)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = isLight ? P.textMuted : P.darkTextMuted;
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => { setAuthMode('login'); setShowAuthModal(true); }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full font-medium text-xs transition-all hover:opacity-90"
            style={{
              background: isLight ? P.olive : P.oliveLight,
              color: '#FFFFFF',
            }}
          >
            <User className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>
        )}
      </div>
    </header>
  );
};
