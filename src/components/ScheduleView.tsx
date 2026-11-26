import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  User as CoachIcon,
  CheckCircle2,
  CalendarPlus,
  AlertCircle,
  Filter,
  Flame,
  Award,
} from 'lucide-react';
import { SwimmerLevel } from '../types';
import { exportSessionToIcs } from '../services/calendarExport';
import confetti from 'canvas-confetti';

interface Props {
  onOpenMemberships: () => void;
}

export const ScheduleView: React.FC<Props> = ({ onOpenMemberships }) => {
  const {
    t,
    sessions,
    pools,
    coaches,
    swimmer,
    bookings,
    bookSession,
    cancelBooking,
    membership,
  } = useApp();

  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedPool, setSelectedPool] = useState<string>('all');
  const [selectedCoach, setSelectedCoach] = useState<string>('all');
  const [messageToast, setMessageToast] = useState<{ text: string; error?: boolean } | null>(null);

  const filteredSessions = sessions.filter((sess) => {
    if (selectedLevel !== 'all' && sess.level !== selectedLevel) return false;
    if (selectedPool !== 'all' && sess.poolId !== selectedPool) return false;
    if (selectedCoach !== 'all' && sess.coachId !== selectedCoach) return false;
    return true;
  });

  const handleBook = (sessionId: string) => {
    const res = bookSession(sessionId);
    if (res.success) {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#06b6d4', '#0d9488', '#38bdf8'],
        });
      } catch (e) {
        console.error(e);
      }
      setMessageToast({ text: res.message });
    } else {
      setMessageToast({ text: res.message, error: true });
    }

    setTimeout(() => setMessageToast(null), 3500);
  };

  const handleCancel = (sessionId: string) => {
    const bkg = bookings.find((b) => b.sessionId === sessionId && b.studentId === swimmer.id);
    if (bkg) {
      cancelBooking(bkg.id);
      setMessageToast({ text: t.schedule.cancelConfirm });
      setTimeout(() => setMessageToast(null), 3000);
    }
  };

  const levelBadgeColors: Record<SwimmerLevel, string> = {
    beginner: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    basic: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800',
    advanced: 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    masters: 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-800',
  };

  return (
    <div className="space-y-6">
      {/* Toast alert */}
      {messageToast && (
        <div
          className={`fixed bottom-6 right-6 z-50 p-4 rounded-2xl shadow-xl flex items-center gap-3 border text-sm font-semibold transition-all ${
            messageToast.error
              ? 'bg-rose-50 text-rose-900 border-rose-200 dark:bg-rose-950 dark:text-rose-200 dark:border-rose-800'
              : 'bg-cyan-50 text-cyan-950 border-cyan-200 dark:bg-cyan-950 dark:text-cyan-100 dark:border-cyan-800'
          }`}
        >
          {messageToast.error ? (
            <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0" />
          )}
          <span>{messageToast.text}</span>
        </div>
      )}

      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.schedule.title}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t.schedule.subtitle}
          </p>
        </div>

        {/* Quick membership status banner */}
        <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="p-2 rounded-xl bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Ваш абонемент:</div>
            <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
              {membership.remainingSessions} зан. осталось • до {membership.endDate}
            </div>
          </div>
          {membership.remainingSessions <= 2 && (
            <button
              onClick={onOpenMemberships}
              className="ml-2 px-3 py-1.5 text-xs font-bold rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white transition-colors cursor-pointer"
            >
              Продлить
            </button>
          )}
        </div>
      </div>

      {/* Filters bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Filter Level */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-cyan-500" />
            {t.schedule.filterLevel}
          </label>
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="all">{t.schedule.allLevels}</option>
            <option value="beginner">{t.levels.beginner}</option>
            <option value="basic">{t.levels.basic}</option>
            <option value="advanced">{t.levels.advanced}</option>
            <option value="masters">{t.levels.masters}</option>
          </select>
        </div>

        {/* Filter Pool */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-cyan-500" />
            {t.schedule.filterPool}
          </label>
          <select
            value={selectedPool}
            onChange={(e) => setSelectedPool(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="all">{t.schedule.allPools}</option>
            {pools.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.lengthMeters}м)
              </option>
            ))}
          </select>
        </div>

        {/* Filter Coach */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-1.5">
            <CoachIcon className="w-3.5 h-3.5 text-cyan-500" />
            {t.schedule.filterCoach}
          </label>
          <select
            value={selectedCoach}
            onChange={(e) => setSelectedCoach(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="all">{t.schedule.allCoaches}</option>
            {coaches.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Sessions Grid */}
      {filteredSessions.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center">
          <CalendarIcon className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-200">
            {t.schedule.noSessions}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Попробуйте сбросить фильтры для отображения всех тренировок.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSessions.map((session) => {
            const pool = pools.find((p) => p.id === session.poolId);
            const coach = coaches.find((c) => c.id === session.coachId);
            const isBooked = session.bookedStudentIds.includes(swimmer.id);
            const spotsLeft = session.maxParticipants - session.bookedStudentIds.length;
            const isFull = spotsLeft <= 0 && !isBooked;

            return (
              <div
                key={session.id}
                className={`bg-white dark:bg-slate-900 rounded-3xl p-5 border transition-all duration-200 flex flex-col justify-between relative shadow-xs hover:shadow-md ${
                  isBooked
                    ? 'border-cyan-500/80 ring-2 ring-cyan-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div>
                  {/* Top Level and spots */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${levelBadgeColors[session.level]}`}
                    >
                      {t.levels[session.level]}
                    </span>

                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        spotsLeft <= 2
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {spotsLeft > 0 ? `${spotsLeft} ${t.schedule.spotsLeft}` : 'Группа заполнена'}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                    {session.title}
                  </h3>
                  {session.description && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      {session.description}
                    </p>
                  )}

                  {/* Date, Time, Lane */}
                  <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800/80 pt-3">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-cyan-500 shrink-0" />
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {session.date} • {session.startTime} – {session.endTime}
                      </span>
                      <span className="text-slate-400">({t.schedule.lane} {session.laneNumber})</span>
                    </div>

                    {pool && (
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {pool.name}
                          </span>
                          <span className="text-[11px] text-slate-400 block">
                            {pool.lengthMeters}м • {pool.waterTemperature}°C • {pool.address}
                          </span>
                        </div>
                      </div>
                    )}

                    {coach && (
                      <div className="flex items-center gap-2 pt-1">
                        <img
                          src={coach.photoUrl}
                          alt={coach.name}
                          className="w-7 h-7 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                        />
                        <div>
                          <span className="font-medium text-slate-800 dark:text-slate-200 block">
                            {coach.name}
                          </span>
                          <span className="text-[10px] text-slate-400">{coach.title.substring(0, 32)}...</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                  {isBooked ? (
                    <div className="flex items-center gap-2 w-full">
                      <div className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300 text-xs font-bold">
                        <CheckCircle2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                        <span>{t.schedule.bookedButton}</span>
                      </div>
                      <button
                        onClick={() => handleCancel(session.id)}
                        className="py-2 px-3 rounded-xl text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                        title={t.schedule.cancelBooking}
                      >
                        {t.schedule.cancelBooking}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleBook(session.id)}
                      disabled={isFull}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer ${
                        isFull
                          ? 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600 cursor-not-allowed'
                          : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-600/20 hover:scale-[1.01]'
                      }`}
                    >
                      <span>{t.schedule.bookButton}</span>
                    </button>
                  )}

                  {/* Add to calendar button */}
                  <button
                    onClick={() => exportSessionToIcs(session, pool, coach)}
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                    title={t.schedule.addToCalendar}
                  >
                    <CalendarPlus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
