import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  Calendar,
  DollarSign,
  Users,
  Send,
  Plus,
  Trash2,
  Edit3,
  Bell,
  CheckCircle2,
  X,
  UserCog,
  Clock,
  MapPin,
} from 'lucide-react';
import { SwimmerLevel, UserRole } from '../types';

export const AdminPanel: React.FC = () => {
  const {
    t,
    sessions,
    pools,
    coaches,
    addSession,
    deleteSession,
    sendBroadcastNotification,
    currentUser,
    setCurrentRole,
    requestPushPermissions,
  } = useApp();

  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  // New session modal
  const [isCreatingSession, setIsCreatingSession] = useState(false);
  const [newTitle, setNewTitle] = useState('Кроль: Техника длинного гребка');
  const [newPoolId, setNewPoolId] = useState(pools[0]?.id || '');
  const [newCoachId, setNewCoachId] = useState(coaches[0]?.id || '');
  const [newLevel, setNewLevel] = useState<SwimmerLevel>('basic');
  const [newDate, setNewDate] = useState('2026-10-19');
  const [newStartTime, setNewStartTime] = useState('18:30');
  const [newEndTime, setNewEndTime] = useState('19:30');
  const [newLane, setNewLane] = useState(3);
  const [newMax, setNewMax] = useState(8);

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    addSession({
      title: newTitle,
      poolId: newPoolId,
      coachId: newCoachId,
      level: newLevel,
      date: newDate,
      startTime: newStartTime,
      endTime: newEndTime,
      laneNumber: newLane,
      maxParticipants: newMax,
      description: 'Тренировочный блок по программе школы плавания.',
    });

    setIsCreatingSession(false);
  };

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastMessage) return;

    sendBroadcastNotification(broadcastTitle, broadcastMessage);
    setSentSuccess(true);
    setBroadcastTitle('');
    setBroadcastMessage('');
    setTimeout(() => setSentSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t.admin.title}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          {t.admin.subtitle}
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400 uppercase">
              {t.admin.totalRevenue}
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
              438 500 ₽
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400 uppercase">
              {t.admin.activeSwimmers}
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
              128 учеников
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-400 uppercase">
              {t.admin.scheduledSessions}
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
              {sessions.length} тренировок
            </div>
          </div>
        </div>
      </div>

      {/* Broadcast Push Notifications Module */}
      <div className="bg-gradient-to-br from-cyan-900 to-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-lg relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-300">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-white">
                {t.admin.sendBroadcast}
              </h3>
              <p className="text-xs text-cyan-200/80">
                Мгновенное уведомление на смартфоны и в личный кабинет всех учеников
              </p>
            </div>
          </div>

          <button
            onClick={() => requestPushPermissions()}
            className="text-xs font-bold px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-cyan-200 transition-colors"
          >
            Включить Web Push
          </button>
        </div>

        <form onSubmit={handleBroadcast} className="mt-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-cyan-200 mb-1">
                {t.admin.broadcastTitle}
              </label>
              <input
                type="text"
                required
                value={broadcastTitle}
                onChange={(e) => setBroadcastTitle(e.target.value)}
                placeholder="Внимание: мастер-класс в субботу!"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-cyan-200 mb-1">
                {t.admin.broadcastMessage}
              </label>
              <input
                type="text"
                required
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                placeholder="Завтра в бассейне Олимпийский открытый урок по технике дыхания..."
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            {sentSuccess && (
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Уведомление успешно отправлено всем пользователям!
              </span>
            )}
            <div className="ml-auto">
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs transition-all shadow-md cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{t.admin.sendButton}</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Sessions Management Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
              Управление тренировками в расписании
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Создание, редактирование и отмена занятий
            </p>
          </div>

          <button
            onClick={() => setIsCreatingSession(!isCreatingSession)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-colors shadow-sm cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>{t.admin.createSession}</span>
          </button>
        </div>

        {/* Modal / Form to create session */}
        {isCreatingSession && (
          <form
            onSubmit={handleCreateSession}
            className="mb-6 p-5 rounded-2xl border-2 border-cyan-500/40 bg-slate-50 dark:bg-slate-800/40 space-y-4 animate-in fade-in"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                Новая тренировка в расписании
              </h4>
              <button
                type="button"
                onClick={() => setIsCreatingSession(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Тема тренировки
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Уровень группы
                </label>
                <select
                  value={newLevel}
                  onChange={(e) => setNewLevel(e.target.value as SwimmerLevel)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                >
                  <option value="beginner">Начальный</option>
                  <option value="basic">Базовый</option>
                  <option value="advanced">Продвинутый</option>
                  <option value="masters">Мастерс</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Бассейн (локация)
                </label>
                <select
                  value={newPoolId}
                  onChange={(e) => setNewPoolId(e.target.value)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                >
                  {pools.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Назначенный тренер
                </label>
                <select
                  value={newCoachId}
                  onChange={(e) => setNewCoachId(e.target.value)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                >
                  {coaches.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Дата (ГГГГ-ММ-ДД)
                </label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Время начала
                </label>
                <input
                  type="time"
                  required
                  value={newStartTime}
                  onChange={(e) => setNewStartTime(e.target.value)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Время окончания
                </label>
                <input
                  type="time"
                  required
                  value={newEndTime}
                  onChange={(e) => setNewEndTime(e.target.value)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Вместимость группы (чел)
                </label>
                <input
                  type="number"
                  min="2"
                  max="20"
                  value={newMax}
                  onChange={(e) => setNewMax(parseInt(e.target.value))}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsCreatingSession(false)}
                className="px-3 py-1.5 rounded-xl text-xs text-slate-600 hover:bg-slate-200"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs"
              >
                Создать в расписании
              </button>
            </div>
          </form>
        )}

        {/* Sessions table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase font-semibold">
                <th className="pb-3 px-2">Тренировка</th>
                <th className="pb-3 px-2">Локация</th>
                <th className="pb-3 px-2">Тренер</th>
                <th className="pb-3 px-2">Дата и Время</th>
                <th className="pb-3 px-2">Запись</th>
                <th className="pb-3 px-2 text-right">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {sessions.map((sess) => {
                const pool = pools.find((p) => p.id === sess.poolId);
                const coach = coaches.find((c) => c.id === sess.coachId);
                return (
                  <tr key={sess.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-2 font-bold text-slate-900 dark:text-white">
                      {sess.title}
                      <span className="text-[10px] text-slate-400 block font-normal">
                        Уровень: {sess.level} • Дорожка {sess.laneNumber}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-slate-600 dark:text-slate-300">
                      {pool?.name || 'Бассейн'}
                    </td>
                    <td className="py-3 px-2 text-slate-600 dark:text-slate-300">
                      {coach?.name || 'Тренер'}
                    </td>
                    <td className="py-3 px-2 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {sess.date} ({sess.startTime} - {sess.endTime})
                    </td>
                    <td className="py-3 px-2">
                      <span className="font-semibold text-cyan-600 dark:text-cyan-400">
                        {sess.bookedStudentIds.length} / {sess.maxParticipants} мест
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right">
                      <button
                        onClick={() => deleteSession(sess.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors"
                        title={t.admin.deleteSession}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Delegation & Access Rights */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2 mb-4">
          <UserCog className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
          <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
            {t.admin.userManagement}
          </h3>
        </div>

        <p className="text-xs text-slate-500 mb-4">
          Предоставление полномочий: назначение тренеров, выдача прав администратора и управление ролями в системе.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              role: 'student' as UserRole,
              title: 'Ученик / Родитель',
              desc: 'Запись на тренировки, покупка абонементов, синхронизация часов, история посещений.',
            },
            {
              role: 'coach' as UserRole,
              title: 'Тренер школы',
              desc: 'Отметка посещаемости, заполнение заметок ученику, оценка техники и нормативов.',
            },
            {
              role: 'admin' as UserRole,
              title: 'Главный Администратор',
              desc: 'Полный доступ к расписанию, координатам бассейнов, тренерам и рассылке пуш-уведомлений.',
            },
          ].map((item) => (
            <div
              key={item.role}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
            >
              <div>
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700/60">
                <button
                  onClick={() => setCurrentRole(item.role)}
                  className="w-full py-2 px-3 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-cyan-600 hover:text-white text-slate-800 dark:text-slate-200 font-bold text-xs transition-colors"
                >
                  Переключить режим
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
