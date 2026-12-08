import React from 'react';
import { Calculator, Code2, HelpCircle } from 'lucide-react';

interface NavbarProps {
  onOpenJson: () => void;
  onOpenGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenJson,
  onOpenGuide,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-indigo-600 text-white shadow-sm flex items-center justify-center">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-base sm:text-lg tracking-tight text-slate-900">
                  SL A/L Z-Score Calculator
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                  Unofficial
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block font-light">
                Statistical Normalization & Bell Curve Estimator
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              id="btn-nav-json"
              onClick={onOpenJson}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-xs cursor-pointer"
              title="View or export calculation results as JSON"
            >
              <Code2 className="h-3.5 w-3.5 text-indigo-600" />
              <span className="hidden sm:inline">JSON Export</span>
            </button>

            <button
              id="btn-nav-guide"
              onClick={onOpenGuide}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 shadow-xs transition-all cursor-pointer"
              title="How A/L Z-Score is calculated"
            >
              <HelpCircle className="h-3.5 w-3.5 text-slate-400" />
              <span className="hidden md:inline">Formula Guide</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
