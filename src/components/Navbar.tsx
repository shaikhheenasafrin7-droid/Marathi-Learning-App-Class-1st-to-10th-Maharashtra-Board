import React from 'react';
import { GradeLevel, UserProgress } from '../types';
import { BookOpen, Flame, Award, Sparkles, Trophy, Feather, MessageSquareText, PenTool, LayoutDashboard, BookMarked, Smile } from 'lucide-react';

interface NavbarProps {
  progress: UserProgress;
  onGradeChange: (grade: GradeLevel) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAiGuru: () => void;
  onOpenGamification: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  progress,
  onGradeChange,
  activeTab,
  setActiveTab,
  onOpenAiGuru,
  onOpenGamification,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md text-white border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand Name */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-orange-500/20 ring-2 ring-amber-400/30">
              म
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg text-amber-100 tracking-tight">ज्ञानसरिता</span>
                <span className="text-xs bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full font-medium">
                  {progress.selectedGrade}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Maharashtra Board Class 1 to 10 Learning Platform
              </p>
            </div>
          </div>

          {/* Grade Selector Dropdown for Class 1 to 10 */}
          <div className="hidden md:flex items-center bg-slate-800/90 px-3 py-1.5 rounded-xl border border-slate-700/80 space-x-2">
            <span className="text-xs font-semibold text-slate-400">Class:</span>
            <select
              value={progress.selectedGrade}
              onChange={(e) => onGradeChange(e.target.value as GradeLevel)}
              className="bg-slate-900 text-amber-300 border border-slate-700 text-xs font-bold rounded-lg px-2.5 py-1 outline-none focus:border-amber-400 cursor-pointer"
            >
              <optgroup label="Primary Kids (इयत्ता १ ते ५)">
                <option value="Class 1">Class 1 (१ ली बालभारती)</option>
                <option value="Class 2">Class 2 (२ री बालभारती)</option>
                <option value="Class 3">Class 3 (३ री बालभारती)</option>
                <option value="Class 4">Class 4 (४ थी बालभारती)</option>
                <option value="Class 5">Class 5 (५ वी बालभारती)</option>
              </optgroup>
              <optgroup label="Middle School (इयत्ता ६ ते ८)">
                <option value="Class 6">Class 6 (६ वी)</option>
                <option value="Class 7">Class 7 (७ वी)</option>
                <option value="Class 8">Class 8 (८ वी)</option>
              </optgroup>
              <optgroup label="Secondary Board (इयत्ता ९ व १०)">
                <option value="Class 9">Class 9 (९ वी)</option>
                <option value="Class 10">Class 10 SSC (१० वी)</option>
              </optgroup>
            </select>
          </div>

          {/* User Gamification Stats & AI Guru Button */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Streak Widget */}
            <button
              onClick={onOpenGamification}
              className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700/80 border border-slate-700 px-2.5 py-1.5 rounded-xl transition-all"
              title="Daily Streak"
            >
              <Flame className="w-4 h-4 text-orange-400 fill-orange-400 animate-pulse" />
              <span className="text-xs font-bold text-orange-200">{progress.streakDays}d</span>
            </button>

            {/* XP Points */}
            <button
              onClick={onOpenGamification}
              className="flex items-center space-x-1.5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 px-2.5 py-1.5 rounded-xl transition-all"
              title="XP Points & Rewards"
            >
              <Trophy className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-amber-300">{progress.xp} XP</span>
            </button>

            {/* AI Guru Trigger Button */}
            <button
              onClick={onOpenAiGuru}
              className="flex items-center space-x-1.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-bold px-3 py-1.5 rounded-xl text-xs transition-all shadow-md shadow-orange-500/20 ring-1 ring-amber-300/50"
            >
              <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
              <span className="hidden sm:inline">AI Marathi Guru</span>
            </button>
          </div>

        </div>

        {/* Navigation Tabs Bar */}
        <div className="flex items-center space-x-1 overflow-x-auto py-2 no-scrollbar border-t border-slate-800/80 text-xs font-medium">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === 'dashboard'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab('kids')}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === 'kids'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold shadow-sm'
                : 'bg-amber-500/10 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20'
            }`}
          >
            <Smile className="w-3.5 h-3.5" />
            <span>बालविश्व (Kids 1-8)</span>
          </button>

          <button
            onClick={() => setActiveTab('index')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === 'index'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <BookMarked className="w-3.5 h-3.5 text-amber-400" />
            <span>Chapter Index (अनुक्रमणिका)</span>
          </button>

          <button
            onClick={() => setActiveTab('literature')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === 'literature'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Literature (साहित्य)</span>
          </button>

          <button
            onClick={() => setActiveTab('grammar')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === 'grammar'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Feather className="w-3.5 h-3.5" />
            <span>Grammar (व्याकरण)</span>
          </button>

          <button
            onClick={() => setActiveTab('quizzes')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === 'quizzes'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Quizzes (प्रश्नसंच)</span>
          </button>

          <button
            onClick={() => setActiveTab('writing')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === 'writing'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Writing Skills (उपयोजित लेखन)</span>
          </button>

          {/* Grade mobile switcher */}
          <div className="md:hidden ml-auto flex items-center pl-2">
            <select
              value={progress.selectedGrade}
              onChange={(e) => onGradeChange(e.target.value as GradeLevel)}
              className="bg-slate-800 text-amber-300 border border-slate-700 text-xs rounded-lg px-2 py-1 font-semibold"
            >
              <option value="Class 1">Class 1</option>
              <option value="Class 2">Class 2</option>
              <option value="Class 3">Class 3</option>
              <option value="Class 4">Class 4</option>
              <option value="Class 5">Class 5</option>
              <option value="Class 6">Class 6</option>
              <option value="Class 7">Class 7</option>
              <option value="Class 8">Class 8</option>
              <option value="Class 9">Class 9</option>
              <option value="Class 10">Class 10</option>
            </select>
          </div>

        </div>
      </div>
    </header>
  );
};
