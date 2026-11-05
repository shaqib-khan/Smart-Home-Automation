import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Zap, Cpu, ShieldCheck, Lightbulb,
  Wind, Fan, Lock, AlertTriangle, ArrowUpRight, Activity,
  MapPin, CloudSun, ShieldAlert, X, Power, Home, Leaf,
  TrendingUp, Thermometer, Droplets, Bell, CheckCircle2
} from 'lucide-react';

const palette = {
  cream: '#FEFAF3',
  softPink: '#F6E2E9',
  sage: '#B8CFB3',
  olive: '#84A282',
  oliveDark: '#6a8a68',
  oliveLight: '#9dbf9b',
  sageLight: '#d2e4cd',
  pinkDeep: '#e8c4d0',
  textPrimary: '#1e2e1f',
  textSecondary: '#3d5240',
  textMuted: '#7a8f7b',
  amber: '#b8843a',
  rose: '#c0687b',
  roseLight: 'rgba(246,226,233,0.60)',
};

const StatCard = ({ icon: Icon, iconColor, iconBg, title, value, subtitle, badge, badgeColor, badgeBg, onClick }) => (
  <div
    onClick={onClick}
    className={`p-6 rounded-2xl border transition-all duration-300 group ${onClick ? 'cursor-pointer hover:scale-[1.02]' : ''}`}
    style={{
      background: 'rgba(255,255,255,0.80)',
      border: '1px solid rgba(184,207,179,0.45)',
      boxShadow: '0 2px 12px rgba(45,58,46,0.06)',
    }}
    onMouseEnter={e => onClick && (e.currentTarget.style.boxShadow = '0 8px 24px rgba(132,162,130,0.16)')}
    onMouseLeave={e => onClick && (e.currentTarget.style.boxShadow = '0 2px 12px rgba(45,58,46,0.06)')}
  >
    <div className="flex items-center justify-between mb-4">
      <div className="p-3 rounded-2xl transition-transform group-hover:scale-110" style={{ background: iconBg }}>
        <Icon className="w-6 h-6" style={{ color: iconColor }} />
      </div>
      {badge && (
        <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-md" style={{ background: badgeBg, color: badgeColor }}>
          {badge}
        </span>
      )}
    </div>
    <div className="text-3xl font-black" style={{ color: palette.textPrimary }}>{value}</div>
    <div className="text-xs mt-1 font-medium" style={{ color: palette.textMuted }}>{title}</div>
    {subtitle && <div className="text-[11px] mt-3 font-bold flex items-center gap-1.5" style={{ color: palette.olive }}>{subtitle}</div>}
  </div>
);

