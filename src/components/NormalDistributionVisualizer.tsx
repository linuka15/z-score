import React, { useMemo } from 'react';
import { EstimatedSubjectData } from '../types';
import { normalPDF, standardNormalCDF } from '../utils/zscoreMath';

interface NormalDistributionVisualizerProps {
  finalZRaw: number;
  finalZScore: string;
  estimatedData: EstimatedSubjectData[];
}

const WIDTH = 800;
const HEIGHT = 240;
const PADDING = { top: 30, right: 40, bottom: 45, left: 40 };
const PLOT_WIDTH = WIDTH - PADDING.left - PADDING.right;
const PLOT_HEIGHT = HEIGHT - PADDING.top - PADDING.bottom;
const Z_MIN = -3.5;
const Z_MAX = 3.5;
const MAX_PDF = normalPDF(0, 0, 1);

const scaleX = (z: number) => {
  const clamped = Math.max(Z_MIN, Math.min(Z_MAX, z));
  return PADDING.left + ((clamped - Z_MIN) / (Z_MAX - Z_MIN)) * PLOT_WIDTH;
};

const scaleY = (pdf: number) => {
  return PADDING.top + PLOT_HEIGHT - (pdf / (MAX_PDF * 1.1)) * PLOT_HEIGHT;
};

export const NormalDistributionVisualizer: React.FC<NormalDistributionVisualizerProps> = ({
  finalZRaw,
  finalZScore,
  estimatedData,
}) => {
  // Generate path points for bell curve
  const { curvePath, shadedPath } = useMemo(() => {
    const pointsCount = 120;
    const step = (Z_MAX - Z_MIN) / pointsCount;

    let path = '';
    let shaded = '';

    for (let i = 0; i <= pointsCount; i++) {
      const z = Z_MIN + i * step;
      const pdf = normalPDF(z, 0, 1);
      const x = scaleX(z);
      const y = scaleY(pdf);

      if (i === 0) {
        path += `M ${x} ${y}`;
      } else {
        path += ` L ${x} ${y}`;
      }

      if (z <= finalZRaw) {
        if (i === 0) {
          shaded += `M ${x} ${scaleY(0)} L ${x} ${y}`;
        } else {
          shaded += ` L ${x} ${y}`;
        }
      }
    }

    const finalX = scaleX(finalZRaw);
    const finalY = scaleY(normalPDF(finalZRaw, 0, 1));
    const baseY = scaleY(0);
    shaded += ` L ${finalX} ${finalY} L ${finalX} ${baseY} Z`;

    return { curvePath: path, shadedPath: shaded };
  }, [finalZRaw]);

  const subjectColors = [
    { stroke: '#0284c7', bg: 'bg-sky-600', label: 'Sub 1' },
    { stroke: '#059669', bg: 'bg-emerald-600', label: 'Sub 2' },
    { stroke: '#7c3aed', bg: 'bg-purple-600', label: 'Sub 3' },
  ];

  const percentile = Math.round(standardNormalCDF(finalZRaw) * 1000) / 10;

  return (
    <div
      id="normal-distribution-card"
      className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-100 shadow-sm relative overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <span>Standard Normal Distribution (Bell Curve)</span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">
              μ = 0, σ = 1
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Visualizing individual subject estimates and combined Z-score on a standard bell curve.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          {estimatedData.map((d, idx) => (
            <div key={idx} className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
              <span className={`h-2 w-2 rounded-full ${subjectColors[idx].bg}`} />
              <span className="text-slate-600 text-[11px] font-medium truncate max-w-[100px]">
                {d.subject.split(' ')[0]}: <strong className="font-mono text-slate-900">{d.zScore}</strong>
              </span>
            </div>
          ))}
          <div className="flex items-center gap-1.5 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
            <span className="h-2 w-2 rounded-full bg-indigo-600" />
            <span className="text-indigo-900 font-bold font-mono text-xs">Final: {finalZScore}</span>
          </div>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="w-full overflow-x-auto">
        <div className="min-w-[600px]">
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full h-auto">
            <defs>
              <linearGradient id="curveShade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Base Horizontal Axis */}
            <line
              x1={PADDING.left}
              y1={scaleY(0)}
              x2={WIDTH - PADDING.right}
              y2={scaleY(0)}
              stroke="#e2e8f0"
              strokeWidth="1.5"
            />

            {/* Standard Deviation Vertical Grid Lines */}
            {[-3, -2, -1, 0, 1, 2, 3].map((sd) => {
              const x = scaleX(sd);
              const isCenter = sd === 0;
              return (
                <g key={sd}>
                  <line
                    x1={x}
                    y1={PADDING.top}
                    x2={x}
                    y2={scaleY(0)}
                    stroke={isCenter ? '#94a3b8' : '#f1f5f9'}
                    strokeDasharray={isCenter ? 'none' : '3 3'}
                    strokeWidth={isCenter ? 1.5 : 1}
                  />
                  <text
                    x={x}
                    y={scaleY(0) + 16}
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight={isCenter ? 'bold' : 'normal'}
                  >
                    {sd === 0 ? 'Mean (0)' : `${sd > 0 ? '+' : ''}${sd}σ`}
                  </text>
                </g>
              );
            })}

            {/* Shaded Percentile Area Under Curve */}
            <path d={shadedPath} fill="url(#curveShade)" />

            {/* The Main Bell Curve Line */}
            <path d={curvePath} fill="none" stroke="#4f46e5" strokeWidth="2.5" />

            {/* Subject Pins */}
            {estimatedData.map((d, idx) => {
              const x = scaleX(d.rawZ);
              const y = scaleY(normalPDF(d.rawZ, 0, 1));
              const color = subjectColors[idx].stroke;
              return (
                <g key={idx} className="transition-all duration-300">
                  <line
                    x1={x}
                    y1={y}
                    x2={x}
                    y2={scaleY(0)}
                    stroke={color}
                    strokeWidth="1.5"
                    strokeDasharray="2 2"
                  />
                  <circle cx={x} cy={y} r="4" fill="#ffffff" stroke={color} strokeWidth="2" />
                  <rect
                    x={x - 22}
                    y={y - 24}
                    width="44"
                    height="18"
                    rx="4"
                    fill="#ffffff"
                    stroke={color}
                    strokeWidth="1.2"
                  />
                  <text
                    x={x}
                    y={y - 12}
                    textAnchor="middle"
                    fill="#0f172a"
                    fontSize="9"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {d.zScore}
                  </text>
                </g>
              );
            })}

            {/* Final Z Pin (Hero) */}
            {(() => {
              const fx = scaleX(finalZRaw);
              const fy = scaleY(normalPDF(finalZRaw, 0, 1));
              return (
                <g className="transition-all duration-300">
                  <line
                    x1={fx}
                    y1={fy}
                    x2={fx}
                    y2={scaleY(0)}
                    stroke="#4f46e5"
                    strokeWidth="2.5"
                  />
                  <circle cx={fx} cy={fy} r="6" fill="#4f46e5" stroke="#ffffff" strokeWidth="2" />
                  <rect
                    x={fx - 36}
                    y={Math.max(PADDING.top - 20, fy - 34)}
                    width="72"
                    height="22"
                    rx="6"
                    fill="#4f46e5"
                  />
                  <text
                    x={fx}
                    y={Math.max(PADDING.top - 5, fy - 19)}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    Z: {finalZScore}
                  </text>
                </g>
              );
            })()}
          </svg>
        </div>
      </div>

      {/* Footer Metrics */}
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 border-t border-slate-100 text-xs">
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
          <p className="text-[10px] text-slate-400 uppercase font-mono">Est. Percentile</p>
          <p className="text-sm font-bold text-slate-900 font-mono mt-0.5">{percentile}th</p>
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
          <p className="text-[10px] text-slate-400 uppercase font-mono">Est. Below</p>
          <p className="text-sm font-bold text-indigo-600 font-mono mt-0.5">{percentile}%</p>
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
          <p className="text-[10px] text-slate-400 uppercase font-mono">Est. Above</p>
          <p className="text-sm font-bold text-slate-700 font-mono mt-0.5">{(100 - percentile).toFixed(1)}%</p>
        </div>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
          <p className="text-[10px] text-slate-400 uppercase font-mono">Est. Standing</p>
          <p className="text-sm font-bold text-slate-900 font-mono mt-0.5">
            {finalZRaw >= 1.5 ? 'High Merit' : finalZRaw >= 1.0 ? 'Competitive' : 'Standard'}
          </p>
        </div>
      </div>
    </div>
  );
};
