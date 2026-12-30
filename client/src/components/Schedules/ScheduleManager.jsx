import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Clock, Plus, Trash2, Repeat } from 'lucide-react';
import { P, panel, subPanel, headerStyle, mutedStyle, accentStyle, modalOverlay, inputStyle } from '../../utils/palette';

export const ScheduleManager = () => {
  const { schedules, fetchSchedules, devices, addToast, theme } = useApp();
  const isLight = theme === 'light';
  const [showAddModal, setShowAddModal] = useState(false);
  const [schName, setSchName] = useState('');
  const [targetDevId, setTargetDevId] = useState(devices[0]?._id || 'dev_1');
  const [schTime, setSchTime] = useState('08:00');
  const [schAction, setSchAction] = useState('TURN_ON');
  const [schRepeat, setSchRepeat] = useState('Daily');

  const handleToggleSchedule = async (id) => {
    try {
      const res = await fetch(`/api/schedules/${id}/toggle`, { method: 'PATCH' });
      if (res.ok) {
        addToast('Schedule state updated', 'info');
        fetchSchedules();
      }
    } catch (e) {}
  };

  const handleDeleteSchedule = async (id) => {
    try {
      const res = await fetch(`/api/schedules/${id}`, { method: 'DELETE' });
      if (res.ok) {
        addToast('Schedule deleted', 'info');
        fetchSchedules();
      }
    } catch (e) {}
  };

  const handleCreateSchedule = async (e) => {
    e.preventDefault();
    if (!schName) return;

    try {
      const devObj = devices.find(d => d._id === targetDevId);

      const res = await fetch('/api/schedules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: schName,
          deviceId: targetDevId,
          deviceName: devObj ? devObj.name : 'Device',
          time: schTime,
          action: schAction,
          repeat: schRepeat
        })
      });

      if (res.ok) {
        setShowAddModal(false);
        setSchName('');
        addToast('New timer schedule programmed', 'success');
        fetchSchedules();
      }
    } catch (e) {}
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 flex flex-wrap items-center justify-between gap-4 transition-colors" style={panel(isLight)}>
        <div>
          <h2 className="hud-title text-xl font-bold flex items-center gap-3" style={{ color: isLight ? P.oliveDark : P.sage }}>
            <Clock className="w-6 h-6" style={{ color: isLight ? P.oliveDark : P.sage }} />
            Device Scheduling & Timer Engine
          </h2>
          <p className="text-xs mt-1" style={mutedStyle(isLight)}>
            Program daily or weekly recurring activation timers for smart appliances.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all hover:scale-105"
          style={{
            background: `linear-gradient(135deg, ${P.olive}, ${P.oliveDark})`,
            color: '#FFFFFF',
            boxShadow: '0 4px 16px rgba(0, 113, 227, 0.30)',
          }}
        >
          <Plus className="w-4 h-4" /> Add Schedule
        </button>
      </div>

      {/* Schedule Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {schedules.map(sch => (
          <div key={sch._id} className="p-6 space-y-4 transition-colors" style={panel(isLight)}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>{sch.name}</h3>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={sch.active}
                  onChange={() => handleToggleSchedule(sch._id)}
                />
                <span className="slider"></span>
              </label>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl transition-colors" style={{
              background: isLight ? 'rgba(0, 0, 0, 0.16)' : P.darkElevated,
              border: isLight ? '1px solid rgba(0, 113, 227, 0.30)' : `1px solid ${P.darkBorder}`,
            }}>
              <div>
                <div className="text-[10px]" style={mutedStyle(isLight)}>Scheduled Time</div>
                <div className="hud-title text-xl font-extrabold" style={{ color: isLight ? P.oliveDark : P.sage }}>{sch.time}</div>
              </div>
              <div className="text-right">
                <div className="text-[10px]" style={mutedStyle(isLight)}>Frequency</div>
                <div className="text-xs font-bold flex items-center gap-1 justify-end" style={{ color: isLight ? P.roseDark : P.softPink }}>
                  <Repeat className="w-3 h-3" /> {sch.repeat}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>
              <span>Target: <strong>{sch.deviceName}</strong></span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold" style={sch.action === 'TURN_ON' ? {
                background: isLight ? 'rgba(0, 0, 0, 0.28)' : 'rgba(0, 113, 227, 0.25)',
                color: isLight ? P.oliveDark : P.sage,
                border: isLight ? '1px solid rgba(0, 113, 227, 0.40)' : `1px solid ${P.darkBorder}`,
              } : {
                background: isLight ? 'rgba(0, 113, 227, 0.70)' : 'rgba(255, 59, 48, 0.22)',
                color: isLight ? P.roseDark : '#F6A5B5',
                border: isLight ? '1px solid rgba(255, 59, 48, 0.40)' : '1px solid rgba(255, 59, 48, 0.45)',
              }}>
                {sch.action}
              </span>
            </div>

            <button
              onClick={() => handleDeleteSchedule(sch._id)}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-all"
              style={{
                background: isLight ? 'rgba(0, 113, 227, 0.60)' : 'rgba(255, 59, 48, 0.18)',
                color: isLight ? P.roseDark : '#F6A5B5',
                border: isLight ? '1px solid rgba(255, 59, 48, 0.35)' : '1px solid rgba(255, 59, 48, 0.35)',
              }}
            >
              <Trash2 className="w-3.5 h-3.5" /> Remove Schedule
            </button>
          </div>
        ))}
      </div>

      {/* Add Schedule Modal */}
      {showAddModal && (
        <div 
          onClick={() => setShowAddModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={modalOverlay(isLight)}
        >
          <form 
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreateSchedule} 
            className="p-6 w-full max-w-md shadow-2xl rounded-2xl space-y-4 animate-in zoom-in-95"
            style={{
              background: isLight ? 'rgba(255, 255, 255, 0.98)' : P.darkSidebar,
              border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }}
          >
            <h3 className="hud-title text-lg font-bold" style={{ color: isLight ? P.oliveDark : P.sage }}>Program Device Schedule</h3>

            <div>
              <label className="text-xs font-semibold block mb-1" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>Schedule Label</label>
              <input
                type="text"
                required
                placeholder="e.g. Morning Living Light"
                value={schName}
                onChange={(e) => setSchName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs focus:outline-none"
                style={inputStyle(isLight)}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold block mb-1" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>Time (24h)</label>
                <input
                  type="time"
                  required
                  value={schTime}
                  onChange={(e) => setSchTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs focus:outline-none"
                  style={inputStyle(isLight)}
                />
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>Repeat</label>
                <select
                  value={schRepeat}
                  onChange={(e) => setSchRepeat(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-xs focus:outline-none"
                  style={inputStyle(isLight)}
                >
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Once">Once</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>Device</label>
              <select
                value={targetDevId}
                onChange={(e) => setTargetDevId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs focus:outline-none"
                style={inputStyle(isLight)}
              >
                {devices.map(d => (
                  <option key={d._id} value={d._id}>{d.name} ({d.room})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>Action</label>
              <select
                value={schAction}
                onChange={(e) => setSchAction(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs focus:outline-none"
                style={inputStyle(isLight)}
              >
                <option value="TURN_ON">TURN ON</option>
                <option value="TURN_OFF">TURN OFF</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="py-2.5 rounded-xl text-xs font-bold transition-colors"
                style={{
                  background: isLight ? 'rgba(0, 0, 0, 0.22)' : P.darkElevated,
                  color: isLight ? P.textSecondary : P.darkTextSecondary,
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="py-2.5 rounded-xl font-bold text-xs shadow-md transition-transform hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${P.olive}, ${P.oliveDark})`,
                  color: '#FFFFFF',
                  boxShadow: '0 4px 16px rgba(0, 113, 227, 0.30)',
                }}
              >
                Save Schedule
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
