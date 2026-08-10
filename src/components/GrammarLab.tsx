import React, { useState } from 'react';
import { GradeLevel, GrammarTopic } from '../types';
import { GRAMMAR_TOPICS } from '../data/curriculumData';
import { Layers, Sparkles, HelpCircle, CheckCircle2, ChevronRight, Zap, RefreshCw, BookOpen } from 'lucide-react';

interface GrammarLabProps {
  selectedGrade: GradeLevel;
  onGrantXp: (amount: number) => void;
}

export const GrammarLab: React.FC<GrammarLabProps> = ({ selectedGrade, onGrantXp }) => {
  const [selectedTopic, setSelectedTopic] = useState<GrammarTopic>(GRAMMAR_TOPICS[0]);

  // Interactive Prayog Finder Wizard State
  const [prayogSubjectSuffix, setPrayogSubjectSuffix] = useState<boolean | null>(null);
  const [prayogObjectSuffix, setPrayogObjectSuffix] = useState<boolean | null>(null);

  // Interactive Samas Finder Wizard State
  const [samasFirstWordImportant, setSamasFirstWordImportant] = useState<string | null>(null);

  const resetPrayogWizard = () => {
    setPrayogSubjectSuffix(null);
    setPrayogObjectSuffix(null);
  };

  const calculatePrayogResult = () => {
    if (prayogSubjectSuffix === false) {
      return {
        prayog: 'कर्तरी प्रयोग (Kartari Prayog)',
        formula: 'Subject has NO suffix -> Verb follows Subject',
        example: 'तो आंबा खातो / ती आंबा खाते.'
      };
    } else if (prayogSubjectSuffix === true && prayogObjectSuffix === false) {
      return {
        prayog: 'कर्मणी प्रयोग (Karmani Prayog)',
        formula: 'Subject HAS suffix, Object HAS NO suffix -> Verb follows Object',
        example: 'त्याने आंबा खाल्ला / त्याने चिंच खाल्ली.'
      };
    } else if (prayogSubjectSuffix === true && prayogObjectSuffix === true) {
      return {
        prayog: 'भावे प्रयोग (Bhave Prayog)',
        formula: 'Both Subject and Object HAVE suffixes -> Verb remains neutral 3rd person singular',
        example: 'रामाने रावणास मारले / शिक्षकांनी विद्यार्थ्याला शिकवले.'
      };
    }
    return null;
  };

  const prayogResult = calculatePrayogResult();

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white p-6 rounded-2xl shadow-md space-y-2">
        <div className="flex items-center space-x-2 text-amber-200 text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>SSC Maharashtra Board Grammar Lab (व्याकरण दालन - १६ गुण)</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold">
          Interactive Marathi Grammar Masterclass
        </h2>
        <p className="text-xs sm:text-sm text-amber-100 max-w-2xl">
          Master Samas, Prayog, Shabdasiddhi, Sentence Types, and Alankar with step-by-step decision rules and trick formulas designed for 9th & 10th students.
        </p>
      </div>

      {/* Topic Tabs */}
      <div className="flex flex-wrap gap-2">
        {GRAMMAR_TOPICS.map((topic) => (
          <button
            key={topic.id}
            onClick={() => {
              setSelectedTopic(topic);
              resetPrayogWizard();
            }}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
              selectedTopic.id === topic.id
                ? 'bg-orange-600 text-white shadow-md shadow-orange-600/30 ring-2 ring-orange-600/30'
                : 'bg-white text-slate-700 hover:bg-orange-50 border border-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{topic.marathiTitle}</span>
          </button>
        ))}
      </div>

      {/* Selected Grammar Topic Main Board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Detailed Grammar Rules & Examples */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-800 uppercase">
                  {selectedTopic.category}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  SSC {selectedTopic.grade} Syllabus
                </span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mt-2">
                {selectedTopic.marathiTitle} <span className="text-lg font-normal text-slate-500">({selectedTopic.title})</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                {selectedTopic.description}
              </p>
            </div>

            {/* Formula Cheat Key Banner */}
            {selectedTopic.formulaKey && (
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 flex items-start space-x-3">
                <Zap className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-amber-900">Exam Trick Formula (स्मरण सूत्र):</p>
                  <p className="text-xs font-semibold text-amber-800 font-mono mt-0.5">
                    {selectedTopic.formulaKey}
                  </p>
                </div>
              </div>
            )}

            {/* Rules Cards */}
            <div className="space-y-4 pt-2">
              <h4 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-orange-600" />
                <span>Rules & Exam Classification (नियम व उदाहरणे)</span>
              </h4>

              {selectedTopic.rules.map((rule, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <h5 className="font-bold text-slate-900 text-sm">{rule.ruleTitle}</h5>
                  <p className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-lg border border-slate-200/80">
                    💡 <span className="font-medium">{rule.explanation}</span>
                  </p>

                  <div className="space-y-1.5 pt-1">
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Important Board Examples:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {rule.examples.map((ex, exIdx) => (
                        <div key={exIdx} className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs">
                          <p className="font-bold text-orange-800 text-sm font-serif">{ex.marathi}</p>
                          <p className="text-slate-600 text-[11px] mt-0.5">→ {ex.breakdown}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Interactive Wizard (Prayog / Samas Finder) */}
        <div className="space-y-6">
          {/* Interactive Prayog Identification Wizard */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-5 rounded-2xl shadow-lg space-y-4 border border-slate-700">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h4 className="font-bold text-sm text-white">Interactive Prayog Finder</h4>
              </div>
              <button
                onClick={resetPrayogWizard}
                className="text-xs text-slate-400 hover:text-amber-300 flex items-center space-x-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Answer 2 simple questions about your Marathi sentence to instantly determine its Prayog type!
            </p>

            {/* Question 1: Subject Suffix */}
            <div className="space-y-2 bg-slate-800/80 p-3 rounded-xl border border-slate-700">
              <p className="text-xs font-bold text-amber-300">
                1. Does the Subject (कर्ता) have a suffix (प्रत्यय)?
              </p>
              <p className="text-[11px] text-slate-400">
                (e.g., in "त्याने आंबा खाल्ला", 'त्याने' has suffix '-ने')
              </p>
              <div className="flex space-x-2 pt-1">
                <button
                  onClick={() => setPrayogSubjectSuffix(true)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    prayogSubjectSuffix === true
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                  }`}
                >
                  Yes (प्रत्यय आहे)
                </button>
                <button
                  onClick={() => {
                    setPrayogSubjectSuffix(false);
                    setPrayogObjectSuffix(null);
                  }}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    prayogSubjectSuffix === false
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                  }`}
                >
                  No (प्रत्यय नाही)
                </button>
              </div>
            </div>

            {/* Question 2: Object Suffix (Only shown if Subject has suffix) */}
            {prayogSubjectSuffix === true && (
              <div className="space-y-2 bg-slate-800/80 p-3 rounded-xl border border-slate-700 animate-fadeIn">
                <p className="text-xs font-bold text-amber-300">
                  2. Does the Object (कर्म) have a suffix (प्रत्यय)?
                </p>
                <p className="text-[11px] text-slate-400">
                  (e.g., in "रावणास", '-स' is object suffix)
                </p>
                <div className="flex space-x-2 pt-1">
                  <button
                    onClick={() => setPrayogObjectSuffix(true)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      prayogObjectSuffix === true
                        ? 'bg-amber-500 text-slate-950 shadow-md'
                        : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                    }`}
                  >
                    Yes (प्रत्यय आहे)
                  </button>
                  <button
                    onClick={() => setPrayogObjectSuffix(false)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      prayogObjectSuffix === false
                        ? 'bg-amber-500 text-slate-950 shadow-md'
                        : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                    }`}
                  >
                    No (प्रत्यय नाही)
                  </button>
                </div>
              </div>
            )}

            {/* Calculated Result Display */}
            {prayogResult && (
              <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950 to-emerald-900 border border-emerald-500/40 text-emerald-100 space-y-2 animate-bounce-short">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="font-extrabold text-sm text-emerald-300">{prayogResult.prayog}</span>
                </div>
                <p className="text-xs text-emerald-200 font-medium">{prayogResult.formula}</p>
                <p className="text-[11px] text-emerald-300/80 italic">उदा. {prayogResult.example}</p>
              </div>
            )}
          </div>

          {/* Quick Samas Tree Reference */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h4 className="font-bold text-sm text-slate-900 flex items-center space-x-2">
              <ChevronRight className="w-4 h-4 text-orange-600" />
              <span>Samas Quick Decision Tree</span>
            </h4>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-orange-50/80 border border-orange-100">
                <p className="font-bold text-orange-900">१. प्रथम पद मुख्य = अव्ययीभाव समास</p>
                <p className="text-[11px] text-slate-600">उदा. प्रतिदिन, यथाशक्ती</p>
              </div>
              <div className="p-2.5 rounded-lg bg-amber-50/80 border border-amber-100">
                <p className="font-bold text-amber-900">२. द्वितीय पद मुख्य = तत्पुरुष समास</p>
                <p className="text-[11px] text-slate-600">उदा. राजवाडा, नाट्यगृह</p>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-50/80 border border-emerald-100">
                <p className="font-bold text-emerald-900">३. दोन्ही पदे मुख्य = द्वंद्व समास</p>
                <p className="text-[11px] text-slate-600">उदा. आई-वडील, पाप-पुण्य</p>
              </div>
              <div className="p-2.5 rounded-lg bg-purple-50/80 border border-purple-100">
                <p className="font-bold text-purple-900">४. तिसऱ्याच अर्थाचा बोध = बहुव्रीही</p>
                <p className="text-[11px] text-slate-600">उदा. नीलकंठ, गजानन</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
