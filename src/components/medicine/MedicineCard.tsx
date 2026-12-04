import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building, FileWarning, Pill, UserCheck } from 'lucide-react';
import type { MedicineMatch } from '../../types';
import { MatchIndicator } from './MatchIndicator';
import { useApp } from '../../context/AppContext';

interface MedicineCardProps {
  match: MedicineMatch;
  index: number;
  onEscalate?: (medId: string) => void;
}

export const MedicineCard: React.FC<MedicineCardProps> = ({
  match,
  index,
  onEscalate,
}) => {
  const { language } = useApp();
  const isBn = language === 'bn';
  const { medicine, quality, matchReason } = match;
  const candidateLabel = `Candidate ${String.fromCharCode(65 + index)}`;

  const rxBadgeClass =
    medicine.prescriptionClass === 'Over-the-Counter (OTC)'
      ? 'bg-[#E6F7F1] text-[#158A72] border-[#BBE7D8]'
      : 'bg-red-50 text-red-700 border-red-200';

  return (
    <article className="bg-white rounded-2xl border border-[#DCEAE5] overflow-hidden shadow-xs hover:border-[#34C6A8] hover:shadow-md transition-all flex flex-col">
      {/* Visual Medicine Packaging & Blister Image */}
      <Link
        to={`/app/medicines/${medicine.id}`}
        className="relative block bg-[#F5F9F8] border-b border-[#E8F1EE] overflow-hidden group"
      >
        <img
          src={medicine.imageUrl}
          alt={`${medicine.brandName} ${medicine.strength} ${medicine.dosageForm}`}
          className="w-full h-44 sm:h-48 object-cover group-hover:scale-[1.02] transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur text-[11px] font-bold text-[#243B35] border border-[#DCEAE5] shadow-2xs">
            {candidateLabel}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <MatchIndicator quality={quality} />
        </div>
        <div className="absolute bottom-2.5 left-3">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border shadow-2xs ${rxBadgeClass}`}
          >
            {medicine.prescriptionClass !== 'Over-the-Counter (OTC)' && (
              <FileWarning className="w-3 h-3" />
            )}
            <span>{medicine.prescriptionClass}</span>
          </span>
        </div>
      </Link>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div>
            <h3 className="text-lg font-bold text-[#243B35] leading-snug">
              {isBn ? medicine.brandNameBn : medicine.brandName}
            </h3>
            <p className="text-sm text-[#4A655D]">
              {isBn ? 'জেনেরিক:' : 'Generic:'}{' '}
              <span className="font-semibold text-[#243B35]">{medicine.genericName}</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-[#F6FAF9] p-3 border border-[#E4F0EC] text-xs">
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#5B776F] font-semibold">
                {isBn ? 'স্ট্রেংথ' : 'Strength'}
              </span>
              <span className="font-bold text-[#243B35] text-sm">{medicine.strength}</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#5B776F] font-semibold">
                {isBn ? 'ডোজ ফর্ম' : 'Form'}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#243B35] text-sm">
                <Pill className="w-3.5 h-3.5 text-[#22A88D]" />
                {medicine.dosageForm}
              </span>
            </div>
            <div className="col-span-2 pt-1 border-t border-[#E4F0EC]">
              <span className="block text-[10px] uppercase tracking-wider text-[#5B776F] font-semibold">
                {isBn ? 'প্রস্তুতকারক' : 'Manufacturer'}
              </span>
              <span className="inline-flex items-center gap-1 font-medium text-[#243B35] truncate max-w-full">
                <Building className="w-3 h-3 text-[#5B776F] shrink-0" />
                <span className="truncate">{medicine.manufacturer}</span>
              </span>
            </div>
          </div>

          <p className="text-xs text-[#5B776F] leading-relaxed">
            <span className="font-semibold text-[#243B35]">
              {isBn ? 'ম্যাচ নোট:' : 'Match note:'}
            </span>{' '}
            {matchReason}
          </p>
        </div>

        {/* Card Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#EDF4F1]">
          <button
            type="button"
            onClick={() => onEscalate?.(medicine.id)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-semibold transition-colors cursor-pointer"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>{isBn ? 'ম্যানুয়াল রিভিউ' : 'Manual review'}</span>
          </button>

          <Link
            to={`/app/medicines/${medicine.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#34C6A8] to-[#20A58A] hover:from-[#29B699] hover:to-[#199178] text-white text-xs font-semibold shadow-2xs transition-all"
          >
            <span>{isBn ? 'বিস্তারিত দেখুন' : 'View details'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};
