import React from 'react';
import { UserProgress, GradeLevel, LiteratureLesson, GrammarTopic } from '../types';
import { BookOpen, Feather, Award, Trophy, Sparkles, Flame, CheckCircle2, ArrowRight, Play, Zap, BookMarked } from 'lucide-react';

interface ProgressDashboardProps {
  progress: UserProgress;
  lessons: LiteratureLesson[];
  grammarTopics: GrammarTopic[];
  onNavigate: (tab: string) => void;
  onOpenAiGuru: () => void;
  onOpenGamification: () => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  progress,
  lessons,
  grammarTopics,
  onNavigate,
  onOpenAiGuru,
  onOpenGamification,
}) => {
  const currentGradeLessons = lessons.filter((l) => l.grade === progress.selectedGrade);
  const completedCount = progress.completedLessons.length;
  const totalLessons = currentGradeLessons.length || 1;
  const completionPercent = Math.min(100, Math.round((completedCount / totalLessons) * 100));

  return (
    <div className="space-y-6">
      
      {/* Hero Header Card */}
      <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -mr-28 -mt-28 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-full uppercase tracking-wider">
                {progress.selectedGrade} Maharashtra State Board
              </span>
              <span className="flex items-center space-x-1 text-xs font-bold text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded-full border border-orange-500/20">
                <Flame className="w-3.5 h-3.5 fill-orange-400 animate-pulse" />
                <span>{progress.streakDays} Day Streak</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              नमस्कार! Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">ज्ञानसरिता</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Master Class 1 to 10 Maharashtra Board Marathi syllabus with interactive kid rhymes (बालगीते), alphabet learning (मुळाक्षरे), illustrated stories, audio lessons, grammar rules, and AI Marathi Guru!
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('kids')}
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-extrabold px-5 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition-transform active:scale-95 shadow-lg shadow-orange-500/20"
              >
                <Sparkles className="w-4 h-4 fill-slate-950" />
                <span>बालविश्व (Kids Corner 1-8)</span>
              </button>

              <button
                onClick={() => onNavigate('index')}
                className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition-all"
              >
                <BookMarked className="w-4 h-4 text-amber-400" />
                <span>Chapter Index (अनुक्रमणिका)</span>
              </button>

              <button
                onClick={() => onNavigate('literature')}
                className="bg-slate-800/90 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition-all"
              >
                <Play className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>Audio Lessons</span>
              </button>

              <button
                onClick={onOpenAiGuru}
                className="bg-slate-800/90 hover:bg-slate-800 text-amber-300 border border-amber-500/30 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition-all"
              >
                <Sparkles className="w-4 h-4 fill-amber-300" />
                <span>Ask Marathi Guru AI</span>
              </button>
            </div>
          </div>

          {/* Gamified Level Card */}
          <div
            onClick={onOpenGamification}
            className="w-full md:w-64 bg-slate-950/80 border border-amber-500/30 p-5 rounded-2xl cursor-pointer hover:border-amber-500/60 transition-all shadow-xl space-y-3 shrink-0"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400">YOUR PROGRESS</span>
              <span className="text-xs font-bold text-amber-400 flex items-center space-x-1">
                <Trophy className="w-3.5 h-3.5" />
                <span>Lvl {progress.level}</span>
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-300 font-semibold">Syllabus Done</span>
                <span className="text-amber-300 font-bold">{completionPercent}%</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 text-xs border-t border-slate-800">
              <span className="text-slate-400">XP Points</span>
              <span className="font-bold text-emerald-400">{progress.xp} XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Learning Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Module 1: Literature */}
        <div
          onClick={() => onNavigate('literature')}
          className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 p-5 rounded-2xl cursor-pointer transition-all hover:translate-y-[-2px] shadow-lg group space-y-3"
        >
          <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl w-fit group-hover:scale-110 transition-transform">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-white text-base group-hover:text-amber-300 transition-colors">
              Literature & Audio
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Listen to Sant Vani Abhangs, poems & prose with line translations.
            </p>
          </div>
          <div className="flex items-center justify-between text-xs text-purple-300 font-semibold pt-1">
            <span>{currentGradeLessons.length} Lessons Available</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Module 2: Grammar */}
        <div
          onClick={() => onNavigate('grammar')}
          className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 p-5 rounded-2xl cursor-pointer transition-all hover:translate-y-[-2px] shadow-lg group space-y-3"
        >
          <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl w-fit group-hover:scale-110 transition-transform">
            <Feather className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-white text-base group-hover:text-amber-300 transition-colors">
              Grammar & Rules
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Master Samas, Prayog, Alankar with interactive sentence analyzer.
            </p>
          </div>
          <div className="flex items-center justify-between text-xs text-blue-300 font-semibold pt-1">
            <span>{grammarTopics.length} Core Topics</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Module 3: Quizzes */}
        <div
          onClick={() => onNavigate('quizzes')}
          className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 p-5 rounded-2xl cursor-pointer transition-all hover:translate-y-[-2px] shadow-lg group space-y-3"
        >
          <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl w-fit group-hover:scale-110 transition-transform">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-white text-base group-hover:text-amber-300 transition-colors">
              Interactive Quizzes
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Test your knowledge, earn XP, and trigger confetti celebrations!
            </p>
          </div>
          <div className="flex items-center justify-between text-xs text-emerald-300 font-semibold pt-1">
            <span>Unlimited AI Quizzes</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Module 4: Writing Skills */}
        <div
          onClick={() => onNavigate('writing')}
          className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 p-5 rounded-2xl cursor-pointer transition-all hover:translate-y-[-2px] shadow-lg group space-y-3"
        >
          <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl w-fit group-hover:scale-110 transition-transform">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-white text-base group-hover:text-amber-300 transition-colors">
              Writing Skills (उपयोजित)
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Letter writing, Poem Appreciation, and Essay model samples.
            </p>
          </div>
          <div className="flex items-center justify-between text-xs text-amber-300 font-semibold pt-1">
            <span>24 Marks SSC Section</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

      </div>

      {/* Recommended Lessons List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="font-bold text-white text-lg">Recommended Syllabus Lessons</h3>
            <p className="text-xs text-slate-400">Class {progress.selectedGrade} Maharashtra SSC Board</p>
          </div>
          <button
            onClick={() => onNavigate('literature')}
            className="text-xs font-bold text-amber-400 hover:text-amber-300"
          >
            View All Lessons →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {currentGradeLessons.slice(0, 4).map((lesson) => {
            const isDone = progress.completedLessons.includes(lesson.id);

            return (
              <div
                key={lesson.id}
                onClick={() => onNavigate('literature')}
                className="bg-slate-800/60 hover:bg-slate-800 border border-slate-700/80 p-4 rounded-xl cursor-pointer transition-colors flex items-center justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold text-purple-300 bg-purple-500/20 px-2 py-0.5 rounded">
                      {lesson.type === 'poem' ? 'Poem' : 'Prose'}
                    </span>
                    {isDone && (
                      <span className="text-[10px] text-emerald-400 font-semibold flex items-center space-x-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Completed</span>
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-slate-100 text-sm">{lesson.marathiTitle}</h4>
                  <p className="text-xs text-slate-400">{lesson.author}</p>
                </div>

                <div className="p-2 bg-slate-900 rounded-xl text-amber-400">
                  <Play className="w-4 h-4 fill-amber-400 ml-0.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
