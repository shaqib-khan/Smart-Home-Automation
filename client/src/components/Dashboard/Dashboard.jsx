import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Zap, Cpu, ShieldCheck, Lightbulb,
  Wind, Fan, Lock, AlertTriangle, ArrowUpRight, Activity,
  MapPin, CloudSun, ShieldAlert, X, Power, Home, Leaf,
  TrendingUp, Thermometer, Droplets, Bell, CheckCircle2,
  Sunrise, Film, Moon
} from 'lucide-react';
import { P, panel, subPanel, headerStyle, mutedStyle, accentStyle, modalOverlay, badge } from '../../utils/palette';

const StatCard = ({ icon: Icon, iconColor, iconBg, title, value, subtitle, badgeText, badgeColor, badgeBg, onClick, isLight }) => (
  <div
    onClick={onClick}
    className={`p-5 rounded-[20px] border transition-all duration-300 group ${onClick ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-lg' : ''}`}
    style={{
      background: isLight ? '#FFFFFF' : P.darkCard,
      border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
      boxShadow: isLight ? '0 4px 20px rgba(0, 0, 0, 0.04)' : '0 4px 24px rgba(0, 0, 0, 0.40)',
    }}
    onMouseEnter={e => onClick && (e.currentTarget.style.borderColor = isLight ? P.olive : P.oliveLight)}
    onMouseLeave={e => onClick && (e.currentTarget.style.borderColor = isLight ? P.borderLightSubtle : P.darkBorder)}
  >
    <div className="flex items-center justify-between mb-4">
      <div className="p-2.5 rounded-2xl transition-transform group-hover:scale-105" style={{ background: iconBg }}>
        <Icon className="w-5 h-5" style={{ color: iconColor }} />
      </div>
      {badgeText && (
        <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full" style={{ background: badgeBg, color: badgeColor }}>
          {badgeText}
        </span>
      )}
    </div>
    <div className="text-3xl font-semibold tracking-tight tabular-nums" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>{value}</div>
    <div className="text-xs mt-1 font-medium" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>{title}</div>
    {subtitle && <div className="text-[11px] mt-3 font-medium flex items-center gap-1.5" style={{ color: isLight ? P.olive : P.oliveLight }}>{subtitle}</div>}
  </div>
);

