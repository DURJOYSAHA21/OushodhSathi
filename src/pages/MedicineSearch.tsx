import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Mic, AlertTriangle, CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { findCandidateMedicines } from '../utils/matching';
import { MedicineCard } from '../components/medicine/MedicineCard';
import { SafetyBanner } from '../components/common/SafetyBanner';

const QUICK_SEARCH_CHIPS = ['Napa 500', 'Seclo 20', 'Azithro 500', 'Moxacil 250'];

export const MedicineSearch: React.FC = () => {
  const { language, medicines, lastTranscript, recordActivity, currentUser } = useApp();
  const isBn = language === 'bn';
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialQuery = searchParams.get('q') ?? lastTranscript ?? '';
  const [input, setInput] = useState(initialQuery);
  const [formFilter, setFormFilter] = useState<'All' | 'Tablet' | 'Capsule'>('All');
  const [escalatedId, setEscalatedId] = useState<string | null>(null);

  const activeQuery = searchParams.get('q') ?? '';

  const candidates = useMemo(() => {
    const base = activeQuery.trim()
      ? findCandidateMedicines(activeQuery, medicines)
      : medicines.map((medicine, idx) => ({
          medicine,
          quality: (idx < 2 ? 'Strong match' : 'Review required') as
            | 'Strong match'
            | 'Review required',
          matchReason: 'Verified catalogue product ready for visual inspection',
        }));

    if (formFilter === 'All') return base;
    return base.filter((m) => m.medicine.dosageForm === formFilter);
  }, [activeQuery, medicines, formFilter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) {
      setSearchParams({});
      return;
    }
    setSearchParams({ q });
    recordActivity({
      query: q,
      method: 'Text',
      matchedBrand: 'Candidate grid inspected',
      status: 'Reviewed',
      staffName: currentUser.name,
      staffRole: currentUser.role,
    });
  };

  const handleChip = (chip: string) => {
    setInput(chip);
    setSearchParams({ q: chip });
  };

  const handleEscalate = (medId: string) => {
    const med = medicines.find((m) => m.id === medId);
    setEscalatedId(medId);
    if (med) {
      recordActivity({
        query: activeQuery || med.brandName,
        method: 'Text',
        matchedMedicineId: med.id,
        matchedBrand: med.brandName,
        status: 'Needs review',
        staffName: currentUser.name,
        staffRole: currentUser.role,
        notes: 'Manually flagged for pharmacist verification.',
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Bar & Visual Filters */}
      <div className="bg-white rounded-2xl border border-[#DCEAE5] p-4 sm:p-5 space-y-4 shadow-xs">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#526D65] absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isBn ? 'ওষুধের নাম বা জেনেরিক লিখুন...' : 'Search medicine brand or generic name...'
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#CFE2DC] bg-[#F5F9F8] text-sm focus:bg-white focus:outline-none focus:border-[#2BB89C]"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#34C6A8] to-[#20A58A] hover:from-[#29B699] hover:to-[#199178] text-white font-semibold text-sm transition-all cursor-pointer"
          >
            {isBn ? 'খুঁজুন' : 'Search'}
          </button>
          <Link
            to="/app/assistant"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E6F7F1] text-[#178F76] font-semibold text-sm hover:bg-[#D4F1E7] transition-colors"
          >
            <Mic className="w-4 h-4" />
            <span>{isBn ? 'ভয়েস ব্যবহার করুন' : 'Use Voice'}</span>
          </Link>
        </form>

        {/* Quick Search Chips & Dosage Form Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B776F] mr-1">
              <Sparkles className="w-3.5 h-3.5 text-[#22A88D]" />
              {isBn ? 'দ্রুত নমুনা:' : 'Quick lookup:'}
            </span>
            <button
              type="button"
              onClick={() => {
                setInput('');
                setSearchParams({});
              }}
              className={`px-2.5 py-1 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                !activeQuery
                  ? 'bg-[#E6F7F1] border-[#2BB89C] text-[#178F76] font-semibold'
                  : 'bg-[#F5F9F8] border-[#DCEAE5] text-[#526D65] hover:bg-[#E6F7F1]/50'
              }`}
            >
              {isBn ? 'সব দেখুন' : 'Show all'}
            </button>
            {QUICK_SEARCH_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleChip(chip)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
                  activeQuery.toLowerCase() === chip.toLowerCase()
                    ? 'bg-[#E6F7F1] border-[#2BB89C] text-[#178F76] font-semibold'
                    : 'bg-[#F5F9F8] border-[#DCEAE5] text-[#526D65] hover:bg-[#E6F7F1]/50'
                }`}
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-xl border border-[#DCEAE5] bg-[#F5F9F8] p-0.5 text-xs font-medium">
            {(['All', 'Tablet', 'Capsule'] as const).map((form) => (
              <button
                key={form}
                type="button"
                onClick={() => setFormFilter(form)}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  formFilter === form
                    ? 'bg-white text-[#178F76] font-semibold shadow-2xs'
                    : 'text-[#5B776F] hover:text-[#243B35]'
                }`}
              >
                {form}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#526D65] pt-2 border-t border-[#EDF4F1]">
          <span>
            {activeQuery ? (
              <>
                {isBn ? 'অনুসন্ধান ক্যোয়ারি:' : 'Search query:'}{' '}
                <strong className="text-[#243B35]">{activeQuery}</strong> ·{' '}
              </>
            ) : null}
            {candidates.length} {isBn ? 'টি ওষুধের ছবি ও তথ্য' : 'medicine cards shown'}
          </span>
          <span className="inline-flex items-center gap-1 text-amber-800 font-medium">
            <AlertTriangle className="w-3.5 h-3.5" />
            {isBn
              ? 'স্বয়ংক্রিয়ভাবে কোনো ওষুধ নির্বাচন করা হয় না — প্যাকেজিং ও স্ট্রেংথ যাচাই করুন'
              : 'System never auto-selects — visually verify packaging & strength'}
          </span>
        </div>
      </div>

      {escalatedId && (
        <div className="rounded-xl border border-[#BBE7D8] bg-[#E6F7F1] p-4 flex flex-wrap items-center justify-between gap-3 text-sm text-[#158A72]">
          <div className="flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              {isBn
                ? 'এই ওষুধটি ফার্মাসিস্টের ম্যানুয়াল পর্যালোচনার জন্য ফ্ল্যাগ করা হয়েছে।'
                : 'Flagged for manual pharmacist review and logged to Activity History.'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate(`/app/dispense/case-${escalatedId}`)}
            className="px-3.5 py-1.5 rounded-lg bg-[#20A58A] text-white text-xs font-semibold cursor-pointer"
          >
            {isBn ? 'ডিসপেন্সিং চেক খুলুন' : 'Open Dispensing Check'}
          </button>
        </div>
      )}

      {/* Visual Medicine Product Grid */}
      <div className="space-y-4">
        <h2 className="text-base font-semibold text-[#243B35]">
          {isBn ? 'সম্ভাব্য ওষুধের ভিজ্যুয়াল তালিকা' : 'Possible medicine matches (visual packaging view)'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {candidates.map((match, idx) => (
            <MedicineCard
              key={match.medicine.id}
              match={match}
              index={idx}
              onEscalate={handleEscalate}
            />
          ))}
        </div>
      </div>

      <SafetyBanner variant="full" />
    </div>
  );
};
