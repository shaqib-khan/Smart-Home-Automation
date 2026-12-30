import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard, Box, Cpu, Home, Shield,
  Sliders, Clock, Zap, Mic, FileText, Settings, X, ChevronRight, Menu, PanelLeftClose
} from 'lucide-react';
import { P } from '../utils/palette';

export const Sidebar = ({ mobileMenuOpen, setMobileMenuOpen, sidebarCollapsed, setSidebarCollapsed }) => {
  const { activeTab, setActiveTab, theme, user, setIsAdminPortal } = useApp();
  const isLight = theme === 'light';

  const navGroups = [
    {
      title: 'Overview',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, color: '#0071E3' },
        { id: 'floorplan', label: '3D Floor Plan', icon: Box, badge: '3D', color: '#5E5CE6' },
      ],
    },
    {
      title: 'Home Control',
      items: [
        { id: 'devices', label: 'Smart Devices', icon: Cpu, color: '#FF9500' },
        { id: 'rooms', label: 'Room Management', icon: Home, color: '#30B0C7' },
        { id: 'security', label: 'Security System', icon: Shield, color: '#34C759' },
      ],
    },
    {
      title: 'Intelligence',
      items: [
        { id: 'automation', label: 'Automation Rules', icon: Sliders, color: '#AF52DE' },
        { id: 'schedules', label: 'Scheduling', icon: Clock, color: '#FF3B30' },
        { id: 'energy', label: 'Energy Analytics', icon: Zap, color: '#FF9F0A' },
        { id: 'voice', label: 'Voice Assistant', icon: Mic, badge: 'AI', color: '#FF2D55' },
      ],
    },
    {
      title: 'System',
      items: [
        { id: 'reports', label: 'Activity Reports', icon: FileText, color: '#8E8E93' },
        ...(user?.role === 'admin'
          ? [{ id: 'admin', label: 'Admin Console', icon: Settings, badge: 'PRO', color: '#1D1D1F' }]
          : []),
      ],
    },
  ];

  const handleTabClick = (id) => {
    if (id === 'admin') {
      setIsAdminPortal(true);
    } else {
      setIsAdminPortal(false);
      setActiveTab(id);
    }
    if (setMobileMenuOpen) setMobileMenuOpen(false);
  };

  const sidebarStyles = {
    background: isLight ? 'rgba(255, 255, 255, 0.78)' : 'rgba(28, 28, 30, 0.80)',
    border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
    boxShadow: isLight ? '0 8px 32px rgba(0, 0, 0, 0.05)' : '0 12px 36px rgba(0, 0, 0, 0.50)',
    borderRadius: '20px',
    backdropFilter: 'saturate(180%) blur(24px)',
    WebkitBackdropFilter: 'saturate(180%) blur(24px)',
  };

  const sidebarContent = (isMobileDrawer = false) => (
    <div
      style={sidebarStyles}
      className={`p-3 flex flex-col gap-2.5 transition-all duration-300 ${
        isMobileDrawer ? 'h-full overflow-y-auto' : 'w-64 sticky top-20'
      }`}
    >
      {/* Apple Profile / Home Header */}
      <div className="p-2.5 rounded-2xl flex items-center justify-between transition-colors" style={{
        background: isLight ? 'rgba(0, 0, 0, 0.03)' : 'rgba(255, 255, 255, 0.05)',
      }}>
        <div className="flex items-center gap-2.5 min-w-0">
          <img src="/alexus-logo.jpg" alt="Nexus Logo" className="w-9 h-9 rounded-xl object-cover shadow-sm flex-shrink-0"
            style={{ border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}` }} />
          <div className="min-w-0">
            <div className="text-xs font-semibold tracking-tight truncate"
              style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>NEXUS Home</div>
            <div className="text-[10px] truncate"
              style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>
              {user ? `${user.name} · ${user.role}` : 'Smart Automation'}
            </div>
          </div>
        </div>
        {isMobileDrawer ? (
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-1.5 rounded-full transition-colors flex-shrink-0"
            style={{
              background: isLight ? '#E8E8ED' : P.darkElevated,
              color: isLight ? P.textSecondary : P.darkTextPrimary,
            }}
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => setSidebarCollapsed && setSidebarCollapsed(true)}
            className="hidden lg:flex p-1.5 rounded-full transition-all flex-shrink-0 hover:opacity-80 active:scale-90"
            style={{
              background: isLight ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.08)',
              color: isLight ? P.textMuted : P.darkTextMuted,
            }}
            title="Hide Sidebar"
            aria-label="Hide Sidebar"
          >
            <PanelLeftClose className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Compact Grouped macOS / iPadOS Navigation */}
      <nav className="space-y-2.5">
        {navGroups.map((group) => (
          <div key={group.title}>
            <div className="px-2 pb-0.5 text-[10px] font-semibold uppercase tracking-wider"
              style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>
              {group.title}
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 active:scale-[0.98]"
                    style={{
                      background: isActive
                        ? (isLight ? P.olive : P.oliveLight)
                        : 'transparent',
                      color: isActive
                        ? '#FFFFFF'
                        : (isLight ? P.textPrimary : P.darkTextPrimary),
                      boxShadow: isActive ? '0 2px 8px rgba(0, 113, 227, 0.22)' : 'none',
                    }}
                    onMouseEnter={e => {
                      if (!isActive) {
                        e.currentTarget.style.background = isLight ? 'rgba(0, 0, 0, 0.04)' : 'rgba(255, 255, 255, 0.07)';
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isActive) {
                        e.currentTarget.style.background = 'transparent';
                      }
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-6 h-6 rounded-[7px] flex items-center justify-center flex-shrink-0 shadow-sm"
                        style={{
                          background: isActive ? 'rgba(255, 255, 255, 0.22)' : item.color,
                          color: '#FFFFFF',
                        }}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="truncate">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {item.badge && (
                        <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full" style={{
                          background: isActive
                            ? 'rgba(255, 255, 255, 0.22)'
                            : (isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.10)'),
                          color: isActive ? '#FFFFFF' : (isLight ? P.textMuted : P.darkTextMuted),
                        }}>
                          {item.badge}
                        </span>
                      )}
                      {isActive && <ChevronRight className="w-3 h-3 opacity-80" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Compact System Mesh Status */}
      <div className="p-2.5 rounded-xl text-xs transition-colors" style={{
        background: isLight ? 'rgba(0, 0, 0, 0.03)' : 'rgba(255, 255, 255, 0.05)',
      }}>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-medium" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>System Mesh</span>
          <span className="font-semibold text-[10px] flex items-center gap-1 tabular-nums" style={{ color: isLight ? P.sageDark : '#30D158' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            99.9% Online
          </span>
        </div>
        <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: isLight ? '#E5E5EA' : P.darkElevated }}>
          <div className="h-full w-[99%] rounded-full" style={{
            background: isLight ? P.sage : '#30D158',
          }} />
        </div>
      </div>
    </div>
  );

  const mobileTabs = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'devices', label: 'Devices', icon: Cpu },
    { id: 'rooms', label: 'Rooms', icon: Home },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  return (
    <>
      {/* Desktop Sidebar — Compact height with smooth iOS hide/show animation */}
      <aside
        aria-hidden={sidebarCollapsed}
        className={`hidden lg:block flex-shrink-0 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          sidebarCollapsed
            ? 'w-0 opacity-0 -translate-x-6 overflow-hidden pointer-events-none -mr-6'
            : 'w-64 opacity-100 translate-x-0'
        }`}
      >
        {sidebarContent(false)}
      </aside>

      {/* Mobile Slide-Over Drawer with smooth fade & slide animation */}
      <div
        className={`fixed inset-0 z-50 lg:hidden flex transition-opacity duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 backdrop-blur-md transition-opacity duration-300"
          style={{ background: isLight ? 'rgba(0, 0, 0, 0.30)' : 'rgba(0, 0, 0, 0.70)' }}
        />
        <div
          className={`relative w-72 max-w-[85vw] h-full p-3 flex flex-col z-10 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {sidebarContent(true)}
        </div>
      </div>

      {/* Mobile iOS Bottom Tab Bar */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 px-2 py-2 flex items-center justify-around border-t"
        style={{
          background: isLight ? 'rgba(255, 255, 255, 0.88)' : 'rgba(22, 22, 23, 0.90)',
          borderColor: isLight ? P.borderLightSubtle : P.darkBorder,
          backdropFilter: 'saturate(180%) blur(20px)',
          WebkitBackdropFilter: 'saturate(180%) blur(20px)',
        }}
        aria-label="Mobile navigation"
      >
        {mobileTabs.map((tab) => {
          const TabIcon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all active:scale-90"
              style={{
                color: isActive ? (isLight ? P.olive : P.oliveLight) : (isLight ? P.textMuted : P.darkTextMuted),
              }}
            >
              <TabIcon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          );
        })}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all active:scale-90"
          style={{
            color: mobileMenuOpen ? (isLight ? P.olive : P.oliveLight) : (isLight ? P.textMuted : P.darkTextMuted),
          }}
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px] font-medium">More</span>
        </button>
      </nav>
    </>
  );
};
