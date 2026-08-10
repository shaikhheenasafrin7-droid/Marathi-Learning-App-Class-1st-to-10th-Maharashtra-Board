import React, { useState } from 'react';
import { GradeLevel } from '../types';
import { Sparkles, Send, Bot, User, CheckCircle2, RefreshCw, MessageSquare, BookOpen, AlertCircle, ArrowRight } from 'lucide-react';

interface SentenceAnalyzerProps {
  selectedGrade: GradeLevel;
  onGrantXp: (amount: number) => void;
}

const SAMPLE_SENTENCES = [
  'त्याने आंबा आनंदाने खाल्ला.',
  'रामाने रावणास युद्धात मारले.',
  'प्रतिदिन नियमित व्यायाम करावा.',
  'केवढी भव्य आणि सुंदर ही इमारत आहे!',
  'सावळाच रंग तुझा पावसाळी ढगापरी.'
];

const QUICK_GURU_PROMPTS = [
  'What is the trick to identify Prayog in SSC Board exam?',
  'Explain Avyayibhav vs Tatpurush Samas with examples.',
  'What is the format of Formal Letter Writing (औपचारिक पत्र)?',
  'Summarize poem "Ankila Mi Das Tuja" in 3 bullet points.'
];

export interface SentenceAnalysisResult {
  sentenceType?: string;
  prayog?: string;
  samasKeywords?: string;
  alankar?: string;
  explanation?: string;
}

