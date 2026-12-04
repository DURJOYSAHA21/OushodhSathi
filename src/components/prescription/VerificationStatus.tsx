import React from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface VerificationStatusProps {
  identityMatched: boolean;
  strengthMatched: boolean;
  prescriptionRequired: boolean;
  hasUncertainFields: boolean;
}

export const VerificationStatus: React.FC<VerificationStatusProps> = ({
  identityMatched,
  strengthMatched,
  prescriptionRequired,
  hasUncertainFields,
}) => {
  const { language } = useApp();
  const isBn = language === 'bn';

  const rows = [
    {
      label: isBn ? 'ওষুধের পরিচয়' : 'Medicine identity',
      value: identityMatched ? 'Matched' : 'Review required',
      tone: identityMatched ? 'good' : 'warn',
    },
    {
      label: isBn ? 'স্ট্রেংথ' : 'Strength',
      value: strengthMatched ? 'Matched' : 'Mismatch / check',
      tone: strengthMatched ? 'good' : 'warn',
    },
    {
      label: isBn ? 'প্রেসক্রিপশন অবস্থা' : 'Prescription status',
      value: prescriptionRequired || hasUncertainFields ? 'Review required' : 'Checked',
      tone: prescriptionRequired || hasUncertainFields ? 'warn' : 'good',
    },
    {
      label: isBn ? 'প্রেসক্রিপশন ডকুমেন্ট' : 'Prescription document',
      value: 'Not authenticated',
      tone: 'danger',
    },
  ] as const;

  const badgeStyles = {
    good: 'bg-[#DDF3EB] text-[#137D68] border-[#B6E4D4]',
    warn: 'bg-amber-50 text-amber-900 border-amber-300',
    danger: 'bg-red-50 text-red-800 border-red-200',
  };

  return (
    <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-4 shadow-xs">
      <h3 className="font-semibold text-base text-[#243B35]">
        {isBn ? 'প্রেসক্রিপশন যাচাইকরণ সারসংক্ষেপ' : 'Prescription verification summary'}
      </h3>

      <div className="divide-y divide-[#E8F1EE] border border-[#E8F1EE] rounded-xl overflow-hidden">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between px-4 py-3 bg-white text-sm"
          >
            <span className="font-medium text-[#3C5850]">{row.label}</span>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badgeStyles[row.tone]}`}
            >
              {row.tone === 'good' && <CheckCircle2 className="w-3.5 h-3.5" />}
              {row.tone === 'warn' && <AlertTriangle className="w-3.5 h-3.5" />}
              {row.tone === 'danger' && <ShieldAlert className="w-3.5 h-3.5" />}
              <span>{row.value}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-950 space-y-1">
        <p className="font-bold">
          {isBn ? 'ফার্মাসিস্টের করণীয়' : 'Pharmacist action required'}
        </p>
        <p>
          {isBn
            ? 'যেকোনো ডিসপেন্সিং সিদ্ধান্ত নিশ্চিত করার আগে মূল প্রেসক্রিপশন ডকুমেন্টটি সরাসরি পর্যালোচনা করুন।'
            : 'Review the original document before confirming any dispensing decision.'}
        </p>
      </div>
    </div>
  );
};
