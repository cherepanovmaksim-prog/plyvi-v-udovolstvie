import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Waves,
  Calendar,
  User as UserIcon,
  Award,
  MapPin,
  Users,
  CreditCard,
  MessageSquare,
  ShieldCheck,
  Watch,
  Sun,
  Moon,
  Globe,
  Bell,
  Sparkles,
  AlertTriangle,
  ChevronDown,
} from 'lucide-react';
import { Language, UserRole } from '../types';

interface Props {
  onOpenPhilosophy: () => void;
  onOpenBluetooth: () => void;
  onOpenMemberships: () => void;
}

export const Header: React.FC<Props> = ({
  onOpenPhilosophy,
  onOpenBluetooth,
  onOpenMemberships,
}) => {
  const {
    t,
    theme,
    toggleTheme,
    language,
    setLanguage,
    currentRole,
    setCurrentRole,
    activeMotto,
    activeTab,
    setActiveTab,
    bluetooth,
    membership,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
  } = useApp();

  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [notifMenuOpen, setNotifMenuOpen] = useState(false);

  const unreadNotifs = notifications.filter((n) => !n.read);

  const navItems = [
    { id: 'schedule', label: t.nav.schedule, icon: Calendar },
    { id: 'cabinet', label: t.nav.myProfile, icon: UserIcon },
    { id: 'programs', label: t.nav.progress, icon: Award },
    { id: 'pools', label: t.nav.pools, icon: MapPin },
    { id: 'coaches', label: t.nav.coaches, icon: Users },
    { id: 'memberships', label: t.nav.memberships, icon: CreditCard },
    { id: 'chat', label: t.nav.chat, icon: MessageSquare },
  ];

  if (currentRole === 'coach') {
    navItems.splice(1, 0, { id: 'coach_portal', label: t.coachPortal.title, icon: ShieldCheck });
  }

  if (currentRole === 'admin') {
    navItems.push({ id: 'admin', label: t.nav.admin, icon: ShieldCheck });
  }

  const roleLabels: Record<UserRole, string> = {
    student: t.roles.student,
    coach: t.roles.coach,
    admin: t.roles.admin,
  };

  const isExpiring = membership.remainingSessions <= 2 || membership.status === 'expiring_soon';

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      {/* Top micro-bar with expiration reminder & philosophy slogan */}
      <div className="bg-gradient-to-r from-cyan-600 via-teal-600 to-sky-700 text-white text-xs px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenPhilosophy}
            className="flex items-center gap-1.5 font-medium hover:underline hover:text-cyan-100 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            <span>Девиз школы: «{activeMotto}»</span>
            <span className="text-[10px] bg-white/20 px-1.5 py-0.2 rounded-full ml-1">Подробнее</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          {isExpiring && (
            <button
              onClick={onOpenMemberships}
              className="flex items-center gap-1.5 bg-amber-500/90 hover:bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full font-semibold transition-all shadow-sm cursor-pointer"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Осталось {membership.remainingSessions} зан. (до {membership.endDate}) • Продлить</span>
            </button>
          )}

          {/* Quick Bluetooth status in topbar */}
          <button
            onClick={onOpenBluetooth}
            className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
              bluetooth.connected
                ? 'bg-emerald-500/90 text-white animate-pulse'
                : 'bg-black/20 hover:bg-black/30 text-white'
            }`}
          >
            <Watch className="w-3 h-3" />
            {bluetooth.connected ? (
              <span>
                {bluetooth.deviceName.split(' ')[0]} • {bluetooth.heartRate} bpm
              </span>
            ) : (
              <span>Подключить часы</span>
            )}
          </button>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Slogan */}
          <div
            onClick={() => setActiveTab('schedule')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-600 to-teal-400 flex items-center justify-center text-white shadow-md shadow-cyan-500/30 group-hover:scale-105 transition-transform">
              <Waves className="w-6 h-6" />
            </div>
            <div>
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
                {t.appName}
              </span>
              <span className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400">
                {t.tagline}
              </span>
            </div>
          </div>

          {/* Center Nav tabs */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-600 dark:text-cyan-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Notifications, Role, Language, Theme */}
          <div className="flex items-center gap-2">
            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                onClick={() => setNotifMenuOpen(!notifMenuOpen)}
                className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                title={t.common.notifications}
              >
                <Bell className="w-5 h-5" />
                {unreadNotifs.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-ping" />
                )}
                {unreadNotifs.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] text-[10px] font-bold rounded-full bg-rose-500 text-white flex items-center justify-center px-1">
                    {unreadNotifs.length}
                  </span>
                )}
              </button>

              {notifMenuOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                      {t.common.notifications}
                    </span>
                    {unreadNotifs.length > 0 && (
                      <button
                        onClick={markAllNotificationsAsRead}
                        className="text-xs text-cyan-600 dark:text-cyan-400 hover:underline"
                      >
                        {t.common.markAllRead}
                      </button>
                    )}
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60 mt-2">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-400 py-4 text-center">
                        {t.common.noNotifications}
                      </p>
                    ) : (
                      notifications.slice(0, 5).map((n) => (
                        <div
                          key={n.id}
                          onClick={() => {
                            markNotificationAsRead(n.id);
                            if (n.actionUrl) {
                              setActiveTab(n.actionUrl);
                              setNotifMenuOpen(false);
                            }
                          }}
                          className={`py-2.5 px-1 cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded-lg ${
                            !n.read ? 'bg-cyan-50/40 dark:bg-cyan-950/20' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                              {n.title}
                            </span>
                            {!n.read && (
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0 mt-1" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                            {n.message}
                          </p>
                          <span className="text-[10px] text-slate-400 mt-1 block">
                            {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setRoleMenuOpen(!roleMenuOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-cyan-500" />
                <span className="hidden sm:inline">{roleLabels[currentRole]}</span>
                <span className="sm:hidden uppercase">{currentRole[0]}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {roleMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-2 z-50">
                  <div className="text-[10px] uppercase font-bold text-slate-400 px-3 py-1">
                    {t.roles.switchRole}
                  </div>
                  {(['student', 'coach', 'admin'] as UserRole[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        setCurrentRole(r);
                        setRoleMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                        currentRole === r
                          ? 'bg-cyan-50 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 font-semibold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{roleLabels[r]}</span>
                      {currentRole === r && <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-1 text-xs font-bold cursor-pointer"
                title="Language"
              >
                <Globe className="w-4 h-4 text-slate-400" />
                <span className="uppercase">{language}</span>
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-1.5 z-50">
                  {[
                    { id: 'ru', label: 'Русский' },
                    { id: 'en', label: 'English' },
                    { id: 'ka', label: 'ქართული' },
                  ].map((l) => (
                    <button
                      key={l.id}
                      onClick={() => {
                        setLanguage(l.id as Language);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                        language === l.id
                          ? 'bg-cyan-50 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 font-semibold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title={theme === 'dark' ? t.common.themeLight : t.common.themeDark}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Subnav scrollbar */}
        <div className="flex lg:hidden overflow-x-auto gap-2 py-2 border-t border-slate-100 dark:border-slate-800/60 no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
