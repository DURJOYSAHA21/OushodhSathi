import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { LanguageToggle } from '../components/common/LanguageToggle';
import { useApp } from '../context/AppContext';

export const ForgotPassword: React.FC = () => {
  const { language } = useApp();
  const isBn = language === 'bn';
  const [contact, setContact] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contact.trim()) setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F8F7] flex flex-col justify-between p-4 sm:p-6">
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <BrandLogo to="/" />
        <LanguageToggle />
      </div>

      <div className="max-w-md w-full mx-auto my-8 bg-white rounded-2xl border border-[#DCEAE5] shadow-sm p-6 sm:p-8 space-y-5">
        {sent ? (
          <div className="text-center space-y-4 py-4">
            <div className="w-12 h-12 rounded-full bg-[#DDF3EB] text-[#137D68] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-[#243B35]">
              {isBn ? 'রিসেট নির্দেশনা প্রস্তুত (নমুনা)' : 'Reset Instructions Preview'}
            </h1>
            <p className="text-sm text-[#526D65]">
              {isBn
                ? `${contact} ঠিকানায় একটি নমুনা পুনরুদ্ধার বার্তা দেখানো হয়েছে। এটি ফ্রন্টএন্ড প্রোটোটাইপ।`
                : `In a connected environment, a recovery code would be sent to ${contact}.`}
            </p>
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#137D68] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isBn ? 'লগইনে ফিরে যান' : 'Return to login'}</span>
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-xl bg-[#DDF3EB] text-[#137D68] flex items-center justify-center">
                <KeyRound className="w-5 h-5" />
              </div>
              <h1 className="text-2xl font-bold text-[#243B35]">
                {isBn ? 'পাসওয়ার্ড পুনরুদ্ধার' : 'Reset your password'}
              </h1>
              <p className="text-sm text-[#526D65]">
                {isBn
                  ? 'আপনার নিবন্ধিত ফোন নম্বর বা ইমেইল লিখুন।'
                  : 'Enter your registered email or phone number to request a reset link.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  {isBn ? 'ইমেইল বা ফোন নম্বর' : 'Email or phone number'}
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+880 17XX-XXXXXX or email"
                  className="w-full px-3 py-2.5 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#34C6A8] to-[#20A58A] hover:from-[#29B699] hover:to-[#199178] text-white font-semibold text-sm transition-all cursor-pointer"
              >
                {isBn ? 'পুনরুদ্ধার কোড পাঠান' : 'Send reset instructions'}
              </button>
            </form>

            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#178F76] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isBn ? 'লগইনে ফিরে যান' : 'Back to login'}</span>
            </Link>
          </>
        )}
      </div>

      <p className="text-center text-xs text-[#6B857D]">
        OushodhSathi · Bangla Voice-First Pharmacy Assistant
      </p>
    </div>
  );
};
