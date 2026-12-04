import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Save, LogOut, Shield, Mic, Globe, Building2, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LanguageToggle } from '../components/common/LanguageToggle';

export const Settings: React.FC = () => {
  const {
    language,
    pharmacy,
    setPharmacy,
    voiceDialect,
    setVoiceDialect,
    currentUser,
  } = useApp();
  const isBn = language === 'bn';

  const [retentionDays, setRetentionDays] = useState('90');
  const [anonymizeAudio, setAnonymizeAudio] = useState(true);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <form onSubmit={handleSave} className="max-w-4xl space-y-6">
      {savedBanner && (
        <div className="rounded-xl border border-[#B6E4D4] bg-[#DDF3EB] p-3.5 text-sm font-semibold text-[#137D68] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>
            {isBn
              ? 'সেটিংস সংরক্ষিত হয়েছে।'
              : 'Settings saved successfully.'}
          </span>
        </div>
      )}

      {/* Pharmacy Information */}
      <section className="bg-white rounded-2xl border border-[#DCEAE5] p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex items-center gap-2 border-b border-[#E8F1EE] pb-3">
          <Building2 className="w-4 h-4 text-[#137D68]" />
          <h2 className="font-semibold text-base text-[#243B35]">
            {isBn ? 'ফার্মেসির তথ্য' : 'Pharmacy information'}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-xs font-semibold mb-1">Pharmacy name</label>
            <input
              type="text"
              value={pharmacy.name}
              onChange={(e) => setPharmacy({ ...pharmacy, name: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Phone number</label>
            <input
              type="text"
              value={pharmacy.phone}
              onChange={(e) => setPharmacy({ ...pharmacy, phone: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold mb-1">Address</label>
            <input
              type="text"
              value={pharmacy.address}
              onChange={(e) => setPharmacy({ ...pharmacy, address: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7]"
            />
          </div>
        </div>
      </section>

      {/* Language & Voice Preference */}
      <section className="bg-white rounded-2xl border border-[#DCEAE5] p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex items-center gap-2 border-b border-[#E8F1EE] pb-3">
          <Globe className="w-4 h-4 text-[#137D68]" />
          <h2 className="font-semibold text-base text-[#243B35]">
            {isBn ? 'ভাষা ও ভয়েস পছন্দ' : 'Language & voice preferences'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#243B35]">
              {isBn ? 'ইন্টারফেস ভাষা' : 'Interface language'}
            </p>
            <p className="text-xs text-[#526D65]">
              {isBn ? 'ইংরেজি এবং বাংলার মধ্যে পরিবর্তন করুন' : 'Switch between English and Bangla'}
            </p>
          </div>
          <LanguageToggle />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E8F1EE]">
          <div className="flex items-center gap-2">
            <Mic className="w-4 h-4 text-[#137D68]" />
            <div>
              <p className="text-sm font-semibold text-[#243B35]">
                {isBn ? 'ভয়েস রিকগনিশন মোড' : 'Voice recognition preference'}
              </p>
              <p className="text-xs text-[#526D65]">
                {isBn ? 'বাংলা, ইংরেজি অথবা মিশ্র উচ্চারণ' : 'Default speech recognition language mode'}
              </p>
            </div>
          </div>
          <select
            value={voiceDialect}
            onChange={(e) =>
              setVoiceDialect(e.target.value as 'bangla' | 'english' | 'mixed')
            }
            className="px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm"
          >
            <option value="mixed">Mixed (Bangla + English)</option>
            <option value="bangla">Bangla</option>
            <option value="english">English</option>
          </select>
        </div>
      </section>

      {/* Staff Account, Privacy & Data Retention */}
      <section className="bg-white rounded-2xl border border-[#DCEAE5] p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex items-center gap-2 border-b border-[#E8F1EE] pb-3">
          <Shield className="w-4 h-4 text-[#137D68]" />
          <h2 className="font-semibold text-base text-[#243B35]">
            {isBn ? 'স্টাফ অ্যাকাউন্ট, গোপনীয়তা ও ডেটা সংরক্ষণ' : 'Staff account, privacy & data retention'}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div className="p-3.5 rounded-xl bg-[#F5F8F7] border border-[#E2EEEA]">
            <span className="text-xs text-[#526D65] block">Signed in staff</span>
            <span className="font-semibold text-[#243B35]">
              {currentUser.name} ({currentUser.role})
            </span>
            <span className="text-xs text-[#526D65] block mt-0.5">{currentUser.email}</span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#F5F8F7] border border-[#E2EEEA]">
            <label className="block text-xs font-semibold text-[#526D65] mb-1">
              Activity log retention
            </label>
            <select
              value={retentionDays}
              onChange={(e) => setRetentionDays(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-lg border border-[#CFE2DC] bg-white text-sm"
            >
              <option value="30">30 days</option>
              <option value="90">90 days</option>
              <option value="365">365 days</option>
            </select>
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-sm text-[#3C5850] cursor-pointer">
          <input
            type="checkbox"
            checked={anonymizeAudio}
            onChange={(e) => setAnonymizeAudio(e.target.checked)}
            className="accent-[#137D68] rounded"
          />
          <span>
            {isBn
              ? 'ট্রান্সক্রিপশন যাচাইয়ের পর অস্থায়ী ভয়েস অডিও সংরক্ষণ না করা'
              : 'Do not retain raw voice audio after transcript verification'}
          </span>
        </label>
      </section>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-sm font-semibold"
        >
          <LogOut className="w-4 h-4" />
          <span>{isBn ? 'লগআউট করুন' : 'Logout'}</span>
        </Link>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#137D68] hover:bg-[#0E6150] text-white text-sm font-semibold shadow-sm cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{isBn ? 'পরিবর্তন সংরক্ষণ করুন' : 'Save settings'}</span>
        </button>
      </div>
    </form>
  );
};
