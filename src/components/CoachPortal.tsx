import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Calendar,
  Clock,
  UserCheck,
  UserX,
  MessageSquare,
  Award,
  CheckCircle2,
  AlertCircle,
  Save,
  Droplets,
  Star,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CoachPortal: React.FC = () => {
  const {
    t,
    sessions,
    bookings,
    swimmer,
    pools,
    markAttendance,
    sendMessage,
  } = useApp();

  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [techniqueRating, setTechniqueRating] = useState(5);
  const [workoutDistance, setWorkoutDistance] = useState(1500);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Filter bookings for active student
  const activeBookings = bookings;

  const handleMark = (bookingId: string, status: 'attended' | 'missed') => {
    markAttendance(bookingId, status, feedbackText, techniqueRating, workoutDistance);

    if (feedbackText.trim()) {
      // Also send message to student direct channel
      sendMessage(`[Заметка с тренировки]: ${feedbackText}`, 'coach_direct', swimmer.id);
    }

    if (status === 'attended') {
      try {
        confetti({
          particleCount: 40,
          spread: 50,
          origin: { y: 0.6 },
        });
      } catch (e) {
        console.error(e);
      }
    }

    setToastMsg(status === 'attended' ? 'Посещение отмечено и статистика обновлена!' : 'Отмечен пропуск занятия.');
    setTimeout(() => setToastMsg(null), 3000);
    setSelectedBookingId(null);
    setFeedbackText('');
  };

  return (
    <div className="space-y-6">
      {/* Toast alert */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-cyan-600 text-white shadow-xl flex items-center gap-3 border border-cyan-400 text-sm font-semibold animate-in fade-in">
          <CheckCircle2 className="w-5 h-5" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t.coachPortal.title}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          {t.coachPortal.subtitle}
        </p>
      </div>

      {/* Attendance & Session List */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-xs">
        <h2 className="font-extrabold text-lg text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
          Журнал записей учеников и проверка посещаемости
        </h2>

        <div className="space-y-4">
          {activeBookings.map((bkg) => {
            const sess = sessions.find((s) => s.id === bkg.sessionId);
            const pool = sess ? pools.find((p) => p.id === sess.poolId) : undefined;
            const isSelected = selectedBookingId === bkg.id;

            return (
              <div
                key={bkg.id}
                className={`p-5 rounded-2xl border transition-all ${
                  isSelected
                    ? 'border-cyan-500 bg-cyan-50/40 dark:bg-cyan-950/20 ring-1 ring-cyan-500'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-base text-slate-900 dark:text-white">
                        {swimmer.name}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300">
                        {t.levels[swimmer.level]}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          bkg.status === 'attended'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : bkg.status === 'confirmed'
                            ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        {bkg.status === 'attended' ? 'Посещено' : bkg.status === 'confirmed' ? 'Ожидает отметки' : 'Пропущено'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {sess?.title || 'Групповое занятие по плаванию'} • {pool?.name || 'Бассейн «Олимпийский»'} • {sess?.date || '2026-10-15'} ({sess?.startTime || '18:30'})
                    </p>

                    {bkg.coachNotes && (
                      <p className="text-xs text-slate-700 dark:text-slate-300 mt-2 bg-white dark:bg-slate-800/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/60">
                        <span className="font-semibold text-cyan-600 dark:text-cyan-400">Предыдущая заметка: </span>
                        {bkg.coachNotes}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleMark(bkg.id, 'attended')}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>{t.coachPortal.markAttended}</span>
                    </button>

                    <button
                      onClick={() => handleMark(bkg.id, 'missed')}
                      className="px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-rose-100 dark:hover:bg-rose-950 text-slate-700 dark:text-slate-200 hover:text-rose-600 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <UserX className="w-4 h-4" />
                      <span>{t.coachPortal.markMissed}</span>
                    </button>

                    <button
                      onClick={() => setSelectedBookingId(isSelected ? null : bkg.id)}
                      className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-cyan-500" />
                      <span>Обратная связь</span>
                    </button>
                  </div>
                </div>

                {/* Feedback Drawer for this student */}
                {isSelected && (
                  <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3 animate-in fade-in">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                          {t.coachPortal.drillProgress}
                        </label>
                        <div className="flex items-center gap-1.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setTechniqueRating(star)}
                              className="p-1 cursor-pointer"
                            >
                              <Star
                                className={`w-5 h-5 ${
                                  techniqueRating >= star
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-slate-300 dark:text-slate-600'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                          {t.coachPortal.distanceSwum}
                        </label>
                        <input
                          type="number"
                          step="50"
                          value={workoutDistance}
                          onChange={(e) => setWorkoutDistance(parseInt(e.target.value) || 0)}
                          className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs font-semibold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1 text-xs">
                        {t.coachPortal.leaveNote} (отобразится в личном кабинете ученика и в PDF-сертификате)
                      </label>
                      <textarea
                        rows={2}
                        value={feedbackText}
                        onChange={(e) => setFeedbackText(e.target.value)}
                        placeholder="Например: Отличная работа ног! Выдох в воду стабильный, скольжение увеличилось. Рекомендуется повторить дыхание 3/3."
                        className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>

                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedBookingId(null)}
                        className="px-3 py-1.5 rounded-xl text-xs text-slate-500"
                      >
                        Свернуть
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMark(bkg.id, 'attended')}
                        className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center gap-1.5"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Сохранить оценку и отправить</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