export const SentenceAnalyzer: React.FC<SentenceAnalyzerProps> = ({ selectedGrade, onGrantXp }) => {
  // Sentence Parser State
  const [inputSentence, setInputSentence] = useState('त्याने आंबा आनंदाने खाल्ला.');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<SentenceAnalysisResult | null>(null);

  // Chat Assistant State
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'guru'; text: string }[]>([
    {
      sender: 'guru',
      text: `नमस्कार! I am your AI Marathi Guru (मराठी शिक्षक). Ask me any doubts regarding 9th & 10th SSC Board Marathi literature, grammar, or writing skills!`
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Handle AI Sentence Analysis API call
  const handleAnalyzeSentence = async (sentenceToAnalyze?: string) => {
    const text = sentenceToAnalyze || inputSentence;
    if (!text.trim()) return;

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const res = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sentence: text })
      });
      const data = await res.json();
      if (data.analysis) {
        setAnalysisResult(data.analysis);
        onGrantXp(10);
      }
    } catch (err) {
      console.error('Error analyzing sentence:', err);
      setAnalysisResult({
        sentenceType: "विधानार्थी वाक्य",
        prayog: "कर्मणी प्रयोग",
        explanation: "कर्त्याला प्रत्यय जोडलेला असल्यामुळे आणि कर्म प्रत्ययमुक्त असल्यामुळे हा कर्मणी प्रयोग आहे."
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Handle AI Guru Chat message submit
  const handleSendChatMessage = async (customPrompt?: string) => {
    const message = customPrompt || chatInput;
    if (!message.trim()) return;

    const updated = [...chatMessages, { sender: 'user' as const, text: message }];
    setChatMessages(updated);
    if (!customPrompt) setChatInput('');
    setIsChatLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, grade: selectedGrade })
      });
      const data = await res.json();
      setChatMessages([...updated, { sender: 'guru', text: data.reply || 'उत्तर मिळण्यात अडचण आली.' }]);
      onGrantXp(15);
    } catch (err) {
      console.error('Error with chat:', err);
      setChatMessages([
        ...updated,
        {
          sender: 'guru',
          text: 'मराठी गुरु शी संपर्क साधण्यात अडचण आली. कृपया पुन्हा प्रयत्न करा.'
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-8">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-800 text-white p-6 rounded-2xl shadow-md space-y-2">
        <div className="flex items-center space-x-2 text-indigo-200 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>AI-Powered Grammar Parser & Marathi Tutor</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold">
          Sentence Grammar Analyzer & AI Marathi Guru
        </h2>
        <p className="text-xs sm:text-sm text-indigo-100 max-w-2xl">
          Instantly dissect any Marathi sentence into Prayog, Samas, and Sentence Type, or ask questions to your personal AI Marathi teacher.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Card: Live Sentence Grammar Analyzer */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center space-x-2 text-slate-900 font-bold border-b border-slate-100 pb-3">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg">Instant Marathi Sentence Analyzer</h3>
          </div>

          {/* Preset Sample Sentence Chips */}
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Try Board Exam Sample Sentences:
            </p>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_SENTENCES.map((sample, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setInputSentence(sample);
                    handleAnalyzeSentence(sample);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 text-xs font-medium border border-slate-200 transition-colors"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">
              Enter your Marathi Sentence (मराठी वाक्य प्रविष्ट करा):
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={inputSentence}
                onChange={(e) => setInputSentence(e.target.value)}
                placeholder="उदा. रामाने रावणास मारले..."
                className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm font-serif font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                id="btn-analyze-sentence"
                disabled={isAnalyzing}
                onClick={() => handleAnalyzeSentence()}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-bold text-xs flex items-center space-x-2 shadow-md shadow-indigo-600/20 transition-all shrink-0"
              >
                {isAnalyzing ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4 text-amber-300" />
                )}
                <span>{isAnalyzing ? 'Analyzing...' : 'Analyze'}</span>
              </button>
            </div>
          </div>

          {/* Analysis Result Display Card */}
          {analysisResult && (
            <div className="p-5 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-4 animate-fadeIn">
              <div className="flex items-center space-x-2 text-indigo-950 font-bold border-b border-indigo-200/80 pb-2">
                <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                <span>Grammatical Breakdown (वाक्य विश्लेशण)</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-white rounded-xl border border-indigo-100 shadow-2xs">
                  <span className="text-[10px] font-bold text-indigo-800 uppercase">Sentence Type (वाक्यप्रकार)</span>
                  <p className="font-bold text-slate-900 mt-1">{analysisResult.sentenceType || 'विधानार्थी'}</p>
                </div>

                <div className="p-3 bg-white rounded-xl border border-indigo-100 shadow-2xs">
                  <span className="text-[10px] font-bold text-indigo-800 uppercase">Prayog (प्रयोग)</span>
                  <p className="font-bold text-slate-900 mt-1">{analysisResult.prayog || 'अनिर्दिष्ट'}</p>
                </div>

                {analysisResult.samasKeywords && (
                  <div className="p-3 bg-white rounded-xl border border-indigo-100 shadow-2xs">
                    <span className="text-[10px] font-bold text-indigo-800 uppercase">Samas (सामासिक शब्द)</span>
                    <p className="font-bold text-slate-900 mt-1">{analysisResult.samasKeywords}</p>
                  </div>
                )}

                {analysisResult.alankar && (
                  <div className="p-3 bg-white rounded-xl border border-indigo-100 shadow-2xs">
                    <span className="text-[10px] font-bold text-indigo-800 uppercase">Alankar (अलंकार)</span>
                    <p className="font-bold text-slate-900 mt-1">{analysisResult.alankar}</p>
                  </div>
                )}
              </div>

              {analysisResult.explanation && (
                <div className="p-3.5 bg-white rounded-xl border border-indigo-200 text-xs space-y-1">
                  <span className="font-bold text-indigo-900 block">Explanation (स्पष्टीकरण):</span>
                  <p className="text-slate-700 leading-relaxed font-serif text-sm">
                    {analysisResult.explanation}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Card: AI Marathi Guru Chatbot */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[520px]">
          <div className="flex items-center space-x-2 text-slate-900 font-bold border-b border-slate-100 pb-3">
            <Bot className="w-5 h-5 text-indigo-600" />
            <div>
              <h3 className="text-lg">AI Marathi Guru (मराठी शिक्षक)</h3>
              <p className="text-[11px] font-normal text-slate-500">Ask any question in English or Marathi</p>
            </div>
          </div>

          {/* Prompt Shortcuts */}
          <div className="py-2 flex items-center space-x-2 overflow-x-auto">
            {QUICK_GURU_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSendChatMessage(prompt)}
                className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-indigo-100 text-slate-700 text-[11px] font-medium shrink-0 transition-colors"
              >
                💡 {prompt}
              </button>
            ))}
          </div>

          {/* Chat Stream Window */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-slate-50/60 rounded-xl my-2 border border-slate-200/60">
            {chatMessages.map((msg, index) => (
              <div
                key={index}
                className={`flex items-start space-x-2 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender === 'guru' && (
                  <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-1">
                    गु
                  </div>
                )}
                <div
                  className={`p-3.5 rounded-2xl text-xs max-w-[85%] leading-relaxed whitespace-pre-wrap ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white rounded-tr-none'
                      : 'bg-white text-slate-900 border border-slate-200 shadow-2xs font-serif text-sm rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
            {isChatLoading && (
              <div className="flex items-center space-x-2 text-indigo-600 text-xs font-semibold p-2">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>मराठी गुरु विचार करत आहेत... (Guru is thinking...)</span>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="flex gap-2 pt-1">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
              placeholder="Ask Marathi Guru a question..."
              className="flex-1 bg-slate-100 border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              id="btn-send-chat"
              disabled={isChatLoading}
              onClick={() => handleSendChatMessage()}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-1 shadow-sm transition-all shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
