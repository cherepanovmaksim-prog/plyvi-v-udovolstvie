import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { trainingPrograms } from '../data/mockData';
import { SwimmerLevel } from '../types';
import {
  Award,
  CheckCircle2,
  Clock,
  Droplets,
  Compass,
  Footprints,
  RotateCw,
  ShieldCheck,
  Anchor,
  Timer,
  CornerUpLeft,
  Zap,
  Activity,
  Repeat,
  Flame,
  Eye,
  TrendingUp,
  Dumbbell,
  Flag,
  Sparkles,
} from 'lucide-react';

const iconMap: Record<string, any> = {
  Droplets,
  Compass,
  Footprints,
  RotateCw,
  ShieldCheck,
  Anchor,
  Timer,
  CornerUpLeft,
  Zap,
  Activity,
  Repeat,
  Flame,
  Eye,
  TrendingUp,
  Dumbbell,
  Flag,
};

export const ProgramsView: React.FC = () => {
  const { t, swimmer, updateSwimmer } = useApp();
  const [activeLevel, setActiveLevel] = useState<SwimmerLevel>(swimmer.level);

  const currentProg = trainingPrograms.find((p) => p.level === activeLevel) || trainingPrograms[0];

  const levelsList: SwimmerLevel[] = ['beginner', 'basic', 'advanced', 'masters'];

  const levelColors: Record<SwimmerLevel, { bg: string; text: string; ring: string }> = {
    beginner: { bg: 'bg-emerald-500', text: 'text-emerald-500', ring: 'ring-emerald-500/20' },
    basic: { bg: 'bg-cyan-500', text: 'text-cyan-500', ring: 'ring-cyan-500/20' },
    advanced: { bg: 'bg-blue-500', text: 'text-blue-500', ring: 'ring-blue-500/20' },
    masters: { bg: 'bg-purple-500', text: 'text-purple-500', ring: 'ring-purple-500/20' },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t.nav.progress}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Методическая лестница мастерства: от первого выдоха в воду до марафонов Oceanman
        </p>
      </div>

      {/* Level selector tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {levelsList.map((lvl) => {
          const isSelected = activeLevel === lvl;
          const isUserLevel = swimmer.level === lvl;
          return (
            <button
              key={lvl}
              onClick={() => setActiveLevel(lvl)}
              className={`p-4 rounded-3xl border transition-all text-left relative cursor-pointer ${
                isSelected
                  ? 'bg-white dark:bg-slate-900 border-cyan-500 shadow-md ring-2 ring-cyan-500/20'
                  : 'bg-white/60 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              {isUserLevel && (
                <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300">
                  Ваш уровень
                </span>
              )}
              <span className={`w-3 h-3 rounded-full ${levelColors[lvl].bg} inline-block mb-2`} />
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                {t.levels[lvl]}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                {t.levels[`${lvl}Desc` as keyof typeof t.levels]}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Program Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                Официальный стандарт школы
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                ~{currentProg.recommendedWeeks} недель курса
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              {currentProg.title}
            </h2>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mt-1">
              {currentProg.subtitle}
            </p>
          </div>

          {swimmer.level !== activeLevel && (
            <button
              onClick={() => updateSwimmer({ level: activeLevel })}
              className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-colors shadow-sm cursor-pointer whitespace-nowrap"
            >
              Перейти на этот уровень
            </button>
          )}
        </div>

        <p className="text-slate-600 dark:text-slate-300 text-sm mt-4 leading-relaxed max-w-4xl">
          {currentProg.description}
        </p>

        {/* Milestones */}
        <div className="mt-8">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Ключевые нормативы и чекпоинты уровня
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentProg.milestones.map((m, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800"
              >
                <div className="p-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-medium text-slate-800 dark:text-slate-200 leading-snug">
                  {m}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Drills & Exercises */}
        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-500" />
            Базовые тренировочные упражнения программы
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {currentProg.drills.map((drill) => {
              const IconComp = iconMap[drill.icon] || Droplets;
              return (
                <div
                  key={drill.id}
                  className="p-4 rounded-2xl bg-cyan-50/40 dark:bg-cyan-950/20 border border-cyan-100 dark:border-cyan-900/40 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-8 h-8 rounded-xl bg-cyan-100 dark:bg-cyan-900/60 text-cyan-700 dark:text-cyan-300 flex items-center justify-center mb-3">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white mb-1">
                      {drill.title}
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-normal">
                      {drill.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-2 border-t border-cyan-100 dark:border-cyan-900/40 text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                    Целевой объем: {drill.targetMeters} м
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
