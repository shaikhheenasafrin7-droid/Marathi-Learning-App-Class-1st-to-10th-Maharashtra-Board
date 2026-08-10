import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, FastForward, HelpCircle } from 'lucide-react';

interface AudioPlayerProps {
  lines: {
    lineNo: number;
    text: string;
    marathiMeaning?: string;
    englishMeaning?: string;
    difficultWords?: { word: string; meaning: string }[];
    literaryNote?: string;
  }[];
  activeLineIndex?: number;
  onLineChange?: (index: number) => void;
  title?: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  lines,
  activeLineIndex = 0,
  onLineChange,
  title = 'Audio Lesson Reader'
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(activeLineIndex);
  const [speechRate, setSpeechRate] = useState<number>(0.85); // slower for clear Marathi learning
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [marathiVoice, setMarathiVoice] = useState<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    setCurrentIndex(activeLineIndex);
  }, [activeLineIndex]);

  // Load browser speech synthesis voices
  useEffect(() => {
    const updateVoices = () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const availableVoices = window.speechSynthesis.getVoices();
        setVoices(availableVoices);
        // Find Marathi or Hindi voice
        const mrVoice = availableVoices.find(v => v.lang.includes('mr') || v.lang.includes('hi') || v.name.includes('Hindi') || v.name.includes('Marathi'));
        setMarathiVoice(mrVoice || availableVoices[0] || null);
      }
    };

    updateVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakLine = (index: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();

    if (index >= lines.length) {
      setIsPlaying(false);
      setCurrentIndex(0);
      if (onLineChange) onLineChange(0);
      return;
    }

    const lineToSpeak = lines[index]?.text;
    if (!lineToSpeak) return;

    const utterance = new SpeechSynthesisUtterance(lineToSpeak);
    utterance.rate = speechRate;
    utterance.lang = marathiVoice?.lang || 'mr-IN';

    if (marathiVoice) {
      utterance.voice = marathiVoice;
    }

    utterance.onend = () => {
      if (isPlaying && index + 1 < lines.length) {
        const nextIndex = index + 1;
        setCurrentIndex(nextIndex);
        if (onLineChange) onLineChange(nextIndex);
        speakLine(nextIndex);
      } else {
        setIsPlaying(false);
      }
    };

    utterance.onerror = () => {
      setIsPlaying(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.pause();
      }
      setIsPlaying(false);
    } else {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        } else {
          speakLine(currentIndex);
        }
      }
      setIsPlaying(true);
    }
  };

  const handleReset = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setCurrentIndex(0);
    if (onLineChange) onLineChange(0);
  };

  const handleSelectLine = (index: number) => {
    setCurrentIndex(index);
    if (onLineChange) onLineChange(index);
    if (isPlaying) {
      speakLine(index);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400">
            <Volume2 className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-sm text-slate-200">{title}</h4>
            <p className="text-xs text-slate-400">
              Interactive Devnagari Text-to-Speech ({marathiVoice?.name || 'Native Speech Engine'})
            </p>
          </div>
        </div>

        {/* Speed Controls & Voice Indicator */}
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400">Speed:</span>
          {[0.7, 0.85, 1.0].map((rate) => (
            <button
              key={rate}
              onClick={() => setSpeechRate(rate)}
              className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors ${
                speechRate === rate
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {rate}x
            </button>
          ))}
        </div>
      </div>

      {/* Main Playback Bar */}
      <div className="flex items-center justify-between bg-slate-800/80 p-3 rounded-xl border border-slate-700/80">
        <div className="flex items-center space-x-3">
          <button
            onClick={handlePlayPause}
            className="w-10 h-10 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold flex items-center justify-center transition-transform active:scale-95 shadow-md shadow-orange-500/20"
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-slate-950" /> : <Play className="w-5 h-5 fill-slate-950 ml-0.5" />}
          </button>

          <button
            onClick={handleReset}
            className="p-2 text-slate-400 hover:text-white bg-slate-700/50 hover:bg-slate-700 rounded-lg transition-colors"
            title="Restart Audio"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Text */}
        <div className="text-right">
          <span className="text-xs font-semibold text-amber-400">
            Line {currentIndex + 1} of {lines.length}
          </span>
          <p className="text-[11px] text-slate-400">
            Click any verse line below to listen
          </p>
        </div>
      </div>

      {/* Line-by-Line Highlight Reader with Detailed Explanation */}
      <div className="mt-4 space-y-3 max-h-[500px] overflow-y-auto pr-1">
        {lines.map((line, idx) => {
          const isSelected = currentIndex === idx;
          return (
            <div
              key={line.lineNo}
              onClick={() => handleSelectLine(idx)}
              className={`p-3.5 rounded-xl cursor-pointer transition-all border ${
                isSelected
                  ? 'bg-amber-500/15 border-amber-500/50 text-amber-200 ring-1 ring-amber-500/30 shadow-md'
                  : 'bg-slate-800/40 border-slate-800/80 text-slate-300 hover:bg-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-900 text-amber-400 border border-slate-700 shrink-0 mt-0.5">
                  ओळ {line.lineNo}
                </span>

                <div className="flex-1 space-y-2">
                  {/* Original Marathi Verse / Prose Line */}
                  <p className="text-base sm:text-lg font-bold font-serif leading-relaxed text-slate-100">
                    {line.text}
                  </p>

                  {/* Detailed Marathi Explanation (भावार्थ / सरळ अर्थ) */}
                  {line.marathiMeaning && (
                    <div className="bg-slate-900/90 p-2.5 rounded-lg border border-amber-500/20 space-y-1">
                      <div className="flex items-center space-x-1.5 text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                        <span>भावार्थ / सरळ अर्थ:</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
                        {line.marathiMeaning}
                      </p>
                    </div>
                  )}

                  {/* Line English Meaning */}
                  {line.englishMeaning && (
                    <p className="text-xs text-slate-300/90 italic font-sans bg-slate-900/50 p-2 rounded border border-slate-800">
                      <span className="font-semibold text-amber-300/90 not-italic">English Meaning: </span>
                      "{line.englishMeaning}"
                    </p>
                  )}

                  {/* Line Vocabulary / Difficult Words */}
                  {line.difficultWords && line.difficultWords.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[10px] font-semibold text-slate-400 uppercase">कठीण शब्द:</span>
                      {line.difficultWords.map((dw, dwIdx) => (
                        <span
                          key={dwIdx}
                          className="inline-flex items-center space-x-1 text-[11px] bg-slate-900 text-amber-300 px-2 py-0.5 rounded border border-slate-700 font-mono"
                        >
                          <span className="font-bold">{dw.word}</span>
                          <span className="text-slate-400">=</span>
                          <span className="text-slate-200">{dw.meaning}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Literary Note / Alankar / Exam Tip */}
                  {line.literaryNote && (
                    <div className="text-[11px] bg-purple-950/40 border border-purple-500/30 text-purple-200 px-2.5 py-1 rounded-md flex items-center space-x-1.5">
                      <span className="font-bold text-purple-300">💡 टीप / काव्यसौंदर्य:</span>
                      <span>{line.literaryNote}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
