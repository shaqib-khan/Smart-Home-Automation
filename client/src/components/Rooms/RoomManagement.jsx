import React from 'react';
import { useApp } from '../../context/AppContext';
import { Home, Thermometer, Droplets, Lightbulb, Fan, Wind, Tv, ShieldCheck, DoorClosed } from 'lucide-react';
import { P, panel, subPanel, headerStyle, mutedStyle, accentStyle, badge } from '../../utils/palette';

const getDeviceIcon = (d) => {
  if (d.name.includes('Fan')) return Fan;
  if (d.name.includes('AC') || d.name.includes('Air')) return Wind;
  if (d.name.includes('TV')) return Tv;
  if (d.name.includes('Lock') || d.category === 'Security') return ShieldCheck;
  if (d.name.includes('Door') || d.name.includes('Garage')) return DoorClosed;
  return Lightbulb;
};

export const RoomManagement = () => {
  const { rooms, devices, toggleDevice, theme } = useApp();
  const isLight = theme === 'light';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl flex flex-wrap items-center justify-between gap-4 transition-colors" style={panel(isLight)}>
        <div>
          <h2 className="text-xl font-bold flex items-center gap-3" style={headerStyle(isLight)}>
            <Home className="w-6 h-6" style={accentStyle(isLight)} />
            Room Management & Environmental Monitoring
          </h2>
          <p className="text-xs mt-1" style={mutedStyle(isLight)}>
            {rooms.length} registered rooms • Climate telemetry and device routing
          </p>
        </div>
      </div>

      {/* Room Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {rooms.map((room) => {
          const roomDevices = devices.filter(d => d.room === room.name);
          const activeDevices = roomDevices.filter(d => d.state);

          return (
            <div key={room._id || room.name} className="p-6 rounded-2xl space-y-5 transition-colors" style={panel(isLight)}>
              {/* Room Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-extrabold" style={headerStyle(isLight)}>{room.name}</h3>
                  <p className="text-xs font-medium mt-0.5" style={mutedStyle(isLight)}>
                    {roomDevices.length} devices • {activeDevices.length} active
                  </p>
                </div>
                <span className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-lg" style={badge(activeDevices.length > 0 ? 'success' : 'info', isLight)}>
                  {activeDevices.length > 0 ? `${activeDevices.length} ON` : 'All Off'}
                </span>
              </div>

              {/* Climate Indicators */}
              <div className="flex items-center gap-4 p-3 rounded-xl transition-colors" style={subPanel(isLight)}>
                <div className="flex items-center gap-2">
                  <Thermometer className="w-4 h-4" style={{ color: isLight ? P.amberDark : '#E2B772' }} />
                  <span className="text-sm font-black" style={{ color: isLight ? P.amberDark : '#E2B772' }}>{room.temperature}°C</span>
                </div>
                {room.humidity && (
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4" style={{ color: isLight ? P.oliveDark : P.sage }} />
                    <span className="text-sm font-bold" style={{ color: isLight ? P.oliveDark : P.sage }}>{room.humidity}%</span>
                  </div>
                )}
                <div className="text-[10px] font-bold uppercase px-2 py-0.5 rounded" style={badge('success', isLight)}>
                  Climate OK
                </div>
              </div>

              {/* Scene Presets */}
              {room.scenes && room.scenes.length > 0 && (
                <div>
                  <div className="text-[10px] font-bold uppercase mb-2" style={mutedStyle(isLight)}>Scene Presets</div>
                  <div className="flex flex-wrap gap-2">
                    {room.scenes.map((scene, i) => (
                      <button key={i} className="px-3 py-1.5 rounded-lg text-xs font-bold transition-all hover:scale-105" style={{
                        background: isLight ? 'rgba(0, 113, 227, 0.75)' : 'rgba(0, 113, 227, 0.16)',
                        color: isLight ? P.roseDark : P.softPink,
                        border: isLight ? '1px solid rgba(255, 59, 48, 0.35)' : '1px solid rgba(0, 113, 227, 0.30)',
                      }}>
                        {scene}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Room Devices */}
              <div className="space-y-2.5">
                <div className="text-[10px] font-bold uppercase" style={mutedStyle(isLight)}>Devices</div>
                {roomDevices.map(device => {
                  const DevIcon = getDeviceIcon(device);
                  return (
                    <div key={device._id} className="flex items-center justify-between p-3.5 rounded-xl border transition-all" style={{
                      background: device.state
                        ? (isLight ? 'rgba(0, 0, 0, 0.20)' : P.darkElevated)
                        : (isLight ? 'rgba(244, 248, 243, 0.60)' : P.darkCard),
                      border: device.state
                        ? (isLight ? '1px solid rgba(0, 113, 227, 0.45)' : '1px solid rgba(0, 113, 227, 0.45)')
                        : (isLight ? '1px solid rgba(0, 0, 0, 0.30)' : `1px solid ${P.darkBorder}`),
                    }}>
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl" style={{
                          background: device.state
                            ? (isLight ? 'rgba(0, 113, 227, 0.22)' : 'rgba(0, 113, 227, 0.25)')
                            : 'transparent',
                          color: device.state ? (isLight ? P.oliveDark : P.sage) : (isLight ? P.textMuted : P.darkTextMuted),
                        }}>
                          <DevIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold" style={headerStyle(isLight)}>{device.name}</div>
                          <div className="text-[10px]" style={mutedStyle(isLight)}>{device.powerWatts}W • {device.category}</div>
                        </div>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked={device.state} onChange={() => toggleDevice(device._id)} />
                        <span className="slider" />
                      </label>
                    </div>
                  );
                })}
                {roomDevices.length === 0 && (
                  <p className="text-xs py-4 text-center" style={mutedStyle(isLight)}>No devices registered in this room.</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
