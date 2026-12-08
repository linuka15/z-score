import React from 'react';
import { STREAM_PRESETS } from '../data/streamPresets';
import { Calculator, Cpu, Dna, Sprout, TrendingUp, BookOpen, Wrench, Leaf, Sparkles } from 'lucide-react';

interface StreamPresetsProps {
  onSelectPreset: (preset: (typeof STREAM_PRESETS)[0]) => void;
  activePresetId: string | null;
}

export const StreamPresets: React.FC<StreamPresetsProps> = ({ onSelectPreset, activePresetId }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Calculator':
        return <Calculator className="h-4 w-4 text-indigo-600" />;
      case 'Cpu':
        return <Cpu className="h-4 w-4 text-blue-600" />;
      case 'Dna':
        return <Dna className="h-4 w-4 text-emerald-600" />;
      case 'Sprout':
        return <Sprout className="h-4 w-4 text-teal-600" />;
      case 'TrendingUp':
        return <TrendingUp className="h-4 w-4 text-amber-600" />;
      case 'BookOpen':
        return <BookOpen className="h-4 w-4 text-purple-600" />;
      case 'Wrench':
        return <Wrench className="h-4 w-4 text-orange-600" />;
      case 'Leaf':
        return <Leaf className="h-4 w-4 text-emerald-600" />;
      default:
        return <Sparkles className="h-4 w-4 text-indigo-600" />;
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
          Quick Stream Presets (Sample Marks)
        </h2>
        <span className="text-xs text-slate-400 font-normal hidden sm:inline">
          Click any stream to load sample subject combinations
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
        {STREAM_PRESETS.map((preset) => {
          const isActive = activePresetId === preset.id;
          return (
            <button
              key={preset.id}
              id={`preset-btn-${preset.id}`}
              onClick={() => onSelectPreset(preset)}
              className={`group text-left p-3 rounded-2xl border transition-all duration-200 flex flex-col justify-between relative overflow-hidden cursor-pointer ${
                isActive
                  ? 'bg-indigo-50/90 border-indigo-600 shadow-xs'
                  : 'bg-white hover:bg-slate-50 border-slate-200/80 hover:border-slate-300 text-slate-700 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between mb-2 w-full">
                <div className={`p-1.5 rounded-xl border ${isActive ? 'bg-indigo-100/80 border-indigo-200' : 'bg-slate-50 border-slate-100'}`}>
                  {getIcon(preset.iconName)}
                </div>
                {isActive && (
                  <span className="h-2 w-2 rounded-full bg-indigo-600" />
                )}
              </div>
              <div>
                <p className={`text-xs font-semibold leading-tight line-clamp-1 ${
                  isActive ? 'text-indigo-950 font-bold' : 'text-slate-800 group-hover:text-slate-950'
                }`}>
                  {preset.name}
                </p>
                <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5 font-light">
                  {preset.subjects.map(s => s.name.split(' ')[0]).join(', ')}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
