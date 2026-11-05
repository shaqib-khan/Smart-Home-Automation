import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard, Box, Cpu, Home, Shield,
  Sliders, Clock, Zap, Mic, FileText, Settings, X, Leaf
} from 'lucide-react';

export const Sidebar = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  const { activeTab, setActiveTab, theme } = useApp();
  const isLight = theme === 'light';

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'floorplan', label: '3D Floor Plan', icon: Box, badge: '3D' },
    { id: 'devices', label: 'Smart Devices', icon: Cpu },
    { id: 'rooms', label: 'Room Management', icon: Home },
    { id: 'security', label: 'Security System', icon: Shield },
    { id: 'automation', label: 'Automation Rules', icon: Sliders },
    { id: 'schedules', label: 'Scheduling', icon: Clock },
    { id: 'energy', label: 'Energy Analytics', icon: Zap },
    { id: 'voice', label: 'Voice Assistant', icon: Mic, badge: 'AI' },
    { id: 'reports', label: 'Activity Reports', icon: FileText },
    { id: 'admin', label: 'Admin Portal', icon: Settings },
  ];

  const handleTabClick = (id) => {
    setActiveTab(id);
    if (setMobileMenuOpen) setMobileMenuOpen(false);
  };

  const sidebarStyles = {
    background: isLight ? 'rgba(254,250,243,0.97)' : 'rgba(15,23,42,0.90)',
    border: isLight ? '1px solid rgba(184,207,179,0.50)' : '1px solid rgba(56,189,248,0.15)',
    boxShadow: isLight ? '0 4px 24px rgba(45,58,46,0.07)' : '0 8px 32px rgba(0,0,0,0.40)',
    borderRadius: '20px',
    backdropFilter: 'blur(12px)',
  };

  const activeItemStyles = {
    background: isLight
      ? 'linear-gradient(135deg, #84A282, #9dbf9b)'
      : 'linear-gradient(135deg, rgba(37,99,235,0.85), rgba(6,182,212,0.85))',
    color: '#ffffff',
    boxShadow: isLight
      ? '0 4px 14px rgba(132,162,130,0.30)'
      : '0 4px 14px rgba(59,130,246,0.25)',
    border: isLight ? '1px solid rgba(132,162,130,0.40)' : '1px solid rgba(56,189,248,0.35)',
  };

  const inactiveItemStyles = {
    color: isLight ? '#5a6b5b' : '#94a3b8',
    background: 'transparent',
    border: '1px solid transparent',
  };

  const sidebarContent = (
    <div style={sidebarStyles} className="p-4 flex flex-col gap-1 sticky top-28">
      {/* Logo Banner */}
      <div className="p-3 mb-3 rounded-2xl flex items-center justify-between" style={{
        background: isLight ? 'rgba(184,207,179,0.20)' : 'rgba(15,23,42,0.90)',
        border: isLight ? '1px solid rgba(132,162,130,0.35)' : '1px solid rgba(56,189,248,0.25)',
      }}>
        <div className="flex items-center gap-3">
          <img src="/alexus-logo.jpg" alt="Nexus Logo" className="w-11 h-11 rounded-xl object-cover shadow-md"
            style={{ border: isLight ? '2px solid rgba(132,162,130,0.50)' : '2px solid rgba(6,182,212,0.40)' }} />
          <div>
            <div className="hud-title text-sm font-black tracking-wider"
              style={{ color: isLight ? '#2d3a2e' : '#f1f5f9' }}>NEXUS</div>
            <div className="text-[9px] font-bold uppercase tracking-tight"
              style={{ color: isLight ? '#84A282' : '#67e8f9' }}>AI Home Automation</div>
          </div>
        </div>
        {mobileMenuOpen && (
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-2 rounded-xl transition-colors"
            style={{
              background: isLight ? 'rgba(184,207,179,0.20)' : 'rgba(30,41,59,0.80)',
              border: isLight ? '1px solid rgba(132,162,130,0.35)' : '1px solid rgba(71,85,105,0.55)',
              color: isLight ? '#5a6b5b' : '#94a3b8',
            }}
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider hud-title"
        style={{ color: isLight ? '#84A282' : '#94a3b8' }}>
        Control Center
      </div>

      <nav className="space-y-1 overflow-y-auto max-h-[calc(100vh-280px)] lg:max-h-none pr-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200"
              style={isActive ? activeItemStyles : inactiveItemStyles}
              onMouseEnter={e => {
                if (!isActive) {
                  e.currentTarget.style.background = isLight ? 'rgba(184,207,179,0.20)' : 'rgba(30,41,59,0.70)';
                  e.currentTarget.style.color = isLight ? '#2d3a2e' : '#f1f5f9';
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = isLight ? '#5a6b5b' : '#94a3b8';
                }
              }}
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4" style={{ color: isActive ? '#ffffff' : (isLight ? '#84A282' : '#67e8f9') }} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded" style={{
                  background: isActive
                    ? 'rgba(255,255,255,0.22)'
                    : (isLight ? 'rgba(246,226,233,0.60)' : 'rgba(6,182,212,0.15)'),
                  color: isActive ? '#fff' : (isLight ? '#84A282' : '#67e8f9'),
                  border: isActive ? 'none' : (isLight ? '1px solid rgba(246,226,233,0.80)' : '1px solid rgba(6,182,212,0.25)'),
                }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* System Mesh Status */}
      <div className="mt-4 p-3 rounded-xl text-xs" style={{
        background: isLight ? 'rgba(184,207,179,0.15)' : 'rgba(15,23,42,0.60)',
        border: isLight ? '1px solid rgba(132,162,130,0.30)' : '1px solid rgba(71,85,105,0.50)',
      }}>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] uppercase font-bold" style={{ color: isLight ? '#7a8f7b' : '#64748b' }}>System Mesh</span>
          <span className="font-bold text-[10px]" style={{ color: isLight ? '#6a8a68' : '#34d399' }}>99.9% Online</span>
        </div>
        <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: isLight ? '#d8e8d5' : '#1e293b' }}>
          <div className="h-full w-[99%] rounded-full" style={{
            background: isLight ? 'linear-gradient(90deg, #84A282, #B8CFB3)' : 'linear-gradient(90deg, #06b6d4, #34d399)',
          }} />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0 mb-6 lg:mb-0">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 backdrop-blur-sm transition-opacity"
            style={{ background: 'rgba(30,46,31,0.45)' }}
          />
          <div className="relative w-80 max-w-[85vw] h-full p-4 flex flex-col z-10 overflow-y-auto" style={{ animationName: 'slideInLeft', animationDuration: '0.3s' }}>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
