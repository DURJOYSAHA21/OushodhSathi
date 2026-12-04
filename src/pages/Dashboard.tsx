import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mic,
  Search,
  FileCheck2,
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  BookOpen,
  FileScan,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t } from '../utils/i18n';
import { RecentActivity } from '../components/dashboard/RecentActivity';
import { SafetyBanner } from '../components/common/SafetyBanner';
import { Waveform } from '../components/voice/Waveform';

export const Dashboard: React.FC = () => {
  const { language, currentUser, activities, medicines } = useApp();
  const isBn = language === 'bn';
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState('');

  const handleManualSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchInput.trim() || 'Napa 500';
    navigate(`/app/medicines/search?q=${encodeURIComponent(q)}`);
  };

  const pendingReviews = activities.filter((a) => a.status === 'Needs review');
  const reviewedCount = activities.filter((a) =>
    ['Reviewed', 'Completed'].includes(a.status)
  ).length;
  const reviewPct = Math.round((reviewedCount / Math.max(activities.length, 1)) * 100);
  const ringCircumference = 2 * Math.PI * 42;
  const ringOffset = ringCircumference * (1 - reviewPct / 100);

  const kpiCards = [
    {
      value: 36,
      label: isBn ? 'আজকের ওষুধ অনুসন্ধান' : 'Medicine lookups today',
      pct: '78%',
      barWidth: 'w-4/5',
      barColor: 'bg-[#34C6A8]',
      icon: Search,
      iconBg: 'bg-[#E6F7F1] text-[#178F76]',
    },
    {
      value: 12,
      label: isBn ? 'প্রেসক্রিপশন যাচাই' : 'Prescription checks',
      pct: '64%',
      barWidth: 'w-2/3',
      barColor: 'bg-[#20A58A]',
      icon: FileCheck2,
      iconBg: 'bg-[#EEF4F2] text-[#243B35]',
    },
    {
      value: 4,
      label: isBn ? 'অনিষ্পন্ন মিল' : 'Unresolved matches',
      pct: isBn ? 'পর্যালোচনা' : 'Needs review',
      barWidth: 'w-1/4',
      barColor: 'bg-amber-400',
      icon: AlertCircle,
      iconBg: 'bg-amber-100 text-amber-800',
    },
    {
      value: 29,
      label: isBn ? 'সম্পন্ন রেকর্ড' : 'Completed records',
      pct: '81%',
      barWidth: 'w-5/6',
      barColor: 'bg-[#34C6A8]',
      icon: CheckCircle2,
      iconBg: 'bg-[#E6F7F1] text-[#178F76]',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Editorial Soft-Mint Bento Hero with Subtle Grid */}
      <section className="relative overflow-hidden rounded-3xl border border-[#CFE9DF] bg-hero-grid p-6 sm:p-8 shadow-xs">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/85 via-white/70 to-[#E9F9F3]/85"
          aria-hidden="true"
        />

        <div className="relative grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#CBE8DD] text-xs font-semibold text-[#178F76] shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#2BB89C]" />
              <span>
                {currentUser.name} · {t(language, 'pharmacyStaff')} ({currentUser.role})
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E332D] leading-tight">
              {isBn ? (
                <>
                  শুভ সকাল, <span className="font-serif-accent text-[#178F76]">রাহিম!</span>
                </>
              ) : (
                <>
                  Good morning,{' '}
                  <span className="font-serif-accent text-[#178F76] text-4xl sm:text-5xl">
                    Rahim!
                  </span>
                </>
              )}
            </h2>
            <p className="text-base font-medium text-[#3C5850]">
              {t(language, 'dashboardPrompt')}
            </p>

            {/* Manual Medicine Search */}
            <form onSubmit={handleManualSearch} className="pt-1 flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#5B776F] absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder={t(language, 'searchPlaceholder')}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#C6E2D8] bg-white text-[#243B35] text-sm placeholder:text-[#6B857D] shadow-2xs focus:outline-none focus:border-[#2BB89C] focus:ring-2 focus:ring-[#DDF3EB]"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-[#E6F7F1] hover:bg-[#D4F1E7] border border-[#BDE8D9] text-[#158A72] font-semibold text-sm transition-colors cursor-pointer shrink-0"
              >
                {isBn ? 'খুঁজুন' : 'Search'}
              </button>
            </form>

            {/* 3-Step Counter Flow Strip */}
            <div className="pt-1 flex flex-wrap items-center gap-2 text-xs text-[#47635B]">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 border border-[#DCEAE5]">
                <span className="w-4 h-4 rounded-full bg-[#E6F7F1] text-[#178F76] font-bold flex items-center justify-center text-[10px]">
                  1
                </span>
                {isBn ? 'বাংলায় বলুন বা লিখুন' : 'Speak or type'}
              </span>
              <span className="text-[#88A89E]">→</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 border border-[#DCEAE5]">
                <span className="w-4 h-4 rounded-full bg-[#E6F7F1] text-[#178F76] font-bold flex items-center justify-center text-[10px]">
                  2
                </span>
                {isBn ? 'ছবি ও তথ্য দেখুন' : 'Verify photo & details'}
              </span>
              <span className="text-[#88A89E]">→</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 border border-[#DCEAE5]">
                <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-800 font-bold flex items-center justify-center text-[10px]">
                  3
                </span>
                {isBn ? 'ফার্মাসিস্ট নিশ্চিতকরণ' : 'Human confirmation'}
              </span>
            </div>
          </div>

          {/* Floating Voice Assistant Card */}
          <div className="lg:col-span-5 flex flex-col items-stretch sm:items-center lg:items-end justify-center">
            <div className="w-full max-w-sm rounded-2xl bg-white/95 border border-[#CBE8DD] p-5 text-center space-y-3.5 shadow-sm">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#178F76]">
                  {isBn ? 'ভয়েস অ্যাসিস্ট্যান্ট' : 'Voice Assistant'}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#E6F7F1] text-[#178F76]">
                  <ShieldCheck className="w-3 h-3" />
                  Bangla + EN
                </span>
              </div>

              <div className="rounded-xl bg-[#F6FBF9] border border-[#E2F2EC] py-3 px-4 space-y-1.5">
                <p className="text-sm font-bold text-[#243B35]">কোন ওষুধটি খুঁজছেন?</p>
                <Waveform active={true} />
              </div>

              <Link
                to="/app/assistant"
                className="w-full inline-flex items-center justify-center gap-3 py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#34C6A8] to-[#20A58A] hover:from-[#29B699] hover:to-[#199178] text-white font-bold text-sm sm:text-base shadow-sm transition-all"
              >
                <span className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center">
                  <Mic className="w-4 h-4" />
                </span>
                <span>{t(language, 'startVoiceBtn')}</span>
              </Link>

              <p className="text-xs text-[#5B776F]">
                {isBn
                  ? 'উদাহরণ: "Napa পাঁচশো" বা "Seclo বিশ" বলুন'
                  : 'Try speaking: "Napa পাঁচশো" or "Seclo বিশ"'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Progress-Bar KPI Cards */}
      <section aria-label="Today activity statistics">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="bg-white rounded-2xl border border-[#DCEAE5] p-4 sm:p-5 space-y-3 shadow-xs hover:border-[#34C6A8]/70 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${card.iconBg}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#5B776F]">{card.pct}</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#243B35] leading-none">{card.value}</p>
                  <p className="text-xs text-[#526D65] mt-1.5 truncate">{card.label}</p>
                </div>
                <div className="h-1.5 rounded-full bg-[#EDF4F1] overflow-hidden">
                  <div className={`h-full rounded-full ${card.barWidth} ${card.barColor}`} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          {/* Quick Visual Medicine Lookup Strip */}
          <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-base text-[#243B35]">
                  {isBn ? 'দ্রুত ভিজ্যুয়াল ওষুধ পরিদর্শন' : 'Quick visual medicine lookup'}
                </h3>
                <p className="text-xs text-[#526D65]">
                  {isBn
                    ? 'ছবি দেখে সরাসরি ওষুধের বিস্তারিত ও সতর্কবার্তা খুলুন'
                    : 'Tap any medicine photo to inspect generic, strength, and regulatory rules'}
                </p>
              </div>
              <Link
                to="/app/medicines/search"
                className="text-xs font-semibold text-[#178F76] hover:underline inline-flex items-center gap-1"
              >
                <span>{isBn ? 'সব ছবি দেখুন' : 'All medicines'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {medicines.slice(0, 4).map((med) => (
                <Link
                  key={med.id}
                  to={`/app/medicines/${med.id}`}
                  className="rounded-xl border border-[#E3EFEA] bg-[#FAFDFC] overflow-hidden hover:border-[#34C6A8] hover:shadow-xs transition-all group"
                >
                  <img
                    src={med.imageUrl}
                    alt={med.brandName}
                    className="w-full h-24 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="p-2.5">
                    <p className="text-xs font-bold text-[#243B35] truncate">
                      {isBn ? med.brandNameBn : med.brandName}
                    </p>
                    <p className="text-[11px] text-[#5B776F] truncate">
                      {med.genericName} · {med.strength}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <RecentActivity items={activities} limit={5} />
        </div>

        <div className="lg:col-span-4 space-y-5">
          {/* Operational Verification Ring Widget */}
          <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-base text-[#243B35]">
                {isBn ? 'যাচাইকরণ অগ্রগতি' : 'Verification progress'}
              </h3>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#E6F7F1] text-[#178F76]">
                Today
              </span>
            </div>

            <div className="flex items-center gap-4 py-1">
              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#E5F1ED" strokeWidth="10" />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#2BB89C"
                    strokeWidth="10"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-lg font-bold text-[#243B35]">{reviewPct}%</span>
                  <span className="text-[10px] text-[#5B776F]">Reviewed</span>
                </div>
              </div>

              <div className="space-y-2 text-xs flex-1">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[#3C5850]">
                    <span className="w-2 h-2 rounded-full bg-[#2BB89C]" />
                    Reviewed / Done
                  </span>
                  <span className="font-bold text-[#243B35]">{reviewedCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[#3C5850]">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    Needs review
                  </span>
                  <span className="font-bold text-[#243B35]">{pendingReviews.length}</span>
                </div>
                <p className="text-[11px] text-[#6B857D] pt-1 border-t border-[#EDF4F1]">
                  Tracks logged human reviews only.
                </p>
              </div>
            </div>
          </div>

          {/* Pending Verifications */}
          <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-base text-[#243B35]">
                {isBn ? 'অপেক্ষমাণ যাচাইকরণ' : 'Pending medicine verifications'}
              </h3>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">
                {pendingReviews.length}
              </span>
            </div>

            <div className="space-y-2.5">
              {pendingReviews.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#243B35]">{item.matchedBrand}</span>
                    <span className="text-[11px] font-medium text-amber-900">{item.method}</span>
                  </div>
                  <p className="text-xs text-[#526D65]">{item.notes}</p>
                  <Link
                    to={
                      item.prescriptionId
                        ? `/app/prescription/${item.prescriptionId}/verify`
                        : `/app/dispense/${item.id}`
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#178F76] hover:underline"
                  >
                    <span>{isBn ? 'পর্যালোচনা শুরু করুন' : 'Open verification'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links: Prescription Scan & Catalogue */}
          <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-3 shadow-xs">
            <h3 className="font-semibold text-base text-[#243B35]">
              {isBn ? 'দ্রুত অ্যাক্সেস' : 'Quick workflow shortcuts'}
            </h3>
            <Link
              to="/app/prescription/scan"
              className="flex items-center gap-3 p-3 rounded-xl border border-[#DCEAE5] hover:border-[#34C6A8] hover:bg-[#F6FBF9] transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <FileScan className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#243B35]">
                  {isBn ? 'প্রেসক্রিপশন স্ক্যান ও ওসিআর' : 'Scan / Upload Prescription'}
                </p>
                <p className="text-xs text-[#526D65]">
                  {isBn ? 'ওষুধের নাম ও মাত্রা তুলুন' : 'Extract fields for human check'}
                </p>
              </div>
            </Link>

            <Link
              to="/app/catalogue"
              className="flex items-center gap-3 p-3 rounded-xl border border-[#DCEAE5] hover:border-[#34C6A8] hover:bg-[#F6FBF9] transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-[#E6F7F1] text-[#178F76] flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#243B35]">
                  {isBn ? 'ওষুধ ক্যাটালগ দেখুন' : 'Browse Medicine Catalogue'}
                </p>
                <p className="text-xs text-[#526D65]">
                  {medicines.length} {isBn ? 'টি যাচাইকৃত রেকর্ড' : 'verified records'}
                </p>
              </div>
            </Link>

            <Link
              to="/app/dispense/case-1"
              className="flex items-center gap-3 p-3 rounded-xl border border-[#DCEAE5] hover:border-[#34C6A8] hover:bg-[#F6FBF9] transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-[#EEF4F2] text-[#243B35] flex items-center justify-center shrink-0">
                <ClipboardList className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#243B35]">
                  {isBn ? 'ডিসপেন্সিং নিরাপত্তা যাচাই' : 'Dispensing Safety Check'}
                </p>
                <p className="text-xs text-[#526D65]">
                  {isBn ? 'ফার্মাসিস্ট অনুমোদন প্রবাহ' : 'Record human-reviewed decision'}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      <SafetyBanner variant="full" />
    </div>
  );
};
