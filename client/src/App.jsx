import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard/Dashboard';
import { HouseFloorPlan } from './components/3D/HouseFloorPlan';
import { DeviceGrid } from './components/Devices/DeviceGrid';
import { RoomManagement } from './components/Rooms/RoomManagement';
import { SecurityPanel } from './components/Security/SecurityPanel';
import { RuleEngine } from './components/Automation/RuleEngine';
import { ScheduleManager } from './components/Schedules/ScheduleManager';
import { EnergyAnalytics } from './components/Energy/EnergyAnalytics';
import { VoiceControl } from './components/Voice/VoiceControl';
import { ActivityReports } from './components/Reports/ActivityReports';
import { AdminPanel } from './components/Admin/AdminPanel';
import { AuthModal } from './components/Auth/AuthModal';
import { ToastContainer } from './components/Toast/ToastContainer';
import { ArrowLeft, ShieldCheck, Sun, Moon, LogOut } from 'lucide-react';
import { P } from './utils/palette';

const MainContent = () => {
  const { activeTab } = useApp();

  return (
    <main key={activeTab} className="flex-1 w-full min-w-0 ios-page-enter">
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'floorplan' && <HouseFloorPlan />}
      {activeTab === 'devices' && <DeviceGrid />}
      {activeTab === 'rooms' && <RoomManagement />}
      {activeTab === 'security' && <SecurityPanel />}
      {activeTab === 'automation' && <RuleEngine />}
      {activeTab === 'schedules' && <ScheduleManager />}
      {activeTab === 'energy' && <EnergyAnalytics />}
      {activeTab === 'voice' && <VoiceControl />}
      {activeTab === 'reports' && <ActivityReports />}
      {activeTab === 'admin' && <AdminPanel />}
    </main>
  );
};

const SeparateAdminLayout = () => {
  const { user, theme, setTheme, setIsAdminPortal, handleLogout } = useApp();
  const isLight = theme === 'light';

  return (
    <div className="min-h-screen flex flex-col text-[var(--text-primary)] transition-colors duration-300 overflow-x-hidden">
      <header
        style={{
          background: isLight ? 'rgba(255, 255, 255, 0.82)' : 'rgba(22, 22, 23, 0.85)',
          borderBottom: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
          backdropFilter: 'saturate(180%) blur(20px)',
          WebkitBackdropFilter: 'saturate(180%) blur(20px)',
        }}
        className="sticky top-0 z-40 w-full px-4 sm:px-8 py-3 mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAdminPortal(false)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all active:scale-95"
            style={{
              background: isLight ? '#F5F5F7' : P.darkElevated,
              border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
              color: isLight ? P.olive : P.oliveLight,
            }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Smart Home</span>
          </button>
          <div className="flex items-center gap-2 pl-2">
            <ShieldCheck className="w-5 h-5" style={{ color: isLight ? P.olive : P.oliveLight }} />
            <div>
              <h1 className="text-base sm:text-lg font-semibold tracking-tight" style={{ color: isLight ? P.textPrimary : P.darkTextPrimary }}>
                NEXUS Admin Console
              </h1>
              <p className="text-[10px]" style={{ color: isLight ? P.textMuted : P.darkTextMuted }}>
                Isolated System & Access Management
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full transition-all hover:opacity-80"
            style={{
              background: isLight ? '#F5F5F7' : P.darkCard,
              border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
            }}
            title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {isLight
              ? <Moon className="w-4 h-4" style={{ color: P.textPrimary }} />
              : <Sun className="w-4 h-4" style={{ color: '#FF9F0A' }} />}
          </button>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
            style={{
              background: isLight ? 'rgba(0, 113, 227, 0.10)' : 'rgba(10, 132, 255, 0.18)',
              color: isLight ? P.olive : P.oliveLight,
            }}>
            <span>{user?.name}</span>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 rounded-full transition-colors"
            style={{ color: isLight ? P.textMuted : P.darkTextMuted }}
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 pb-12 ios-page-enter">
        <AdminPanel />
      </div>
    </div>
  );
};

const AppShell = () => {
  const { user, token, authChecking, isAdminPortal } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);

  if (authChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)] text-[var(--text-muted)] text-xs font-medium">
        Verifying session…
      </div>
    );
  }

  if (!user || !token) {
    return (
      <>
        <AuthModal fullScreen />
        <ToastContainer />
      </>
    );
  }

  if (isAdminPortal && user.role === 'admin') {
    return (
      <>
        <SeparateAdminLayout />
        <ToastContainer />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col text-[var(--text-primary)] transition-colors duration-300 overflow-x-hidden">
      <Navbar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
      />
      <div className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 pb-24 lg:pb-12 flex flex-col lg:flex-row lg:items-start gap-6">
        <Sidebar
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
        />
        <MainContent />
      </div>
      <AuthModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