export const Dashboard = () => {
  const { user, devices, rooms, security, toggleDevice, energyData, setActiveTab, addToast, theme } = useApp();
  const [showTelemetryModal, setShowTelemetryModal] = useState(false);
  const [deviceFilter, setDeviceFilter] = useState('all');
  const isLight = theme === 'light';

  const totalDevices = devices.length;
  const activeDevices = devices.filter(d => d.state);
  const activeDevicesCount = activeDevices.length;
  const activeWatts = devices.reduce((sum, d) => sum + (d.state ? (d.powerWatts || 0) : 0), 0);

  const handleTurnOffAll = () => activeDevices.forEach(d => toggleDevice(d._id));

  // Automation scenes (Apple SF-style icons)
  const scenes = [
    { id: 'goodmorning', label: 'Good Morning', icon: Sunrise, desc: 'Lights on, fan low', iconBg: '#FF9500' },
    { id: 'movie', label: 'Movie Night', icon: Film, desc: 'Dim lights, TV on', iconBg: '#FF2D55' },
    { id: 'sleep', label: 'Sleep Mode', icon: Moon, desc: 'Lights off, AC on', iconBg: '#5E5CE6' },
    { id: 'away', label: 'Away Mode', icon: Lock, desc: 'All off, alarm on', iconBg: '#6E6E73' },
  ];

  const handleScene = (sceneId) => {
    if (sceneId === 'goodmorning') {
      devices.filter(d => d.category === 'Lighting' && !d.state).forEach(d => toggleDevice(d._id));
      addToast('Good Morning scene activated', 'success');
    } else if (sceneId === 'movie') {
      devices.filter(d => d.name.includes('TV') && !d.state).forEach(d => toggleDevice(d._id));
      addToast('Movie Night activated', 'success');
    } else if (sceneId === 'sleep') {
      devices.filter(d => d.category === 'Lighting' && d.state).forEach(d => toggleDevice(d._id));
      addToast('Sleep Mode activated', 'success');
    } else if (sceneId === 'away') {
      devices.filter(d => d.state).forEach(d => toggleDevice(d._id));
      addToast('Away Mode activated — all devices off', 'info');
    }
  };

  const getDeviceIcon = (device) => {
    if (device.name.includes('Fan')) return Fan;
    if (device.name.includes('AC') || device.name.includes('Air')) return Wind;
    if (device.name.includes('TV')) return Lightbulb;
    return Lightbulb;
  };

  return (
    <div className="space-y-6">
      {/* Apple Hero Showcase Banner */}
      <div className="p-7 sm:p-10 rounded-[24px] relative overflow-hidden transition-all duration-300" style={{
        background: isLight
          ? 'linear-gradient(135deg, #FFFFFF 0%, #F5F5F7 65%, #E8F2FF 100%)'
          : 'linear-gradient(135deg, #1D1D1F 0%, #161617 65%, #0A2540 100%)',
        border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
        boxShadow: isLight ? '0 8px 32px rgba(0, 0, 0, 0.04)' : '0 12px 40px rgba(0, 0, 0, 0.50)',
      }}>
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[11px] font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1.5"
                style={{
                  background: isLight ? 'rgba(52, 199, 89, 0.12)' : 'rgba(48, 209, 88, 0.18)',
                  color: isLight ? P.sageDark : '#30D158'
                }}>
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                NEXUS Home Online
              </span>
              <span className="text-[11px] font-medium flex items-center gap-1"
                style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>
                <MapPin className="w-3.5 h-3.5" style={{ color: P.olive }} /> Lucknow, UP, India
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
              Welcome back, <span className="cyan-gradient-text">
                {user ? user.name : 'Nexus Admin'}
              </span>
            </h2>
            <p className="text-sm sm:text-base max-w-xl font-normal leading-relaxed" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>
              Intelligence in every room. <strong className="tabular-nums">{activeDevicesCount}</strong> of <strong className="tabular-nums">{totalDevices}</strong> devices active with real-time Socket.IO sync.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('floorplan')}
              className="flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all hover:opacity-90 active:scale-95"
              style={{
                background: isLight ? P.olive : P.oliveLight,
                color: '#FFFFFF',
                boxShadow: isLight ? '0 4px 14px rgba(0, 113, 227, 0.28)' : '0 4px 16px rgba(10, 132, 255, 0.35)',
              }}
            >
              <span>Launch 3D Floor Plan</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('voice')}
              className="flex items-center gap-2 px-5 py-3 rounded-full font-medium text-sm transition-all hover:opacity-85 active:scale-95"
              style={{
                background: isLight ? 'rgba(0, 113, 227, 0.08)' : 'rgba(10, 132, 255, 0.16)',
                color: isLight ? P.olive : P.oliveLight,
              }}
            >
              Voice AI
            </button>
          </div>
        </div>
      </div>

      {/* KPI Bento Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          icon={Cpu}
          iconColor={isLight ? P.olive : P.oliveLight}
          iconBg={isLight ? 'rgba(0, 113, 227, 0.10)' : 'rgba(10, 132, 255, 0.18)'}
          title="Active Appliances"
          value={`${activeDevicesCount} / ${totalDevices}`}
          badgeText="Inspect →"
          badgeColor={isLight ? P.olive : P.oliveLight}
          badgeBg={isLight ? 'rgba(0, 113, 227, 0.08)' : 'rgba(10, 132, 255, 0.16)'}
          onClick={() => setShowTelemetryModal(true)}
          isLight={isLight}
        />
        <StatCard
          icon={Zap}
          iconColor={isLight ? P.amberDark : '#FF9F0A'}
          iconBg={isLight ? 'rgba(255, 149, 0, 0.12)' : 'rgba(255, 159, 10, 0.18)'}
          title="Current Wattage Load"
          value={`${activeWatts} W`}
          badgeText="Grid: 50 Hz"
          badgeColor={isLight ? P.amberDark : '#FF9F0A'}
          badgeBg={isLight ? 'rgba(255, 149, 0, 0.12)' : 'rgba(255, 159, 10, 0.18)'}
          onClick={() => setShowTelemetryModal(true)}
          isLight={isLight}
        />
        <StatCard
          icon={security.motionDetected ? ShieldAlert : ShieldCheck}
          iconColor={security.motionDetected ? P.rose : (isLight ? P.sageDark : '#30D158')}
          iconBg={security.motionDetected
            ? (isLight ? 'rgba(255, 59, 48, 0.10)' : 'rgba(255, 69, 58, 0.20)')
            : (isLight ? 'rgba(52, 199, 89, 0.12)' : 'rgba(48, 209, 88, 0.18)')}
          title="Perimeter Security"
          value={security.doorLocked ? 'Door Locked' : 'Door Unlocked'}
          badgeText={security.motionDetected ? 'ALERT' : 'ARMED'}
          badgeColor={security.motionDetected ? (isLight ? P.roseDark : '#FF453A') : (isLight ? P.sageDark : '#30D158')}
          badgeBg={security.motionDetected
            ? (isLight ? 'rgba(255, 59, 48, 0.10)' : 'rgba(255, 69, 58, 0.20)')
            : (isLight ? 'rgba(52, 199, 89, 0.12)' : 'rgba(48, 209, 88, 0.18)')}
          onClick={() => setActiveTab('security')}
          isLight={isLight}
        />
        <StatCard
          icon={CloudSun}
          iconColor={isLight ? '#5E5CE6' : '#64D2FF'}
          iconBg={isLight ? 'rgba(94, 92, 230, 0.10)' : 'rgba(100, 210, 255, 0.16)'}
          title="Lucknow, UP, India"
          value="32°C"
          badgeText="Local Climate"
          badgeColor={isLight ? P.textSecondary : P.darkTextSecondary}
          badgeBg={isLight ? '#F5F5F7' : 'rgba(255, 255, 255, 0.08)'}
          isLight={isLight}
        />
      </div>

      {/* Scene Shortcuts */}
      <div className="p-5 sm:p-6" style={panel(isLight)}>
        <h3 className="text-base font-semibold mb-4 flex items-center gap-2" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
          <Zap className="w-4 h-4" style={{ color: isLight ? P.olive : P.oliveLight }} /> Automation Scenes
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {scenes.map(scene => {
            const SceneIcon = scene.icon;
            return (
              <button
                key={scene.id}
                onClick={() => handleScene(scene.id)}
                className="p-4 rounded-2xl text-left transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                style={{
                  background: isLight ? '#F5F5F7' : P.darkElevated,
                  border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = isLight ? '#ECECEF' : P.darkCardHover;
                  e.currentTarget.style.borderColor = isLight ? P.olive : P.oliveLight;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = isLight ? '#F5F5F7' : P.darkElevated;
                  e.currentTarget.style.borderColor = isLight ? P.borderLightSubtle : P.darkBorder;
                }}
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-2.5 shadow-sm" style={{ background: scene.iconBg, color: '#FFFFFF' }}>
                  <SceneIcon className="w-4 h-4" />
                </div>
                <div className="text-xs font-semibold" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>{scene.label}</div>
                <div className="text-[11px] mt-0.5" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>{scene.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Device Controls with Apple Segmented Filter */}
      <div className="p-6 sm:p-7" style={panel(isLight)}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h3 className="text-base font-semibold flex items-center gap-2" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
            <Cpu className="w-4 h-4" style={{ color: isLight ? P.olive : P.oliveLight }} />
            Quick Appliance Controls
          </h3>
          <div className="flex items-center gap-3">
            {/* Apple Segmented Control */}
            <div className="inline-flex p-0.5 rounded-full" style={{
              background: isLight ? '#E8E8ED' : P.darkElevated,
            }}>
              {[
                { id: 'all', label: 'All' },
                { id: 'on', label: 'Active' },
                { id: 'off', label: 'Standby' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setDeviceFilter(tab.id)}
                  className="px-3 py-1 rounded-full text-[11px] font-medium transition-all"
                  style={{
                    background: deviceFilter === tab.id ? (isLight ? '#FFFFFF' : '#3A3A3C') : 'transparent',
                    color: deviceFilter === tab.id ? (isLight ? P.textPrimary : '#FFFFFF') : (isLight ? P.textMuted : P.darkTextMuted),
                    boxShadow: deviceFilter === tab.id ? '0 1px 4px rgba(0, 0, 0, 0.12)' : 'none',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setActiveTab('devices')}
              className="text-xs font-medium transition-colors"
              style={{ color: isLight ? P.olive : P.oliveLight }}
            >
              View All ({totalDevices}) →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {devices
            .filter(d => deviceFilter === 'all' ? true : deviceFilter === 'on' ? d.state : !d.state)
            .slice(0, 6)
            .map((device) => {
            const DevIcon = getDeviceIcon(device);
            return (
              <div
                key={device._id}
                className="p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between"
                style={{
                  background: device.state
                    ? (isLight ? 'rgba(0, 113, 227, 0.05)' : 'rgba(10, 132, 255, 0.12)')
                    : (isLight ? '#F5F5F7' : P.darkElevated),
                  border: device.state
                    ? (isLight ? '1px solid rgba(0, 113, 227, 0.25)' : '1px solid rgba(10, 132, 255, 0.35)')
                    : (isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`),
                }}
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl transition-all" style={{
                    background: device.state
                      ? (isLight ? P.olive : P.oliveLight)
                      : (isLight ? '#FFFFFF' : P.darkCard),
                    color: device.state ? '#FFFFFF' : (isLight ? P.textMuted : P.darkTextMuted),
                  }}>
                    <DevIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>{device.name}</div>
                    <div className="text-[11px] mt-0.5 tabular-nums" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>{device.room} • {device.powerWatts}W</div>
                  </div>
                </div>
                <label className="switch">
                  <input type="checkbox" checked={device.state} onChange={() => toggleDevice(device._id)} />
                  <span className="slider" />
                </label>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rooms Overview */}
      <div className="p-6 sm:p-7" style={panel(isLight)}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-semibold flex items-center gap-2" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
            <Home className="w-4 h-4" style={{ color: isLight ? P.olive : P.oliveLight }} />
            Room Status & Climate
          </h3>
          <button
            onClick={() => setActiveTab('rooms')}
            className="text-xs font-medium transition-colors"
            style={{ color: isLight ? P.olive : P.oliveLight }}
          >
            Manage Rooms →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {rooms.map((room) => (
            <div
              key={room._id || room.name}
              onClick={() => setActiveTab('rooms')}
              className="p-4 rounded-2xl cursor-pointer transition-all hover:-translate-y-0.5"
              style={{
                background: isLight ? '#F5F5F7' : P.darkElevated,
                border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = isLight ? '#ECECEF' : P.darkCardHover;
                e.currentTarget.style.borderColor = isLight ? P.olive : P.oliveLight;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = isLight ? '#F5F5F7' : P.darkElevated;
                e.currentTarget.style.borderColor = isLight ? P.borderLightSubtle : P.darkBorder;
              }}
            >
              <div className="text-xs font-semibold" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>{room.name}</div>
              <div className="flex items-center justify-between mt-3 text-xs">
                <span className="font-semibold text-base flex items-center gap-1 tabular-nums" style={{ color: isLight ? P.olive : P.oliveLight }}>
                  <Thermometer className="w-3.5 h-3.5" />{room.temperature}°C
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full tabular-nums" style={{
                  background: isLight ? '#FFFFFF' : 'rgba(10, 132, 255, 0.18)',
                  color: isLight ? P.olive : P.oliveLight,
                }}>
                  {room.activeDevices} ON
                </span>
              </div>
              {room.humidity && (
                <div className="text-[11px] mt-1.5 flex items-center gap-1 tabular-nums" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>
                  <Droplets className="w-3 h-3" />{room.humidity}% humidity
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Telemetry Modal */}
      {showTelemetryModal && (
        <div
          onClick={() => setShowTelemetryModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={modalOverlay(isLight)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="p-5 sm:p-8 w-full max-w-2xl rounded-3xl shadow-2xl space-y-6 relative max-h-[85vh] overflow-y-auto"
            style={{
              background: isLight ? 'rgba(255, 255, 255, 0.98)' : P.darkSidebar,
              border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }}
          >
            <button
              onClick={() => setShowTelemetryModal(false)}
              className="absolute top-5 right-5 p-2 rounded-xl transition-colors"
              style={{
                color: isLight ? P.textMuted : P.darkTextMuted,
                background: isLight ? 'rgba(0, 0, 0, 0.20)' : P.darkCard
              }}
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="hud-title text-lg sm:text-xl font-extrabold flex items-center gap-2.5" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
                <Activity className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: isLight ? P.olive : P.sage }} />
                Live Active Appliances & Power Telemetry
              </h3>
              <p className="text-xs mt-1 font-medium" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>
                Detailed breakdown of running IoT nodes, power consumption, and security status.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl" style={{
              background: isLight ? 'rgba(0, 0, 0, 0.16)' : P.darkCard,
              border: isLight ? '1px solid rgba(0, 113, 227, 0.30)' : `1px solid ${P.darkBorder}`,
            }}>
              <div>
                <div className="text-[10px] uppercase font-bold hud-title" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>Running</div>
                <div className="text-xl font-black mt-0.5" style={{ color: isLight ? P.oliveDark : P.sage }}>{activeDevicesCount} / {totalDevices}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold hud-title" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>Power Draw</div>
                <div className="text-xl font-black mt-0.5" style={{ color: isLight ? P.amberDark : '#E2B772' }}>{activeWatts} W</div>
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold hud-title" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>Entrance</div>
                <div className="text-xl font-black mt-0.5" style={{ color: isLight ? P.oliveDark : P.sage }}>{security.doorLocked ? 'LOCKED' : 'OPEN'}</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="hud-title text-xs font-bold" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>
                  Active Appliances ({activeDevicesCount})
                </h4>
                {activeDevicesCount > 0 && (
                  <button
                    onClick={handleTurnOffAll}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-xl text-[11px] font-bold border transition-all"
                    style={{
                      background: isLight ? 'rgba(0, 113, 227, 0.70)' : 'rgba(255, 59, 48, 0.20)',
                      border: isLight ? '1px solid rgba(255, 59, 48, 0.40)' : '1px solid rgba(255, 59, 48, 0.45)',
                      color: isLight ? P.roseDark : '#F6A5B5',
                    }}
                  >
                    <Power className="w-3.5 h-3.5" /> Turn OFF All
                  </button>
                )}
              </div>

              {activeDevicesCount === 0 ? (
                <div className="p-8 rounded-2xl text-center text-xs" style={{
                  background: isLight ? 'rgba(0, 0, 0, 0.12)' : P.darkCard,
                  border: isLight ? '1px solid rgba(0, 113, 227, 0.25)' : `1px solid ${P.darkBorder}`,
                  color: isLight ? P.textMuted : P.darkTextMuted,
                }}>
                  No appliances are currently running. All nodes in Standby.
                </div>
              ) : (
                activeDevices.map((dev) => (
                  <div key={dev._id} className="flex items-center justify-between p-4 rounded-2xl border text-xs shadow-sm" style={{
                    background: isLight ? 'rgba(0, 0, 0, 0.16)' : P.darkCard,
                    border: isLight ? '1px solid rgba(0, 113, 227, 0.35)' : `1px solid ${P.darkBorder}`,
                  }}>
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl" style={{
                        background: isLight ? 'rgba(0, 113, 227, 0.22)' : 'rgba(0, 113, 227, 0.25)',
                        color: isLight ? P.oliveDark : P.sage,
                        border: isLight ? '1px solid rgba(0, 113, 227, 0.40)' : '1px solid rgba(0, 113, 227, 0.45)'
                      }}>
                        <Lightbulb className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-extrabold" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>{dev.name}</div>
                        <div className="text-[10px] mt-0.5" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>{dev.room} • {dev.category}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right font-mono font-bold" style={{ color: isLight ? P.amberDark : '#E2B772' }}>{dev.powerWatts} W</div>
                      <label className="switch">
                        <input type="checkbox" checked={dev.state} onChange={() => toggleDevice(dev._id)} />
                        <span className="slider" />
                      </label>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
