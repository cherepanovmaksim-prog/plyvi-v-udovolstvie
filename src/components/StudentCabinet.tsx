import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  User as UserIcon,
  Award,
  Calendar,
  Clock,
  Flame,
  FileDown,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Activity,
  Heart,
  Droplets,
  Watch,
  Phone,
  FileCheck,
  Zap,
} from 'lucide-react';
import { generateSwimmerProgressPdf } from '../services/pdfService';

interface Props {
  onOpenMemberships: () => void;
  onOpenBluetooth: () => void;
}

export const StudentCabinet: React.FC<Props> = ({ onOpenMemberships, onOpenBluetooth }) => {
  const {
    t,
    swimmer,
    membership,
    bookings,
    sessions,
    pools,
    coaches,
    bluetooth,
    activeMotto,
  } = useApp();

  const [pdfGenerating, setPdfGenerating] = useState(false);

  // Expiring check
  const isExpiring = membership.remainingSessions <= 2 || membership.status === 'expiring_soon';

  const handleDownloadPdf = () => {
    setPdfGenerating(true);
    try {
      const assignedCoach = coaches[0];
      generateSwimmerProgressPdf({
        swimmer,
        coach: assignedCoach,
        membership,
        bookings,
        sessions,
        pools,
        schoolMotto: activeMotto,
      });
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setPdfGenerating(false), 800);
    }
  };

  // Recent attendance list
  const recentVisits = bookings.filter((b) => b.studentId === swimmer.id);

  return (
    <div className="space-y-6">
      {/* Expiration Alert Banner */}
      {isExpiring && (
        <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-3xl p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-2xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-amber-100 text-base">
                {t.cabinet.expiringAlert}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-amber-200/80 mt-0.5">
                {t.cabinet.expiringSessionsAlert} (Осталось: {membership.remainingSessions} зан., срок: до {membership.endDate})
              </p>
            </div>
          </div>
          <button
            onClick={onOpenMemberships}
            className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-md shadow-amber-500/20 whitespace-nowrap cursor-pointer"
          >
            {t.cabinet.renewButton}
          </button>
        </div>
      )}

      {/* Main Swimmer Profile Card & Active Membership */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Swimmer Profile */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-600 to-teal-400 flex items-center justify-center text-white text-xl font-extrabold shadow-md shadow-cyan-500/30">
                {swimmer.name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    {swimmer.name}
                  </h2>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300">
                    {t.levels[swimmer.level]}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Год рождения: {swimmer.birthYear} • Представитель: {swimmer.parentName}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadPdf}
                disabled={pdfGenerating}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors cursor-pointer"
                title={t.cabinet.downloadPdfReport}
              >
                <FileDown className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>{pdfGenerating ? 'Формирование...' : t.cabinet.downloadPdfReport}</span>
              </button>
            </div>
          </div>

          {/* Goal & Medical Clearance */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
              <Zap className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
              <div>
                <span className="font-semibold text-slate-400 block">Текущая цель:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{swimmer.currentGoal}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
              <FileCheck className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
              <div>
                <span className="font-semibold text-slate-400 block">{t.cabinet.medicalDoc}:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {swimmer.medicalClearanceDate} (Активна)
                </span>
              </div>
            </div>
          </div>

          {/* Performance lifetime counters */}
          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-3">
            <div className="bg-cyan-50/50 dark:bg-cyan-950/20 p-4 rounded-2xl border border-cyan-100 dark:border-cyan-900/40 text-center">
              <div className="text-2xl sm:text-3xl font-black text-cyan-600 dark:text-cyan-400">
                {(swimmer.totalDistanceMeters / 1000).toFixed(1)}
              </div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
                Км проплыто
              </div>
            </div>

            <div className="bg-teal-50/50 dark:bg-teal-950/20 p-4 rounded-2xl border border-teal-100 dark:border-teal-900/40 text-center">
              <div className="text-2xl sm:text-3xl font-black text-teal-600 dark:text-teal-400">
                {swimmer.completedWorkouts}
              </div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
                Тренировок
              </div>
            </div>

            <div className="bg-blue-50/50 dark:bg-blue-950/20 p-4 rounded-2xl border border-blue-100 dark:border-blue-900/40 text-center">
              <div className="text-2xl sm:text-3xl font-black text-blue-600 dark:text-blue-400">
                {swimmer.personalBests.freestyle50m}s
              </div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
                Рекорд 50м Кроль
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Active Membership Card */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-950 text-white rounded-3xl p-6 sm:p-7 shadow-lg flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl" />

          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-bold tracking-widest text-cyan-400">
                {t.cabinet.activeMembership}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 font-semibold border border-cyan-400/30">
                {membership.status === 'active' ? 'Активен' : 'Истекает'}
              </span>
            </div>

            <h3 className="text-2xl font-black mt-2 text-white">
              {membership.planTitle}
            </h3>

            {/* Sessions remaining indicator */}
            <div className="mt-5 bg-white/10 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-slate-300">{t.cabinet.remainingSessions}</span>
                <span className="text-3xl font-black text-cyan-300">
                  {membership.remainingSessions} <span className="text-xs font-normal text-slate-400">/ {membership.totalSessions}</span>
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 rounded-full bg-white/20 mt-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-teal-300 transition-all duration-500 rounded-full"
                  style={{
                    width: `${Math.min(100, (membership.remainingSessions / membership.totalSessions) * 100)}%`,
                  }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-300 mt-3">
                <span>{t.cabinet.validUntil}:</span>
                <span className="font-bold text-white">{membership.endDate}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <button
              onClick={onOpenMemberships}
              className="w-full py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm transition-all shadow-md shadow-cyan-500/25 cursor-pointer text-center"
            >
              {t.cabinet.renewButton}
            </button>

            <button
              onClick={onOpenBluetooth}
              className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Watch className="w-4 h-4 text-cyan-400" />
              <span>
                {bluetooth.connected ? `Синхронизировано: ${bluetooth.deviceName.split(' ')[0]}` : 'Подключить фитнес-часы'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Personal Bests & Technique Disciplines */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
              {t.cabinet.personalBests}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { stroke: '50м Кроль', time: `${swimmer.personalBests.freestyle50m}с`, tag: 'Основной стиль' },
            { stroke: '100м Кроль', time: `${swimmer.personalBests.freestyle100m}с`, tag: 'Выносливость' },
            { stroke: '50м Брасс', time: `${swimmer.personalBests.breaststroke50m}с`, tag: 'Силовой толчок' },
            { stroke: '50м Спина', time: `${swimmer.personalBests.backstroke50m}с`, tag: 'Баланс и дыхание' },
            { stroke: '50м Дельфин', time: `${swimmer.personalBests.butterfly50m}с`, tag: 'Волна корпуса' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-center"
            >
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
                {item.stroke}
              </span>
              <span className="text-xl font-black text-cyan-600 dark:text-cyan-400 mt-1 block">
                {item.time}
              </span>
              <span className="text-[10px] text-slate-400 block mt-0.5">{item.tag}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Attendance History & Coach Notes */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
              {t.cabinet.attendanceHistory}
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-medium">
            Всего записей: {recentVisits.length}
          </span>
        </div>

        {recentVisits.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center">{t.cabinet.noVisits}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase font-semibold">
                  <th className="pb-3 px-2">{t.cabinet.sessionDate}</th>
                  <th className="pb-3 px-2">{t.cabinet.pool}</th>
                  <th className="pb-3 px-2">{t.cabinet.coach}</th>
                  <th className="pb-3 px-2">{t.cabinet.status}</th>
                  <th className="pb-3 px-2">{t.cabinet.coachFeedback}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {recentVisits.map((v) => {
                  const sess = sessions.find((s) => s.id === v.sessionId);
                  const pool = sess ? pools.find((p) => p.id === sess.poolId) : undefined;
                  const coach = sess ? coaches.find((c) => c.id === sess.coachId) : coaches[0];
                  const dateStr = sess ? sess.date : v.bookingDate.split('T')[0];

                  return (
                    <tr key={v.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-2 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                        {dateStr}
                        {sess && <span className="text-slate-400 block text-[11px] font-normal">{sess.startTime}</span>}
                      </td>
                      <td className="py-3 px-2 text-slate-600 dark:text-slate-300">
                        {pool ? pool.name : 'Бассейн «Олимпийский»'}
                      </td>
                      <td className="py-3 px-2 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {coach ? coach.name : 'Михаил Волков'}
                      </td>
                      <td className="py-3 px-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                            v.status === 'attended'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : v.status === 'confirmed'
                              ? 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300'
                              : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          }`}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          {v.status === 'attended' ? 'Посещено' : v.status === 'confirmed' ? 'Запланировано' : 'Пропущено'}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-slate-600 dark:text-slate-300 max-w-xs">
                        {v.coachNotes ? (
                          <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-xl text-[11px]">
                            {v.coachNotes}
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">Ждём проведения занятия</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
