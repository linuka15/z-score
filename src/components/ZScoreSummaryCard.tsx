import React, { useState } from 'react';
import { ZScoreCalculationResult } from '../types';
import { Calculator, Trophy, Check, Copy, BookOpen, Code2 } from 'lucide-react';

interface ZScoreSummaryCardProps {
  result: ZScoreCalculationResult;
  onOpenJson: () => void;
}

export const ZScoreSummaryCard: React.FC<ZScoreSummaryCardProps> = ({
  result,
  onOpenJson,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyQuickJson = () => {
    const jsonOutput = {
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

    navigator.clipboard.writeText(JSON.stringify(jsonOutput, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="zscore-summary-card" className="space-y-4">
      {/* Hero Composite Banner */}
      <div className="bg-indigo-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md relative overflow-hidden">
        <div className="space-y-2 z-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border bg-white/10 text-indigo-100 border-white/20 flex items-center gap-1.5">
              <Trophy className="h-3 w-3 text-amber-300" />
              {result.performanceTier}
            </span>
            <span className="text-xs text-indigo-200/80 font-medium">
              Est. Top {(100 - result.percentile).toFixed(1)}% (Unofficial)
            </span>
          </div>

          <p className="text-indigo-200 text-xs uppercase tracking-widest font-bold mb-0.5">
            Estimated Composite Result
          </p>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-light tracking-tight text-white">
            Final Combined Z-Score
          </h3>
          <p className="text-xs text-indigo-200 font-mono">
            Calculated as the arithmetic mean of 3 estimated subject scores
          </p>
        </div>

        <div className="text-left md:text-right z-10 flex flex-col items-start md:items-end">
          <span
            id="final-zscore-value"
            className="text-5xl sm:text-6xl lg:text-7xl font-bold font-mono tracking-tighter text-white"
          >
            {result.finalZScore}
          </span>
          <span className="text-xs font-medium text-indigo-200 font-mono mt-1">
            Z_Final = (Z1 + Z2 + Z3) / 3
          </span>
        </div>
      </div>

      {/* Grid for Steps Breakdown, Summary & Export Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Mathematical Step Breakdown */}
        <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3 flex items-center gap-1.5">
              <Calculator className="h-3.5 w-3.5 text-indigo-600" />
              Formula Normalization Steps
            </h4>

            <div className="space-y-2 font-mono text-xs">
              {result.estimatedData.map((d, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 last:border-0">
                  <span className="text-slate-500 truncate max-w-[130px]" title={d.subject}>
                    Z{idx + 1} ({d.subject.split(' ')[0]}):
                  </span>
                  <span className="text-slate-800">
                    ({d.mark} - {d.estimatedMean}) / {d.estimatedSD} = <strong className="text-slate-950 font-bold">{d.zScore}</strong>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 mt-2 flex items-center justify-between font-mono text-xs text-slate-700">
            <span className="font-medium">Arithmetic Mean:</span>
            <span className="font-bold text-indigo-600 text-sm">{result.finalZScore}</span>
          </div>
        </div>

        {/* Statistical Note Card */}
        <div className="lg:col-span-4 bg-slate-100/70 rounded-2xl p-5 border border-slate-200/60 flex flex-col justify-between">
          <div>
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 text-indigo-600" />
              Estimate Summary
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
              {result.advice}
            </p>
          </div>

          {/* Related Study Areas */}
          <div className="mt-4 pt-3 border-t border-slate-200/60 flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase mr-1">
              Subject Areas:
            </span>
            {result.eligibleStreams.slice(0, 3).map((stream, idx) => (
              <span
                key={idx}
                className="text-[11px] px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-medium"
              >
                {stream.split('(')[0]}
              </span>
            ))}
          </div>
        </div>

        {/* Export Actions Column */}
        <div className="lg:col-span-3 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-center gap-2.5">
          <button
            id="btn-copy-json-hero"
            onClick={handleCopyQuickJson}
            className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Results JSON'}</span>
          </button>

          <button
            id="btn-view-json-hero"
            onClick={onOpenJson}
            className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-medium text-xs flex items-center justify-center gap-2 border border-slate-200 transition-all cursor-pointer shadow-xs"
          >
            <Code2 className="h-4 w-4 text-indigo-600" />
            <span>Preview & Download JSON</span>
          </button>
        </div>
      </div>
    </div>
  );
};
