import React, { useState } from 'react';
import { WritingSkillItem, GradeLevel } from '../types';
import { PenTool, CheckCircle, BookOpen, Sparkles, FileText, Lightbulb, Copy, Check } from 'lucide-react';

interface WritingSkillsModuleProps {
  skills: WritingSkillItem[];
  selectedGrade: GradeLevel;
  onOpenAiGuruWithTopic: (topic: string) => void;
}

export const WritingSkillsModule: React.FC<WritingSkillsModuleProps> = ({
  skills,
  selectedGrade,
  onOpenAiGuruWithTopic,
}) => {
  const [selectedSkill, setSelectedSkill] = useState<WritingSkillItem>(skills[0] || skills[0]);
  const [copied, setCopied] = useState(false);

  const handleCopySample = () => {
    navigator.clipboard.writeText(selectedSkill.sampleBody);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-slate-900 border border-purple-500/20 rounded-2xl p-6 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-purple-400 font-semibold text-xs tracking-wider uppercase mb-1">
              <PenTool className="w-4 h-4" />
              <span>SSC Board 24 Marks Weightage • {selectedGrade}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Writing Skills & Appreciation (उपयोजित लेखन व रसग्रहण)
            </h2>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Master Letter Writing (पत्रलेखन), Poem Appreciation (काव्यसौंदर्य), Report writing, and Essay composition according to latest Maharashtra SSC Board formats!
            </p>
          </div>

          <button
            onClick={() => onOpenAiGuruWithTopic('उपयोजित लेखन पत्रलेखन नमुना')}
            className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md shrink-0"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            <span>Generate Custom Format</span>
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Topics Navigation */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
            Writing Categories
          </h3>

          <div className="space-y-2">
            {skills.map((item) => {
              const isSelected = item.id === selectedSkill.id;

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedSkill(item)}
                  className={`p-4 rounded-2xl cursor-pointer transition-all border ${
                    isSelected
                      ? 'bg-slate-800 border-amber-500/50 shadow-lg ring-1 ring-amber-500/30'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                  }`}
                >
                  <span className="text-[10px] font-bold text-purple-300 bg-purple-500/15 px-2 py-0.5 rounded border border-purple-500/20">
                    {item.type}
                  </span>
                  <h4 className="font-bold text-white text-sm mt-1">
                    {item.marathiTitle}
                  </h4>
                  <p className="text-xs text-slate-400">{item.title}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Writing Skill Details & Sample */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs text-purple-400 font-bold uppercase tracking-wider">
                {selectedSkill.type} Guide
              </span>
              <h2 className="text-2xl font-bold text-white mt-0.5">
                {selectedSkill.marathiTitle}
              </h2>
              <p className="text-slate-300 text-sm mt-1">
                {selectedSkill.title}
              </p>
            </div>

            {/* Steps & Format */}
            <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700 space-y-2">
              <h4 className="font-bold text-amber-300 text-xs uppercase tracking-wider flex items-center space-x-1.5">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                <span>SSC Board Format Guidelines (प्रारूप नियम):</span>
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-slate-200">
                {selectedSkill.format.map((fmt, idx) => (
                  <li key={idx} className="bg-slate-900 p-2 rounded border border-slate-800">
                    {fmt}
                  </li>
                ))}
              </ul>
            </div>

            {/* Sample Writing Box */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-200 text-sm flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-amber-400" />
                  <span>Sample Model Essay / Letter (नमुना लेखन):</span>
                </h4>
                <button
                  onClick={handleCopySample}
                  className="flex items-center space-x-1 text-xs text-amber-400 hover:text-amber-300 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Sample'}</span>
                </button>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 font-serif whitespace-pre-wrap text-sm text-slate-200 leading-relaxed max-h-96 overflow-y-auto">
                {selectedSkill.sampleBody}
              </div>
            </div>

            {/* Exam Tips */}
            <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl space-y-2">
              <h4 className="font-bold text-amber-300 text-xs uppercase tracking-wider">
                Exam Scoring Tips (गुण वाढवण्यासाठी टीप):
              </h4>
              <ul className="space-y-1 text-xs text-slate-300">
                {selectedSkill.tips.map((tip, i) => (
                  <li key={i} className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
