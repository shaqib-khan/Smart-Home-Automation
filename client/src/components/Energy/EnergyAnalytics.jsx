import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Zap, TrendingUp, DollarSign, PieChart as PieIcon } from 'lucide-react';
import { AreaChart } from './AreaChart';
import { DonutChart } from './DonutChart';
import { P, panel, subPanel, headerStyle, mutedStyle, accentStyle } from '../../utils/palette';

export const EnergyAnalytics = () => {
  const { energyData, devices, theme } = useApp();
  const isLight = theme === 'light';
  const [timeframe, setTimeframe] = useState('daily');

  const hourlyLogs = (energyData?.hourlyLogs || [
    { time: '00:00', kwh: 1.2 },
    { time: '04:00', kwh: 0.8 },
    { time: '08:00', kwh: 2.4 },
    { time: '12:00', kwh: 3.1 },
    { time: '16:00', kwh: 2.8 },
    { time: '20:00', kwh: 4.2 }
  ]).map((item) => ({
    time: item.time,
    'Power Load (kWh)': item.kwh
  }));

  const activeDevices = devices.map((d) => ({
    name: d.name,
    power: d.state ? d.powerWatts : 0
  })).filter((d) => d.power > 0);

  const fallbackDonutData = [
    { name: 'HVAC System', power: 1200 },
    { name: 'Smart Lighting', power: 350 },
    { name: 'EV Charger', power: 2400 },
    { name: 'Refrigeration', power: 450 }
  ];

  const donutData = activeDevices.length > 0 ? activeDevices : fallbackDonutData;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 flex flex-wrap items-center justify-between gap-4 transition-colors" style={panel(isLight)}>
        <div>
          <h2 className="hud-title text-xl font-bold flex items-center gap-3" style={{ color: isLight ? P.oliveDark : P.sage }}>
            <Zap className="w-6 h-6" style={{ color: isLight ? P.oliveDark : P.sage }} />
            Smart Energy Grid & Power Consumption Analytics
          </h2>
          <p className="text-xs mt-1" style={mutedStyle(isLight)}>
            Real-time wattage monitoring, Tremor AreaChart & DonutChart telemetry, and energy efficiency analytics.
          </p>
        </div>

        {/* Timeframe selector */}
        <div className="flex items-center gap-1 p-1 rounded-xl transition-colors" style={{
          background: isLight ? 'rgba(0, 0, 0, 0.20)' : P.darkElevated,
          border: isLight ? '1px solid rgba(0, 113, 227, 0.35)' : `1px solid ${P.darkBorder}`,
        }}>
          {['daily', 'weekly', 'monthly'].map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className="px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all"
              style={timeframe === tf ? {
                background: P.olive,
                color: '#FFFFFF',
                boxShadow: '0 3px 10px rgba(0, 113, 227, 0.35)',
              } : {
                color: isLight ? P.textSecondary : P.darkTextSecondary,
                background: 'transparent',
              }}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Energy Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 transition-colors" style={panel(isLight)}>
          <div className="text-[10px] font-bold uppercase hud-title" style={mutedStyle(isLight)}>Daily Consumption</div>
          <div className="text-2xl font-extrabold mt-1" style={{ color: isLight ? P.oliveDark : P.sage }}>{energyData?.dailyKwh || 14.5} kWh</div>
          <div className="text-xs mt-1" style={mutedStyle(isLight)}>Avg 0.60 kWh / Hour</div>
        </div>

        <div className="p-5 transition-colors" style={panel(isLight)}>
          <div className="text-[10px] font-bold uppercase hud-title" style={mutedStyle(isLight)}>Weekly Projection</div>
          <div className="text-2xl font-extrabold mt-1" style={{ color: isLight ? P.roseDark : P.softPink }}>{energyData?.weeklyKwh || 101.5} kWh</div>
          <div className="text-xs mt-1" style={mutedStyle(isLight)}>7 Days Cumulative</div>
        </div>

        <div className="p-5 transition-colors" style={panel(isLight)}>
          <div className="text-[10px] font-bold uppercase hud-title" style={mutedStyle(isLight)}>Monthly Usage</div>
          <div className="text-2xl font-extrabold mt-1" style={{ color: isLight ? P.oliveDark : P.sage }}>{energyData?.monthlyKwh || 435.0} kWh</div>
          <div className="text-xs mt-1" style={mutedStyle(isLight)}>30 Days Projection</div>
        </div>

        <div className="p-5 transition-colors" style={panel(isLight)}>
          <div className="text-[10px] font-bold uppercase hud-title" style={mutedStyle(isLight)}>Estimated Cost ($)</div>
          <div className="text-2xl font-extrabold mt-1" style={{ color: isLight ? P.amberDark : '#E2B772' }}>${energyData?.estimatedCost || 2.18}</div>
          <div className="text-xs mt-1" style={mutedStyle(isLight)}>Rate: $0.15 / kWh</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Power Load Trend Area Chart */}
        <div className="lg:col-span-2 p-6 space-y-4 transition-colors" style={panel(isLight)}>
          <div className="flex items-center justify-between">
            <h3 className="hud-title text-sm font-bold flex items-center gap-2" style={{ color: isLight ? P.oliveDark : P.sage }}>
              <TrendingUp className="w-4 h-4" style={{ color: isLight ? P.oliveDark : P.sage }} />
              Power Load Trend (Hourly kWh)
            </h3>
          </div>

          <div className="w-full">
            <AreaChart
              data={hourlyLogs}
              index="time"
              categories={['Power Load (kWh)']}
              colors={['olive']}
              valueFormatter={(number) => `${number} kWh`}
              showLegend={true}
              showGridLines={true}
              fill="gradient"
              className="h-72"
            />
          </div>
        </div>

        {/* Active Power Draw Share Donut Chart */}
        <div className="p-6 space-y-4 flex flex-col justify-between transition-colors" style={panel(isLight)}>
          <div className="flex items-center justify-between">
            <h3 className="hud-title text-sm font-bold flex items-center gap-2" style={{ color: isLight ? P.oliveDark : P.sage }}>
              <PieIcon className="w-4 h-4" style={{ color: isLight ? P.oliveDark : P.sage }} />
              Active Power Draw Share
            </h3>
          </div>

          <div className="w-full h-64 flex items-center justify-center">
            <DonutChart
              data={donutData}
              category="name"
              value="power"
              colors={['olive', 'sage', 'pink', 'amber', 'rose', 'forest']}
              variant="donut"
              showLabel={true}
              valueFormatter={(val) => `${val} W`}
              className="h-56 w-56"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
