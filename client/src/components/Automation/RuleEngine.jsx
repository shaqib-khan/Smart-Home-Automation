import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sliders, Plus, Play } from 'lucide-react';
import { P, panel, subPanel, headerStyle, mutedStyle, accentStyle, modalOverlay, inputStyle } from '../../utils/palette';

export const RuleEngine = () => {
  const { rules, fetchRules, devices, toggleDevice, addToast, theme } = useApp();
  const isLight = theme === 'light';
  const [showAddModal, setShowAddModal] = useState(false);
  const [ruleName, setRuleName] = useState('');
  const [triggerCondition, setTriggerCondition] = useState('IF Time = 6 PM');
  const [targetDevice, setTargetDevice] = useState(devices[0]?._id || 'dev_1');
  const [targetActionState, setTargetActionState] = useState(true);

  const handleToggleRule = async (id) => {
    try {
      const res = await fetch(`/api/rules/${id}/toggle`, { method: 'PATCH' });
      if (res.ok) {
        addToast('Rule state updated', 'info');
        fetchRules();
      }
    } catch (e) {}
  };

  const handleTestRule = (rule) => {
    toggleDevice(rule.targetDeviceId);
    addToast(`Manually executed rule: "${rule.name}"`, 'success');
  };

  const handleCreateRule = async (e) => {
    e.preventDefault();
    if (!ruleName) return;

    try {
      const devObj = devices.find(d => d._id === targetDevice);
      const actionText = `Turn ${targetActionState ? 'ON' : 'OFF'} ${devObj ? devObj.name : 'Device'}`;

      const res = await fetch('/api/rules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: ruleName,
          trigger: triggerCondition,
          action: actionText,
          targetDeviceId: targetDevice,
          targetState: targetActionState
        })
      });

      if (res.ok) {
        setShowAddModal(false);
        setRuleName('');
        addToast('New automation rule registered', 'success');
        fetchRules();
      }
    } catch (e) {}
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 flex flex-wrap items-center justify-between gap-4 transition-colors" style={panel(isLight)}>
        <div>
          <h2 className="hud-title text-xl font-bold flex items-center gap-3" style={{ color: isLight ? P.oliveDark : P.sage }}>
            <Sliders className="w-6 h-6" style={{ color: isLight ? P.oliveDark : P.sage }} />
            Automation IF-THEN Logic Engine
          </h2>
          <p className="text-xs mt-1" style={mutedStyle(isLight)}>
            Program autonomous micro-rules based on time, temperature, and motion triggers.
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
          <Plus className="w-4 h-4" /> Create Rule
        </button>
      </div>

      {/* Rules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rules.map(rule => (
          <div key={rule._id} className="p-6 space-y-4 relative transition-colors" style={panel(isLight)}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>{rule.name}</h3>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={rule.enabled}
                  onChange={() => handleToggleRule(rule._id)}
                />
                <span className="slider"></span>
              </label>
            </div>

            {/* Condition Cards */}
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl transition-colors" style={{
                background: isLight ? 'rgba(0, 0, 0, 0.16)' : P.darkElevated,
                border: isLight ? '1px solid rgba(0, 113, 227, 0.30)' : `1px solid ${P.darkBorder}`,
              }}>
                <span className="text-[10px] font-bold uppercase hud-title block" style={{ color: isLight ? P.oliveDark : P.sage }}>IF CONDITION</span>
                <span className="font-semibold" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>{rule.trigger}</span>
              </div>
              <div className="p-2.5 rounded-xl transition-colors" style={{
                background: isLight ? 'rgba(0, 0, 0, 0.22)' : P.darkElevated,
                border: isLight ? '1px solid rgba(0, 113, 227, 0.35)' : `1px solid ${P.darkBorder}`,
              }}>
                <span className="text-[10px] font-bold uppercase hud-title block" style={{ color: isLight ? P.oliveDark : P.sage }}>THEN ACTION</span>
                <span className="font-semibold" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>{rule.action}</span>
              </div>
            </div>

            {/* Test Trigger Button */}
            <button
              onClick={() => handleTestRule(rule)}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold transition-all"
              style={{
                background: isLight ? 'rgba(0, 0, 0, 0.22)' : P.darkElevated,
                border: isLight ? '1px solid rgba(0, 113, 227, 0.30)' : `1px solid ${P.darkBorder}`,
                color: isLight ? P.textSecondary : P.darkTextSecondary,
              }}
            >
              <Play className="w-3.5 h-3.5" style={{ color: isLight ? P.oliveDark : P.sage }} /> Test Rule Logic
            </button>
          </div>
        ))}
      </div>

      {/* Create Rule Modal */}
      {showAddModal && (
        <div 
          onClick={() => setShowAddModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={modalOverlay(isLight)}
        >
          <form 
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreateRule} 
            className="p-6 w-full max-w-md shadow-2xl rounded-2xl space-y-4 animate-in zoom-in-95"
            style={{
              background: isLight ? 'rgba(255, 255, 255, 0.98)' : P.darkSidebar,
              border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }}
          >
            <h3 className="hud-title text-lg font-bold" style={{ color: isLight ? P.oliveDark : P.sage }}>Configure Automation Rule</h3>

            <div>
              <label className="text-xs font-semibold block mb-1" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>Rule Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Night Cooling"
                value={ruleName}
                onChange={(e) => setRuleName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs focus:outline-none"
                style={inputStyle(isLight)}
              />
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>Trigger Condition (IF)</label>
              <select
                value={triggerCondition}
                onChange={(e) => setTriggerCondition(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs focus:outline-none"
                style={inputStyle(isLight)}
              >
                <option value="IF Time = 6 PM">IF Time = 6:00 PM</option>
                <option value="IF Temperature > 30°C">IF Temperature &gt; 30°C</option>
                <option value="IF Motion Detected">IF Motion Detected</option>
                <option value="IF Leaving Home">IF Security Armed Away</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold block mb-1" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>Target Appliance (THEN)</label>
              <select
                value={targetDevice}
                onChange={(e) => setTargetDevice(e.target.value)}
                className="w-full px-3 py-2 rounded-xl text-xs focus:outline-none"
                style={inputStyle(isLight)}
              >
                {devices.map(d => (
                  <option key={d._id} value={d._id}>{d.name} ({d.room})</option>
                ))}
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
                Save Automation
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
