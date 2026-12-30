import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Cpu, Search, Lightbulb, Fan, Wind, Tv, DoorClosed, ShieldCheck, Zap, SlidersHorizontal } from 'lucide-react';
import { P, panel, subPanel, accentStyle, headerStyle, mutedStyle, badge } from '../../utils/palette';

const CATEGORIES = ['All', 'Lighting', 'Climate', 'Appliance', 'Utility', 'Security', 'Entertainment'];

const getDeviceIcon = (device) => {
  if (device.name.includes('Fan')) return Fan;
  if (device.name.includes('AC') || device.name.includes('Air')) return Wind;
  if (device.name.includes('TV')) return Tv;
  if (device.name.includes('Door') || device.name.includes('Garage')) return DoorClosed;
  if (device.name.includes('Lock') || device.category === 'Security') return ShieldCheck;
  return Lightbulb;
};

export const DeviceGrid = () => {
  const { devices, toggleDevice, updateDevice, theme } = useApp();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const isLight = theme === 'light';

  const filtered = devices.filter(d => {
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()) && !d.room.toLowerCase().includes(search.toLowerCase())) return false;
    if (activeCategory !== 'All' && d.category !== activeCategory) return false;
    return true;
  });

  const activeCount = filtered.filter(d => d.state).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl flex flex-wrap items-center justify-between gap-4 transition-colors" style={panel(isLight)}>
        <div>
          <h2 className="text-xl font-bold flex items-center gap-3" style={headerStyle(isLight)}>
            <Cpu className="w-6 h-6" style={accentStyle(isLight)} />
            Smart Device Management
          </h2>
          <p className="text-xs mt-1" style={mutedStyle(isLight)}>
            {filtered.length} devices found • {activeCount} active • Real-time Socket.IO sync
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl transition-colors" style={{
          background: isLight ? '#FFFFFF' : P.darkSidebar,
          border: isLight ? '1px solid #D2D2D7' : `1px solid ${P.darkBorder}`,
        }}>
          <Search className="w-4 h-4" style={mutedStyle(isLight)} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search devices or rooms..."
            className="bg-transparent text-xs font-medium w-40 focus:outline-none"
            style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="px-4 py-2 rounded-xl text-xs font-bold transition-all"
            style={activeCategory === cat ? {
              background: P.olive,
              color: '#FFFFFF',
              boxShadow: '0 3px 10px rgba(0, 113, 227, 0.35)',
            } : {
              background: isLight ? 'rgba(0, 0, 0, 0.20)' : P.darkElevated,
              color: isLight ? P.textSecondary : P.darkTextSecondary,
              border: isLight ? '1px solid rgba(0, 113, 227, 0.30)' : `1px solid ${P.darkBorder}`,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Device Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map(device => {
          const Icon = getDeviceIcon(device);
          return (
            <div
              key={device._id}
              className="p-5 rounded-2xl border transition-all duration-300 space-y-4"
              style={{
                background: device.state
                  ? (isLight ? 'rgba(0, 0, 0, 0.22)' : P.darkElevated)
                  : (isLight ? 'rgba(255, 255, 255, 0.90)' : P.darkCard),
                border: device.state
                  ? (isLight ? '1px solid rgba(0, 113, 227, 0.55)' : '1px solid rgba(0, 113, 227, 0.45)')
                  : (isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`),
                boxShadow: device.state
                  ? (isLight ? '0 4px 16px rgba(0, 113, 227, 0.15)' : '0 4px 16px rgba(0, 0, 0, 0.30)')
                  : (isLight ? '0 2px 8px rgba(45, 58, 46, 0.04)' : 'none'),
              }}
            >
              {/* Top: Icon + Toggle */}
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl border transition-all" style={{
                  background: device.state
                    ? (isLight ? 'rgba(0, 113, 227, 0.22)' : 'rgba(0, 113, 227, 0.25)')
                    : (isLight ? 'rgba(0, 0, 0, 0.14)' : 'rgba(48, 70, 56, 0.40)'),
                  border: device.state
                    ? (isLight ? '1px solid rgba(0, 113, 227, 0.45)' : '1px solid rgba(0, 113, 227, 0.45)')
                    : (isLight ? '1px solid rgba(0, 0, 0, 0.30)' : `1px solid ${P.darkBorder}`),
                  color: device.state ? (isLight ? P.oliveDark : P.sage) : (isLight ? P.textMuted : P.darkTextMuted),
                }}>
                  <Icon className="w-6 h-6" />
                </div>
                <label className="switch">
                  <input type="checkbox" checked={device.state} onChange={() => toggleDevice(device._id)} />
                  <span className="slider" />
                </label>
              </div>

              {/* Name & Room */}
              <div>
                <h3 className="text-sm font-extrabold" style={headerStyle(isLight)}>{device.name}</h3>
                <p className="text-xs mt-0.5 font-medium" style={mutedStyle(isLight)}>{device.room}</p>
              </div>

              {/* Status Badges */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-lg" style={badge(device.state ? 'success' : 'info', isLight)}>
                  {device.state ? '● Active' : '○ Standby'}
                </span>
                <span className="text-[11px] font-bold" style={{ color: isLight ? P.amberDark : '#E2B772' }}>
                  <Zap className="w-3 h-3 inline mr-0.5" />{device.powerWatts}W
                </span>
              </div>

              {/* Brightness Slider for Lighting */}
              {device.category === 'Lighting' && device.state && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-bold" style={mutedStyle(isLight)}>
                    <span className="flex items-center gap-1"><SlidersHorizontal className="w-3 h-3" />Brightness</span>
                    <span>{device.brightness || 80}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={device.brightness || 80}
                    onChange={(e) => updateDevice(device._id, { brightness: parseInt(e.target.value) })}
                    className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                    style={{ accentColor: P.olive }}
                  />
                </div>
              )}

              {/* Fan Speed for fans */}
              {device.name.includes('Fan') && device.state && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-bold" style={mutedStyle(isLight)}>
                    <span className="flex items-center gap-1"><Wind className="w-3 h-3" />Fan Speed</span>
                    <span>{device.fanSpeed || 3}/5</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={device.fanSpeed || 3}
                    onChange={(e) => updateDevice(device._id, { fanSpeed: parseInt(e.target.value) })}
                    className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                    style={{ accentColor: P.olive }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filtered.length === 0 && (
        <div className="p-12 rounded-2xl text-center" style={subPanel(isLight)}>
          <Cpu className="w-12 h-12 mx-auto mb-3" style={mutedStyle(isLight)} />
          <p className="text-sm font-bold" style={headerStyle(isLight)}>No Devices Found</p>
          <p className="text-xs mt-1" style={mutedStyle(isLight)}>Try adjusting the search or category filter.</p>
        </div>
      )}
    </div>
  );
};
