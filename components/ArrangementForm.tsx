
import React from 'react';
import { AccessArrangementData, ExtraTimeReason } from '../types';

interface ArrangementFormProps {
  data: AccessArrangementData;
  onChange: (data: AccessArrangementData) => void;
}

const ArrangementForm: React.FC<ArrangementFormProps> = ({ data, onChange }) => {
  const handleToggle = (field: keyof AccessArrangementData) => {
    onChange({ ...data, [field]: !data[field] });
  };

  const handleExtraTimeToggle = (reason: ExtraTimeReason) => {
    const current = [...data.extraTime];
    const index = current.indexOf(reason);
    if (index > -1) {
      current.splice(index, 1);
    } else {
      if (reason === ExtraTimeReason.NOT_REQUIRED) {
        onChange({ ...data, extraTime: [ExtraTimeReason.NOT_REQUIRED] });
        return;
      } else {
        const filtered = current.filter(r => r !== ExtraTimeReason.NOT_REQUIRED);
        filtered.push(reason);
        onChange({ ...data, extraTime: filtered });
        return;
      }
    }
    onChange({ ...data, extraTime: current });
  };

  const handleTextChange = (field: keyof AccessArrangementData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const CheckboxItem = ({ 
    label, 
    checked, 
    onToggle, 
    icon 
  }: { 
    label: string; 
    checked: boolean; 
    onToggle: () => void; 
    icon: string;
    key?: React.Key;
  }) => (
    <div 
      onClick={onToggle}
      className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
        checked ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 bg-white hover:border-slate-200'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${checked ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
          <i className={`fas ${icon}`}></i>
        </div>
        <span className={`font-semibold ${checked ? 'text-indigo-900' : 'text-slate-600'}`}>{label}</span>
      </div>
      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${checked ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300'}`}>
        {checked && <i className="fas fa-check text-white text-xs"></i>}
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* SECTION: Learner Info */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 px-6 py-4 text-white flex justify-between items-center">
          <h3 className="font-bold text-lg">Learner Identification</h3>
          <span className="text-xs bg-indigo-600 px-2 py-1 rounded">PART A</span>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Student Full Name</label>
            <input 
              type="text" 
              value={data.learnerName} 
              onChange={(e) => handleTextChange('learnerName', e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Date of Birth</label>
            <input 
              type="text" 
              value={data.dateOfBirth || ''} 
              onChange={(e) => handleTextChange('dateOfBirth', e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Candidate Number</label>
            <input 
              type="text" 
              value={data.candidateNumber || ''} 
              onChange={(e) => handleTextChange('candidateNumber', e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* SECTION: Checkboxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h4 className="font-bold text-slate-800 flex items-center gap-2">
            <i className="fas fa-clock text-indigo-600"></i>
            Time-Based Arrangements
          </h4>
          <div className="grid grid-cols-1 gap-3">
            {Object.values(ExtraTimeReason).map((reason) => (
              <CheckboxItem
                key={reason}
                label={`Extra Time: ${reason}`}
                checked={data.extraTime.includes(reason)}
                onToggle={() => handleExtraTimeToggle(reason)}
                icon="fa-hourglass-half"
              />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-bold text-slate-800 flex items-center gap-2">
            <i className="fas fa-tools text-indigo-600"></i>
            Functional & Environmental Support
          </h4>
          <div className="grid grid-cols-1 gap-3">
            <CheckboxItem label="Scribe (Writing Support)" checked={data.scribe} onToggle={() => handleToggle('scribe')} icon="fa-pen-nib" />
            <CheckboxItem label="Reader (Reading Support)" checked={data.reader} onToggle={() => handleToggle('reader')} icon="fa-book-open" />
            <CheckboxItem label="Coloured Background" checked={data.colouredBackground} onToggle={() => handleToggle('colouredBackground')} icon="fa-palette" />
            <CheckboxItem label="Modified Exam Paper" checked={data.modifiedExamPaper} onToggle={() => handleToggle('modifiedExamPaper')} icon="fa-font" />
            <CheckboxItem label="Supervised Rest Breaks" checked={data.restBreaks} onToggle={() => handleToggle('restBreaks')} icon="fa-couch" />
            <CheckboxItem label="Prompter Required" checked={data.prompt} onToggle={() => handleToggle('prompt')} icon="fa-bell" />
            <CheckboxItem label="Alternative/Small Rooming" checked={data.alternativeRooming} onToggle={() => handleToggle('alternativeRooming')} icon="fa-door-open" />
          </div>
        </div>
      </div>

      {/* SECTION: Qualitative Narrative (Detailed Sections) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 px-6 py-4 text-white">
          <h3 className="font-bold text-lg">Detailed Assessment Evidence</h3>
        </div>
        
        <div className="p-6 space-y-8">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wide">
                Section 1: Impact on Teaching and Learning
              </label>
              <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded">REQUIRED</span>
            </div>
            <p className="text-xs text-slate-500 mb-3 italic">
              Describe how the learner's disability has impacted teaching and learning in the classroom and exams and/or timed assessments (why the learner needs the reasonable adjustment).
            </p>
            <textarea 
              rows={5}
              value={data.impactOnLearning}
              onChange={(e) => handleTextChange('impactOnLearning', e.target.value)}
              className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700 text-sm leading-relaxed"
              placeholder="Detail the classroom impact..."
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wide">
                Section 2: Usual Way of Working
              </label>
              <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded">REQUIRED</span>
            </div>
            <p className="text-xs text-slate-500 mb-3 italic">
              Describe the learner's usual way of working i.e. detail the support and adjustments that are in place for the candidate in the classroom, tests, and examinations.
            </p>
            <textarea 
              rows={5}
              value={data.usualWayOfWorking}
              onChange={(e) => handleTextChange('usualWayOfWorking', e.target.value)}
              className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700 text-sm leading-relaxed"
              placeholder="Detail support currently in place..."
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wide">
                Section 3: Other Relevant Information
              </label>
              <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded">ESSENTIAL</span>
            </div>
            <p className="text-xs text-slate-500 mb-3 italic">
              Detail any other relevant or essential information regarding the learner's history or specific needs.
            </p>
            <textarea 
              rows={4}
              value={data.additionalInformation}
              onChange={(e) => handleTextChange('additionalInformation', e.target.value)}
              className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700 text-sm leading-relaxed"
              placeholder="Any other history or clinical info..."
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wide">
                Section 4: Specialist Conclusion
              </label>
            </div>
            <p className="text-xs text-slate-500 mb-3 italic">
              Specialist comments and final recommendations based on the overall evidence.
            </p>
            <textarea 
              rows={4}
              value={data.specialistComments}
              onChange={(e) => handleTextChange('specialistComments', e.target.value)}
              className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700 text-sm leading-relaxed"
              placeholder="Final professional conclusions..."
            />
          </div>
        </div>
      </div>

      {/* Legacy Evidence Summary (Kept for Technical Data) */}
      <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
        <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
          <i className="fas fa-chart-bar text-indigo-600"></i>
          Test Scores & Technical Summary
        </h4>
        <textarea 
          rows={3}
          value={data.evidenceSummary}
          onChange={(e) => handleTextChange('evidenceSummary', e.target.value)}
          className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-600 text-xs bg-white"
          placeholder="Technical score data..."
        />
      </div>
    </div>
  );
};

export default ArrangementForm;
