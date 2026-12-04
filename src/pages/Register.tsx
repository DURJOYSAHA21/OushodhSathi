import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, CheckCircle2, Info, ArrowRight } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { LanguageToggle } from '../components/common/LanguageToggle';
import { useApp } from '../context/AppContext';

export const Register: React.FC = () => {
  const { language } = useApp();
  const isBn = language === 'bn';
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    pharmacyName: 'Mayer Doa Model Pharmacy',
    ownerName: 'Md. Karim Uddin',
    phone: '+880 1712-345678',
    email: 'karim@oushodhsathi.org',
    district: 'Bogura',
    upazila: 'Sherpur',
    address: 'Station Road, Sherpur Bazar',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F8F7] flex flex-col justify-between p-4 sm:p-6">
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <BrandLogo to="/" />
        <LanguageToggle />
      </div>

      <div className="max-w-xl w-full mx-auto my-8 bg-white rounded-2xl border border-[#DCEAE5] shadow-sm p-6 sm:p-8 space-y-6">
        {submitted ? (
          <div className="text-center space-y-4 py-6">
            <div className="w-14 h-14 rounded-full bg-[#DDF3EB] text-[#137D68] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-[#243B35]">
              {isBn ? 'নমুনা নিবন্ধন আবেদন গৃহীত হয়েছে' : 'Sample Registration Submitted'}
            </h1>
            <p className="text-sm text-[#526D65] max-w-md mx-auto">
              {isBn
                ? `${form.pharmacyName}-এর জন্য নিবন্ধন তথ্য প্রোটোটাইপে প্রদর্শিত হয়েছে। বাস্তব প্রয়োগে অ্যাকাউন্ট সক্রিয় করার আগে ফার্মেসি লাইসেন্স যাচাই করা হবে।`
                : `Sample workflow complete for ${form.pharmacyName}. In production, DGDA pharmacy licensing verification occurs before activating the account.`}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                to="/app/dashboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#137D68] text-white font-semibold text-sm"
              >
                <span>{isBn ? 'ড্যাশবোর্ডে প্রবেশ করুন' : 'Continue to Dashboard'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-4 py-2.5 rounded-xl border border-[#CFE2DC] text-sm font-medium cursor-pointer"
              >
                {isBn ? 'ফর্মে ফিরে যান' : 'Edit form'}
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DDF3EB] text-[#137D68] text-xs font-semibold">
                <Building2 className="w-3.5 h-3.5" />
                <span>{isBn ? 'নতুন ফার্মেসি নিবন্ধন (নমুনা)' : 'Pharmacy Registration (Sample Flow)'}</span>
              </div>
              <h1 className="text-2xl font-bold text-[#243B35]">
                {isBn ? 'আপনার ফার্মেসি নিবন্ধন করুন' : 'Register your pharmacy'}
              </h1>
              <p className="text-sm text-[#526D65]">
                {isBn
                  ? 'ওষুধসাথী স্টাফ ওয়ার্কস্পেস সেটআপের জন্য ফার্মেসির প্রাথমিক তথ্য দিন।'
                  : 'Create a pharmacy profile to enable staff lookups and verification logs.'}
              </p>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950 flex items-start gap-2">
              <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                {isBn
                  ? 'বাস্তব প্রয়োগে অ্যাকাউন্ট সক্রিয় করার আগে বৈধ ফার্মেসি লাইসেন্স যাচাই সম্পন্ন করা বাধ্যতামূলক।'
                  : 'Real-world verification of pharmacy licensing (DGDA drug license) is required before activating a live pharmacy account.'}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {isBn ? 'ফার্মেসির নাম' : 'Pharmacy name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.pharmacyName}
                    onChange={(e) => setForm({ ...form, pharmacyName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {isBn ? 'মালিকের নাম' : 'Owner name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.ownerName}
                    onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {isBn ? 'ফোন নম্বর' : 'Phone number'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {isBn ? 'ইমেইল' : 'Email'}
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {isBn ? 'জেলা' : 'District'}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.district}
                    onChange={(e) => setForm({ ...form, district: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {isBn ? 'উপজেলা' : 'Upazila'}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.upazila}
                    onChange={(e) => setForm({ ...form, upazila: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  {isBn ? 'ফার্মেসির ঠিকানা' : 'Pharmacy address'}
                </label>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  {isBn ? 'পাসওয়ার্ড' : 'Password'}
                </label>
                <input
                  type="password"
                  required
                  placeholder="Create a strong password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#34C6A8] to-[#20A58A] hover:from-[#29B699] hover:to-[#199178] text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
              >
                {isBn ? 'নিবন্ধন জমা দিন (নমুনা)' : 'Submit Sample Registration'}
              </button>
            </form>

            <div className="pt-3 border-t border-[#E8F1EE] text-center text-xs text-[#526D65]">
              {isBn ? 'ইতিমধ্যে অ্যাকাউন্ট আছে?' : 'Already registered?'}{' '}
              <Link to="/login" className="font-semibold text-[#178F76] hover:underline">
                {isBn ? 'লগইন করুন' : 'Sign in'}
              </Link>
            </div>
          </>
        )}
      </div>

      <p className="text-center text-xs text-[#6B857D]">
        OushodhSathi · Bangla Voice-First Pharmacy Assistant
      </p>
    </div>
  );
};
