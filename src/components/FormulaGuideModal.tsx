import React from 'react';
import { X, HelpCircle, BookOpen, Calculator, Sigma, Info } from 'lucide-react';

interface FormulaGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FormulaGuideModal: React.FC<FormulaGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="guide-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="guide-modal-content"
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
              <HelpCircle className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                How the Z-Score Formula Works
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Standard statistical normalization methodology explained simply.
              </p>
            </div>
          </div>

          <button
            id="btn-close-guide-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 text-xs text-slate-600 space-y-4 leading-relaxed">
          {/* Unofficial Reminder */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-3">
            <Info className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-amber-950">
              <strong>Unofficial Estimate Only:</strong> This site is not affiliated with the Department of Examinations or UGC. Please do not panic or get upset by the numbers shown here—the real national Mean, Standard Deviation, and your original marks can change when official results are released.
            </p>
          </div>

          {/* Section 1: Why Z-Scores? */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-indigo-600" />
              1. Why can't we just add raw marks together?
            </h3>
            <p className="text-slate-600 mb-2">
              Different subjects in the G.C.E. A/L examination have different difficulty levels and mark distributions.
            </p>
            <p className="text-slate-600">
              For example, scoring <strong>60 marks in Combined Mathematics</strong> (where the average tends to be lower) represents a stronger relative position than scoring <strong>60 marks in a subject</strong> where the average is much higher. The Z-Score puts raw marks onto a standardized scale.
            </p>
          </div>

          {/* Section 2: Individual Subject Formula */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Sigma className="h-4 w-4 text-indigo-600" />
              2. Individual Subject Z-Score Formula
            </h3>
            <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-100 font-mono text-center text-sm font-bold text-indigo-900 my-2.5">
              Z_i = (X_i - X̄_i) / S_i
            </div>
            <ul className="space-y-1 text-slate-600 font-mono text-[11px] list-disc list-inside">
              <li><strong>X_i:</strong> Estimated raw mark in subject i (0 - 100)</li>
              <li><strong>X̄_i (Mean):</strong> Average mark of all candidates in subject i</li>
              <li><strong>S_i (Standard Deviation):</strong> Spread / dispersion of marks for subject i</li>
            </ul>
          </div>

          {/* Section 3: Final Combined Z-Score Formula */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Calculator className="h-4 w-4 text-indigo-600" />
              3. Combined Final Z-Score Formula
            </h3>
            <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-100 font-mono text-center text-sm font-bold text-indigo-900 my-2.5">
              Final Z = (Z_1 + Z_2 + Z_3) / 3
            </div>
            <p className="text-slate-600">
              The final combined Z-Score is the simple arithmetic mean of the three individual subject Z-Scores, formatted to <strong>4 decimal places</strong>.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs transition-all cursor-pointer shadow-xs"
          >
            Got it, close guide
          </button>
        </div>
      </div>
    </div>
  );
};
