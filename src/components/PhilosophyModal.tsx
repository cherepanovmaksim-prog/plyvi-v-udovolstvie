import React from 'react';
import { useApp } from '../context/AppContext';
import { Waves, Sparkles, Heart, Shield, CheckCircle, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const PhilosophyModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { activeMotto, setActiveMotto, t } = useApp();

  if (!isOpen) return null;

  const mottos = [
    {
      key: 'Плыви в удовольствие',
      title: '«Плыви в удовольствие»',
      badge: 'Выбор школы (Рекомендуем)',
      desc: 'Активный призыв к свободе движения, осознанности и снятию зажимов. Плавание не как борьба, а как лёгкость.',
    },
    {
      key: 'Плыть в удовольствие',
      title: '«Плыть в удовольствие»',
      badge: 'Философский инфинитив',
      desc: 'Концептуальное состояние непрерывного потока, медитации и гидродинамического парения.',
    },
    {
      key: 'Плавать с удовольствием',
      title: '«Плавать с удовольствием»',
      badge: 'Классический подход',
      desc: 'Акцент на освоении навыка и регулярных привычках здорового образа жизни без перегрузок.',
    },
    {
      key: 'Плыву с удовольствием',
      title: '«Плыву с удовольствием»',
      badge: 'Личный манифест пловца',
      desc: 'Внутреннее состояние ученика на каждом метре дистанции: уверенность, спокойствие и улыбка.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 mb-2">
          <div className="p-2.5 rounded-2xl bg-cyan-100 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400">
            <Waves className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-xs font-semibold tracking-wider uppercase text-cyan-600 dark:text-cyan-400">
              {t.philosophy.subtitle}
            </span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {t.philosophy.title}
            </h2>
          </div>
        </div>

        <p className="italic text-slate-600 dark:text-slate-300 bg-cyan-50/70 dark:bg-cyan-950/30 p-4 rounded-2xl border border-cyan-100 dark:border-cyan-900/50 my-4 text-sm sm:text-base leading-relaxed">
          {t.philosophy.quote}
        </p>

        {/* Mottos selection */}
        <div className="mt-6">
          <label className="block text-xs font-semibold tracking-wider text-slate-500 uppercase mb-3">
            {t.philosophy.selectMotto}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {mottos.map((m) => {
              const isSelected = activeMotto === m.key;
              return (
                <button
                  key={m.key}
                  onClick={() => setActiveMotto(m.key)}
                  className={`text-left p-4 rounded-2xl border transition-all relative ${
                    isSelected
                      ? 'border-cyan-500 bg-cyan-50/60 dark:bg-cyan-950/40 shadow-sm ring-2 ring-cyan-500/20'
                      : 'border-slate-200 dark:border-slate-800 hover:border-cyan-300 dark:hover:border-cyan-800 bg-slate-50/50 dark:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 dark:text-white text-base">
                      {m.title}
                    </span>
                    {isSelected && <CheckCircle className="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0" />}
                  </div>
                  <span className="inline-block text-[11px] font-medium px-2 py-0.5 rounded-full bg-cyan-100/80 dark:bg-cyan-900/60 text-cyan-800 dark:text-cyan-300 mb-1.5">
                    {m.badge}
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                    {m.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Pillars */}
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
            Четыре кита нашей методики
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <div className="p-2 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 shrink-0">
                <Heart className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t.philosophy.pillar1Title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  {t.philosophy.pillar1Desc}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 shrink-0">
                <Waves className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t.philosophy.pillar2Title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  {t.philosophy.pillar2Desc}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <div className="p-2 rounded-xl bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t.philosophy.pillar3Title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  {t.philosophy.pillar3Desc}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 shrink-0">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t.philosophy.pillar4Title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  {t.philosophy.pillar4Desc}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-sm transition-all shadow-md shadow-cyan-600/20"
          >
            {t.common.close}
          </button>
        </div>
      </div>
    </div>
  );
};
