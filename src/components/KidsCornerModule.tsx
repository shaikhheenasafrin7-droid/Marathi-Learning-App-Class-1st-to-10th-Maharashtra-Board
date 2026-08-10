import React, { useState } from 'react';
import { GradeLevel, UserProgress } from '../types';
import {
  MARATHI_ALPHABET_DATA,
  KIDS_RHYMES_DATA,
  KIDS_STORIES_DATA
} from '../data/kidsSyllabusData';
import {
  Volume2,
  Sparkles,
  BookOpen,
  Music,
  Smile,
  ChevronRight,
  ChevronLeft,
  Award,
  RotateCcw,
  Star,
  CheckCircle2,
  Heart,
  Play,
  Pause
} from 'lucide-react';

interface KidsCornerModuleProps {
  progress: UserProgress;
  onGradeChange: (grade: GradeLevel) => void;
  onEarnXp: (xp: number, coins: number) => void;
}

export const KidsCornerModule: React.FC<KidsCornerModuleProps> = ({
  progress,
  onGradeChange,
  onEarnXp,
}) => {
  const [activeKidsTab, setActiveKidsTab] = useState<'alphabet' | 'rhymes' | 'stories' | 'games'>('alphabet');
  const [alphabetFilter, setAlphabetFilter] = useState<'all' | 'swar' | 'vyanjan'>('all');
  const [selectedLetter, setSelectedLetter] = useState(MARATHI_ALPHABET_DATA[0]);

  // Rhyme state
  const [selectedRhyme, setSelectedRhyme] = useState(KIDS_RHYMES_DATA[0]);
  const [isPlayingSpeech, setIsPlayingSpeech] = useState(false);

  // Story state
  const [selectedStory, setSelectedStory] = useState(KIDS_STORIES_DATA[0]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Kids Word Game state
  const [gameIndex, setGameIndex] = useState(0);
  const [gameScore, setGameScore] = useState(0);
  const [gameAnswerState, setGameAnswerState] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  // Speech synthesis helper function
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'mr-IN'; // Marathi
    utterance.rate = 0.85; // Slightly slower for kids
    utterance.onstart = () => setIsPlayingSpeech(true);
    utterance.onend = () => setIsPlayingSpeech(false);
    utterance.onerror = () => setIsPlayingSpeech(false);
    window.speechSynthesis.speak(utterance);
  };

  const filteredAlphabet = MARATHI_ALPHABET_DATA.filter((item) => {
    if (alphabetFilter === 'swar') return item.type === 'swar';
    if (alphabetFilter === 'vyanjan') return item.type === 'vyanjan';
    return true;
  });

  // Sample Kids Game Questions (Word to Emoji / Picture match)
  const KIDS_GAME_QUESTIONS = [
    {
      question: 'चित्रातील फल ओळखा: 🥭',
      options: ['आंबा (Mango)', 'अननस (Pineapple)', 'सफरचंद (Apple)', 'केळी (Banana)'],
      correct: 'आंबा (Mango)',
      marathiWord: 'आंबा',
      emoji: '🥭'
    },
    {
      question: 'हत्तीचा मराठी शब्द कोणता? 🐘',
      options: ['मांजर', 'हत्ती', 'ससा', 'घोडा'],
      correct: 'हत्ती',
      marathiWord: 'हत्ती',
      emoji: '🐘'
    },
    {
      question: 'अ ने सुरू होणारा शब्द कोणता? 🍍',
      options: ['आंबा', 'अननस', 'इमारत', 'उखळ'],
      correct: 'अननस',
      marathiWord: 'अननस',
      emoji: '🍍'
    },
    {
      question: 'झुक झुक झुक... चालणारी गाडी कोणती? 🚂',
      options: ['विमान', 'सायकल', 'अगिनगाडी (Train)', 'जहाज'],
      correct: 'अगिनगाडी (Train)',
      marathiWord: 'अगिनगाडी',
      emoji: '🚂'
    },
    {
      question: 'मराठी अंक "पाच" (5) कोणता? 🖐️',
      options: ['१', '३', '५', '७'],
      correct: '५',
      marathiWord: 'पाच',
      emoji: '5️⃣'
    }
  ];

  const handleGameSelect = (option: string) => {
    if (gameAnswerState !== 'idle') return;
    setSelectedOption(option);
    const currentQ = KIDS_GAME_QUESTIONS[gameIndex];
    if (option === currentQ.correct) {
      setGameAnswerState('correct');
      setGameScore((prev) => prev + 1);
      speakText(`शाब्बास! बरोबर उत्तर! ${currentQ.marathiWord}`);
      onEarnXp(15, 5);
    } else {
      setGameAnswerState('wrong');
      speakText('पुन्हा प्रयत्न करा!');
    }
  };

  const handleNextQuestion = () => {
    setGameAnswerState('idle');
    setSelectedOption(null);
    if (gameIndex < KIDS_GAME_QUESTIONS.length - 1) {
      setGameIndex((prev) => prev + 1);
    } else {
      // Completed game round
      setGameIndex(0);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Playful Hero Header */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-6 sm:p-8 text-slate-950 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/20 rounded-full blur-2xl -mr-20 -mt-20 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="bg-slate-950 text-amber-300 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center space-x-1 shadow">
                <Smile className="w-4 h-4 text-amber-400" />
                <span>बालविश्व (Kids Balbharati Special)</span>
              </span>
              <span className="bg-white/30 backdrop-blur-md text-slate-950 font-extrabold text-xs px-2.5 py-1 rounded-full border border-white/40">
                Class 1 to 8 (इयत्ता १ ली ते ८ वी)
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
              हसत-खेळत मराठी शिका! 🎨
            </h1>

            <p className="text-slate-900 font-medium text-sm sm:text-base leading-relaxed">
              Interactive Kids World with Marathi Alphabet (मुळाक्षरे), rhymes with speech voice (बालगीते), illustrated moral stories (बालगोष्टी), and word games!
            </p>
          </div>

          {/* Kid Class Selector Dropdown */}
          <div className="bg-slate-950/90 text-white p-3 rounded-2xl border border-amber-300/40 shadow-xl shrink-0 space-y-1.5">
            <span className="text-[11px] font-bold text-amber-300 block">इयत्ता निवडा (Choose Grade):</span>
            <select
              value={progress.selectedGrade}
              onChange={(e) => onGradeChange(e.target.value as GradeLevel)}
              className="bg-slate-900 border border-slate-700 text-amber-300 font-bold text-xs rounded-xl px-3 py-2 outline-none focus:border-amber-400 cursor-pointer w-full"
            >
              <optgroup label="Primary Kids (इयत्ता १ ते ५)">
                <option value="Class 1">Class 1 (इयत्ता १ ली)</option>
                <option value="Class 2">Class 2 (इयत्ता २ री)</option>
                <option value="Class 3">Class 3 (इयत्ता ३ री)</option>
                <option value="Class 4">Class 4 (इयत्ता ४ थी)</option>
                <option value="Class 5">Class 5 (इयत्ता ५ वी)</option>
              </optgroup>
              <optgroup label="Middle School (इयत्ता ६ ते ८)">
                <option value="Class 6">Class 6 (इयत्ता ६ वी)</option>
                <option value="Class 7">Class 7 (इयत्ता ७ वी)</option>
                <option value="Class 8">Class 8 (इयत्ता ८ वी)</option>
              </optgroup>
              <optgroup label="High School (इयत्ता ९ व १०)">
                <option value="Class 9">Class 9 (इयत्ता ९ वी)</option>
                <option value="Class 10">Class 10 (इयत्ता १० वी)</option>
              </optgroup>
            </select>
          </div>
        </div>
      </div>

      {/* Navigation Tabs for Kids Corner */}
      <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2">
        <button
          onClick={() => setActiveKidsTab('alphabet')}
          className={`flex items-center space-x-2 px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap shadow-md ${
            activeKidsTab === 'alphabet'
              ? 'bg-amber-500 text-slate-950 scale-105'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <span className="text-base">🔤</span>
          <span>मुळाक्षरे (Alphabet & Words)</span>
        </button>

        <button
          onClick={() => setActiveKidsTab('rhymes')}
          className={`flex items-center space-x-2 px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap shadow-md ${
            activeKidsTab === 'rhymes'
              ? 'bg-amber-500 text-slate-950 scale-105'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Music className="w-4 h-4" />
          <span>बालगीते (Rhymes & Voice)</span>
        </button>

        <button
          onClick={() => setActiveKidsTab('stories')}
          className={`flex items-center space-x-2 px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap shadow-md ${
            activeKidsTab === 'stories'
              ? 'bg-amber-500 text-slate-950 scale-105'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>बालगोष्टी (Storybook)</span>
        </button>

        <button
          onClick={() => setActiveKidsTab('games')}
          className={`flex items-center space-x-2 px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap shadow-md ${
            activeKidsTab === 'games'
              ? 'bg-amber-500 text-slate-950 scale-105'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>शब्द खेळ (Fun Quiz Game)</span>
        </button>
      </div>

      {/* ========================================================
          TAB 1: INTERACTIVE MARATHI ALPHABET (मुळाक्षरे)
         ======================================================== */}
      {activeKidsTab === 'alphabet' && (
        <div className="space-y-6">
          
          {/* Filter Bar for Swar / Vyanjan */}
          <div className="flex items-center justify-between bg-slate-900 p-3 rounded-2xl border border-slate-800">
            <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
              <span>वर्णमाला ओळख:</span>
            </span>

            <div className="flex items-center space-x-2">
              {(['all', 'swar', 'vyanjan'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setAlphabetFilter(filter)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    alphabetFilter === filter
                      ? 'bg-amber-500 text-slate-950 shadow'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {filter === 'all' ? 'सर्व (All)' : filter === 'swar' ? 'स्वर (Vowels)' : 'व्यंजने (Consonants)'}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Letter Big Display Card */}
          <div className="bg-gradient-to-br from-slate-900 via-amber-950/30 to-slate-900 border-2 border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-tr from-amber-500 to-orange-500 text-slate-950 font-black text-6xl sm:text-7xl flex items-center justify-center shadow-xl shadow-orange-500/20 ring-4 ring-amber-300/30 shrink-0">
                {selectedLetter.letter}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30 uppercase">
                    {selectedLetter.type === 'swar' ? 'स्वर (Vowel)' : 'व्यंजन (Consonant)'}
                  </span>
                  <span className="text-2xl">{selectedLetter.emoji}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {selectedLetter.letter} - {selectedLetter.wordMarathi}
                </h2>

                <p className="text-sm font-semibold text-amber-300">
                  Meaning: <span className="text-white font-normal">{selectedLetter.wordEnglish}</span>
                </p>

                <p className="text-xs text-slate-300 bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                  💬 {selectedLetter.exampleSentence}
                </p>
              </div>
            </div>

            {/* Audio Voice Button */}
            <button
              onClick={() => speakText(`${selectedLetter.letter}! ${selectedLetter.letter} वरून ${selectedLetter.wordMarathi}`)}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-6 py-3.5 rounded-2xl text-sm flex items-center space-x-2 shadow-lg shadow-amber-500/20 transition-transform active:scale-95 shrink-0"
            >
              <Volume2 className="w-5 h-5" />
              <span>Listen Sound (उच्चार ऐका)</span>
            </button>
          </div>

          {/* Alphabet Grid */}
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
            {filteredAlphabet.map((item) => {
              const isSelected = selectedLetter.letter === item.letter;

              return (
                <button
                  key={item.letter}
                  onClick={() => {
                    setSelectedLetter(item);
                    speakText(item.letter);
                  }}
                  className={`p-3 rounded-2xl border flex flex-col items-center justify-center space-y-1 transition-all ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 border-amber-300 scale-105 font-black shadow-lg shadow-amber-500/30'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-100 border-slate-800 hover:border-amber-500/40 font-bold'
                  }`}
                >
                  <span className="text-2xl font-black">{item.letter}</span>
                  <span className="text-sm">{item.emoji}</span>
                  <span className="text-[10px] truncate max-w-[60px] font-medium opacity-80">
                    {item.wordMarathi}
                  </span>
                </button>
              );
            })}
          </div>

        </div>
      )}

      {/* ========================================================
          TAB 2: KIDS RHYMES & SONGS (बालगीते)
         ======================================================== */}
      {activeKidsTab === 'rhymes' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Rhyme Selector List */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-400 flex items-center space-x-1.5">
              <Music className="w-4 h-4 text-amber-400" />
              <span>प्रसिद्ध बालगीते व कविता:</span>
            </h3>

            <div className="space-y-2">
              {KIDS_RHYMES_DATA.map((rhyme) => {
                const isSelected = selectedRhyme.id === rhyme.id;

                return (
                  <div
                    key={rhyme.id}
                    onClick={() => {
                      setSelectedRhyme(rhyme);
                      window.speechSynthesis?.cancel();
                    }}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-500/50 text-white shadow-lg'
                        : 'bg-slate-900 border-slate-800 hover:border-amber-500/30 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">{rhyme.emoji}</span>
                      <div>
                        <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                          {rhyme.grade}
                        </span>
                        <h4 className="font-bold text-sm text-white mt-0.5">{rhyme.marathiTitle}</h4>
                        <p className="text-xs text-slate-400">{rhyme.category}</p>
                      </div>
                    </div>

                    <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-amber-400' : 'text-slate-600'}`} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Selected Rhyme View with Voice Reader */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <span className="text-4xl">{selectedRhyme.emoji}</span>
                <div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
                    {selectedRhyme.grade} Balbharati Poem
                  </span>
                  <h2 className="text-2xl font-black text-white mt-1">
                    {selectedRhyme.marathiTitle}
                  </h2>
                </div>
              </div>

              {/* Voice Read Button */}
              <button
                onClick={() => {
                  if (isPlayingSpeech) {
                    window.speechSynthesis?.cancel();
                    setIsPlayingSpeech(false);
                  } else {
                    speakText(`${selectedRhyme.marathiTitle}. ${selectedRhyme.lines.join('. ')}`);
                  }
                }}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center space-x-2 transition-transform active:scale-95 shadow-md ${
                  isPlayingSpeech
                    ? 'bg-rose-500 text-white'
                    : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                }`}
              >
                {isPlayingSpeech ? (
                  <>
                    <Pause className="w-4 h-4 fill-white" />
                    <span>Stop Speech</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" />
                    <span>Read Rhyme Out Loud 🔊</span>
                  </>
                )}
              </button>
            </div>

            {/* Rhyme Stanza Verses */}
            <div className="bg-slate-950/80 border border-slate-800 p-6 rounded-2xl space-y-3 text-center">
              {selectedRhyme.lines.map((line, idx) => (
                <p
                  key={idx}
                  onClick={() => speakText(line)}
                  className="text-base sm:text-lg font-bold text-amber-200 hover:text-amber-400 cursor-pointer transition-colors py-1 hover:bg-slate-900/60 rounded-xl"
                  title="Click line to hear sound"
                >
                  {line}
                </p>
              ))}
            </div>

            {/* English Meaning & Moral */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
                <span className="font-bold text-amber-400 block mb-1">English Translation:</span>
                <p className="text-slate-300 leading-relaxed">{selectedRhyme.englishTranslation}</p>
              </div>

              <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
                <span className="font-bold text-emerald-400 block mb-1">Theme / Message:</span>
                <p className="text-slate-300 leading-relaxed">{selectedRhyme.moralOrTheme}</p>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ========================================================
          TAB 3: ILLUSTRATED STORYBOOK (बालगोष्टी)
         ======================================================== */}
      {activeKidsTab === 'stories' && (
        <div className="space-y-6">
          
          {/* Story Selector Pills */}
          <div className="flex items-center space-x-3 overflow-x-auto no-scrollbar pb-2">
            {KIDS_STORIES_DATA.map((story) => (
              <button
                key={story.id}
                onClick={() => {
                  setSelectedStory(story);
                  setCurrentSlideIndex(0);
                  window.speechSynthesis?.cancel();
                }}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center space-x-2 border ${
                  selectedStory.id === story.id
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                <span>{story.emoji}</span>
                <span>{story.marathiTitle}</span>
              </button>
            ))}
          </div>

          {/* Story Interactive Slide Player */}
          {selectedStory && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                    Step {currentSlideIndex + 1} of {selectedStory.slides.length}
                  </span>
                  <h2 className="text-2xl font-black text-white mt-1">
                    {selectedStory.marathiTitle}
                  </h2>
                </div>

                <button
                  onClick={() => {
                    const slide = selectedStory.slides[currentSlideIndex];
                    speakText(slide.textMarathi);
                  }}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-2 shadow"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Listen Story Slide</span>
                </button>
              </div>

              {/* Current Slide Display */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 text-center space-y-4 relative overflow-hidden">
                <div className="text-7xl sm:text-8xl animate-bounce">
                  {selectedStory.slides[currentSlideIndex].emoji}
                </div>

                <p className="text-xl sm:text-2xl font-bold text-amber-200 leading-relaxed max-w-2xl mx-auto">
                  {selectedStory.slides[currentSlideIndex].textMarathi}
                </p>

                <p className="text-xs sm:text-sm text-slate-400 italic">
                  "{selectedStory.slides[currentSlideIndex].textEnglish}"
                </p>
              </div>

              {/* Slide Navigation Buttons */}
              <div className="flex items-center justify-between pt-2">
                <button
                  disabled={currentSlideIndex === 0}
                  onClick={() => setCurrentSlideIndex((prev) => Math.max(0, prev - 1))}
                  className="bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                {/* Dots indicator */}
                <div className="flex items-center space-x-2">
                  {selectedStory.slides.map((s, idx) => (
                    <span
                      key={idx}
                      className={`w-3 h-3 rounded-full transition-all ${
                        idx === currentSlideIndex ? 'bg-amber-500 scale-125' : 'bg-slate-800'
                      }`}
                    />
                  ))}
                </div>

                <button
                  disabled={currentSlideIndex === selectedStory.slides.length - 1}
                  onClick={() => setCurrentSlideIndex((prev) => Math.min(selectedStory.slides.length - 1, prev + 1))}
                  className="bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 transition-all shadow"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Story Moral Card */}
              {currentSlideIndex === selectedStory.slides.length - 1 && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-2xl space-y-1 animate-fade-in">
                  <span className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center space-x-1">
                    <Heart className="w-4 h-4 fill-emerald-400" />
                    <span>गोष्टीचा बोध (Moral of the Story):</span>
                  </span>
                  <p className="text-sm font-bold text-emerald-200">{selectedStory.moral}</p>
                </div>
              )}

            </div>
          )}

        </div>
      )}

      {/* ========================================================
          TAB 4: FUN KIDS WORD GAME (शब्द खेळ व कोडे)
         ======================================================== */}
      {activeKidsTab === 'games' && (
        <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🎮</span>
              <h3 className="text-xl font-bold text-white">मराठी शब्द खेळ (Kids Quiz)</h3>
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Score: {gameScore} XP
            </span>
          </div>

          {/* Current Question Display */}
          {(() => {
            const currentQ = KIDS_GAME_QUESTIONS[gameIndex];

            return (
              <div className="space-y-6">
                <div className="bg-slate-950 p-6 rounded-2xl text-center border border-slate-800 space-y-3">
                  <span className="text-6xl block">{currentQ.emoji}</span>
                  <h2 className="text-xl font-bold text-amber-300">{currentQ.question}</h2>
                </div>

                {/* Options List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQ.options.map((option, idx) => {
                    const isSelected = selectedOption === option;
                    let btnStyle = 'bg-slate-800 hover:bg-slate-700/80 border-slate-700 text-white';

                    if (gameAnswerState !== 'idle') {
                      if (option === currentQ.correct) {
                        btnStyle = 'bg-emerald-500 text-slate-950 font-extrabold border-emerald-400';
                      } else if (isSelected) {
                        btnStyle = 'bg-rose-500 text-white font-bold border-rose-400';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={gameAnswerState !== 'idle'}
                        onClick={() => handleGameSelect(option)}
                        className={`p-4 rounded-2xl border text-sm font-bold text-left transition-all ${btnStyle}`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                {/* Feedback Message & Next Button */}
                {gameAnswerState !== 'idle' && (
                  <div className="space-y-3 pt-2">
                    <div
                      className={`p-4 rounded-2xl text-center font-bold text-sm ${
                        gameAnswerState === 'correct'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      }`}
                    >
                      {gameAnswerState === 'correct'
                        ? '🎉 शाब्बास! अगदी बरोबर उत्तर! (+15 XP Earned)'
                        : `❌ अरेरे! योग्य उत्तर: ${currentQ.correct}`}
                    </div>

                    <button
                      onClick={handleNextQuestion}
                      className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold py-3 rounded-2xl text-sm flex items-center justify-center space-x-2 shadow-lg"
                    >
                      <span>पुढील प्रश्न (Next Question)</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

    </div>
  );
};
