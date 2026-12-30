import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { FileText, Download } from 'lucide-react';
import { P, panel, subPanel, headerStyle, mutedStyle, accentStyle, badge } from '../../utils/palette';

export const ActivityReports = () => {
  const { theme } = useApp();
  const isLight = theme === 'light';
  const [period, setPeriod] = useState('daily');
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchReport();
  }, [period]);

  const fetchReport = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/reports?period=${period}`);
      if (res.ok) {
        const data = await res.json();
        setReportData(data);
      }
    } catch (e) {}
    setLoading(false);
  };

  const handleDownloadCSV = () => {
    if (!reportData) return;
    const headers = 'ID,Timestamp,Type,Message\n';
    const rows = reportData.activityLogs.map(l => `"${l.id}","${l.timestamp}","${l.type}","${l.message.replace(/"/g, '""')}"`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nexus_smarthome_report_${period}_${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 flex flex-wrap items-center justify-between gap-4 transition-colors" style={panel(isLight)}>
        <div>
          <h2 className="hud-title text-xl font-bold flex items-center gap-3" style={{ color: isLight ? P.oliveDark : P.sage }}>
            <FileText className="w-6 h-6" style={{ color: isLight ? P.oliveDark : P.sage }} />
            System Audit & Activity Reports
          </h2>
          <p className="text-xs mt-1" style={mutedStyle(isLight)}>
            Export activity logs and review system telemetry summaries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-1 p-1 rounded-xl transition-colors" style={{
            background: isLight ? 'rgba(0, 0, 0, 0.20)' : P.darkElevated,
            border: isLight ? '1px solid rgba(0, 113, 227, 0.35)' : `1px solid ${P.darkBorder}`,
          }}>
            {['daily', 'weekly', 'monthly'].map(p => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className="px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all"
                style={period === p ? {
                  background: P.olive,
                  color: '#FFFFFF',
                  boxShadow: '0 3px 10px rgba(0, 113, 227, 0.35)',
                } : {
                  color: isLight ? P.textSecondary : P.darkTextSecondary,
                  background: 'transparent',
                }}
              >
                {p}
              </button>
            ))}
          </div>

          <button
            onClick={handleDownloadCSV}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold shadow-md transition-all hover:scale-105"
            style={{
              background: `linear-gradient(135deg, ${P.olive}, ${P.oliveDark})`,
              color: '#FFFFFF',
              boxShadow: '0 4px 16px rgba(0, 113, 227, 0.30)',
            }}
          >
            <Download className="w-4 h-4" /> Download CSV Report
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      {reportData && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 transition-colors" style={panel(isLight)}>
            <div className="text-[10px] font-bold uppercase hud-title" style={mutedStyle(isLight)}>Total Energy Used</div>
            <div className="text-2xl font-extrabold mt-1" style={{ color: isLight ? P.oliveDark : P.sage }}>{reportData.summary.totalEnergyKwh} kWh</div>
          </div>
          <div className="p-5 transition-colors" style={panel(isLight)}>
            <div className="text-[10px] font-bold uppercase hud-title" style={mutedStyle(isLight)}>Cost Estimate</div>
            <div className="text-2xl font-extrabold mt-1" style={{ color: isLight ? P.amberDark : '#E2B772' }}>${reportData.summary.costEstimate}</div>
          </div>
          <div className="p-5 transition-colors" style={panel(isLight)}>
            <div className="text-[10px] font-bold uppercase hud-title" style={mutedStyle(isLight)}>Security Incidents</div>
            <div className="text-2xl font-extrabold mt-1" style={{ color: isLight ? P.roseDark : '#F6A5B5' }}>{reportData.summary.securityEventsCount}</div>
          </div>
          <div className="p-5 transition-colors" style={panel(isLight)}>
            <div className="text-[10px] font-bold uppercase hud-title" style={mutedStyle(isLight)}>System Health</div>
            <div className="text-2xl font-extrabold mt-1" style={{ color: isLight ? P.oliveDark : P.sage }}>{reportData.summary.systemHealth}</div>
          </div>
        </div>
      )}

      {/* Activity Table */}
      <div className="p-6 space-y-4 transition-colors" style={panel(isLight)}>
        <h3 className="hud-title text-sm font-bold" style={{ color: isLight ? P.oliveDark : P.sage }}>Recent Activity Logs</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="uppercase text-[10px] hud-title" style={{
                borderBottom: isLight ? '1px solid rgba(0, 0, 0, 0.45)' : `1px solid ${P.darkBorder}`,
                color: isLight ? P.textMuted : P.darkTextMuted,
              }}>
                <th className="p-3">Timestamp</th>
                <th className="p-3">Event Category</th>
                <th className="p-3">Log Message</th>
              </tr>
            </thead>
            <tbody style={{ divideColor: isLight ? 'rgba(0, 0, 0, 0.30)' : P.darkBorder }}>
              {reportData?.activityLogs.map((log, idx) => (
                <tr
                  key={log.id || idx}
                  className="transition-colors"
                  style={{
                    borderBottom: isLight ? '1px solid rgba(0, 0, 0, 0.25)' : `1px solid ${P.darkBorder}`,
                    color: isLight ? P.textPrimary : P.darkTextPrimary,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = isLight ? 'rgba(0, 0, 0, 0.16)' : P.darkCardHover;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <td className="p-3 whitespace-nowrap font-mono" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold" style={badge(log.type === 'SECURITY' ? 'danger' : 'info', isLight)}>
                      {log.type}
                    </span>
                  </td>
                  <td className="p-3 font-medium">{log.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
