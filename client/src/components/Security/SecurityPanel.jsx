import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Shield, ShieldAlert, Lock, Unlock, Camera, 
  AlertTriangle, BellRing, Download, Radio
} from 'lucide-react';
import { P, panel, subPanel, headerStyle, mutedStyle, modalOverlay, badge } from '../../utils/palette';

export const SecurityPanel = () => {
  const { security, fetchSecurity, addToast, notifications, theme } = useApp();
  const isLight = theme === 'light';
  const [activeCam, setActiveCam] = useState('CAM-01: Front Entrance');
  const [showPinModal, setShowPinModal] = useState(false);
  const [inputPin, setInputPin] = useState('');
  const [pinError, setPinError] = useState('');

  const cameras = [
    { 
      id: 'CAM-01', 
      name: 'CAM-01: Front Entrance', 
      location: 'Lucknow Villa Main Gate', 
      status: 'LIVE • 1080p 60FPS', 
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&auto=format&fit=crop' 
    },
    { 
      id: 'CAM-02', 
      name: 'CAM-02: Living Room', 
      location: 'Ground Floor Lounge', 
      status: 'LIVE • 1080p 60FPS', 
      image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1000&auto=format&fit=crop' 
    },
    { 
      id: 'CAM-03', 
      name: 'CAM-03: Back Yard', 
      location: 'Perimeter Garden Area', 
      status: 'LIVE • 1080p 60FPS', 
      image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1000&auto=format&fit=crop' 
    },
    { 
      id: 'CAM-04', 
      name: 'CAM-04: Garage Bay', 
      location: 'Vehicle Entry Port', 
      status: 'LIVE • 1080p 60FPS', 
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1000&auto=format&fit=crop' 
    }
  ];

  const currentCam = cameras.find(c => c.name === activeCam) || cameras[0];

  const handleToggleDoor = async () => {
    try {
      const res = await fetch('/api/security/toggle-lock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pinCode: inputPin || '1234' })
      });
      const data = await res.json();
      if (res.ok) {
        setShowPinModal(false);
        setInputPin('');
        setPinError('');
        addToast(data.message, 'success');
        fetchSecurity();
      } else {
        setPinError(data.message || 'Invalid PIN code');
      }
    } catch (e) {
      addToast('Security operation failed', 'danger');
    }
  };

  const handleToggleAlarm = async () => {
    try {
      const res = await fetch('/api/security/toggle-alarm', { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        addToast(data.message, data.alarmActive ? 'danger' : 'info');
        fetchSecurity();
      }
    } catch (e) {}
  };

  const handleSimulateMotion = async () => {
    try {
      const res = await fetch('/api/security/simulate-motion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ room: 'Living Room' })
      });
      if (res.ok) {
        addToast('⚠️ MOTION DETECTED! Alarm & Camera Defense Activated', 'danger');
        fetchSecurity();
      }
    } catch (e) {}
  };

  const handleCaptureSnapshot = () => {
    addToast(`Saved camera frame snapshot from ${currentCam.name}`, 'success');
  };

  return (
    <div className="space-y-6">
      {/* Security Header Banner */}
      <div className="p-6 flex flex-wrap items-center justify-between gap-4 transition-colors" style={panel(isLight)}>
        <div>
          <h2 className="hud-title text-xl font-extrabold flex items-center gap-3" style={{ color: isLight ? P.oliveDark : P.sage }}>
            <Shield className="w-6 h-6" style={{ color: isLight ? P.oliveDark : P.sage }} />
            Home Perimeter Defense HUD • Lucknow Villa
          </h2>
          <p className="text-xs mt-1 font-medium" style={mutedStyle(isLight)}>
            Biometric door locking, multi-angle camera feeds, and automated intruder warning system.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
          <button
            onClick={() => setShowPinModal(true)}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-2xl text-xs font-black transition-all shadow-md"
            style={security.doorLocked ? {
              background: isLight ? 'rgba(0, 0, 0, 0.28)' : 'rgba(0, 113, 227, 0.25)',
              border: isLight ? '1px solid rgba(0, 113, 227, 0.45)' : '1px solid rgba(0, 113, 227, 0.50)',
              color: isLight ? P.oliveDark : P.sage,
            } : {
              background: isLight ? 'rgba(0, 113, 227, 0.70)' : 'rgba(255, 59, 48, 0.25)',
              border: '1px solid rgba(255, 59, 48, 0.50)',
              color: isLight ? P.roseDark : '#F6A5B5',
            }}
          >
            {security.doorLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
            <span>{security.doorLocked ? 'Door Locked (Secure)' : 'Door Unlocked'}</span>
          </button>

          <button
            onClick={handleToggleAlarm}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-2xl text-xs font-black border transition-all"
            style={security.alarmActive ? {
              background: P.rose,
              color: '#FFFFFF',
              borderColor: 'rgba(255, 255, 255, 0.4)',
              boxShadow: '0 4px 14px rgba(255, 59, 48, 0.45)',
            } : {
              background: isLight ? 'rgba(0, 0, 0, 0.20)' : P.darkElevated,
              borderColor: isLight ? '1px solid rgba(0, 113, 227, 0.35)' : P.darkBorder,
              color: isLight ? P.textSecondary : P.darkTextSecondary,
            }}
          >
            <BellRing className="w-4 h-4" />
            <span>Alarm: {security.alarmActive ? 'ON (ACTIVE)' : 'OFF (STANDBY)'}</span>
          </button>

          <button
            onClick={handleSimulateMotion}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-2xl text-xs font-black transition-all"
            style={{
              background: isLight ? 'rgba(196, 151, 78, 0.16)' : 'rgba(196, 151, 78, 0.22)',
              border: isLight ? '1px solid rgba(196, 151, 78, 0.35)' : '1px solid rgba(196, 151, 78, 0.40)',
              color: isLight ? P.amberDark : '#E2B772',
            }}
          >
            <AlertTriangle className="w-4 h-4" />
            <span>Simulate Motion Sensor</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Live Camera Stream Visualizer + Audit Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: HUD Camera Stream Visualizer */}
        <div className="lg:col-span-2 p-4 sm:p-6 space-y-4 transition-colors" style={panel(isLight)}>
          <div className="flex items-center justify-between">
            <h3 className="hud-title text-sm font-extrabold flex items-center gap-2" style={{ color: isLight ? P.oliveDark : P.sage }}>
              <Camera className="w-4 h-4" style={{ color: isLight ? P.oliveDark : P.sage }} />
              {currentCam.name}
            </h3>
            <div className="flex items-center gap-3">
              <button
                onClick={handleCaptureSnapshot}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all"
                style={{
                  background: isLight ? 'rgba(0, 0, 0, 0.25)' : P.darkElevated,
                  border: isLight ? '1px solid rgba(0, 113, 227, 0.35)' : `1px solid ${P.darkBorder}`,
                  color: isLight ? P.oliveDark : P.sage,
                }}
              >
                <Download className="w-3.5 h-3.5" /> Snapshot
              </button>
              <span className="text-[10px] font-black px-2.5 py-1 rounded-md flex items-center gap-1.5" style={{
                background: isLight ? 'rgba(0, 113, 227, 0.70)' : 'rgba(255, 59, 48, 0.22)',
                color: isLight ? P.roseDark : '#F6A5B5',
                border: isLight ? '1px solid rgba(255, 59, 48, 0.40)' : '1px solid rgba(255, 59, 48, 0.45)',
              }}>
                <span className="w-2 h-2 rounded-full animate-ping" style={{ background: P.rose }}></span> {currentCam.status}
              </span>
            </div>
          </div>

          {/* Camera Stream Visualizer */}
          <div className="relative w-full h-64 sm:h-80 lg:h-96 rounded-3xl overflow-hidden scanline-overlay flex items-center justify-center shadow-2xl transition-colors" style={{
            background: isLight ? '#EAE3D2' : '#121D18',
            border: isLight ? '1px solid rgba(0, 113, 227, 0.45)' : `1px solid ${P.darkBorder}`,
          }}>
            <img
              src={currentCam.image}
              alt={currentCam.name}
              className="w-full h-full object-cover opacity-65 filter contrast-125 saturate-75"
            />

            {/* Target Crosshairs Overlay */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center" style={{
              border: isLight ? '1px solid rgba(0, 113, 227, 0.25)' : '1px solid rgba(0, 0, 0, 0.20)'
            }}>
              <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{
                border: isLight ? '1px solid rgba(0, 113, 227, 0.50)' : '1px solid rgba(0, 0, 0, 0.45)'
              }}>
                <div className="w-3 h-3 rounded-full animate-ping" style={{ background: P.olive }}></div>
              </div>
            </div>

            <div className="absolute top-4 left-4 text-[11px] hud-title font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-2" style={{
              background: isLight ? 'rgba(255, 255, 255, 0.95)' : 'rgba(30, 48, 38, 0.92)',
              border: isLight ? '1px solid rgba(0, 113, 227, 0.40)' : `1px solid ${P.darkBorder}`,
              color: isLight ? P.textPrimary : P.darkTextPrimary,
            }}>
              <Radio className="w-3.5 h-3.5 animate-pulse" style={{ color: P.rose }} />
              <span>REC ● {currentCam.name} • Lucknow, UP</span>
            </div>

            {security.motionDetected && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white px-8 py-4 rounded-3xl font-black hud-title border-2 border-white animate-bounce shadow-2xl flex items-center gap-3" style={{ background: P.rose }}>
                <ShieldAlert className="w-7 h-7" /> INTRUDER MOTION DETECTED
              </div>
            )}
          </div>

          {/* Camera Selection Switcher Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {cameras.map((cam) => (
              <button
                key={cam.id}
                onClick={() => setActiveCam(cam.name)}
                className="p-3.5 rounded-2xl border text-left transition-all"
                style={activeCam === cam.name ? {
                  background: isLight ? 'rgba(0, 0, 0, 0.28)' : P.darkElevated,
                  borderColor: isLight ? 'rgba(0, 113, 227, 0.60)' : 'rgba(0, 113, 227, 0.60)',
                  color: isLight ? P.oliveDark : P.sage,
                  boxShadow: '0 4px 12px rgba(0, 113, 227, 0.20)',
                } : {
                  background: isLight ? 'rgba(244, 248, 243, 0.60)' : P.darkCard,
                  borderColor: isLight ? 'rgba(0, 0, 0, 0.35)' : P.darkBorder,
                  color: isLight ? P.textMuted : P.darkTextMuted,
                }}
              >
                <div className="text-xs font-black">{cam.id}</div>
                <div className="text-[11px] font-semibold mt-0.5 truncate" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>{cam.location}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Col: Security Intruder Alerts & Event Log */}
        <div className="p-6 space-y-4 transition-colors" style={panel(isLight)}>
          <h3 className="hud-title text-sm font-extrabold flex items-center gap-2" style={{ color: isLight ? P.oliveDark : P.sage }}>
            <ShieldAlert className="w-4 h-4" style={{ color: isLight ? P.oliveDark : P.sage }} />
            Security Audit Logs
          </h3>

          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {notifications.filter(n => n.type === 'SECURITY').map((n, idx) => (
              <div key={n._id || idx} className="p-3.5 rounded-2xl text-xs transition-colors" style={{
                background: isLight ? 'rgba(0, 0, 0, 0.16)' : P.darkCard,
                border: isLight ? '1px solid rgba(0, 113, 227, 0.28)' : `1px solid ${P.darkBorder}`,
              }}>
                <div className="flex items-center justify-between font-bold mb-1" style={{ color: isLight ? P.roseDark : '#F6A5B5' }}>
                  <span>{n.type} ALERT</span>
                  <span className="text-[10px]" style={mutedStyle(isLight)}>
                    {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-[11px] font-medium leading-relaxed" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>{n.message}</p>
              </div>
            ))}
            {notifications.filter(n => n.type === 'SECURITY').length === 0 && (
              <p className="text-xs text-center py-6" style={mutedStyle(isLight)}>No security alerts recorded. All perimeters secure.</p>
            )}
          </div>
        </div>
      </div>

      {/* Door PIN Verification Modal */}
      {showPinModal && (
        <div 
          onClick={() => setShowPinModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={modalOverlay(isLight)}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="p-6 sm:p-8 w-full max-w-sm shadow-2xl rounded-3xl space-y-5 animate-in zoom-in-95"
            style={{
              background: isLight ? 'rgba(255, 255, 255, 0.98)' : P.darkSidebar,
              border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }}
          >
            <div className="text-center space-y-1">
              <h3 className="hud-title text-lg font-extrabold" style={{ color: isLight ? P.oliveDark : P.sage }}>Door Lock Security PIN</h3>
              <p className="text-xs font-medium" style={mutedStyle(isLight)}>Default Verification PIN Code: <strong style={{ color: isLight ? P.oliveDark : P.sage }}>1234</strong></p>
            </div>

            <input
              type="password"
              maxLength="4"
              placeholder="••••"
              value={inputPin}
              onChange={(e) => setInputPin(e.target.value)}
              className="w-full text-center text-2xl font-black tracking-widest py-3.5 rounded-2xl focus:outline-none"
              style={{
                background: isLight ? '#FFFFFF' : P.darkCard,
                border: isLight ? '1px solid #D2D2D7' : '1px solid rgba(0, 113, 227, 0.45)',
                color: isLight ? P.textPrimary : P.darkTextPrimary,
              }}
            />

            {pinError && <p className="text-xs text-center font-bold" style={{ color: P.rose }}>{pinError}</p>}

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowPinModal(false)}
                className="py-3 rounded-2xl text-xs font-bold transition-colors"
                style={{
                  background: isLight ? 'rgba(0, 0, 0, 0.22)' : P.darkElevated,
                  color: isLight ? P.textSecondary : P.darkTextSecondary,
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleToggleDoor}
                className="py-3 rounded-2xl text-xs font-black shadow-lg transition-transform hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${P.olive}, ${P.oliveDark})`,
                  color: '#FFFFFF',
                  boxShadow: '0 4px 16px rgba(0, 113, 227, 0.30)',
                }}
              >
                Confirm Access
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
