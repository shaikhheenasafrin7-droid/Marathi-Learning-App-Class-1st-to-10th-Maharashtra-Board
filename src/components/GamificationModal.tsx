import React from 'react';
import { UserProgress, Badge } from '../types';
import { BADGES } from '../data/marathiSyllabus';
import { X, Trophy, Flame, Coins, Award, CheckCircle2, Lock, Star, Sparkles } from 'lucide-react';

interface GamificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
}

export const GamificationModal: React.FC<GamificationModalProps> = ({
  isOpen,
  onClose,
  progress,
}) => {
  if (!isOpen) return null;

  const currentLevelXp = (progress.xp % 200);
  const xpPercentage = Math.min(100, Math.round((currentLevelXp / 200) * 100));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-amber-500/30 rounded-2xl w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Gamified Progress & Badges</h3>
              <p className="text-xs text-slate-400">Track your daily streak, XP level, and unlocked achievements</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Level & XP Card */}
          <div className="bg-gradient-to-r from-amber-500/15 via-slate-800 to-slate-800 border border-amber-500/30 p-5 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Student Level
                </span>
                <span className="text-lg font-bold text-white bg-amber-500/20 px-2.5 py-0.5 rounded-lg border border-amber-500/30">
                  Level {progress.level}
                </span>
              </div>
              <span className="text-xs font-semibold text-slate-300">
                Total XP: <strong className="text-amber-400">{progress.xp} XP</strong>
              </span>
            </div>

            {/* Level Bar */}
            <div className="space-y-1">
              <div className="w-full bg-slate-950 rounded-full h-3 overflow-hidden border border-slate-700">
                <div
                  className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${xpPercentage}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-400 text-right">
                {200 - currentLevelXp} XP needed for Level {progress.level + 1}
              </p>
            </div>
          </div>

          {/* Key Metrics Row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 bg-slate-800/80 border border-slate-700/80 rounded-2xl flex items-center space-x-3">
              <div className="p-3 bg-orange-500/20 text-orange-400 rounded-xl">
                <Flame className="w-6 h-6 fill-orange-400 animate-pulse" />
              </div>
              <div>
                <span className="text-xs text-slate-400 font-medium">Daily Streak</span>
                <p className="text-xl font-bold text-white">{progress.streakDays} Days</p>
              </div>
            </div>

            <div className="p-4 bg-slate-800/80 border border-slate-700/80 rounded-2xl flex items-center space-x-3">
              <div className="p-3 bg-yellow-500/20 text-yellow-400 rounded-xl">
                <Coins className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-400 font-medium">Wisdom Coins</span>
                <p className="text-xl font-bold text-white">{progress.coins} 🪙</p>
              </div>
            </div>
          </div>

          {/* Badges Section */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm flex items-center space-x-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Achievement Badges (पुरस्कार व पदके)</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BADGES.map((b) => {
                const unlocked = progress.xp >= b.requiredXp;

                return (
                  <div
                    key={b.id}
                    className={`p-3.5 rounded-xl border flex items-center space-x-3 transition-all ${
                      unlocked
                        ? 'bg-slate-800 border-amber-500/40'
                        : 'bg-slate-900/60 border-slate-800 opacity-60'
                    }`}
                  >
                    <div className="text-2xl p-2 bg-slate-900 rounded-xl border border-slate-800">
                      {b.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h5 className="font-bold text-white text-xs">{b.marathiTitle}</h5>
                        {unlocked ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Lock className="w-3.5 h-3.5 text-slate-500" />
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">{b.description}</p>
                      <span className="text-[10px] text-amber-400 font-semibold block mt-1">
                        Requires {b.requiredXp} XP
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Motivational Quote */}
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-center">
            <p className="font-serif text-amber-200 text-sm italic">
              "विद्या विनयेन शोभते।" (Knowledge is adorned by humility.)
            </p>
            <p className="text-xs text-slate-400 mt-1">Practice every day for SSC Board Success!</p>
          </div>

        </div>

      </div>
    </div>
  );
};
