import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  value: number | string;
  label: string;
  icon: LucideIcon;
  tone?: 'brand' | 'amber' | 'neutral';
}

export const StatCard: React.FC<StatCardProps> = ({
  value,
  label,
  icon: Icon,
  tone = 'neutral',
}) => {
  const toneClasses = {
    brand: 'bg-[#DDF3EB] text-[#137D68]',
    amber: 'bg-amber-100 text-amber-800',
    neutral: 'bg-[#EEF4F2] text-[#243B35]',
  }[tone];

  return (
    <div className="bg-white rounded-2xl border border-[#DCEAE5] p-4 sm:p-5 flex items-center gap-4 shadow-xs">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${toneClasses}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-bold text-[#243B35] leading-none">{value}</p>
        <p className="text-xs sm:text-sm text-[#526D65] mt-1.5 truncate">{label}</p>
      </div>
    </div>
  );
};
