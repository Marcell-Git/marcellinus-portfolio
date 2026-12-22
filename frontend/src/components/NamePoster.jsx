import React from 'react';
import { letters } from './letters';

const LINES = ['MARCELLINUS', 'RENDITTA', 'MARDYANTO'].map((line) => [...line]);

// The full name in block letters. Every line is fitted to the same width, so
// shorter names get wider letters.
const NamePoster = ({ width, height, thickness, gap, className }) => {
  const total = LINES.length * height + (LINES.length - 1) * gap;

  return (
    <svg viewBox={`0 0 ${width} ${total}`} className={`block w-full ${className}`} aria-hidden="true">
      {LINES.map((chars, row) => {
        // An I is one stroke wide and an M is 1.4 letters wide
        const fixed = chars.filter((c) => c === 'I').length * thickness + (chars.length - 1) * gap;
        const units = chars.reduce((sum, c) => sum + ({ I: 0, M: 1.4 }[c] ?? 1), 0);
        const unit = (width - fixed) / units;

        let x = 0;
        return chars.map((char, i) => {
          const w = { I: thickness, M: unit * 1.4 }[char] ?? unit;
          const shape = letters[char](w, height, thickness);
          const left = x;
          x += w + gap;
          return (
            <g key={`${row}-${i}`} transform={`translate(${left} ${row * (height + gap)})`}>
              <path d={shape.stroke} fill="none" stroke="currentColor" strokeWidth={thickness} />
              {shape.fill && <path d={shape.fill} fill="currentColor" />}
            </g>
          );
        });
      })}
    </svg>
  );
};

export default NamePoster;
