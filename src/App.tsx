import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { ScheduleView } from './components/ScheduleView';
import { StudentCabinet } from './components/StudentCabinet';
import { ProgramsView } from './components/ProgramsView';
import { PoolLocationsMap } from './components/PoolLocationsMap';
import { CoachesView } from './components/CoachesView';
import { CoachPortal } from './components/CoachPortal';
import { AdminPanel } from './components/AdminPanel';
import { CommunityChat } from './components/CommunityChat';
import { PhilosophyModal } from './components/PhilosophyModal';
import { BluetoothTrackerModal } from './components/BluetoothTrackerModal';
import { MembershipShopModal } from './components/MembershipShopModal';
import { Waves, Heart, Sparkles, Watch, ShieldCheck } from 'lucide-react';

const MainContent: React.FC = () => {
  const { activeTab, currentRole, activeMotto, t } = useApp();

  const [isPhilosophyOpen, setIsPhilosophyOpen] = useState(false);
  const [isBluetoothOpen, setIsBluetoothOpen] = useState(false);
  const [isMembershipOpen, setIsMembershipOpen] = useState(false);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'schedule':
        return <ScheduleView onOpenMemberships={() => setIsMembershipOpen(true)} />;
      case 'cabinet':
        return (
          <StudentCabinet
            onOpenMemberships={() => setIsMembershipOpen(true)}
            onOpenBluetooth={() => setIsBluetoothOpen(true)}
          />
        );
      case 'coach_portal':
        return <CoachPortal />;
      case 'programs':
        return <ProgramsView />;
      case 'pools':
        return <PoolLocationsMap />;
      case 'coaches':
        return <CoachesView />;
      case 'memberships':
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {t.memberships.title}
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {t.memberships.subtitle}
                </p>
              </div>
              <button
                onClick={() => setIsMembershipOpen(true)}
                className="px-5 py-2.5 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm shadow-md shadow-cyan-600/25 cursor-pointer whitespace-nowrap"
              >
                Купить абонемент онлайн
              </button>
            </div>
            {/* Show StudentCabinet membership details */}
            <StudentCabinet
              onOpenMemberships={() => setIsMembershipOpen(true)}
              onOpenBluetooth={() => setIsBluetoothOpen(true)}
            />
          </div>
        );
      case 'chat':
        return <CommunityChat />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <ScheduleView onOpenMemberships={() => setIsMembershipOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Header */}
      <Header
        onOpenPhilosophy={() => setIsPhilosophyOpen(true)}
        onOpenBluetooth={() => setIsBluetoothOpen(true)}
        onOpenMemberships={() => setIsMembershipOpen(true)}
      />

      {/* Main View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {renderActiveTab()}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/60 py-8 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-cyan-600 flex items-center justify-center text-white">
              <Waves className="w-4 h-4" />
            </div>
            <span className="font-bold text-slate-800 dark:text-slate-200">
              Школа плавания «{activeMotto}»
            </span>
            <span>• Все права защищены © 2026</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPhilosophyOpen(true)}
              className="hover:text-cyan-600 dark:hover:text-cyan-400 font-medium cursor-pointer"
            >
              Философия школы
            </button>
            <button
              onClick={() => setIsBluetoothOpen(true)}
              className="hover:text-cyan-600 dark:hover:text-cyan-400 font-medium cursor-pointer"
            >
              Синхронизация часов (BT)
            </button>
            <button
              onClick={() => setIsMembershipOpen(true)}
              className="hover:text-cyan-600 dark:hover:text-cyan-400 font-medium cursor-pointer"
            >
              Абонементы и тарифы
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <PhilosophyModal
        isOpen={isPhilosophyOpen}
        onClose={() => setIsPhilosophyOpen(false)}
      />

      <BluetoothTrackerModal
        isOpen={isBluetoothOpen}
        onClose={() => setIsBluetoothOpen(false)}
      />

      <MembershipShopModal
        isOpen={isMembershipOpen}
        onClose={() => setIsMembershipOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
