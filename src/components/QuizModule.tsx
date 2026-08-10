import React, { useState, useEffect } from 'react';
import { QuizQuestion, GradeLevel } from '../types';
import confetti from 'canvas-confetti';
import { Award, CheckCircle2, XCircle, Timer, Sparkles, RefreshCw, Trophy, ArrowRight, Zap, HelpCircle } from 'lucide-react';

interface QuizModuleProps {
  questions: QuizQuestion[];
  selectedGrade: GradeLevel;
  onQuizComplete: (score: number, total: number, xpEarned: number, coinsEarned: number) => void;
}

export const QuizModule: React.FC<QuizModuleProps> = ({
  questions,
  selectedGrade,
  onQuizComplete,
}) => {
  const gradeQuestions = questions.filter((q) => q.grade === selectedGrade);

  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>(gradeQuestions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Custom AI Quiz Generator state
  const [aiTopicInput, setAiTopicInput] = useState('');
  const [isGeneratingAiQuiz, setIsGeneratingAiQuiz] = useState(false);

  useEffect(() => {
    const filtered = questions.filter((q) => q.grade === selectedGrade);
    setActiveQuestions(filtered.length > 0 ? filtered : questions);
    resetQuizState(filtered.length > 0 ? filtered : questions);
  }, [selectedGrade, questions]);

  const resetQuizState = (qs = activeQuestions) => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  const currentQ = activeQuestions[currentIndex];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      const total = activeQuestions.length;
      const finalScore = score + (selectedOption === currentQ.correctIndex ? 1 : 0);
      const xpEarned = finalScore * 20 + 30; // 20 XP per correct + 30 completion bonus
      const coinsEarned = finalScore * 5 + 10;

      onQuizComplete(finalScore, total, xpEarned, coinsEarned);

      if (finalScore / total >= 0.7) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
  };

  const handleGenerateAiQuiz = async () => {
    const topic = aiTopicInput.trim() || 'मराठी व्याकरण - समास व प्रयोग';
    setIsGeneratingAiQuiz(true);

    try {
      const response = await fetch('/api/gemini/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, grade: selectedGrade === 'Class 10' ? 10 : 9, count: 4 }),
      });

      const data = await response.json();
      if (data.questions && Array.isArray(data.questions) && data.questions.length > 0) {
        const formatted: QuizQuestion[] = data.questions.map((q: any, index: number) => ({
          id: `ai_${Date.now()}_${index}`,
          question: q.question,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          category: 'AI Generated',
          grade: selectedGrade,
          difficulty: 'Medium'
        }));

        setActiveQuestions(formatted);
        resetQuizState(formatted);
      }
    } catch (err) {
      console.error('Failed to generate AI quiz:', err);
    } finally {
      setIsGeneratingAiQuiz(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 border border-emerald-500/20 rounded-2xl p-6 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 font-semibold text-xs tracking-wider uppercase mb-1">
              <Award className="w-4 h-4" />
              <span>SSC Board Practice Quizzes • {selectedGrade}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Interactive Quizzes & Gamified Rewards (प्रश्नसंच)
            </h2>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Test your knowledge on Marathi literature and grammar rules. Earn XP points, unlock achievement badges, and climb the student leaderboard!
            </p>
          </div>

          <button
            onClick={() => resetQuizState()}
            className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold px-4 py-2 rounded-xl text-xs transition-all shadow-md shrink-0"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Restart Quiz</span>
          </button>
        </div>
      </div>

      {/* AI Custom Quiz Generator Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white">Generate Custom AI Quiz</h4>
            <p className="text-xs text-slate-400">Type any Marathi topic to create a fresh AI quiz set</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <input
            type="text"
            value={aiTopicInput}
            onChange={(e) => setAiTopicInput(e.target.value)}
            placeholder="उदा. समास, अंकिला मी दास तुझा..."
            className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 flex-1 sm:w-56"
          />
          <button
            onClick={handleGenerateAiQuiz}
            disabled={isGeneratingAiQuiz}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-3.5 py-1.5 rounded-xl text-xs transition-all shrink-0 disabled:opacity-50"
          >
            {isGeneratingAiQuiz ? 'Generating...' : 'Generate AI Quiz'}
          </button>
        </div>
      </div>

      {/* Main Quiz View */}
      {!isFinished && currentQ ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-3">
            <span className="font-bold text-amber-400">
              Question {currentIndex + 1} of {activeQuestions.length}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-semibold">
              {currentQ.category}
            </span>
            <span className="font-semibold text-emerald-400">Score: {score}</span>
          </div>

          {/* Question Text */}
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-serif leading-relaxed">
              {currentQ.question}
            </h3>
            {currentQ.questionEnglish && (
              <p className="text-xs text-slate-400 italic">
                "{currentQ.questionEnglish}"
              </p>
            )}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;

              let optionStyle = 'bg-slate-800/80 border-slate-700 text-slate-100 hover:bg-slate-800 hover:border-slate-600';

              if (isAnswered) {
                if (isCorrect) {
                  optionStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-200 ring-2 ring-emerald-500/40';
                } else if (isSelected) {
                  optionStyle = 'bg-rose-500/20 border-rose-500 text-rose-200 ring-2 ring-rose-500/40';
                } else {
                  optionStyle = 'bg-slate-800/40 border-slate-800 text-slate-500 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isAnswered}
                  className={`p-4 rounded-xl border font-bold text-base text-left transition-all flex items-center justify-between gap-3 ${optionStyle}`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-xs font-bold text-amber-400">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>

                  {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                  {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Explanation Box on Answer */}
          {isAnswered && (
            <div className="p-4 bg-slate-800/90 border border-amber-500/30 rounded-xl space-y-2 animate-fadeIn">
              <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                <HelpCircle className="w-4 h-4" />
                <span>Marathi Explanation (स्पष्टीकरण):</span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed font-medium">
                {currentQ.explanation}
              </p>
              {currentQ.explanationEnglish && (
                <p className="text-xs text-slate-400 italic">
                  English: {currentQ.explanationEnglish}
                </p>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNextQuestion}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition-transform active:scale-95 shadow-md"
                >
                  <span>{currentIndex + 1 < activeQuestions.length ? 'Next Question' : 'View Results'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

        </div>
      ) : (
        /* Quiz Results Card */
        <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-8 shadow-2xl text-center space-y-6">
          <div className="w-20 h-20 bg-amber-500/20 border-2 border-amber-500 rounded-full flex items-center justify-center mx-auto text-amber-400 shadow-xl">
            <Trophy className="w-10 h-10 animate-bounce" />
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">Quiz Completed! Abhinandan! 🎉</h3>
            <p className="text-slate-300 text-sm mt-1">Great job practicing SSC Maharashtra Board Marathi!</p>
          </div>

          <div className="flex items-center justify-center space-x-6 py-4 bg-slate-800/80 rounded-xl border border-slate-700 max-w-md mx-auto">
            <div>
              <span className="text-xs text-slate-400">Score</span>
              <p className="text-2xl font-bold text-amber-400">{score} / {activeQuestions.length}</p>
            </div>
            <div className="h-8 w-px bg-slate-700" />
            <div>
              <span className="text-xs text-slate-400">XP Earned</span>
              <p className="text-2xl font-bold text-emerald-400">+{score * 20 + 30} XP</p>
            </div>
            <div className="h-8 w-px bg-slate-700" />
            <div>
              <span className="text-xs text-slate-400">Coins</span>
              <p className="text-2xl font-bold text-yellow-400">+{score * 5 + 10} 🪙</p>
            </div>
          </div>

          <button
            onClick={() => resetQuizState()}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-8 py-3 rounded-xl text-sm transition-all shadow-md active:scale-95"
          >
            Try Quiz Again
          </button>
        </div>
      )}

    </div>
  );
};