export const Dashboard = () => {
  const { user, devices, rooms, security, toggleDevice, energyData, setActiveTab, addToast, theme } = useApp();
  const [showTelemetryModal, setShowTelemetryModal] = useState(false);
  const isLight = theme === 'light';

  const totalDevices = devices.length;
  const activeDevices = devices.filter(d => d.state);
  const activeDevicesCount = activeDevices.length;
  const activeWatts = devices.reduce((sum, d) => sum + (d.state ? (d.powerWatts || 0) : 0), 0);

  const handleTurnOffAll = () => activeDevices.forEach(d => toggleDevice(d._id));

  // Automation scenes
  const scenes = [
    { id: 'goodmorning', label: 'Good Morning', emoji: '🌅', desc: 'Lights on, fan low', color: palette.amber },
    { id: 'movie', label: 'Movie Night', emoji: '🎬', desc: 'Dim lights, TV on', color: '#8b6aa4' },
    { id: 'sleep', label: 'Sleep Mode', emoji: '🌙', desc: 'Lights off, AC on', color: '#4a7a9b' },
    { id: 'away', label: 'Away Mode', emoji: '🔒', desc: 'All off, alarm on', color: palette.rose },
  ];

  const handleScene = (sceneId) => {
    if (sceneId === 'goodmorning') {
      devices.filter(d => d.category === 'Lighting' && !d.state).forEach(d => toggleDevice(d._id));
      addToast('☀️ Good Morning scene activated!', 'success');
    } else if (sceneId === 'movie') {
      devices.filter(d => d.name.includes('TV') && !d.state).forEach(d => toggleDevice(d._id));
      addToast('🎬 Movie Night activated!', 'success');
    } else if (sceneId === 'sleep') {
      devices.filter(d => d.category === 'Lighting' && d.state).forEach(d => toggleDevice(d._id));
      addToast('🌙 Sleep Mode activated!', 'success');
    } else if (sceneId === 'away') {
      devices.filter(d => d.state).forEach(d => toggleDevice(d._id));
      addToast('🔒 Away Mode activated — all devices off', 'info');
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
      {/* Hero Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-2xl relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, rgba(184,207,179,0.35) 0%, rgba(254,250,243,0.95) 60%, rgba(246,226,233,0.25) 100%)',
        border: '1px solid rgba(132,162,130,0.40)',
        boxShadow: '0 4px 24px rgba(45,58,46,0.08)',
      }}>
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full -z-10 pointer-events-none" style={{
          background: 'radial-gradient(circle, rgba(184,207,179,0.30), transparent)',
          transform: 'translate(30%, -30%)',
        }} />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full -z-10 pointer-events-none" style={{
          background: 'radial-gradient(circle, rgba(246,226,233,0.40), transparent)',
          transform: 'translate(-30%, 30%)',
        }} />

        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-black text-xs px-2.5 py-1 rounded-full hud-title"
                style={{ background: 'rgba(132,162,130,0.20)', border: '1px solid rgba(132,162,130,0.35)', color: palette.oliveDark }}>
                <Leaf className="w-3 h-3 inline mr-1" />SYSTEM ONLINE
              </span>
              <span className="text-[11px] font-bold flex items-center gap-1"
                style={{ color: palette.amber }}>
                <MapPin className="w-3.5 h-3.5" style={{ color: palette.rose }} /> Lucknow, UP, India 🇮🇳
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight" style={{ color: palette.textPrimary }}>
              Welcome Back, <span style={{
                background: `linear-gradient(135deg, ${palette.olive}, ${palette.oliveDark})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>{user ? user.name : 'Nexus Admin'}</span> 👋
            </h2>
            <p className="text-xs sm:text-sm max-w-2xl font-normal leading-relaxed" style={{ color: palette.textSecondary }}>
              Your Smart Villa is fully monitored. <strong>{activeDevicesCount}</strong> of <strong>{totalDevices}</strong> devices active with real-time Socket.IO sync.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('floorplan')}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-extrabold text-xs transition-all hover:scale-105"
              style={{
                background: `linear-gradient(135deg, ${palette.olive}, ${palette.oliveLight})`,
                color: '#ffffff',
                boxShadow: '0 4px 16px rgba(132,162,130,0.30)',
              }}
            >
              <span>Launch 3D Floor Plan</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('voice')}
              className="flex items-center gap-2.5 px-5 py-3.5 rounded-2xl font-bold text-xs transition-all hover:scale-105"
              style={{
                background: 'rgba(246,226,233,0.60)',
                border: '1px solid rgba(192,104,123,0.35)',
                color: palette.rose,
              }}
            >
              🎤 Voice AI
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          icon={Cpu}
          iconColor={palette.olive}
          iconBg="rgba(132,162,130,0.18)"
          title="Active Appliances"
          value={`${activeDevicesCount} / ${totalDevices}`}
          badge="Click to Inspect →"
          badgeColor={palette.oliveDark}
          badgeBg="rgba(184,207,179,0.30)"
          onClick={() => setShowTelemetryModal(true)}
        />
        <StatCard
          icon={Zap}
          iconColor={palette.amber}
          iconBg="rgba(196,151,78,0.15)"
          title="Current Wattage Load"
          value={`${activeWatts} W`}
          badge="Grid: 50 Hz"
          badgeColor={palette.amber}
          badgeBg="rgba(196,151,78,0.12)"
          onClick={() => setShowTelemetryModal(true)}
        />
        <StatCard
          icon={security.motionDetected ? ShieldAlert : ShieldCheck}
          iconColor={security.motionDetected ? palette.rose : palette.oliveDark}
          iconBg={security.motionDetected ? 'rgba(246,226,233,0.60)' : 'rgba(132,162,130,0.18)'}
          title="Perimeter Security"
          value={security.doorLocked ? 'Door Locked' : 'Door Unlocked'}
          badge={security.motionDetected ? 'ALERT' : 'ARMED'}
          badgeColor={security.motionDetected ? palette.rose : palette.oliveDark}
          badgeBg={security.motionDetected ? 'rgba(246,226,233,0.60)' : 'rgba(184,207,179,0.25)'}
          onClick={() => setActiveTab('security')}
        />
        <StatCard
          icon={CloudSun}
          iconColor="#8b6aa4"
          iconBg="rgba(246,226,233,0.55)"
          title="Lucknow, UP, India"
          value="32°C"
          badge="Lucknow Weather"
          badgeColor="#8b6aa4"
          badgeBg="rgba(246,226,233,0.45)"
        />
      </div>

      {/* Scene Shortcuts */}
      <div className="p-5 sm:p-6 rounded-2xl" style={{
        background: 'rgba(255,255,255,0.80)',
        border: '1px solid rgba(184,207,179,0.45)',
        boxShadow: '0 2px 12px rgba(45,58,46,0.06)',
      }}>
        <h3 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: palette.textPrimary }}>
          <Zap className="w-4 h-4" style={{ color: palette.olive }} /> Automation Scene Shortcuts
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {scenes.map(scene => (
            <button
              key={scene.id}
              onClick={() => handleScene(scene.id)}
              className="p-4 rounded-2xl text-left transition-all hover:scale-[1.03]"
              style={{
                background: 'rgba(184,207,179,0.12)',
                border: '1px solid rgba(132,162,130,0.30)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(184,207,179,0.25)'; e.currentTarget.style.borderColor = 'rgba(132,162,130,0.50)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(184,207,179,0.12)'; e.currentTarget.style.borderColor = 'rgba(132,162,130,0.30)'; }}
            >
              <div className="text-2xl mb-1.5">{scene.emoji}</div>
              <div className="text-xs font-bold" style={{ color: palette.textPrimary }}>{scene.label}</div>
              <div className="text-[10px] mt-0.5" style={{ color: palette.textMuted }}>{scene.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Device Controls */}
      <div className="p-6 sm:p-8 rounded-2xl" style={{
        background: 'rgba(255,255,255,0.80)',
        border: '1px solid rgba(184,207,179,0.45)',
        boxShadow: '0 2px 12px rgba(45,58,46,0.06)',
      }}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-base font-bold flex items-center gap-2.5" style={{ color: palette.textPrimary }}>
            <Cpu className="w-5 h-5" style={{ color: palette.olive }} />
            Quick Appliance Controls
          </h3>
          <button
            onClick={() => setActiveTab('devices')}
            className="text-xs font-bold transition-colors"
            style={{ color: palette.textMuted }}
            onMouseEnter={e => e.currentTarget.style.color = palette.olive}
            onMouseLeave={e => e.currentTarget.style.color = palette.textMuted}
          >
            View All ({totalDevices}) →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {devices.slice(0, 6).map((device) => {
            const DevIcon = getDeviceIcon(device);
            return (
              <div
                key={device._id}
                className="p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between"
                style={{
                  background: device.state ? 'rgba(184,207,179,0.18)' : 'rgba(240,236,226,0.50)',
                  border: device.state ? '1px solid rgba(132,162,130,0.50)' : '1px solid rgba(184,207,179,0.30)',
                  boxShadow: device.state ? '0 4px 12px rgba(132,162,130,0.14)' : 'none',
                }}
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-2xl border transition-all" style={{
                    background: device.state ? 'rgba(132,162,130,0.22)' : 'rgba(184,207,179,0.12)',
                    border: device.state ? '1px solid rgba(132,162,130,0.45)' : '1px solid rgba(184,207,179,0.30)',
                    color: device.state ? palette.olive : palette.textMuted,
                  }}>
                    <DevIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold" style={{ color: palette.textPrimary }}>{device.name}</div>
                    <div className="text-xs font-medium mt-0.5" style={{ color: palette.textMuted }}>{device.room} • {device.powerWatts}W</div>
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
      <div className="p-6 sm:p-8 rounded-2xl" style={{
        background: 'rgba(255,255,255,0.80)',
        border: '1px solid rgba(184,207,179,0.45)',
        boxShadow: '0 2px 12px rgba(45,58,46,0.06)',
      }}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-base font-bold" style={{ color: palette.textPrimary }}>
            <Home className="w-5 h-5 inline mr-2" style={{ color: palette.olive }} />
            Room Status & Climate
          </h3>
          <button
            onClick={() => setActiveTab('rooms')}
            className="text-xs font-bold transition-colors"
            style={{ color: palette.textMuted }}
            onMouseEnter={e => e.currentTarget.style.color = palette.olive}
            onMouseLeave={e => e.currentTarget.style.color = palette.textMuted}
          >
            Manage Rooms →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {rooms.map((room) => (
            <div
              key={room._id || room.name}
              onClick={() => setActiveTab('rooms')}
              className="p-4 rounded-2xl cursor-pointer transition-all hover:scale-105"
              style={{
                background: 'rgba(184,207,179,0.14)',
                border: '1px solid rgba(132,162,130,0.28)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(184,207,179,0.28)'; e.currentTarget.style.borderColor = 'rgba(132,162,130,0.50)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(184,207,179,0.14)'; e.currentTarget.style.borderColor = 'rgba(132,162,130,0.28)'; }}
            >
              <div className="text-xs font-extrabold" style={{ color: palette.textPrimary }}>{room.name}</div>
              <div className="flex items-center justify-between mt-3 text-xs">
                <span className="font-black text-sm flex items-center gap-1" style={{ color: palette.amber }}>
                  <Thermometer className="w-3.5 h-3.5" />{room.temperature}°C
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg" style={{
                  background: 'rgba(246,226,233,0.60)',
                  color: palette.rose,
                  border: '1px solid rgba(192,104,123,0.25)',
                }}>
                  {room.activeDevices} ON
                </span>
              </div>
              {room.humidity && (
                <div className="text-[10px] mt-1.5 flex items-center gap-1" style={{ color: palette.textMuted }}>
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
          style={{ background: 'rgba(30,46,31,0.35)', backdropFilter: 'blur(6px)' }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="p-5 sm:p-8 w-full max-w-2xl rounded-3xl shadow-2xl space-y-6 relative max-h-[85vh] overflow-y-auto"
            style={{
              background: 'rgba(254,250,243,0.98)',
              border: '1px solid rgba(132,162,130,0.45)',
              backdropFilter: 'blur(16px)',
            }}
          >
            <button
              onClick={() => setShowTelemetryModal(false)}
              className="absolute top-5 right-5 p-2 rounded-xl transition-colors"
              style={{ color: palette.textMuted, background: 'rgba(184,207,179,0.15)' }}
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="hud-title text-lg sm:text-xl font-extrabold flex items-center gap-2.5" style={{ color: palette.textPrimary }}>
                <Activity className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: palette.olive }} />
                Live Active Appliances & Power Telemetry
              </h3>
              <p className="text-xs mt-1 font-medium" style={{ color: palette.textMuted }}>
                Detailed breakdown of running IoT nodes, power consumption, and security status.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl" style={{
              background: 'rgba(184,207,179,0.15)',
              border: '1px solid rgba(132,162,130,0.30)',
            }}>
              <div>
                <div className="text-[10px] uppercase font-bold hud-title" style={{ color: palette.textMuted }}>Running</div>
                <div className="text-xl font-black mt-0.5" style={{ color: palette.olive }}>{activeDevicesCount} / {totalDevices}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold hud-title" style={{ color: palette.textMuted }}>Power Draw</div>
                <div className="text-xl font-black mt-0.5" style={{ color: palette.amber }}>{activeWatts} W</div>
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold hud-title" style={{ color: palette.textMuted }}>Entrance</div>
                <div className="text-xl font-black mt-0.5" style={{ color: palette.olive }}>{security.doorLocked ? 'LOCKED' : 'OPEN'}</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="hud-title text-xs font-bold" style={{ color: palette.textSecondary }}>
                  Active Appliances ({activeDevicesCount})
                </h4>
                {activeDevicesCount > 0 && (
                  <button
                    onClick={handleTurnOffAll}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-xl text-[11px] font-bold border transition-all"
                    style={{
                      background: 'rgba(246,226,233,0.55)',
                      border: '1px solid rgba(192,104,123,0.40)',
                      color: palette.rose,
                    }}
                  >
                    <Power className="w-3.5 h-3.5" /> Turn OFF All
                  </button>
                )}
              </div>

              {activeDevicesCount === 0 ? (
                <div className="p-8 rounded-2xl text-center text-xs" style={{
                  background: 'rgba(184,207,179,0.12)',
                  border: '1px solid rgba(132,162,130,0.25)',
                  color: palette.textMuted,
                }}>
                  No appliances are currently running. All nodes in Standby.
                </div>
              ) : (
                activeDevices.map((dev) => (
                  <div key={dev._id} className="flex items-center justify-between p-4 rounded-2xl border text-xs shadow-sm" style={{
                    background: 'rgba(184,207,179,0.14)',
                    border: '1px solid rgba(132,162,130,0.35)',
                  }}>
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl" style={{ background: 'rgba(132,162,130,0.22)', color: palette.olive, border: '1px solid rgba(132,162,130,0.40)' }}>
                        <Lightbulb className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-extrabold" style={{ color: palette.textPrimary }}>{dev.name}</div>
                        <div className="text-[10px] mt-0.5" style={{ color: palette.textMuted }}>{dev.room} • {dev.category}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right font-mono font-bold" style={{ color: palette.amber }}>{dev.powerWatts} W</div>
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
