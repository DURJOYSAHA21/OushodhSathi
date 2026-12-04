import React from 'react';
import { ShieldCheck, AlertOctagon, Info, FileBadge2 } from 'lucide-react';
import type { MedicineRecord } from '../../types';
import { useApp } from '../../context/AppContext';

export const MedicineInfo: React.FC<{ medicine: MedicineRecord }> = ({ medicine }) => {
  const { language } = useApp();
  const isBn = language === 'bn';

  return (
    <div className="space-y-6">
      {/* Section A: Basic Information */}
      <section className="bg-white rounded-2xl border border-[#DCEAE5] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8F1EE] pb-3">
          <h3 className="font-semibold text-base text-[#243B35]">
            {isBn ? 'ক. প্রাথমিক তথ্য' : 'A. Basic information'}
          </h3>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F5F8F7] border border-[#DCEAE5] text-[#526D65]">
            {medicine.illustrativeNote}
          </span>
        </div>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <div>
            <dt className="text-xs text-[#526D65]">{isBn ? 'ব্র্যান্ড নাম' : 'Brand name'}</dt>
            <dd className="font-semibold text-[#243B35] mt-0.5">
              {isBn ? medicine.brandNameBn : medicine.brandName}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#526D65]">{isBn ? 'জেনেরিক নাম' : 'Generic name'}</dt>
            <dd className="font-semibold text-[#243B35] mt-0.5">{medicine.genericName}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#526D65]">{isBn ? 'স্ট্রেংথ' : 'Strength'}</dt>
            <dd className="font-semibold text-[#243B35] mt-0.5">{medicine.strength}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#526D65]">{isBn ? 'ডোজ ফর্ম' : 'Dosage form'}</dt>
            <dd className="font-semibold text-[#243B35] mt-0.5">{medicine.dosageForm}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-[#526D65]">{isBn ? 'প্রস্তুতকারক' : 'Manufacturer'}</dt>
            <dd className="font-semibold text-[#243B35] mt-0.5">{medicine.manufacturer}</dd>
          </div>
        </dl>
      </section>

      {/* Section B: Verified Regulatory Information */}
      <section className="bg-white rounded-2xl border border-[#DCEAE5] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-[#E8F1EE] pb-3">
          <FileBadge2 className="w-4 h-4 text-[#137D68]" />
          <h3 className="font-semibold text-base text-[#243B35]">
            {isBn ? 'খ. যাচাইকৃত নিয়ন্ত্রক তথ্য' : 'B. Verified regulatory information'}
          </h3>
        </div>
        <dl className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-xs text-[#526D65]">
              {isBn ? 'ডিজিডিএ নিবন্ধন বা রেফারেন্স' : 'DGDA registration or reference'}
            </dt>
            <dd className="font-mono font-semibold text-[#243B35] mt-0.5">{medicine.dgdaRef}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#526D65]">
              {isBn ? 'প্রেসক্রিপশন শ্রেণিবিন্যাস' : 'Prescription classification'}
            </dt>
            <dd className="mt-1">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                  medicine.prescriptionClass === 'Over-the-Counter (OTC)'
                    ? 'bg-[#DDF3EB] text-[#137D68] border-[#B6E4D4]'
                    : 'bg-red-50 text-red-800 border-red-200'
                }`}
              >
                {medicine.prescriptionClass}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#526D65]">
              {isBn ? 'তথ্যের উৎস' : 'Available product information source'}
            </dt>
            <dd className="font-medium text-[#243B35] mt-0.5 inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#137D68]" />
              <span>{medicine.sourceName}</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#526D65]">
              {isBn ? 'সর্বশেষ যাচাইয়ের তারিখ' : 'Last verified date'}
            </dt>
            <dd className="font-medium text-[#243B35] mt-0.5">{medicine.lastVerified}</dd>
          </div>
        </dl>
      </section>

      {/* Section C: Safety Information */}
      <section className="bg-white rounded-2xl border border-[#DCEAE5] p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-[#E8F1EE] pb-3">
          <div className="flex items-center gap-2">
            <AlertOctagon className="w-4 h-4 text-red-600" />
            <h3 className="font-semibold text-base text-[#243B35]">
              {isBn ? 'গ. নিরাপত্তা তথ্য' : 'C. Safety information'}
            </h3>
          </div>
          <span className="text-[11px] font-medium text-[#526D65]">
            {isBn ? 'এআই থেকে কোনো ডোজ পরামর্শ নয়' : 'Verified source only — no LLM dosage advice'}
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-red-50/70 border border-red-200 p-4 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-red-800">
              {isBn ? 'সরকারি সতর্কবার্তা' : 'Official warnings'}
            </h4>
            <ul className="list-disc pl-4 space-y-1.5 text-sm text-red-950">
              {medicine.officialWarnings.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-4 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">
              {isBn ? 'প্রতিনির্দেশনা (অনুমোদিত উৎস)' : 'Contraindications (approved source)'}
            </h4>
            <ul className="list-disc pl-4 space-y-1.5 text-sm text-amber-950">
              {medicine.contraindications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl bg-[#F5F8F7] border border-[#DCEAE5] p-4 space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#243B35] inline-flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-[#137D68]" />
            <span>
              {isBn ? 'ফার্মাসিস্ট পর্যালোচনা নোট' : 'Important pharmacist review notes'}
            </span>
          </h4>
          <ul className="list-disc pl-4 space-y-1 text-sm text-[#3C5850]">
            {medicine.pharmacistNotes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};
