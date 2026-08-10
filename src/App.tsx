/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ProgressDashboard } from './components/ProgressDashboard';
import { KidsCornerModule } from './components/KidsCornerModule';
import { ChapterIndexModule } from './components/ChapterIndexModule';
import { LiteratureModule } from './components/LiteratureModule';
import { GrammarModule } from './components/GrammarModule';
import { QuizModule } from './components/QuizModule';
import { WritingSkillsModule } from './components/WritingSkillsModule';
import { AiGuruModal } from './components/AiGuruModal';
import { GamificationModal } from './components/GamificationModal';
import { UserProgress, GradeLevel } from './types';
import { LITERATURE_LESSONS, GRAMMAR_TOPICS, QUIZ_QUESTIONS, WRITING_SKILLS } from './data/marathiSyllabus';

export default function App() {
  // Persistent user state
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('marathi_gyan_progress');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return {
      selectedGrade: 'Class 10',
      xp: 120,
      coins: 45,
      level: 1,
      streakDays: 3,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      completedLessons: ['c10_lit_1'],
      completedQuizzes: [],
      quizScores: {},
      badges: ['b1'],
      dailyGoal: { targetMinutes: 15, completedMinutes: 10 }
    };
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isAiGuruOpen, setIsAiGuruOpen] = useState<boolean>(false);
  const [aiGuruTopic, setAiGuruTopic] = useState<string | undefined>(undefined);
  const [isGamificationOpen, setIsGamificationOpen] = useState<boolean>(false);

  // Save progress locally whenever updated
  useEffect(() => {
    localStorage.setItem('marathi_gyan_progress', JSON.stringify(progress));
  }, [progress]);

  const handleGradeChange = (grade: GradeLevel) => {
    setProgress((prev) => ({ ...prev, selectedGrade: grade }));
  };

  const handleEarnXp = (xpEarned: number, coinsEarned: number = 0) => {
    setProgress((prev) => {
      const newXp = prev.xp + xpEarned;
      const newCoins = prev.coins + coinsEarned;
      const newLevel = Math.floor(newXp / 200) + 1;
      return {
        ...prev,
        xp: newXp,
        coins: newCoins,
        level: newLevel
      };
    });
  };

  const handleCompleteLesson = (lessonId: string, xpEarned: number) => {
    if (progress.completedLessons.includes(lessonId)) return;

    setProgress((prev) => {
      const newXp = prev.xp + xpEarned;
      const newLevel = Math.floor(newXp / 200) + 1;
      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        completedLessons: [...prev.completedLessons, lessonId]
      };
    });
  };

  const handleQuizComplete = (score: number, total: number, xpEarned: number, coinsEarned: number) => {
    setProgress((prev) => {
      const newXp = prev.xp + xpEarned;
      const newCoins = prev.coins + coinsEarned;
      const newLevel = Math.floor(newXp / 200) + 1;

      return {
        ...prev,
        xp: newXp,
        coins: newCoins,
        level: newLevel
      };
    });
  };

  const handleOpenAiGuruWithTopic = (topic: string) => {
    setAiGuruTopic(topic);
    setIsAiGuruOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Top Navbar */}
      <Navbar
        progress={progress}
        onGradeChange={handleGradeChange}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAiGuru={() => {
          setAiGuruTopic(undefined);
          setIsAiGuruOpen(true);
        }}
        onOpenGamification={() => setIsGamificationOpen(true)}
      />

      {/* Main App Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {activeTab === 'dashboard' && (
          <ProgressDashboard
            progress={progress}
            lessons={LITERATURE_LESSONS}
            grammarTopics={GRAMMAR_TOPICS}
            onNavigate={setActiveTab}
            onOpenAiGuru={() => {
              setAiGuruTopic(undefined);
              setIsAiGuruOpen(true);
            }}
            onOpenGamification={() => setIsGamificationOpen(true)}
          />
        )}

        {activeTab === 'kids' && (
          <KidsCornerModule
            progress={progress}
            onGradeChange={handleGradeChange}
            onEarnXp={handleEarnXp}
          />
        )}

        {activeTab === 'index' && (
          <ChapterIndexModule
            progress={progress}
            onGradeChange={handleGradeChange}
            onNavigateToLiterature={(lessonId) => {
              setActiveTab('literature');
            }}
            onOpenAiGuruWithTopic={handleOpenAiGuruWithTopic}
          />
        )}

        {activeTab === 'literature' && (
          <LiteratureModule
            lessons={LITERATURE_LESSONS}
            selectedGrade={progress.selectedGrade}
            completedLessonIds={progress.completedLessons}
            onCompleteLesson={handleCompleteLesson}
            onOpenAiGuruWithTopic={handleOpenAiGuruWithTopic}
          />
        )}

        {activeTab === 'grammar' && (
          <GrammarModule
            topics={GRAMMAR_TOPICS}
            selectedGrade={progress.selectedGrade}
            onOpenAiGuruWithTopic={handleOpenAiGuruWithTopic}
          />
        )}

        {activeTab === 'quizzes' && (
          <QuizModule
            questions={QUIZ_QUESTIONS}
            selectedGrade={progress.selectedGrade}
            onQuizComplete={handleQuizComplete}
          />
        )}

        {activeTab === 'writing' && (
          <WritingSkillsModule
            skills={WRITING_SKILLS}
            selectedGrade={progress.selectedGrade}
            onOpenAiGuruWithTopic={handleOpenAiGuruWithTopic}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="bg-slate-900/80 border-t border-slate-800 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-amber-400">ज्ञानसरिता</span>
            <span>• Maharashtra State Board Class 1 to 10 Marathi Learning</span>
          </div>
          <p>© 2026 ज्ञानसरिता - Audio Lessons & Grammar Tutor</p>
        </div>
      </footer>

      {/* Modals */}
      <AiGuruModal
        isOpen={isAiGuruOpen}
        onClose={() => setIsAiGuruOpen(false)}
        selectedGrade={progress.selectedGrade}
        initialTopic={aiGuruTopic}
      />

      <GamificationModal
        isOpen={isGamificationOpen}
        onClose={() => setIsGamificationOpen(false)}
        progress={progress}
      />

    </div>
  );
}
