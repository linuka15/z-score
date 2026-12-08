import React, { useState, useMemo } from 'react';
import { SubjectInput, ZScoreCalculationResult } from './types';
import { calculateOverallZScore } from './utils/zscoreMath';
import { Navbar } from './components/Navbar';
import { StreamPresets } from './components/StreamPresets';
import { SubjectInputCard } from './components/SubjectInputCard';
import { ZScoreSummaryCard } from './components/ZScoreSummaryCard';
import { NormalDistributionVisualizer } from './components/NormalDistributionVisualizer';
import { JsonOutputModal } from './components/JsonOutputModal';
import { FormulaGuideModal } from './components/FormulaGuideModal';
import { STREAM_PRESETS } from './data/streamPresets';
import { Info } from 'lucide-react';

export default function App() {
  // 3 Subject Inputs
  const [subjects, setSubjects] = useState<SubjectInput[]>([
    { name: 'Combined Mathematics', mark: 75 },
    { name: 'Physics', mark: 70 },
    { name: 'Chemistry', mark: 68 },
  ]);

  const [activePresetId, setActivePresetId] = useState<string | null>('maths');
  const [isJsonModalOpen, setIsJsonModalOpen] = useState(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);

  // Live statistical calculation result (runs 100% locally in browser)
  const calculationResult: ZScoreCalculationResult = useMemo(() => {
    return calculateOverallZScore(subjects);
  }, [subjects]);

  const handleSubjectChange = (index: number, updated: SubjectInput) => {
    setActivePresetId(null);
    const newSubjects = [...subjects];
    newSubjects[index] = updated;
    setSubjects(newSubjects);
  };

  const handleSelectPreset = (preset: (typeof STREAM_PRESETS)[0]) => {
    setActivePresetId(preset.id);
    setSubjects(preset.subjects.map((s) => ({ name: s.name, mark: s.mark })));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col antialiased selection:bg-indigo-500/20 selection:text-indigo-900">
      {/* Top Navbar */}
      <Navbar
        onOpenJson={() => setIsJsonModalOpen(true)}
        onOpenGuide={() => setIsGuideModalOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Prominent Unofficial & Reassurance Notice */}
        <section
          aria-label="Unofficial estimator disclaimer"
          className="rounded-2xl bg-amber-50/90 border border-amber-200 px-4 py-4 sm:px-6 sm:py-5 shadow-xs"
        >
          <div className="flex items-start gap-3.5">
            <div className="p-2 rounded-xl bg-amber-100 text-amber-800 shrink-0 mt-0.5">
              <Info className="h-5 w-5" />
            </div>
            <div className="space-y-1 text-xs sm:text-sm text-amber-950 leading-relaxed">
              <p className="font-bold text-amber-950">
                Unofficial Tool &amp; Estimated Data — Please Don&apos;t Panic or Get Upset
              </p>
              <p className="text-amber-900">
                This is <strong>not an official website</strong> and is not affiliated with the Department of Examinations Sri Lanka or the UGC. The averages (Mean &amp; SD) used here are only rough estimates, not official exam data. Please <strong>do not panic, worry, or get upset</strong> if the Z-Score shown here looks lower or different than expected—your <strong>original marks, national averages, and official Z-Scores can change</strong> when official results are released.
              </p>
            </div>
          </div>
        </section>

        {/* Quick Stream Presets Banner */}
        <StreamPresets
          onSelectPreset={handleSelectPreset}
          activePresetId={activePresetId}
        />

        {/* Calculator View */}
        <div className="space-y-6 sm:space-y-8">
          {/* 3 Subject Input Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {subjects.map((sub, idx) => (
              <SubjectInputCard
                key={idx}
                index={idx}
                input={sub}
                estimatedData={calculationResult.estimatedData[idx]}
                onChange={(updated) => handleSubjectChange(idx, updated)}
              />
            ))}
          </div>

          {/* Combined Final Z-Score Summary Card */}
          <ZScoreSummaryCard
            result={calculationResult}
            onOpenJson={() => setIsJsonModalOpen(true)}
          />

          {/* Interactive Normal Distribution Curve */}
          <NormalDistributionVisualizer
            finalZRaw={calculationResult.finalZRaw}
            finalZScore={calculationResult.finalZScore}
            estimatedData={calculationResult.estimatedData}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 bg-white py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            Unofficial Sri Lankan A/L Z-Score Estimator — For statistical practice only; not official exam data.
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsGuideModalOpen(true)}
              className="hover:text-slate-900 underline cursor-pointer"
            >
              Calculation Formula
            </button>
            <button
              onClick={() => setIsJsonModalOpen(true)}
              className="hover:text-indigo-600 font-mono cursor-pointer"
            >
              JSON Export
            </button>
          </div>
        </div>
      </footer>

      {/* JSON Schema Output Modal */}
      <JsonOutputModal
        isOpen={isJsonModalOpen}
        onClose={() => setIsJsonModalOpen(false)}
        result={calculationResult}
      />

      {/* Formula & Educational Guide Modal */}
      <FormulaGuideModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
      />
    </div>
  );
}
