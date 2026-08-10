import React, { useState } from 'react';
import { LiteratureLesson, GradeLevel } from '../types';
import { AudioPlayer } from './AudioPlayer';
import { BookOpen, Volume2, CheckCircle, Sparkles, Feather, HelpCircle, ChevronRight, Award, Bookmark } from 'lucide-react';

interface LiteratureModuleProps {
  lessons: LiteratureLesson[];
  selectedGrade: GradeLevel;
  completedLessonIds: string[];
  onCompleteLesson: (lessonId: string, xpEarned: number) => void;
  onOpenAiGuruWithTopic: (topic: string) => void;
}

export const LiteratureModule: React.FC<LiteratureModuleProps> = ({
  lessons,
  selectedGrade,
  completedLessonIds,
  onCompleteLesson,
  onOpenAiGuruWithTopic,
}) => {
  const gradeLessons = lessons.filter((l) => l.grade === selectedGrade);
  const [selectedLesson, setSelectedLesson] = useState<LiteratureLesson>(gradeLessons[0] || lessons[0]);
  const [activeTab, setActiveTab] = useState<'text' | 'meanings' | 'summary' | 'takeaways'>('text');
  const [filterType, setFilterType] = useState<'all' | 'poem' | 'prose'>('all');

  const isCompleted = completedLessonIds.includes(selectedLesson.id);

  const filteredLessons = gradeLessons.filter((l) => {
    if (filterType === 'all') return true;
    return l.type === filterType;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-amber-950/80 via-slate-900 to-slate-900 border border-amber-500/20 rounded-2xl p-6 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-amber-400 font-semibold text-xs tracking-wider uppercase mb-1">
              <BookOpen className="w-4 h-4" />
              <span>Maharashtra State Board Syllabus • {selectedGrade}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Marathi Literature (मराठी साहित्य व कविता)
            </h2>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Listen to authentic audio recitations of Abhangs and prose lessons, read line-by-line Marathi-English translations, and study essential word meanings (शब्दार्थ).
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex items-center space-x-2 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700/80 self-start md:self-auto">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterType === 'all'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              All Lessons
            </button>
            <button
              onClick={() => setFilterType('poem')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterType === 'poem'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Poems (कविता)
            </button>
            <button
              onClick={() => setFilterType('prose')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterType === 'prose'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Prose (पाठ)
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Lesson Selector Sidebar */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
            Lessons & Poems ({filteredLessons.length})
          </h3>

          <div className="space-y-2.5">
            {filteredLessons.map((lesson) => {
              const isSelected = lesson.id === selectedLesson.id;
              const completed = completedLessonIds.includes(lesson.id);

              return (
                <div
                  key={lesson.id}
                  onClick={() => setSelectedLesson(lesson)}
                  className={`p-4 rounded-2xl cursor-pointer transition-all border ${
                    isSelected
                      ? 'bg-slate-800 border-amber-500/50 shadow-lg ring-1 ring-amber-500/30'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          lesson.type === 'poem' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        }`}>
                          {lesson.type === 'poem' ? 'Poem (कविता)' : 'Prose (पाठ)'}
                        </span>
                        {completed && (
                          <span className="flex items-center space-x-1 text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-semibold">
                            <CheckCircle className="w-3 h-3" />
                            <span>Done</span>
                          </span>
                        )}
                      </div>

                      <h4 className="font-bold text-slate-100 text-sm leading-snug">
                        {lesson.marathiTitle}
                      </h4>
                      <p className="text-xs text-slate-400">
                        {lesson.title} • <span className="text-amber-400/90">{lesson.author}</span>
                      </p>
                    </div>

                    <ChevronRight className={`w-5 h-5 transition-transform ${isSelected ? 'text-amber-400 translate-x-1' : 'text-slate-600'}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Lesson Deep Dive */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            
            {/* Lesson Title Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-5">
              <div>
                <div className="flex items-center space-x-2 text-xs text-amber-400 font-medium mb-1">
                  <span>{selectedLesson.unit}</span>
                  <span>•</span>
                  <span>{selectedLesson.estimatedMinutes} min read</span>
                </div>
                <h2 className="text-2xl font-bold text-white">
                  {selectedLesson.marathiTitle}
                </h2>
                <p className="text-sm text-slate-300 mt-0.5">
                  Author: <span className="text-amber-300 font-semibold">{selectedLesson.author}</span>
                </p>
              </div>

              {/* Complete Lesson Action */}
              <button
                onClick={() => onCompleteLesson(selectedLesson.id, 50)}
                disabled={isCompleted}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md ${
                  isCompleted
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 cursor-default'
                    : 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 hover:from-amber-600 hover:to-orange-600 active:scale-95'
                }`}
              >
                <CheckCircle className="w-4 h-4" />
                <span>{isCompleted ? 'Lesson Completed (+50 XP)' : 'Mark as Done (+50 XP)'}</span>
              </button>
            </div>

            {/* Tab Navigation for Lesson View */}
            <div className="flex space-x-1 border-b border-slate-800 pb-3 mb-5 overflow-x-auto no-scrollbar text-xs">
              <button
                onClick={() => setActiveTab('text')}
                className={`px-3 py-2 rounded-xl font-semibold transition-all flex items-center space-x-2 ${
                  activeTab === 'text'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                <Volume2 className="w-4 h-4" />
                <span>Line-by-Line & Audio (मजकूर)</span>
              </button>

              <button
                onClick={() => setActiveTab('meanings')}
                className={`px-3 py-2 rounded-xl font-semibold transition-all flex items-center space-x-2 ${
                  activeTab === 'meanings'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Word Meanings (शब्दार्थ - {selectedLesson.meanings.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('summary')}
                className={`px-3 py-2 rounded-xl font-semibold transition-all flex items-center space-x-2 ${
                  activeTab === 'summary'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                <Feather className="w-4 h-4" />
                <span>Summary (सारांश)</span>
              </button>

              <button
                onClick={() => setActiveTab('takeaways')}
                className={`px-3 py-2 rounded-xl font-semibold transition-all flex items-center space-x-2 ${
                  activeTab === 'takeaways'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>Exam Points (महत्त्वाचे मुद्दे)</span>
              </button>
            </div>

            {/* TAB 1: Line by Line Reading with Audio Player */}
            {activeTab === 'text' && (
              <div className="space-y-6">
                <AudioPlayer
                  lines={selectedLesson.contentLines}
                  title={`Audio Recitation: ${selectedLesson.marathiTitle}`}
                />

                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs text-slate-300">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Have doubt in this poem/lesson? Ask AI Guru!</span>
                  </div>
                  <button
                    onClick={() => onOpenAiGuruWithTopic(`${selectedLesson.marathiTitle} - ${selectedLesson.author}`)}
                    className="px-3 py-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 rounded-lg text-xs font-semibold transition-all"
                  >
                    Ask AI Tutor
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: Shabdaarth (Word Meanings) */}
            {activeTab === 'meanings' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedLesson.meanings.map((m, i) => (
                  <div
                    key={i}
                    className="p-3.5 bg-slate-800/60 border border-slate-700/80 rounded-xl space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-amber-300 text-base">{m.word}</span>
                      <span className="text-[11px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded font-mono">
                        शब्दार्थ
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-100">{m.meaning}</p>
                    <p className="text-xs text-slate-400 italic">English: {m.englishMeaning}</p>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 3: Summary in English & Marathi */}
            {activeTab === 'summary' && (
              <div className="space-y-4">
                <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                  <h4 className="font-bold text-amber-300 text-sm mb-1">मराठी सारांश (Marathi Summary)</h4>
                  <p className="text-slate-200 text-sm leading-relaxed">{selectedLesson.summary}</p>
                </div>

                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60">
                  <h4 className="font-bold text-amber-400 text-sm mb-1">English Explanation</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">{selectedLesson.summaryEnglish}</p>
                </div>
              </div>
            )}

            {/* TAB 4: Key Exam Points */}
            {activeTab === 'takeaways' && (
              <div className="space-y-3">
                <h4 className="font-bold text-slate-200 text-sm">Key Concepts for SSC Board Exam:</h4>
                <ul className="space-y-2">
                  {selectedLesson.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5 bg-slate-800/50 p-3 rounded-xl border border-slate-700/50 text-sm text-slate-200">
                      <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};
