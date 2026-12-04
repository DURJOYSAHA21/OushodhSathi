import React from 'react';
import { CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react';
import type { MatchQuality } from '../../types';

export const MatchIndicator: React.FC<{ quality: MatchQuality }> = ({ quality }) => {
  if (quality === 'Strong match') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#DDF3EB] text-[#137D68] border border-[#B6E4D4]">
        <CheckCircle2 className="w-3.5 h-3.5" />
        <span>Strong match</span>
      </span>
    );
  }
  if (quality === 'Review required') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200">
        <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
        <span>Review required</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
      <HelpCircle className="w-3.5 h-3.5" />
      <span>Partial match</span>
    </span>
  );
};
