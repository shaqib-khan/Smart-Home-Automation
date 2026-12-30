import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, Plus, Trash2, Database, Users, ShieldAlert, Activity } from 'lucide-react';
import { P, panel, mutedStyle, modalOverlay, inputStyle, btnPrimary } from '../../utils/palette';

export const AdminPanel = () => {
  const { user, token, devices, fetchDevices, addToast, theme } = useApp();
  const isLight = theme === 'light';
  const [usersList, setUsersList] = useState([]);
  const [logsList, setLogsList] = useState([]);
  const [showAddDeviceModal, setShowAddDeviceModal] = useState(false);
  const [newDevName, setNewDevName] = useState('');
  const [newDevRoom, setNewDevRoom] = useState('Living Room');
  const [newDevCategory, setNewDevCategory] = useState('Lighting');
  const [newDevWatts, setNewDevWatts] = useState(25);

  useEffect(() => {
    if (user?.role === 'admin' && token) {
      fetchUsers();
      fetchLogs();
    }
  }, [user, token]);

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setUsersList(data);
      }
    } catch (e) {}
  };

  const fetchLogs = async () => {
    try {
      const res = await fetch('/api/admin/logs', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setLogsList(Array.isArray(data) ? data : []);
      }
    } catch (e) {}
  };

  const handleDeleteUser = async (id) => {
    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        addToast('User account removed', 'info');
        fetchUsers();
      }
    } catch (e) {}
  };

  const handleDeleteDevice = async (id) => {
    try {
      const res = await fetch(`/api/devices/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        addToast('Device removed from inventory', 'info');
        fetchDevices();
      }
    } catch (e) {}
  };

  const handleAddDevice = async (e) => {
    e.preventDefault();
    if (!newDevName) return;

    try {
      const res = await fetch('/api/devices', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name: newDevName,
          room: newDevRoom,
          category: newDevCategory,
          powerWatts: Number(newDevWatts)
        })
      });

      if (res.ok) {
        setShowAddDeviceModal(false);
        setNewDevName('');
        addToast('New IoT Device registered successfully', 'success');
        fetchDevices();
      }
    } catch (e) {}
  };

  if (user?.role !== 'admin') {
    return (
      <div className="p-10 text-center space-y-3" style={panel(isLight)}>
        <ShieldAlert className="w-10 h-10 mx-auto" style={{ color: P.rose }} />
        <h2 className="text-lg font-semibold" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
          Administrator Access Required
        </h2>
        <p className="text-xs max-w-md mx-auto" style={mutedStyle(isLight)}>
          Your account ({user?.email}) has resident privileges. Sign in with an administrator account to access the NEXUS Admin Console.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 flex flex-wrap items-center justify-between gap-4 transition-colors" style={panel(isLight)}>
        <div>
          <h2 className="hud-title text-xl font-semibold flex items-center gap-3" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
            <Settings className="w-5 h-5" style={{ color: isLight ? P.olive : P.oliveLight }} />
            Administrator Portal & System Management
          </h2>
          <p className="text-xs mt-1" style={mutedStyle(isLight)}>
            CRUD device registry, manage user access levels, and inspect audit logs.
          </p>
        </div>

        <button
          onClick={() => setShowAddDeviceModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium shadow-md transition-all hover:opacity-90 active:scale-95"
          style={btnPrimary(isLight)}
        >
          <Plus className="w-4 h-4" /> Add Smart Device
        </button>
      </div>

      {/* Admin Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Device Management Table */}
        <div className="p-6 space-y-4 transition-colors" style={panel(isLight)}>
          <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
            <Database className="w-4 h-4" style={{ color: isLight ? P.olive : P.oliveLight }} />
            Registered IoT Devices ({devices.length})
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="text-[11px]" style={{
                  borderBottom: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
                  color: isLight ? P.textMuted : P.darkTextMuted,
                }}>
                  <th className="p-2.5 font-medium">Name</th>
                  <th className="p-2.5 font-medium">Room</th>
                  <th className="p-2.5 font-medium">Watts</th>
                  <th className="p-2.5 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {devices.map(d => (
                  <tr
                    key={d._id}
                    className="transition-colors"
                    style={{
                      borderBottom: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
                      color: isLight ? P.textPrimary : P.darkTextPrimary,
                    }}
                  >
                    <td className="p-2.5 font-medium">{d.name}</td>
                    <td className="p-2.5" style={mutedStyle(isLight)}>{d.room}</td>
                    <td className="p-2.5 font-mono font-semibold tabular-nums" style={{ color: isLight ? P.amberDark : '#FF9F0A' }}>{d.powerWatts}W</td>
                    <td className="p-2.5 text-right">
                      <button
                        onClick={() => handleDeleteDevice(d._id)}
                        className="p-1.5 rounded-full transition-all active:scale-90"
                        style={{
                          background: isLight ? 'rgba(255, 59, 48, 0.10)' : 'rgba(255, 69, 58, 0.20)',
                          color: isLight ? P.roseDark : '#FF453A',
                        }}
                        title="Delete Device"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* User Management List */}
        <div className="p-6 space-y-4 transition-colors" style={panel(isLight)}>
          <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
            <Users className="w-4 h-4" style={{ color: isLight ? P.olive : P.oliveLight }} />
            Registered User Accounts ({usersList.length})
          </h3>

          <div className="space-y-2.5">
            {usersList.map(u => (
              <div key={u._id} className="flex items-center justify-between p-3.5 rounded-2xl text-xs transition-colors" style={{
                background: isLight ? '#F5F5F7' : P.darkElevated,
                border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
              }}>
                <div>
                  <div className="font-semibold" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>{u.name}</div>
                  <div className="text-[11px]" style={mutedStyle(isLight)}>{u.email}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase" style={{
                    background: u.role === 'admin'
                      ? (isLight ? 'rgba(0, 113, 227, 0.12)' : 'rgba(10, 132, 255, 0.22)')
                      : (isLight ? 'rgba(52, 199, 89, 0.12)' : 'rgba(48, 209, 88, 0.20)'),
                    color: u.role === 'admin'
                      ? (isLight ? P.olive : P.oliveLight)
                      : (isLight ? P.sageDark : '#30D158'),
                  }}>
                    {u.role}
                  </span>
                  {u.email !== user?.email && (
                    <button
                      onClick={() => handleDeleteUser(u._id)}
                      className="p-1.5 rounded-full transition-all active:scale-90"
                      style={{
                        background: isLight ? 'rgba(255, 59, 48, 0.10)' : 'rgba(255, 69, 58, 0.20)',
                        color: isLight ? P.roseDark : '#FF453A',
                      }}
                      title="Remove User"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Audit Logs */}
      <div className="p-6 space-y-4" style={panel(isLight)}>
        <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
          <Activity className="w-4 h-4" style={{ color: isLight ? P.olive : P.oliveLight }} />
          System Audit Logs ({logsList.length})
        </h3>
        {logsList.length === 0 ? (
          <p className="text-xs" style={mutedStyle(isLight)}>No recent audit events recorded.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto pr-1">
            {logsList.slice(0, 10).map((log, idx) => (
              <div key={log._id || idx} className="p-3 rounded-xl text-xs flex items-center justify-between gap-3" style={{
                background: isLight ? '#F5F5F7' : P.darkElevated,
                border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
              }}>
                <span className="truncate font-medium" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
                  {log.message || log.action || 'System event'}
                </span>
                <span className="text-[10px] shrink-0 tabular-nums" style={mutedStyle(isLight)}>
                  {log.timestamp ? new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Device Modal */}
      {showAddDeviceModal && (
        <div
          onClick={() => setShowAddDeviceModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={modalOverlay(isLight)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAddDevice}
            className="p-6 w-full max-w-md shadow-2xl rounded-[24px] space-y-4 ios-spring-in"
            style={{
              background: isLight ? 'rgba(255, 255, 255, 0.94)' : 'rgba(29, 29, 31, 0.94)',
              border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
              backdropFilter: 'saturate(180%) blur(20px)',
              WebkitBackdropFilter: 'saturate(180%) blur(20px)',
            }}
          >
            <h3 className="text-lg font-semibold" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>Register New Smart Device</h3>

            <div>
              <label className="text-xs font-medium block mb-1" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>Device Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Garden Light"
                value={newDevName}
                onChange={(e) => setNewDevName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-xs focus:outline-none"
                style={inputStyle(isLight)}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium block mb-1" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>Room</label>
                <select
                  value={newDevRoom}
                  onChange={(e) => setNewDevRoom(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs focus:outline-none"
                  style={inputStyle(isLight)}
                >
                  <option value="Living Room">Living Room</option>
                  <option value="Bedroom">Bedroom</option>
                  <option value="Kitchen">Kitchen</option>
                  <option value="Bathroom">Bathroom</option>
                  <option value="Garage">Garage</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium block mb-1" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>Category</label>
                <select
                  value={newDevCategory}
                  onChange={(e) => setNewDevCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs focus:outline-none"
                  style={inputStyle(isLight)}
                >
                  <option value="Lighting">Lighting</option>
                  <option value="Climate">Climate</option>
                  <option value="Appliance">Appliance</option>
                  <option value="Utility">Utility</option>
                  <option value="Security">Security</option>
                  <option value="Entertainment">Entertainment</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-medium block mb-1" style={{ color: isLight ? P.textSecondary : P.darkTextSecondary }}>Power Consumption (Watts)</label>
              <input
                type="number"
                min="1"
                required
                value={newDevWatts}
                onChange={(e) => setNewDevWatts(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-xs focus:outline-none"
                style={inputStyle(isLight)}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAddDeviceModal(false)}
                className="py-2.5 rounded-full text-xs font-medium transition-colors"
                style={{
                  background: isLight ? '#F5F5F7' : P.darkElevated,
                  color: isLight ? P.textSecondary : P.darkTextSecondary,
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="py-2.5 rounded-full font-medium text-xs shadow-md transition-all active:scale-95"
                style={btnPrimary(isLight)}
              >
                Add Device
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
