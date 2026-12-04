import React from 'react';
import { Link } from 'react-router-dom';
import {
  Mic,
  ShieldCheck,
  FileCheck2,
  SearchCheck,
  ArrowRight,
  AlertTriangle,
  Building2,
  Lock,
  Sparkles,
  ClipboardCheck,
  Stethoscope,
  Pill,
  FileScan,
  CheckCircle2,
} from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { LanguageToggle } from '../components/common/LanguageToggle';
import { useApp } from '../context/AppContext';
import { t } from '../utils/i18n';
import { Waveform } from '../components/voice/Waveform';

export const Landing: React.FC = () => {
  const { language, medicines } = useApp();
  const isBn = language === 'bn';

  const workflowSteps = [
    {
      step: '01',
      title: isBn ? 'ওষুধ খুঁজুন' : 'Search for a medicine',
      desc: isBn
        ? 'বাংলা বা ইংরেজিতে ওষুধের নাম বলুন, টাইপ করুন অথবা প্যাকেজিং/প্রেসক্রিপশন স্ক্যান করুন।'
        : 'Speak its name in Bangla or English, type it manually, or scan relevant packaging.',
    },
    {
      step: '02',
      title: isBn ? 'ওষুধ শনাক্ত করুন' : 'Identify the medicine',
      desc: isBn
        ? 'এআই ভয়েস রিকগনিশন, ওসিআর এবং ফাজি ম্যাচিং সম্ভাব্য ওষুধের তালিকা তৈরি করে।'
        : 'AI speech recognition, OCR, and fuzzy matching generate possible medicine candidates.',
    },
    {
      step: '03',
      title: isBn ? 'তথ্য যাচাই করুন' : 'Verify medicine information',
      desc: isBn
        ? 'জেনেরিক নাম, স্ট্রেংথ, ডোজ ফর্ম, প্রস্তুতকারক এবং নিয়ন্ত্রক তথ্য দেখুন।'
        : 'Display generic name, strength, dosage form, manufacturer, and verified regulatory data.',
    },
    {
      step: '04',
      title: isBn ? 'ডিসপেন্সিং শর্ত দেখুন' : 'Check dispensing requirements',
      desc: isBn
        ? 'বৈধ প্রেসক্রিপশন প্রয়োজন কিনা এবং সরকারি সতর্কবার্তা যাচাই করুন।'
        : 'Determine whether a valid prescription is required and view verified restrictions.',
    },
    {
      step: '05',
      title: isBn ? 'মানব নিশ্চিতকরণ' : 'Human confirmation',
      desc: isBn
        ? 'ফার্মাসিস্ট নিজে তথ্য পর্যালোচনা করে নিশ্চিত করেন বা সন্দেহ থাকলে রেফার করেন।'
        : 'The pharmacist reviews the details and confirms the record or escalates uncertainty.',
    },
    {
      step: '06',
      title: isBn ? 'কার্যকলাপ সংরক্ষণ' : 'Save the activity',
      desc: isBn
        ? 'ফার্মেসি পূর্ববর্তী অনুসন্ধান ও যাচাইকরণ রেকর্ড পর্যালোচনা করতে পারে।'
        : 'The pharmacy can review previous medicine searches and verification records.',
    },
  ];

  const previewMedicines = medicines.slice(0, 3);

  return (
    <div className="min-h-screen text-[#243B35] bg-white">
      {/* Creative Hero Canvas with Subtle Architectural Grid & White Dome */}
      <div className="relative bg-hero-grid overflow-hidden border-b border-[#E3EFEA]">
        {/* Soft white radial dome matching editorial healthcare aesthetic */}
        <div
          className="pointer-events-none absolute inset-x-0 top-24 bottom-0 mx-auto max-w-6xl rounded-t-[100%] bg-gradient-to-b from-white/95 via-white to-white blur-[2px]"
          aria-hidden="true"
        />

        {/* Floating Pill Menubar */}
        <div className="relative z-40 pt-4 px-4 sm:px-6">
          <header className="max-w-5xl mx-auto h-15 px-4 sm:px-5 rounded-2xl bg-white/92 backdrop-blur-md border border-[#DCEAE5] shadow-[0_8px_28px_-12px_rgba(31,157,131,0.18)] flex items-center justify-between gap-3">
            <BrandLogo to="/" />
            <nav className="hidden md:flex items-center gap-1 text-xs lg:text-sm font-medium text-[#47635B]">
              <a
                href="#top"
                className="px-3 py-1.5 rounded-lg hover:bg-[#E6F7F1] hover:text-[#178F76] transition-colors"
              >
                {t(language, 'navHome')}
              </a>
              <a
                href="#features"
                className="px-3 py-1.5 rounded-lg hover:bg-[#E6F7F1] hover:text-[#178F76] transition-colors"
              >
                {t(language, 'navFeatures')}
              </a>
              <a
                href="#how-it-works"
                className="px-3 py-1.5 rounded-lg hover:bg-[#E6F7F1] hover:text-[#178F76] transition-colors"
              >
                {t(language, 'navHowItWorks')}
              </a>
              <a
                href="#for-pharmacies"
                className="px-3 py-1.5 rounded-lg hover:bg-[#E6F7F1] hover:text-[#178F76] transition-colors"
              >
                {t(language, 'navForPharmacies')}
              </a>
            </nav>
            <div className="flex items-center gap-2">
              <LanguageToggle />
              <Link
                to="/login"
                className="hidden sm:inline-flex px-3 py-1.5 rounded-xl text-xs font-semibold text-[#243B35] hover:bg-[#E6F7F1]/80 transition-colors"
              >
                {t(language, 'navLogin')}
              </Link>
              <Link
                to="/app/dashboard"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#34C6A8] to-[#20A58A] hover:from-[#29B699] hover:to-[#199178] text-white text-xs sm:text-sm font-semibold shadow-xs transition-all"
              >
                <span>{t(language, 'navGetStarted')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </header>
        </div>

        {/* Centered Editorial Hero */}
        <section id="top" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-14 sm:pt-16 sm:pb-16">
          <div className="text-center max-w-3xl mx-auto space-y-5">
            {/* Trust / Community Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#DCEAE5] shadow-2xs text-xs font-medium text-[#3C5850]">
              <span className="flex -space-x-1.5">
                <span className="w-5 h-5 rounded-full bg-[#34C6A8] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  R
                </span>
                <span className="w-5 h-5 rounded-full bg-[#178F76] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  K
                </span>
                <span className="w-5 h-5 rounded-full bg-amber-400 text-amber-950 text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  T
                </span>
              </span>
              <span>
                {isBn
                  ? 'গ্রামীণ ফার্মেসি কর্মীদের জন্য নির্মিত · বাংলাদেশ'
                  : 'Built for Rural Pharmacy Staff · Bangladesh'}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#1E332D] leading-[1.08]">
              {isBn ? (
                <>
                  নিরাপদ ফার্মেসি সেবা,
                  <br />
                  একটি <span className="font-serif-accent text-[#178F76]">বাংলা কণ্ঠে</span>
                </>
              ) : (
                <>
                  Smarter Pharmacy Care,
                  <br />
                  One <span className="font-serif-accent text-[#178F76] text-5xl sm:text-7xl">Bangla Voice</span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[#526D65] max-w-xl mx-auto leading-relaxed">
              {t(language, 'heroSubtitle')}
            </p>

            {/* Dual Pill CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                to="/app/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#34C6A8] to-[#20A58A] hover:from-[#29B699] hover:to-[#199178] text-white font-semibold text-sm shadow-sm transition-all"
              >
                <span>{t(language, 'heroPrimaryCta')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/app/assistant"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#CFE2DC] hover:border-[#2BB89C] text-[#243B35] font-semibold text-sm shadow-2xs transition-colors"
              >
                <Mic className="w-4 h-4 text-[#20A58A]" />
                <span>{isBn ? 'ভয়েস অ্যাসিস্ট্যান্ট দেখুন' : 'Open Voice Assistant'}</span>
              </Link>
            </div>
          </div>

          {/* Dual Showcase Bento (Inspired by editorial healthcare dashboard layout) */}
          <div className="mt-12 grid lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Showcase Card: Live Bangla Voice Dispenser Tile */}
            <div className="lg:col-span-4 rounded-3xl border border-[#CFE8DF] bg-gradient-to-b from-[#E6F7F1] via-[#F2FBF8] to-white p-5 flex flex-col justify-between shadow-md relative overflow-hidden">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/90 text-[#178F76] border border-[#CBE8DD]">
                    <span className="w-2 h-2 rounded-full bg-[#34C6A8] animate-pulse" />
                    Bangla Voice AI
                  </span>
                  <span className="text-[11px] font-medium text-[#526D65]">Mixed Speech</span>
                </div>

                <div className="rounded-2xl bg-white/95 border border-[#DCEAE5] p-4 text-center space-y-3 shadow-2xs animate-float-slow">
                  <p className="text-sm font-bold text-[#243B35]">কোন ওষুধটি খুঁজছেন?</p>
                  <div className="mx-auto w-14 h-14 rounded-full bg-gradient-to-br from-[#35C9AB] to-[#1FA489] text-white flex items-center justify-center shadow-sm">
                    <Mic className="w-6 h-6" />
                  </div>
                  <Waveform active={true} />
                  <div className="rounded-xl bg-[#F5F9F8] border border-[#E2EEEA] px-3 py-2 text-xs text-left">
                    <span className="text-[#5B776F] block text-[10px] uppercase font-semibold">
                      Editable Transcript
                    </span>
                    <span className="font-semibold text-[#243B35]">
                      "Napa পাঁচশো" → <span className="text-[#178F76]">Napa 500</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Bottom Profile Bar */}
              <div className="mt-4 rounded-2xl bg-white/95 backdrop-blur border border-[#DCEAE5] p-3 flex items-center justify-between gap-2 shadow-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#E6F7F1] text-[#178F76] font-bold text-sm flex items-center justify-center shrink-0">
                    RM
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#243B35] truncate">Rahim Mia</p>
                    <p className="text-[11px] text-[#5B776F] truncate">Counter Pharmacist</p>
                  </div>
                </div>
                <Link
                  to="/app/assistant"
                  className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#34C6A8] to-[#20A58A] text-white text-xs font-semibold shrink-0"
                >
                  {isBn ? 'বলুন' : 'Speak'}
                </Link>
              </div>
            </div>

            {/* Right Showcase Card: Interactive Dashboard Preview Window */}
            <div className="lg:col-span-8 rounded-3xl border-2 border-[#BFE6D9] bg-white shadow-lg overflow-hidden relative flex flex-col">
              {/* Mini Window Header */}
              <div className="px-5 py-3.5 border-b border-[#EDF4F1] bg-[#FAFDFC] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-[#243B35]">Welcome back, Rahim</p>
                  <p className="text-[11px] text-[#5B776F]">
                    Mayer Doa Model Pharmacy · Today&apos;s dispensing overview
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-white border border-[#DCEAE5] text-[11px] font-medium text-[#526D65]">
                    Today
                  </span>
                  <Link
                    to="/app/dashboard"
                    className="px-3 py-1 rounded-lg bg-[#E6F7F1] text-[#178F76] text-[11px] font-semibold hover:bg-[#D4F1E7] transition-colors"
                  >
                    Open Live App →
                  </Link>
                </div>
              </div>

              {/* Dashboard Preview Content */}
              <div className="p-5 grid sm:grid-cols-12 gap-4 flex-1">
                {/* 4 Progress Metric Cards */}
                <div className="sm:col-span-7 grid grid-cols-2 gap-3">
                  {[
                    { label: 'Medicine Lookups', val: '36', pct: '78%', bar: 'w-4/5 bg-[#34C6A8]' },
                    { label: 'Prescription Checks', val: '12', pct: '64%', bar: 'w-2/3 bg-[#20A58A]' },
                    { label: 'Unresolved Matches', val: '4', pct: 'Review', bar: 'w-1/4 bg-amber-400' },
                    { label: 'Completed Records', val: '29', pct: '81%', bar: 'w-5/6 bg-[#34C6A8]' },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[#E5F0EC] bg-[#FAFDFC] p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between text-[11px] text-[#5B776F]">
                        <span className="truncate font-medium">{m.label}</span>
                        <span className="font-semibold text-[#178F76]">{m.pct}</span>
                      </div>
                      <p className="text-xl font-bold text-[#243B35]">{m.val}</p>
                      <div className="h-1.5 rounded-full bg-[#E5F0EC] overflow-hidden">
                        <div className={`h-full rounded-full ${m.bar}`} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right Mini Radial Verification Summary */}
                <div className="sm:col-span-5 rounded-2xl border border-[#E5F0EC] bg-[#FAFDFC] p-4 flex flex-col items-center justify-center text-center space-y-2">
                  <p className="text-xs font-semibold text-[#243B35]">Verification Status</p>
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#E2F0EB"
                        strokeWidth="10"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#2BB89C"
                        strokeWidth="10"
                        strokeDasharray="251.2"
                        strokeDashoffset="48"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-lg font-bold text-[#243B35]">81%</span>
                      <span className="text-[10px] text-[#5B776F]">Reviewed</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-[#5B776F]">
                    Human pharmacist sign-off tracked
                  </p>
                </div>

                {/* Bottom Visual Medicine Cards Row */}
                <div className="sm:col-span-12 pt-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-[#243B35]">
                      Recent Visual Lookups
                    </span>
                    <Link
                      to="/app/medicines/search"
                      className="text-[11px] font-semibold text-[#178F76] hover:underline"
                    >
                      Browse all →
                    </Link>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {previewMedicines.map((med) => (
                      <Link
                        key={med.id}
                        to={`/app/medicines/${med.id}`}
                        className="rounded-xl border border-[#E5F0EC] bg-white overflow-hidden hover:border-[#34C6A8] transition-colors group"
                      >
                        <img
                          src={med.imageUrl}
                          alt={med.brandName}
                          className="w-full h-16 object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="p-2">
                          <p className="text-xs font-bold text-[#243B35] truncate">
                            {med.brandName}
                          </p>
                          <p className="text-[10px] text-[#5B776F] truncate">
                            {med.genericName} · {med.strength}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subtle Soft Bottom Fade */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white/90 to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Ecosystem / Trust Strip */}
          <div className="mt-12 pt-8 border-t border-[#E6F1ED] text-center space-y-4">
            <p className="text-xs font-medium text-[#5B776F]">
              {isBn
                ? 'নিরাপদ ফার্মেসি কর্মপ্রবাহের মূল স্তম্ভসমূহ'
                : 'Designed around clinical safety and rural pharmacy realities'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm font-semibold text-[#6A867E]">
              <span className="inline-flex items-center gap-1.5">
                <Mic className="w-4 h-4 text-[#2BB89C]" /> Bangla Speech AI
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Pill className="w-4 h-4 text-[#2BB89C]" /> DGDA Formulary Structure
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileScan className="w-4 h-4 text-[#2BB89C]" /> Prescription OCR Review
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#2BB89C]" /> Human-in-the-Loop Sign-Off
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Features Section — Editorial Heading */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2FBF8] border border-[#D4EDE4] text-xs font-semibold text-[#178F76]">
            <Sparkles className="w-3.5 h-3.5" />
            {isBn ? 'মূল বৈশিষ্ট্য' : 'Features'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1E332D] leading-tight">
            {isBn ? (
              <>
                নিরাপদ ডিসপেন্সিংয়ের জন্য{' '}
                <span className="font-serif-accent text-[#178F76]">প্রয়োজনীয় সবকিছু</span>
              </>
            ) : (
              <>
                Everything You Need to{' '}
                <span className="font-serif-accent text-[#178F76] text-4xl sm:text-5xl">
                  Dispense Safer
                </span>
              </>
            )}
          </h2>
          <p className="text-sm sm:text-base text-[#526D65]">
            {isBn
              ? 'ভয়েস অনুসন্ধান থেকে শুরু করে প্রেসক্রিপশন যাচাই — সবকিছু এক সহজ প্ল্যাটফর্মে।'
              : 'From Bangla voice lookup to visual medicine verification and pharmacist audit records.'}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="bg-[#FAFDFC] rounded-3xl border border-[#DCEAE5] p-6 space-y-3 hover:border-[#34C6A8] transition-colors">
            <div className="w-11 h-11 rounded-2xl bg-[#E6F7F1] text-[#178F76] flex items-center justify-center">
              <Mic className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">
              {isBn ? 'ভয়েস-চালিত ওষুধ শনাক্তকরণ' : 'Voice-powered medicine identification'}
            </h3>
            <p className="text-sm text-[#526D65] leading-relaxed">
              {isBn
                ? 'বাংলা ও ইংরেজি মিশ্র উচ্চারণে ওষুধের নাম বলুন, তারপর অনুসন্ধানের আগে লেখাটি সম্পাদনা ও নিশ্চিত করুন।'
                : 'Speak Bangla, English, or mixed terms, then review and edit the recognized transcript before matching candidates.'}
            </p>
          </div>

          <div className="bg-[#FAFDFC] rounded-3xl border border-[#DCEAE5] p-6 space-y-3 hover:border-[#34C6A8] transition-colors">
            <div className="w-11 h-11 rounded-2xl bg-[#E6F7F1] text-[#178F76] flex items-center justify-center">
              <SearchCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">
              {isBn ? 'ছবিসহ যাচাইকৃত ওষুধের তথ্য' : 'Visual & verified medicine information'}
            </h3>
            <p className="text-sm text-[#526D65] leading-relaxed">
              {isBn
                ? 'প্যাকেজিং ছবি, জেনেরিক নাম, স্ট্রেংথ, ডোজ ফর্ম, ডিজিডিএ রেফারেন্স ও অনুমোদিত সতর্কবার্তা দেখুন।'
                : 'Inspect medicine photos alongside brand & generic name, strength, dosage form, DGDA reference, and official warnings.'}
            </p>
          </div>

          <div className="bg-[#FAFDFC] rounded-3xl border border-[#DCEAE5] p-6 space-y-3 hover:border-amber-300 transition-colors">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">
              {isBn ? 'প্রেসক্রিপশন যাচাইকরণ' : 'Prescription OCR & review'}
            </h3>
            <p className="text-sm text-[#526D65] leading-relaxed">
              {isBn
                ? 'ওসিআর দিয়ে তথ্য তুলুন এবং অস্পষ্ট অংশগুলো মূল প্রেসক্রিপশনের সাথে মিলিয়ে মানব যাচাই করুন।'
                : 'Extract prescription entries, highlight uncertain fields in amber, and inspect against the original document.'}
            </p>
          </div>
        </div>
      </section>

      {/* How OushodhSathi Works — 6-Step Workflow */}
      <section id="how-it-works" className="bg-[#F6FBF9] border-y border-[#DCEAE5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#178F76]">
              {isBn ? 'কর্মপ্রবাহ' : 'How OushodhSathi Works'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold mt-1.5 text-[#243B35]">
              {isBn ? '৬ ধাপের নিরাপদ ফার্মেসি যাচাই প্রক্রিয়া' : 'A 6-step human-verified dispensing workflow'}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {workflowSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-[#DCEAE5] bg-white p-5 space-y-2 shadow-2xs hover:border-[#34C6A8]/70 transition-colors"
              >
                <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-lg bg-[#E6F7F1] text-[#178F76]">
                  Step {s.step}
                </span>
                <h3 className="font-semibold text-base text-[#243B35]">{s.title}</h3>
                <p className="text-sm text-[#526D65] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits for Pharmacies & Security / Safety */}
      <section id="for-pharmacies" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-[#DCEAE5] bg-[#F7FBFA] p-6 sm:p-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#178F76] uppercase tracking-wider">
              <Building2 className="w-4 h-4" />
              <span>{isBn ? 'ফার্মেসির জন্য সুবিধা' : 'Benefits for Pharmacies'}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold">
              {isBn ? 'কাজের গতি ও জবাবদিহিতা বৃদ্ধি' : 'Structured support for staff and owners'}
            </h3>
            <ul className="space-y-3 text-sm text-[#3C5850]">
              <li className="flex items-start gap-2.5">
                <ClipboardCheck className="w-4 h-4 text-[#22A88D] shrink-0 mt-0.5" />
                <span>
                  {isBn
                    ? 'ফার্মেসি সহকারীদের জন্য দ্রুত তথ্য অনুসন্ধান এবং ফার্মাসিস্টের জন্য সুস্পষ্ট অনুমোদন প্রবাহ।'
                    : 'Faster lookups for pharmacy dispensers with clear escalation to a licensed pharmacist.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ClipboardCheck className="w-4 h-4 text-[#22A88D] shrink-0 mt-0.5" />
                <span>
                  {isBn
                    ? 'সম্পূর্ণ অনুসন্ধান ও যাচাইকরণ ইতিহাস যা মালিক এবং নিয়ন্ত্রক পর্যালোচনায় সহায়ক।'
                    : 'Traceable daily lookup and review history for pharmacy owners and quality audits.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ClipboardCheck className="w-4 h-4 text-[#22A88D] shrink-0 mt-0.5" />
                <span>
                  {isBn
                    ? 'ডিসপেন্সার, ফার্মাসিস্ট এবং মালিকের জন্য আলাদা অ্যাক্সেস ভূমিকা।'
                    : 'Role-based staff permissions separating confirmation authority from assistant lookups.'}
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-6 sm:p-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-800 uppercase tracking-wider">
              <Lock className="w-4 h-4" />
              <span>{isBn ? 'নিরাপত্তা ও ক্লিনিক্যাল সীমারেখা' : 'Security and Safety Boundaries'}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#243B35]">
              {isBn ? 'মানব-কেন্দ্রিক দায়িত্বশীল নকশা' : 'Decision support — never a substitute for clinical judgement'}
            </h3>
            <ul className="space-y-3 text-sm text-amber-950">
              <li className="flex items-start gap-2.5">
                <Stethoscope className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  {isBn
                    ? 'ওষুধসাথী রোগ নির্ণয় করে না, চিকিৎসা পরামর্শ দেয় না এবং উপসর্গ দেখে অ্যান্টিবায়োটিক সুপারিশ করে না।'
                    : 'Does not diagnose customers, prescribe medicines, or recommend antibiotics based on symptoms.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  {isBn
                    ? 'এলএলএম থেকে মনগড়া ডোজ তৈরি করা হয় না; ওষুধের তথ্য যাচাইকৃত ডাটাবেস থেকে প্রদর্শিত হয়।'
                    : 'No LLM-generated dosage advice; medicine records come from verified reference sources.'}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  {isBn
                    ? 'ওসিআর প্রেসক্রিপশন প্রমাণীকরণ করে না; চূড়ান্ত ডিসপেন্সিং সিদ্ধান্ত সর্বদা ফার্মাসিস্টের।'
                    : 'Supports safer workflows through transparent review records — does not claim to eliminate medication errors.'}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#DCEAE5] bg-[#F5F8F7] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#526D65]">
          <div className="flex items-center gap-3">
            <BrandLogo to="/" />
            <span className="hidden sm:inline">·</span>
            <span>{t(language, 'tagline')}</span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/login" className="hover:text-[#178F76]">
              {t(language, 'navLogin')}
            </Link>
            <Link to="/register" className="hover:text-[#178F76]">
              {isBn ? 'নিবন্ধন' : 'Register Pharmacy'}
            </Link>
            <Link to="/app/dashboard" className="font-semibold text-[#178F76]">
              {isBn ? 'স্টাফ অ্যাপ' : 'Open Staff App'}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
