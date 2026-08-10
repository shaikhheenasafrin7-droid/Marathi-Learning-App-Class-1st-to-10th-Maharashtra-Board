import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, FastForward, HelpCircle } from 'lucide-react';

interface AudioPlayerProps {
  lines: { lineNo: number; text: string; englishMeaning?: string }[];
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

      {/* Line-by-Line Highlight Reader */}
      <div className="mt-4 space-y-2 max-h-60 overflow-y-auto pr-1">
        {lines.map((line, idx) => (
          <div
            key={line.lineNo}
            onClick={() => handleSelectLine(idx)}
            className={`p-3 rounded-xl cursor-pointer transition-all border ${
              currentIndex === idx
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-200 ring-1 ring-amber-500/30'
                : 'bg-slate-800/40 border-slate-800/60 text-slate-300 hover:bg-slate-800/80'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-900 text-amber-400 border border-slate-700">
                {line.lineNo}
              </span>
              <div className="flex-1">
                <p className="text-base font-medium font-serif leading-relaxed text-slate-100">
                  {line.text}
                </p>
                {line.englishMeaning && (
                  <p className="text-xs text-amber-300/80 mt-1 italic font-sans">
                    "{line.englishMeaning}"
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
