import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Watch,
  Activity,
  Heart,
  Droplets,
  Battery,
  Flame,
  Zap,
  CheckCircle2,
  X,
  Compass,
  Radio,
  RefreshCw,
  Award,
} from 'lucide-react';
import { BluetoothTelemetry } from '../types';
import confetti from 'canvas-confetti';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const BluetoothTrackerModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const {
    t,
    bluetooth,
    connectRealBluetooth,
    connectSimulatedBluetooth,
    disconnectBluetooth,
    updateSwimmer,
    swimmer,
  } = useApp();

  const [connecting, setConnecting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [syncSaved, setSyncSaved] = useState(false);

  if (!isOpen) return null;

  const handleConnectReal = async () => {
    setConnecting(true);
    setErrorMsg(null);
    try {
      const res = await connectRealBluetooth();
      if (!res) {
        // User cancelled picker
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Ошибка подключения по Web Bluetooth');
    } finally {
      setConnecting(false);
    }
  };

  const handleSaveToProfile = () => {
    if (bluetooth.liveDistanceMeters > 0) {
      updateSwimmer({
        totalDistanceMeters: swimmer.totalDistanceMeters + bluetooth.liveDistanceMeters,
      });
      setSyncSaved(true);
      try {
        confetti({
          particleCount: 35,
          spread: 45,
          origin: { y: 0.6 },
        });
      } catch (e) {
        console.error(e);
      }
      setTimeout(() => setSyncSaved(false), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-2xl bg-cyan-100 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400">
            <Watch className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {t.bluetooth.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.bluetooth.subtitle}
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="my-3 p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 text-xs border border-rose-200 dark:border-rose-800">
            {errorMsg}
          </div>
        )}

        {/* Live Telemetry Display */}
        {bluetooth.connected ? (
          <div className="mt-5 space-y-4">
            {/* Status Strip */}
            <div className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800/60">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                </span>
                <div>
                  <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200 block">
                    {bluetooth.deviceName}
                  </span>
                  <span className="text-[11px] text-emerald-700 dark:text-emerald-300">
                    {t.bluetooth.liveSyncing} (Обновлено: {bluetooth.lastSyncTime})
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                  <Battery className="w-4 h-4 text-emerald-600" />
                  {bluetooth.batteryPercent}%
                </span>
                <button
                  onClick={disconnectBluetooth}
                  className="px-3 py-1 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:hover:bg-rose-950/50 transition-colors"
                >
                  {t.bluetooth.disconnect}
                </button>
              </div>
            </div>

            {/* Metrics Dashboard */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {/* Heart Rate */}
              <div className="p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 text-center">
                <div className="flex items-center justify-center gap-1.5 text-rose-600 dark:text-rose-400 mb-1">
                  <Heart className="w-4 h-4 fill-rose-500 animate-bounce" />
                  <span className="text-xs font-semibold">{t.bluetooth.heartRate}</span>
                </div>
                <div className="text-3xl font-black text-rose-600 dark:text-rose-400">
                  {bluetooth.heartRate}
                </div>
                <span className="text-[10px] text-slate-400">Аэробная зона 2-3</span>
              </div>

              {/* SWOLF Score */}
              <div className="p-4 rounded-2xl bg-cyan-50/60 dark:bg-cyan-950/20 border border-cyan-100 dark:border-cyan-900/40 text-center">
                <div className="flex items-center justify-center gap-1.5 text-cyan-600 dark:text-cyan-400 mb-1">
                  <Zap className="w-4 h-4" />
                  <span className="text-xs font-semibold">{t.bluetooth.swolf}</span>
                </div>
                <div className="text-3xl font-black text-cyan-600 dark:text-cyan-400">
                  {bluetooth.swolf}
                </div>
                <span className="text-[10px] text-slate-400">Высокая эффективность</span>
              </div>

              {/* Stroke Cadence */}
              <div className="p-4 rounded-2xl bg-teal-50/60 dark:bg-teal-950/20 border border-teal-100 dark:border-teal-900/40 text-center">
                <div className="flex items-center justify-center gap-1.5 text-teal-600 dark:text-teal-400 mb-1">
                  <Activity className="w-4 h-4" />
                  <span className="text-xs font-semibold">{t.bluetooth.cadence}</span>
                </div>
                <div className="text-3xl font-black text-teal-600 dark:text-teal-400">
                  {bluetooth.cadence}
                </div>
                <span className="text-[10px] text-slate-400">Гребков в минуту</span>
              </div>

              {/* Live Distance */}
              <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 text-center">
                <div className="flex items-center justify-center gap-1.5 text-blue-600 dark:text-blue-400 mb-1">
                  <Droplets className="w-4 h-4" />
                  <span className="text-xs font-semibold">{t.bluetooth.distance}</span>
                </div>
                <div className="text-3xl font-black text-blue-600 dark:text-blue-400">
                  {bluetooth.liveDistanceMeters} м
                </div>
                <span className="text-[10px] text-slate-400">Бассейн 25/50м</span>
              </div>

              {/* Pace / 100m */}
              <div className="p-4 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/40 text-center">
                <div className="flex items-center justify-center gap-1.5 text-indigo-600 dark:text-indigo-400 mb-1">
                  <Compass className="w-4 h-4" />
                  <span className="text-xs font-semibold">{t.bluetooth.pace}</span>
                </div>
                <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400">
                  1:28
                </div>
                <span className="text-[10px] text-slate-400">Мин : Сек / 100м</span>
              </div>

              {/* Calories */}
              <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 text-center">
                <div className="flex items-center justify-center gap-1.5 text-amber-600 dark:text-amber-400 mb-1">
                  <Flame className="w-4 h-4" />
                  <span className="text-xs font-semibold">{t.bluetooth.calories}</span>
                </div>
                <div className="text-3xl font-black text-amber-600 dark:text-amber-400">
                  {bluetooth.activeCalories}
                </div>
                <span className="text-[10px] text-slate-400">ккал сожжено</span>
              </div>
            </div>

            {/* Sync to swimmer log */}
            <div className="pt-2 flex items-center justify-between">
              {syncSaved ? (
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Метры успешно записаны в общий прогресс пловца!
                </span>
              ) : (
                <span className="text-xs text-slate-400">
                  Данные автоматически привязываются к профилю
                </span>
              )}
              <button
                onClick={handleSaveToProfile}
                className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-colors shadow-sm"
              >
                Записать тренировку в профиль (+{bluetooth.liveDistanceMeters}м)
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
              <p className="font-semibold text-slate-900 dark:text-white mb-1">
                Поддерживаемые устройства:
              </p>
              <p className="leading-relaxed">
                Часы <b>Garmin Swim / Forerunner</b>, <b>Apple Watch (через HealthKit/Companion)</b>, нагрудные датчики <b>Polar H10 / Verity Sense</b>, <b>Suunto</b>, браслеты <b>Xiaomi Mi Band</b> и любые другие Bluetooth Low Energy (BLE) датчики пульса.
              </p>
            </div>

            {/* Connect Real Bluetooth */}
            <div>
              <button
                onClick={handleConnectReal}
                disabled={connecting}
                className="w-full py-3.5 px-4 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm transition-all shadow-md shadow-cyan-600/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Radio className={`w-4 h-4 ${connecting ? 'animate-spin' : ''}`} />
                <span>{connecting ? 'Поиск Bluetooth датчиков...' : t.bluetooth.connectReal}</span>
              </button>
              <p className="text-[11px] text-slate-400 text-center mt-2">
                {t.bluetooth.howToConnect}
              </p>
            </div>

            {/* Demo / Simulation buttons */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Или выберите виртуальный трекер для мгновенного теста:
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { type: 'garmin' as const, name: 'Garmin Swim 2' },
                  { type: 'apple_watch' as const, name: 'Apple Watch Ultra' },
                  { type: 'polar' as const, name: 'Polar Verity Sense' },
                  { type: 'suunto' as const, name: 'Suunto 9 Peak' },
                  { type: 'miband' as const, name: 'Xiaomi Band 8' },
                  { type: 'generic' as const, name: 'BLE Heart Rate Band' },
                ].map((item) => (
                  <button
                    key={item.type}
                    onClick={() => connectSimulatedBluetooth(item.type)}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-cyan-500 hover:bg-cyan-50/50 dark:hover:bg-cyan-950/30 text-left transition-colors text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between"
                  >
                    <span>{item.name}</span>
                    <Watch className="w-3.5 h-3.5 text-cyan-500" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SWOLF explanation note */}
        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
          <Award className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
          <span>
            <b>Что такое SWOLF?</b> Это сумма секунд и количества гребков на 25/50м (аналог очков в гольфе). Чем ниже показатель, тем эффективнее скольжение и гидродинамика тела.
          </span>
        </div>
      </div>
    </div>
  );
};
