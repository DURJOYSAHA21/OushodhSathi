import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { LanguageToggle } from '../components/common/LanguageToggle';
import { useApp } from '../context/AppContext';
import type { UserRole } from '../types';

export const Login: React.FC = () => {
  const { language, setCurrentUserRole } = useApp();
  const isBn = language === 'bn';
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('rahim@oushodhsathi.org');
  const [password, setPassword] = useState('••••••••••••');
  const [rememberMe, setRememberMe] = useState(true);
  const [selectedRole, setSelectedRole] = useState<UserRole>('pharmacist');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUserRole(selectedRole);
    navigate('/app/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F5F8F7] flex flex-col justify-between p-4 sm:p-6">
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <BrandLogo to="/" />
        <LanguageToggle />
      </div>

      <div className="max-w-md w-full mx-auto my-8 bg-white rounded-2xl border border-[#DCEAE5] shadow-sm p-6 sm:p-8 space-y-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DDF3EB] text-[#137D68] text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{isBn ? 'ফার্মেসি স্টাফ লগইন পোর্টাল' : 'Pharmacy Staff Login Portal'}</span>
          </div>
          <h1 className="text-2xl font-bold text-[#243B35]">
            {isBn ? 'ওষুধসাথীতে লগইন করুন' : 'Sign in to OushodhSathi'}
          </h1>
          <p className="text-sm text-[#526D65]">
            {isBn
              ? 'বাংলা ভয়েস অ্যাসিস্ট্যান্ট এবং যাচাইকরণ কর্মপ্রবাহ ব্যবহার করতে প্রবেশ করুন।'
              : 'Access the Bangla voice assistant, medicine lookup, and dispensing checks.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#243B35] mb-1.5">
              {isBn ? 'ইমেইল অথবা ফোন নম্বর' : 'Email or phone number'}
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#526D65] absolute left-3 top-3" />
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="+880 17XX-XXXXXX or email"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-[#243B35]">
                {isBn ? 'পাসওয়ার্ড' : 'Password'}
              </label>
              <Link
                to="/forgot-password"
                className="text-xs font-medium text-[#137D68] hover:underline"
              >
                {isBn ? 'পাসওয়ার্ড ভুলে গেছেন?' : 'Forgot password?'}
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#526D65] absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#243B35] mb-1.5">
              {isBn ? 'ব্যবহারকারীর ভূমিকা' : 'Staff role'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'pharmacist', label: isBn ? 'ফার্মাসিস্ট' : 'Pharmacist' },
                  { id: 'assistant', label: isBn ? 'সহকারী' : 'Assistant' },
                  { id: 'owner', label: isBn ? 'মালিক' : 'Owner' },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedRole(r.id)}
                  className={`py-2 px-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    selectedRole === r.id
                      ? 'bg-[#E6F7F1] border-[#2BB89C] text-[#158A72] font-semibold'
                      : 'bg-white border-[#DCEAE5] text-[#526D65] hover:bg-[#F5F8F7]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-[#526D65] cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded border-[#CFE2DC] accent-[#20A58A]"
            />
            <span>{isBn ? 'আমাকে মনে রাখুন' : 'Remember me on this counter device'}</span>
          </label>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#34C6A8] to-[#20A58A] hover:from-[#29B699] hover:to-[#199178] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <span>{isBn ? 'লগইন করুন' : 'Login to Pharmacy Dashboard'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-[#E8F1EE] text-center text-xs text-[#526D65]">
          {isBn ? 'নতুন ফার্মেসি অ্যাকাউন্ট খুলতে চান?' : 'New pharmacy?'}{' '}
          <Link to="/register" className="font-semibold text-[#178F76] hover:underline">
            {isBn ? 'ফার্মেসি নিবন্ধন করুন' : 'Register your pharmacy'}
          </Link>
        </div>
      </div>

      <p className="text-center text-xs text-[#6B857D]">
        OushodhSathi · Bangla Voice-First Pharmacy Assistant
      </p>
    </div>
  );
};
