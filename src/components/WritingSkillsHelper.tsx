import React, { useState } from 'react';
import { GradeLevel, WritingSkillItem } from '../types';
import { WRITING_SKILLS } from '../data/curriculumData';
import { PenTool, FileText, CheckCircle2, Sparkles, BookOpen, Copy, Check } from 'lucide-react';

interface WritingSkillsHelperProps {
  selectedGrade: GradeLevel;
}

export const WritingSkillsHelper: React.FC<WritingSkillsHelperProps> = ({ selectedGrade }) => {
  const [selectedSkill, setSelectedSkill] = useState<WritingSkillItem>(WRITING_SKILLS[0]);
  const [copiedSample, setCopiedSample] = useState(false);

  const handleCopySample = () => {
    navigator.clipboard.writeText(selectedSkill.sampleBody);
    setCopiedSample(true);
    setTimeout(() => setCopiedSample(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-800 text-white p-6 rounded-2xl shadow-md space-y-2">
        <div className="flex items-center space-x-2 text-emerald-200 text-xs font-bold uppercase tracking-wider">
          <PenTool className="w-4 h-4 text-emerald-300" />
          <span>SSC Board Writing Skills (उपयोजित लेखन - २४ गुण)</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold">
          Writing Skills Formats, Rules & Board Samples
        </h2>
        <p className="text-xs sm:text-sm text-emerald-100 max-w-2xl">
          Learn exact Maharashtra State Board formats for Formal Letters, News Writing, Story Writing, and Essays to score full marks in paper 1.
        </p>
      </div>

      {/* Writing Skill Category Buttons */}
      <div className="flex flex-wrap gap-2">
        {WRITING_SKILLS.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedSkill(item)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              selectedSkill.id === item.id
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 ring-2 ring-emerald-600/30'
                : 'bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200'
            }`}
          >
            <span>{item.marathiTitle}</span>
          </button>
        ))}
      </div>

      {/* Main Content Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Format Rules & Tips (1 Col) */}
        <div className="space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 text-slate-900 font-bold border-b border-slate-100 pb-2">
              <BookOpen className="w-5 h-5 text-emerald-600" />
              <h4>Standard SSC Board Format (मातीराचा आराखडा)</h4>
            </div>

            <div className="space-y-2">
              {selectedSkill.format.map((step, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100 text-xs font-bold text-emerald-900">
                  {step}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-md space-y-3">
            <div className="flex items-center space-x-2 text-amber-400 font-bold border-b border-slate-700 pb-2">
              <Sparkles className="w-5 h-5" />
              <h4>Pro Tips to Score Full Marks</h4>
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              {selectedSkill.tips.map((tip, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Model Answer Sample (2 Cols) */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800">
                  {selectedSkill.type} Model Sample
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">
                  {selectedSkill.sampleTitle}
                </h3>
              </div>

              <button
                id="btn-copy-sample"
                onClick={handleCopySample}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center space-x-1.5 transition-colors"
              >
                {copiedSample ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copiedSample ? 'Copied!' : 'Copy Sample Text'}</span>
              </button>
            </div>

            {/* Paper Sample Display */}
            <div className="bg-amber-50/40 p-6 rounded-2xl border border-amber-200/80 shadow-2xs font-serif leading-relaxed text-slate-900 text-sm whitespace-pre-line space-y-2">
              {selectedSkill.sampleBody}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
