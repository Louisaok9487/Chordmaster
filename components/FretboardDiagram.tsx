
import React from 'react';
import { ChordVoicing } from '../types';

interface Props {
  voicing: ChordVoicing;
  className?: string;
}

const FretboardDiagram: React.FC<Props> = ({ voicing, className }) => {
  const { name, frets, baseFret } = voicing;
  const numStrings = 6;
  const numFrets = 5;
  const width = 160;
  const height = 200;
  const margin = { top: 30, right: 20, bottom: 20, left: 20 };

  const stringSpacing = (width - margin.left - margin.right) / (numStrings - 1);
  const fretSpacing = (height - margin.top - margin.bottom) / numFrets;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <span className="text-lg font-bold mb-2 text-amber-500">{name}</span>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="bg-neutral-900 rounded-lg shadow-inner border border-white/5">
        {/* Nut / Base Fret Label */}
        {baseFret > 1 && (
          <text x={5} y={margin.top + fretSpacing / 2} fill="#737373" fontSize="12" className="italic">
            {baseFret}fr
          </text>
        )}
        
        {/* Frets */}
        {Array.from({ length: numFrets + 1 }).map((_, i) => (
          <line
            key={`fret-${i}`}
            x1={margin.left}
            y1={margin.top + i * fretSpacing}
            x2={width - margin.right}
            y2={margin.top + i * fretSpacing}
            stroke={i === 0 && baseFret === 1 ? "#fff" : "#444"}
            strokeWidth={i === 0 && baseFret === 1 ? 4 : 1}
          />
        ))}

        {/* Strings */}
        {Array.from({ length: numStrings }).map((_, i) => (
          <line
            key={`string-${i}`}
            x1={margin.left + i * stringSpacing}
            y1={margin.top}
            x2={margin.left + i * stringSpacing}
            y2={height - margin.bottom}
            stroke="#666"
            strokeWidth={1 + (5 - i) * 0.2} // Thicker for low strings
          />
        ))}

        {/* Markers (Dots) */}
        {frets.map((fret, stringIndex) => {
          if (fret === 'x') {
            return (
              <text
                key={`mute-${stringIndex}`}
                x={margin.left + stringIndex * stringSpacing}
                y={margin.top - 10}
                fill="#ef4444"
                fontSize="14"
                textAnchor="middle"
                fontWeight="bold"
              >
                ×
              </text>
            );
          }
          if (fret === 0) {
            return (
              <circle
                key={`open-${stringIndex}`}
                cx={margin.left + stringIndex * stringSpacing}
                cy={margin.top - 10}
                r={4}
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
              />
            );
          }

          // Calculate relative position to baseFret
          const relativeFret = fret - baseFret + 1;
          if (relativeFret >= 1 && relativeFret <= numFrets) {
            return (
              <circle
                key={`dot-${stringIndex}`}
                cx={margin.left + stringIndex * stringSpacing}
                cy={margin.top + (relativeFret - 0.5) * fretSpacing}
                r={6}
                fill="#f59e0b"
                filter="drop-shadow(0 0 4px rgba(245, 158, 11, 0.5))"
              />
            );
          }
          return null;
        })}
      </svg>
    </div>
  );
};

export default FretboardDiagram;
