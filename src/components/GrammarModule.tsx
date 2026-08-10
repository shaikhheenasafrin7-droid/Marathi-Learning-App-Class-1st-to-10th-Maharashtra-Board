import React, { useState } from 'react';
import { GrammarTopic, GradeLevel } from '../types';
import { Feather, Search, Sparkles, CheckCircle2, ArrowRight, BookOpen, Cpu, Lightbulb, HelpCircle } from 'lucide-react';

interface GrammarModuleProps {
  topics: GrammarTopic[];
  selectedGrade: GradeLevel;
  onOpenAiGuruWithTopic: (topic: string) => void;
}

export const GrammarModule: React.FC<GrammarModuleProps> = ({
  topics,
  selectedGrade,
  onOpenAiGuruWithTopic,
}) => {
  const [selectedTopic, setSelectedTopic] = useState<GrammarTopic>(topics[0] || topics[0]);
  const [inputSentence, setInputSentence] = useState<string>('रामाने रावण मारला.');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  // Preset sentences for quick student testing
  const presetSentences = [
    { text: 'रामाने रावण मारला.', label: 'Prayog Example 1' },
    { text: 'तो आंबा खातो.', label: 'Prayog Example 2' },
    { text: 'रामाने रावणास मारले.', label: 'Prayog Example 3' },
    { text: 'रामाने प्रतिदिन अभ्यास केला.', label: 'Samas Example' },
    { text: 'सावळा ग रामचंद्र तापसासारखा दिसतो.', label: 'Alankar Example' },
  ];

  const handleAnalyzeSentence = async (sentenceToTest?: string) => {
    const text = sentenceToTest || inputSentence;
    if (!text.trim()) return;

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const response = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sentence: text }),
      });

      const data = await response.json();
      setAnalysisResult(data.analysis || data);
    } catch (err) {
      // Local fallback parser
      setAnalysisResult({
        sentenceType: "विधानार्थी वाक्य",
        prayog: text.includes('ने') && text.includes('ले') ? "कर्मणी किंवा भावे प्रयोग" : "कर्तरी प्रयोग",
        samasKeywords: text.includes('प्रतिदिन') ? "अव्ययीभाव समास (प्रतिदिन)" : "-",
        alankar: text.includes('सारखा') ? "उपमा अलंकार (सारखा)" : "-",
        explanation: "वाक्यातील कर्ता व कर्माच्या प्रत्ययांवरून प्रयोगाचे वर्गीकरण केले जाते."
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-slate-900 border border-blue-500/20 rounded-2xl p-6 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-400 font-semibold text-xs tracking-wider uppercase mb-1">
              <Feather className="w-4 h-4" />
              <span>SSC Board Grammar Core • {selectedGrade}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Marathi Grammar (मराठी व्याकरण नियम व सराव)
            </h2>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Master Samas (समास), Prayog (प्रयोग), Alankar (अलंकार), and Shabdasiddhi with clear rules, step-by-step formulas, and our Interactive Sentence Analyzer!
            </p>
          </div>

          <button
            onClick={() => onOpenAiGuruWithTopic('मराठी व्याकरण सर्व नियम')}
            className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md active:scale-95 shrink-0"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            <span>Ask Grammar Tutor</span>
          </button>
        </div>
      </div>

      {/* Interactive Sentence Analyzer Section */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-5 sm:p-6 shadow-xl relative">
        <div className="flex items-center space-x-2.5 text-amber-400 font-bold text-sm mb-3">
          <Cpu className="w-5 h-5 text-amber-400" />
          <h3>Interactive Sentence Grammar Analyzer (वाक्य व्याकरण विश्लेषक)</h3>
        </div>

        <p className="text-xs text-slate-300 mb-4">
          Type or select any Marathi sentence to instantly analyze its Prayog (प्रयोग), Samas (समास), Sentence type (वाक्यप्रकार), and Alankar (अलंकार)!
        </p>

        {/* Preset Sentences Chips */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-3 mb-3 no-scrollbar">
          <span className="text-[11px] font-bold text-slate-400 shrink-0">Try Presets:</span>
          {presetSentences.map((p, i) => (
            <button
              key={i}
              onClick={() => {
                setInputSentence(p.text);
                handleAnalyzeSentence(p.text);
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs whitespace-nowrap transition-colors"
            >
              {p.text}
            </button>
          ))}
        </div>

        {/* Search Input Bar */}
        <div className="flex flex-col sm:flex-row items-stretch gap-2">
          <input
            type="text"
            value={inputSentence}
            onChange={(e) => setInputSentence(e.target.value)}
            placeholder="मराठी वाक्य टाइप करा... (उदा. त्याने आंबा खाल्ला.)"
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white text-base focus:ring-2 focus:ring-amber-500 focus:outline-none"
          />
          <button
            onClick={() => handleAnalyzeSentence()}
            disabled={isAnalyzing}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm flex items-center justify-center space-x-2 transition-all shadow-md active:scale-95 disabled:opacity-50"
          >
            {isAnalyzing ? (
              <span>विश्लेषण चालू आहे...</span>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Analyze Sentence</span>
              </>
            )}
          </button>
        </div>

        {/* Analysis Output Box */}
        {analysisResult && (
          <div className="mt-5 p-4 bg-slate-950 border border-amber-500/40 rounded-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-amber-400">Grammar Analysis Result:</span>
              <span className="text-[11px] text-slate-400">Sentence: "{inputSentence}"</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-[11px] text-slate-400 font-medium">Sentence Type</span>
                <p className="text-sm font-bold text-white mt-0.5">{analysisResult.sentenceType || 'विधानार्थी'}</p>
              </div>
              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-[11px] text-slate-400 font-medium">Prayog (प्रयोग)</span>
                <p className="text-sm font-bold text-amber-300 mt-0.5">{analysisResult.prayog || '-'}</p>
              </div>
              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-[11px] text-slate-400 font-medium">Samas (सामासिक शब्द)</span>
                <p className="text-sm font-bold text-emerald-300 mt-0.5">{analysisResult.samasKeywords || '-'}</p>
              </div>
              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-[11px] text-slate-400 font-medium">Alankar (अलंकार)</span>
                <p className="text-sm font-bold text-purple-300 mt-0.5">{analysisResult.alankar || '-'}</p>
              </div>
            </div>

            {analysisResult.explanation && (
              <div className="p-3 bg-amber-500/10 rounded-lg border border-amber-500/20 text-xs text-amber-200">
                <strong>Explanation (स्पष्टीकरण): </strong>
                {analysisResult.explanation}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Topics Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Topics Navigation */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
            Grammar Categories
          </h3>

          <div className="space-y-2">
            {topics.map((t) => {
              const isSelected = t.id === selectedTopic.id;

              return (
                <div
                  key={t.id}
                  onClick={() => setSelectedTopic(t)}
                  className={`p-4 rounded-2xl cursor-pointer transition-all border ${
                    isSelected
                      ? 'bg-slate-800 border-amber-500/50 shadow-lg ring-1 ring-amber-500/30'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        {t.category}
                      </span>
                      <h4 className="font-bold text-white text-sm mt-1">
                        {t.marathiTitle}
                      </h4>
                      <p className="text-xs text-slate-400">{t.title}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Grammar Rules & Formulas */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            
            <div>
              <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">
                {selectedTopic.category} • Rules & Examples
              </span>
              <h2 className="text-2xl font-bold text-white mt-0.5">
                {selectedTopic.marathiTitle}
              </h2>
              <p className="text-slate-300 text-sm mt-1">
                {selectedTopic.description}
              </p>
            </div>

            {/* Quick Formula Card if available */}
            {selectedTopic.formulaKey && (
              <div className="bg-slate-800/80 border border-amber-500/30 p-4 rounded-xl flex items-start space-x-3">
                <Lightbulb className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-amber-300 text-xs uppercase tracking-wider">
                    Quick Formula Rule (गुरुकिल्ली):
                  </h4>
                  <p className="text-sm font-bold text-white mt-0.5">
                    {selectedTopic.formulaKey}
                  </p>
                </div>
              </div>
            )}

            {/* Rules Breakdown Cards */}
            <div className="space-y-4">
              {selectedTopic.rules.map((rule, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/50 border border-slate-700/80 p-5 rounded-xl space-y-3"
                >
                  <h3 className="font-bold text-amber-300 text-base">
                    {rule.ruleTitle}
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {rule.explanation}
                  </p>

                  {/* Examples Table / Cards */}
                  <div className="space-y-2 mt-3 pt-3 border-t border-slate-700/60">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Examples & Analysis (उदाहरणे):
                    </span>
                    <div className="grid grid-cols-1 gap-2">
                      {rule.examples.map((ex, i) => (
                        <div
                          key={i}
                          className="bg-slate-900/90 p-3 rounded-lg border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"
                        >
                          <span className="font-bold text-slate-100 text-sm">
                            {ex.marathi}
                          </span>
                          <span className="text-xs text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
                            {ex.breakdown}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
