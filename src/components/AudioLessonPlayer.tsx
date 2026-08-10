import React, { useState, useEffect } from 'react';
import { LiteratureLesson, GradeLevel } from '../types';
import { LITERATURE_LESSONS } from '../data/curriculumData';
import { Play, Pause, Square, Volume2, BookOpen, Sparkles, CheckCircle2, Clock, HelpCircle, ArrowRight } from 'lucide-react';

interface AudioLessonPlayerProps {
  selectedGrade: GradeLevel;
  onLessonComplete: (lessonId: string, xpGain: number) => void;
  completedLessonIds: string[];
}

export const AudioLessonPlayer: React.FC<AudioLessonPlayerProps> = ({
  selectedGrade,
  onLessonComplete,
  completedLessonIds,
}) => {
  const filteredLessons = LITERATURE_LESSONS.filter((l) => l.grade === selectedGrade);
  const [activeLesson, setActiveLesson] = useState<LiteratureLesson>(filteredLessons[0] || LITERATURE_LESSONS[0]);

  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLineIndex, setActiveLineIndex] = useState<number | null>(null);
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);
  const [selectedWord, setSelectedWord] = useState<{ word: string; meaning: string; englishMeaning: string } | null>(null);

  // Update active lesson when grade changes if needed
  useEffect(() => {
    const available = LITERATURE_LESSONS.filter((l) => l.grade === selectedGrade);
    if (available.length > 0 && available.findIndex((l) => l.id === activeLesson.id) === -1) {
      setActiveLesson(available[0]);
    }
  }, [selectedGrade]);

  // Handle Web Speech API Synthesis for Marathi narration
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const startAudioNarration = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported in this browser. You can still read the lesson with line meanings!');
      return;
    }

    window.speechSynthesis.cancel();
    setIsPlaying(true);

    const fullText = activeLesson.contentLines.map((line) => line.text).join('। ');
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = 'mr-IN'; // Marathi language code
    utterance.rate = playbackRate;

    // Try finding Marathi voice if available
    const voices = window.speechSynthesis.getVoices();
    const marathiVoice = voices.find((v) => v.lang.includes('mr') || v.lang.includes('hi'));
    if (marathiVoice) {
      utterance.voice = marathiVoice;
    }

    let lineCounter = 0;
    utterance.onboundary = (event) => {
      // Estimate active line based on word count
      const charIndex = event.charIndex;
      let cumulativeLength = 0;
      for (let i = 0; i < activeLesson.contentLines.length; i++) {
        cumulativeLength += activeLesson.contentLines[i].text.length + 2;
        if (charIndex <= cumulativeLength) {
          setActiveLineIndex(i);
          break;
        }
      }
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setActiveLineIndex(null);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setActiveLineIndex(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  const stopAudioNarration = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setActiveLineIndex(null);
  };

  const isCompleted = completedLessonIds.includes(activeLesson.id);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Grade Banner & Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-orange-50 via-amber-50 to-orange-100 p-5 rounded-2xl border border-orange-200">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-orange-800 uppercase tracking-wider mb-1">
            <span>SSC {selectedGrade} Literature (मराठी साहित्य)</span>
            <span>•</span>
            <span>AksharBharati / KumarBharati Syllabus</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Interactive Audio Lessons & Poetry
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Listen to proper Marathi pronunciations, line-by-line English translations, and study hard words for board exams.
          </p>
        </div>

        {/* Lesson Selector Chips */}
        <div className="flex flex-wrap gap-2">
          {filteredLessons.map((lesson) => {
            const completed = completedLessonIds.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                onClick={() => {
                  stopAudioNarration();
                  setActiveLesson(lesson);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all ${
                  activeLesson.id === lesson.id
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/30 ring-2 ring-orange-600/30'
                    : 'bg-white text-slate-700 hover:bg-orange-100 border border-slate-200'
                }`}
              >
                <span>{lesson.marathiTitle}</span>
                {completed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Player & Lesson Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Line-by-Line Interactive Text Reader (2 Cols) */}
        <div className="lg:col-col-span-2 lg:col-span-2 space-y-6">
          {/* Header & Controls Bar */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider bg-orange-100 text-orange-800">
                    {activeLesson.unit}
                  </span>
                  <span className="text-xs text-slate-500 font-medium capitalize">
                    {activeLesson.type} Lesson
                  </span>
                  <span className="flex items-center space-x-1 text-xs text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{activeLesson.estimatedMinutes} mins</span>
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">
                  {activeLesson.marathiTitle} <span className="text-base font-normal text-slate-500">({activeLesson.title})</span>
                </h3>
                <p className="text-xs text-orange-700 font-medium">By {activeLesson.author}</p>
              </div>

              {/* Speech Audio Controls */}
              <div className="flex items-center space-x-2 bg-slate-50 p-2 rounded-xl border border-slate-200">
                {!isPlaying ? (
                  <button
                    id="btn-play-audio"
                    onClick={startAudioNarration}
                    className="flex items-center space-x-2 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-sm transition-all"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>Listen Audio (ऐका)</span>
                  </button>
                ) : (
                  <button
                    id="btn-stop-audio"
                    onClick={stopAudioNarration}
                    className="flex items-center space-x-2 bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-sm transition-all animate-pulse"
                  >
                    <Square className="w-4 h-4 fill-white" />
                    <span>Stop Reading</span>
                  </button>
                )}

                {/* Speed selector */}
                <select
                  value={playbackRate}
                  onChange={(e) => setPlaybackRate(parseFloat(e.target.value))}
                  className="bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-700"
                >
                  <option value={0.75}>0.75x (Slow)</option>
                  <option value={1.0}>1.0x (Normal)</option>
                  <option value={1.25}>1.25x (Fast)</option>
                </select>
              </div>
            </div>

            {/* Read-Along Lines */}
            <div className="space-y-3 pt-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Click any line or hard word to view Marathi dictionary meaning:
              </p>
              {activeLesson.contentLines.map((line, idx) => {
                const isLineActive = activeLineIndex === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setActiveLineIndex(idx)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      isLineActive
                        ? 'bg-orange-50/90 border-orange-400 shadow-sm ring-2 ring-orange-400/30'
                        : 'bg-slate-50/50 border-slate-200/80 hover:bg-orange-50/40 hover:border-orange-200'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {line.lineNo}
                      </span>
                      <div className="space-y-1">
                        <p className="text-lg font-serif text-slate-900 leading-relaxed font-semibold">
                          {line.text}
                        </p>
                        {line.englishMeaning && (
                          <p className="text-xs font-medium text-slate-600 bg-white/70 px-2.5 py-1 rounded-md border border-slate-200/50 inline-block">
                            💡 English Meaning: <span className="italic">{line.englishMeaning}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mark as completed button */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="text-xs text-slate-500">
                Completing this lesson grants <span className="font-bold text-orange-600">+50 XP</span> & unlocks progress!
              </div>
              <button
                id="btn-complete-lesson"
                disabled={isCompleted}
                onClick={() => onLessonComplete(activeLesson.id, 50)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                  isCompleted
                    ? 'bg-emerald-100 text-emerald-800 cursor-default'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isCompleted ? 'Completed (+50 XP Claimed)' : 'Mark Lesson Complete (+50 XP)'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Vocabulary Glossary, Summary & Exam Tips */}
        <div className="space-y-6">
          {/* Summary Box */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center space-x-2 text-slate-900 font-bold border-b border-slate-100 pb-2">
              <BookOpen className="w-5 h-5 text-orange-600" />
              <h4>Lesson Summary (भावार्थ)</h4>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs font-bold text-orange-800 mb-1">मराठी भावार्थ (Marathi Summary):</p>
                <p className="text-xs text-slate-700 leading-relaxed bg-orange-50/60 p-3 rounded-xl border border-orange-100">
                  {activeLesson.summary}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-700 mb-1">English Summary:</p>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
                  {activeLesson.summaryEnglish}
                </p>
              </div>
            </div>
          </div>

          {/* Hard Words Dictionary (शब्दार्थ) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center space-x-2 font-bold text-slate-900">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <h4>Vocabulary & Meanings (शब्दार्थ)</h4>
              </div>
              <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                {activeLesson.meanings.length} Words
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 max-h-64 overflow-y-auto pr-1">
              {activeLesson.meanings.map((item, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedWord(item)}
                  className="p-2.5 rounded-xl bg-slate-50 hover:bg-orange-50 border border-slate-200 hover:border-orange-200 transition-colors cursor-pointer flex items-start justify-between text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-900">{item.word}</span>
                    <p className="text-slate-600 text-[11px] mt-0.5">{item.meaning}</p>
                  </div>
                  <span className="text-[10px] font-semibold text-orange-600 bg-white px-2 py-0.5 rounded border border-slate-200 shrink-0">
                    {item.englishMeaning}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Board Exam Takeaways */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-5 rounded-2xl shadow-md space-y-3">
            <div className="flex items-center space-x-2 text-amber-400 font-bold border-b border-slate-700 pb-2">
              <HelpCircle className="w-5 h-5" />
              <h4>SSC Board Exam Tips (कृतीपत्रिका टिप्स)</h4>
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              {activeLesson.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <ArrowRight className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
