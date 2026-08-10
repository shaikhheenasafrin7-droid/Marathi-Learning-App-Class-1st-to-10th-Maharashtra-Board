import React, { useState, useMemo } from 'react';
import { GradeLevel, ChapterIndexItem, UserProgress } from '../types';
import { CHAPTER_INDEX_DATA } from '../data/chapterIndexData';
import {
  BookOpen,
  Search,
  Filter,
  CheckCircle2,
  Play,
  Sparkles,
  FileText,
  Feather,
  Layers,
  Award,
  ChevronRight,
  BookMarked
} from 'lucide-react';

interface ChapterIndexModuleProps {
  progress: UserProgress;
  onGradeChange: (grade: GradeLevel) => void;
  onNavigateToLiterature: (lessonId?: string) => void;
  onOpenAiGuruWithTopic: (topic: string) => void;
}

export const ChapterIndexModule: React.FC<ChapterIndexModuleProps> = ({
  progress,
  onGradeChange,
  onNavigateToLiterature,
  onOpenAiGuruWithTopic,
}) => {
  const [selectedPartFilter, setSelectedPartFilter] = useState<string>('all');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const currentGradeChapters = useMemo(() => {
    return CHAPTER_INDEX_DATA.filter((ch) => ch.grade === progress.selectedGrade);
  }, [progress.selectedGrade]);

  const filteredChapters = useMemo(() => {
    return currentGradeChapters.filter((ch) => {
      const matchesPart =
        selectedPartFilter === 'all' || ch.part === selectedPartFilter;
      const matchesType =
        selectedTypeFilter === 'all' || ch.type === selectedTypeFilter;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        ch.marathiTitle.toLowerCase().includes(query) ||
        ch.title.toLowerCase().includes(query) ||
        ch.author.toLowerCase().includes(query) ||
        ch.summary.toLowerCase().includes(query);

      return matchesPart && matchesType && matchesSearch;
    });
  }, [currentGradeChapters, selectedPartFilter, selectedTypeFilter, searchQuery]);

  // Counts for summary bar
  const totalCount = currentGradeChapters.length;
  const poemCount = currentGradeChapters.filter((c) => c.type === 'poem').length;
  const proseCount = currentGradeChapters.filter((c) => c.type === 'prose').length;
  const rapidCount = currentGradeChapters.filter((c) => c.type === 'rapid_reading').length;
  
  const completedCount = currentGradeChapters.filter((c) =>
    c.lessonId ? progress.completedLessons.includes(c.lessonId) : false
  ).length;

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-full uppercase tracking-wider flex items-center space-x-1">
                <BookMarked className="w-3.5 h-3.5" />
                <span>अनुक्रमणिका (Syllabus Index)</span>
              </span>
              <span className="text-xs font-bold bg-slate-800 text-slate-300 border border-slate-700 px-3 py-1 rounded-full">
                {progress.selectedGrade} Maharashtra State Board
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              इयत्ता {progress.selectedGrade.replace('Class ', '')}वी संपूर्ण पाठ्यपुस्तक अनुक्रमणिका
            </h1>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Explore the complete chapter breakdown across Maharashtra State Board Balbharati & Kumarbharati syllabus. View poem recitations, prose chapters, rapid reading (स्थूलवाचन), author details, and board marks weightage.
            </p>
          </div>

          {/* Grade Switcher Dropdown */}
          <div className="bg-slate-950/80 border border-slate-800 p-2.5 rounded-2xl flex items-center space-x-2 shrink-0 self-start md:self-center">
            <span className="text-xs font-semibold text-slate-400">इयत्ता:</span>
            <select
              value={progress.selectedGrade}
              onChange={(e) => onGradeChange(e.target.value as GradeLevel)}
              className="bg-slate-900 text-amber-300 border border-slate-700 font-bold text-xs rounded-xl px-3 py-1.5 outline-none focus:border-amber-400 cursor-pointer"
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
        </div>
      </div>

      {/* Summary Stats Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-slate-400">Total Chapters</span>
          <div className="flex items-baseline space-x-1.5 mt-1">
            <span className="text-2xl font-black text-amber-400">{totalCount}</span>
            <span className="text-xs text-slate-400">पाठांचा संच</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-purple-400">Poems (कविता)</span>
          <div className="flex items-baseline space-x-1.5 mt-1">
            <span className="text-2xl font-black text-purple-300">{poemCount}</span>
            <span className="text-xs text-purple-400/80">कविता</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-blue-400">Prose (गद्य)</span>
          <div className="flex items-baseline space-x-1.5 mt-1">
            <span className="text-2xl font-black text-blue-300">{proseCount}</span>
            <span className="text-xs text-blue-400/80">पाठ</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-emerald-400">Rapid Reading</span>
          <div className="flex items-baseline space-x-1.5 mt-1">
            <span className="text-2xl font-black text-emerald-300">{rapidCount}</span>
            <span className="text-xs text-emerald-400/80">स्थूलवाचन</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-2xl flex flex-col justify-between col-span-2 sm:col-span-1">
          <span className="text-[11px] font-semibold text-orange-400">Completed</span>
          <div className="flex items-baseline space-x-1.5 mt-1">
            <span className="text-2xl font-black text-orange-300">{completedCount}</span>
            <span className="text-xs text-slate-400">/ {totalCount} Done</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapter title, author, or keyword (उदा. अंकिला मी दास, पु. ल. देशपांडे)..."
              className="w-full bg-slate-950 border border-slate-700/80 focus:border-amber-500 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 outline-none transition-all"
            />
          </div>

          {/* Part Filter Buttons */}
          <div className="flex items-center space-x-1 overflow-x-auto no-scrollbar py-1 text-xs">
            <span className="text-slate-400 text-[11px] font-semibold mr-1 flex items-center space-x-1">
              <Filter className="w-3 h-3" />
              <span>भाग:</span>
            </span>
            {['all', 'भाग १', 'भाग २', 'भाग ३', 'भाग ४'].map((part) => (
              <button
                key={part}
                onClick={() => setSelectedPartFilter(part)}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all font-semibold ${
                  selectedPartFilter === part
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {part === 'all' ? 'All Parts' : part}
              </button>
            ))}
          </div>

          {/* Type Filter Buttons */}
          <div className="flex items-center space-x-1 overflow-x-auto no-scrollbar py-1 text-xs border-t md:border-t-0 border-slate-800 pt-2 md:pt-0">
            {['all', 'poem', 'prose', 'rapid_reading'].map((type) => {
              const labels: Record<string, string> = {
                all: 'All Types',
                poem: 'कविता',
                prose: 'गद्य',
                rapid_reading: 'स्थूलवाचन',
              };
              return (
                <button
                  key={type}
                  onClick={() => setSelectedTypeFilter(type)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all font-semibold ${
                    selectedTypeFilter === type
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-slate-800/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {labels[type]}
                </button>
              );
            })}
          </div>

        </div>
      </div>

      {/* Chapter Index List */}
      <div className="space-y-3">
        {filteredChapters.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-3">
            <BookOpen className="w-10 h-10 text-slate-600 mx-auto" />
            <h3 className="text-white font-bold text-base">No chapters found</h3>
            <p className="text-xs text-slate-400">
              Try adjusting your search query or filter settings.
            </p>
            <button
              onClick={() => {
                setSelectedPartFilter('all');
                setSelectedTypeFilter('all');
                setSearchQuery('');
              }}
              className="text-xs font-bold text-amber-400 hover:text-amber-300 bg-slate-800 px-4 py-2 rounded-xl border border-slate-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredChapters.map((chapter) => {
            const isCompleted = chapter.lessonId
              ? progress.completedLessons.includes(chapter.lessonId)
              : false;

            const typeColors = {
              poem: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
              prose: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
              rapid_reading: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
            }[chapter.type];

            return (
              <div
                key={chapter.id}
                className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-5 shadow-lg transition-all space-y-3 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  
                  {/* Left: Chapter Number, Part & Tags */}
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-amber-400 font-extrabold text-sm shrink-0 shadow-inner">
                      {chapter.chapterNumber}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-bold bg-slate-800 text-amber-300 border border-slate-700 px-2 py-0.5 rounded">
                          {chapter.part}
                        </span>

                        <span
                          className={`text-[10px] font-bold border px-2 py-0.5 rounded ${typeColors}`}
                        >
                          {chapter.typeMarathi}
                        </span>

                        {chapter.marksWeightage && (
                          <span className="text-[10px] font-semibold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded">
                            {chapter.marksWeightage}
                          </span>
                        )}

                        {isCompleted && (
                          <span className="text-[10px] font-bold text-emerald-400 flex items-center space-x-1 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Completed</span>
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-bold text-white mt-1 group-hover:text-amber-300 transition-colors">
                        {chapter.marathiTitle}
                      </h3>
                      <p className="text-xs text-slate-400 font-medium">
                        {chapter.title} • <span className="text-slate-300">{chapter.author}</span>
                      </p>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center space-x-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                    <button
                      onClick={() => onOpenAiGuruWithTopic(chapter.marathiTitle)}
                      className="bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/20 px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all"
                      title="Ask AI Guru about this chapter"
                    >
                      <Sparkles className="w-3.5 h-3.5 fill-amber-300" />
                      <span>Ask AI</span>
                    </button>

                    <button
                      onClick={() => onNavigateToLiterature(chapter.lessonId)}
                      className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 transition-transform active:scale-95 shadow-md shadow-orange-500/20"
                    >
                      {chapter.hasAudioLesson ? (
                        <>
                          <Play className="w-3.5 h-3.5 fill-slate-950" />
                          <span>Study Lesson</span>
                        </>
                      ) : (
                        <>
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>View Summary</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>

                {/* Chapter Summary Description */}
                <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 text-xs space-y-1">
                  <p className="text-slate-300 leading-relaxed font-sans">
                    <span className="font-bold text-amber-400/90">सारांश: </span>
                    {chapter.summary}
                  </p>
                  <p className="text-slate-400 text-[11px] italic">
                    {chapter.summaryEnglish}
                  </p>
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
