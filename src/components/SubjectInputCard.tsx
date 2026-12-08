import React, { useState } from 'react';
import { SubjectInput, EstimatedSubjectData } from '../types';
import { SUBJECT_BENCHMARKS } from '../data/subjectBenchmarks';
import { Settings2, RotateCcw } from 'lucide-react';

interface SubjectInputCardProps {
  index: number;
  input: SubjectInput;
  estimatedData?: EstimatedSubjectData;
  onChange: (updated: SubjectInput) => void;
}

export const SubjectInputCard: React.FC<SubjectInputCardProps> = ({
  index,
  input,
  estimatedData,
  onChange,
}) => {
  const [showAdvancedStats, setShowAdvancedStats] = useState(false);
  const [isCustomSubject, setIsCustomSubject] = useState(false);

  const gradeColors = {
    A: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    B: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    C: 'bg-sky-50 text-sky-700 border-sky-200',
    S: 'bg-amber-50 text-amber-700 border-amber-200',
    F: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  const handleSubjectSelect = (subjectName: string) => {
    if (subjectName === '__custom__') {
      setIsCustomSubject(true);
      onChange({ ...input, name: 'Custom Subject' });
    } else {
      setIsCustomSubject(false);
      onChange({
        ...input,
        name: subjectName,
        customMean: undefined,
        customSD: undefined,
      });
    }
  };

  const handleBackToStandardList = () => {
    setIsCustomSubject(false);
    const isStandard = SUBJECT_BENCHMARKS.some((b) => b.name === input.name);
    if (!isStandard) {
      onChange({
        ...input,
        name: SUBJECT_BENCHMARKS[0].name,
        customMean: undefined,
        customSD: undefined,
      });
    }
  };

  const handleMarkChange = (val: number) => {
    const clamped = Math.max(0, Math.min(100, isNaN(val) ? 0 : val));
    onChange({ ...input, mark: clamped });
  };

  const hasCustomStats = input.customMean !== undefined || input.customSD !== undefined;

  return (
    <div
      id={`subject-card-${index + 1}`}
      className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-100 shadow-sm relative overflow-hidden transition-all duration-200 hover:shadow-md hover:border-slate-200"
    >
      {/* Header index & title */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
            Subject 0{index + 1}
          </p>
        </div>

        {/* Live Subject Z-Score Output Badge */}
        {estimatedData && (
          <div className="flex items-center gap-1.5">
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                gradeColors[estimatedData.grade]
              }`}
            >
              Grade {estimatedData.grade}
            </span>
            <div className="flex items-baseline gap-1 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
              <span className="text-[10px] text-slate-400 font-mono">Z:</span>
              <span
                className={`text-xs font-bold font-mono ${
                  estimatedData.rawZ >= 0 ? 'text-slate-900' : 'text-rose-600'
                }`}
              >
                {estimatedData.zScore}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Subject Selection / Input */}
      <div className="mb-4">
        {!isCustomSubject ? (
          <div>
            <label htmlFor={`subject-select-${index + 1}`} className="block text-xs font-semibold text-slate-700 mb-1.5">
              Subject Name
            </label>
            <div className="relative">
              <select
                id={`subject-select-${index + 1}`}
                value={SUBJECT_BENCHMARKS.some((b) => b.name === input.name) ? input.name : '__custom__'}
                onChange={(e) => handleSubjectSelect(e.target.value)}
                className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none cursor-pointer"
              >
                <optgroup label="Physical Science (Maths)">
                  {SUBJECT_BENCHMARKS.filter((b) => b.stream === 'Physical Science').map((b) => (
                    <option key={b.name} value={b.name}>{b.name}</option>
                  ))}
                </optgroup>
                <optgroup label="Biological Science">
                  {SUBJECT_BENCHMARKS.filter((b) => b.stream === 'Biological Science').map((b) => (
                    <option key={b.name} value={b.name}>{b.name}</option>
                  ))}
                </optgroup>
                <optgroup label="Commerce Stream">
                  {SUBJECT_BENCHMARKS.filter((b) => b.stream === 'Commerce').map((b) => (
                    <option key={b.name} value={b.name}>{b.name}</option>
                  ))}
                </optgroup>
                <optgroup label="Technology Stream">
                  {SUBJECT_BENCHMARKS.filter((b) => b.stream === 'Technology').map((b) => (
                    <option key={b.name} value={b.name}>{b.name}</option>
                  ))}
                </optgroup>
                <optgroup label="Arts & Humanities">
                  {SUBJECT_BENCHMARKS.filter((b) => b.stream === 'Arts').map((b) => (
                    <option key={b.name} value={b.name}>{b.name}</option>
                  ))}
                </optgroup>
                <optgroup label="General / Common">
                  {SUBJECT_BENCHMARKS.filter((b) => b.stream === 'Common / General').map((b) => (
                    <option key={b.name} value={b.name}>{b.name}</option>
                  ))}
                </optgroup>
                <optgroup label="Custom / Other">
                  <option value="__custom__">+ Enter Custom Subject Name...</option>
                </optgroup>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor={`custom-subject-input-${index + 1}`} className="text-xs font-semibold text-slate-700">
                Custom Subject Name
              </label>
              <button
                type="button"
                onClick={handleBackToStandardList}
                className="text-[11px] text-indigo-600 hover:text-indigo-700 underline font-medium cursor-pointer"
              >
                Back to standard list
              </button>
            </div>
            <input
              id={`custom-subject-input-${index + 1}`}
              type="text"
              value={input.name}
              onChange={(e) => onChange({ ...input, name: e.target.value })}
              placeholder="e.g., French, Greek, Western Music, etc."
              className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>
        )}
      </div>

      {/* Raw Mark Input (Slider + Direct Input) */}
      <div className="space-y-2.5 mb-4">
        <div className="flex items-center justify-between">
          <label htmlFor={`mark-input-${index + 1}`} className="text-xs font-medium text-slate-600">
            Estimated Raw Mark (0 - 100)
          </label>
          <div className="flex items-center gap-1.5">
            <input
              id={`mark-input-${index + 1}`}
              type="number"
              min="0"
              max="100"
              value={input.mark}
              onChange={(e) => handleMarkChange(parseFloat(e.target.value))}
              className="w-16 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-right text-sm font-bold font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
            <span className="text-xs text-slate-400">/ 100</span>
          </div>
        </div>

        {/* Range Slider */}
        <input
          id={`mark-slider-${index + 1}`}
          type="range"
          min="0"
          max="100"
          value={input.mark}
          onChange={(e) => handleMarkChange(parseInt(e.target.value, 10))}
          className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none"
        />

        {/* Quick Mark Presets */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-0.5">
          <button
            type="button"
            onClick={() => handleMarkChange(35)}
            className="hover:text-slate-700 font-mono transition-colors cursor-pointer"
          >
            Pass (35)
          </button>
          <button
            type="button"
            onClick={() => handleMarkChange(55)}
            className="hover:text-slate-700 font-mono transition-colors cursor-pointer"
          >
            Credit (55)
          </button>
          <button
            type="button"
            onClick={() => handleMarkChange(65)}
            className="hover:text-slate-700 font-mono transition-colors cursor-pointer"
          >
            Good (65)
          </button>
          <button
            type="button"
            onClick={() => handleMarkChange(75)}
            className="hover:text-indigo-600 font-mono transition-colors text-indigo-600 font-semibold cursor-pointer"
          >
            Distinction (75)
          </button>
          <button
            type="button"
            onClick={() => handleMarkChange(90)}
            className="hover:text-indigo-600 font-mono transition-colors text-slate-700 font-semibold cursor-pointer"
          >
            High (90)
          </button>
        </div>
      </div>

      {/* Statistical Distribution Parameters (Mean & SD) */}
      <div className="pt-3 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1 font-mono">
              <span className="text-slate-400">Est. Mean:</span>
              <strong className="text-slate-700 font-medium">
                {estimatedData ? estimatedData.estimatedMean : (input.customMean || '35.0')}
              </strong>
            </span>
            <span className="flex items-center gap-1 font-mono">
              <span className="text-slate-400">Est. SD:</span>
              <strong className="text-slate-700 font-medium">
                {estimatedData ? estimatedData.estimatedSD : (input.customSD || '17.0')}
              </strong>
            </span>
          </div>

          <button
            type="button"
            id={`toggle-advanced-${index + 1}`}
            onClick={() => setShowAdvancedStats(!showAdvancedStats)}
            className="text-[11px] text-slate-400 hover:text-indigo-600 flex items-center gap-1 transition-colors font-medium cursor-pointer"
            title="Adjust estimated national mean and standard deviation"
          >
            <Settings2 className="h-3 w-3" />
            <span>{showAdvancedStats ? 'Hide' : 'Adjust'}</span>
          </button>
        </div>

        {/* Custom Mean & SD overrides panel */}
        {showAdvancedStats && (
          <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2 animate-in fade-in duration-150">
            <div className="flex items-center justify-between mb-1">
              <p className="text-[11px] text-slate-500">
                Override estimated distribution:
              </p>
              {hasCustomStats && (
                <button
                  type="button"
                  onClick={() => onChange({ ...input, customMean: undefined, customSD: undefined })}
                  className="text-[10px] text-indigo-600 hover:text-indigo-700 flex items-center gap-1 font-medium cursor-pointer"
                >
                  <RotateCcw className="h-2.5 w-2.5" />
                  Reset
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] uppercase text-slate-400 font-mono mb-1">
                  Est. Mean (X̄)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  value={input.customMean !== undefined ? input.customMean : (estimatedData?.estimatedMean || 45.0)}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    onChange({ ...input, customMean: isNaN(val) ? 0 : Math.max(0, Math.min(100, val)) });
                  }}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-800 font-mono text-xs focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-slate-400 font-mono mb-1">
                  Est. SD (S)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  value={input.customSD !== undefined ? input.customSD : (estimatedData?.estimatedSD || 15.0)}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    onChange({ ...input, customSD: isNaN(val) ? 1 : Math.max(1, val) });
                  }}
                  className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-800 font-mono text-xs focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Subject Formula Step Preview */}
        {estimatedData && (
          <div className="mt-3 text-[11px] font-mono text-slate-500 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 flex items-center justify-between">
            <span>Z = ({estimatedData.mark} - {estimatedData.estimatedMean}) / {estimatedData.estimatedSD}</span>
            <span className="font-bold text-slate-900 font-mono">= {estimatedData.zScore}</span>
          </div>
        )}
      </div>
    </div>
  );
};
