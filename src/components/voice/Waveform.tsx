import React from 'react';

export const Waveform: React.FC<{ active: boolean }> = ({ active }) => {
  const heights = [30, 55, 80, 45, 95, 65, 90, 50, 75, 40, 85, 60];

  return (
    <div
      className="flex items-center justify-center gap-1.5 h-10"
      aria-hidden="true"
    >
      {heights.map((h, idx) => (
        <span
          key={idx}
          style={{
            height: `${active ? h : 25}%`,
            animationDelay: `${idx * 70}ms`,
          }}
          className={`w-1.5 rounded-full transition-all ${
            active
              ? 'bg-[#137D68] animate-wave-bar'
              : 'bg-[#CFE2DC]'
          }`}
        />
      ))}
    </div>
  );
};
