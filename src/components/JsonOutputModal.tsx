import React, { useState } from 'react';
import { ZScoreCalculationResult } from '../types';
import { X, Copy, Check, Download, Code2, Terminal } from 'lucide-react';

interface JsonOutputModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: ZScoreCalculationResult;
}

export const JsonOutputModal: React.FC<JsonOutputModalProps> = ({
  isOpen,
  onClose,
  result,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const exportPayload = {
    disclaimer: 'Unofficial estimation only. Not official Department of Examinations or UGC data.',
    estimatedData: result.estimatedData.map((d) => ({
      subject: d.subject,
      mark: d.mark,
      estimatedMean: d.estimatedMean,
      estimatedSD: d.estimatedSD,
      zScore: d.zScore,
    })),
    finalZScore: result.finalZScore,
    eligibleStreams: result.eligibleStreams,
    advice: result.advice,
  };

  const jsonString = JSON.stringify(exportPayload, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AL_ZScore_Estimate_${result.finalZScore}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      id="json-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="json-modal-content"
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
              <Code2 className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Calculation Results (JSON)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Formatted export of your estimated subject and final Z-Score calculations.
              </p>
            </div>
          </div>

          <button
            id="btn-close-json-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Code Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-900 font-mono text-xs text-slate-200">
          <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-800 text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <Terminal className="h-3 w-3 text-indigo-400" /> application/json
            </span>
            <span>{jsonString.length} bytes</span>
          </div>
          <pre className="text-indigo-200 whitespace-pre-wrap selection:bg-indigo-500/30">
            {jsonString}
          </pre>
        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 font-mono hidden sm:inline">
            Z_Final = (Z1 + Z2 + Z3) / 3
          </span>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              id="btn-download-json"
              onClick={handleDownload}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-medium text-xs flex items-center gap-1.5 border border-slate-200 transition-all cursor-pointer shadow-xs"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download .json</span>
            </button>

            <button
              id="btn-copy-json"
              onClick={handleCopy}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy JSON'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
