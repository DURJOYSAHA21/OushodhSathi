import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Mic,
  Search,
  FileScan,
  History,
  BookOpen,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  UserCircle2,
  Building2,
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { LanguageToggle } from '../common/LanguageToggle';
import { useApp } from '../../context/AppContext';
import type { UserRole } from '../../types';
import { t } from '../../utils/i18n';

export const AppHeader: React.FC = () => {
  const { language, currentUser, setCurrentUserRole, pharmacy } = useApp();
  const isBn = language === 'bn';
  const [quickQuery, setQuickQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { to: '/app/dashboard', label: t(language, 'sidebarOverview'), icon: LayoutDashboard },
    { to: '/app/assistant', label: t(language, 'sidebarVoice'), icon: Mic, isAi: true },
    { to: '/app/medicines/search', label: t(language, 'sidebarSearch'), icon: Search },
    { to: '/app/prescription/scan', label: t(language, 'sidebarScan'), icon: FileScan },
    { to: '/app/history', label: t(language, 'sidebarHistory'), icon: History },
    { to: '/app/catalogue', label: t(language, 'sidebarCatalogue'), icon: BookOpen },
    { to: '/app/admin/staff', label: t(language, 'sidebarStaff'), icon: Users },
    { to: '/app/settings', label: t(language, 'sidebarSettings'), icon: Settings },
  ];

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickQuery.trim()) return;
    navigate(`/app/medicines/search?q=${encodeURIComponent(quickQuery.trim())}`);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/92 backdrop-blur-md border-b border-[#DCEAE5] shadow-[0_2px_12px_-6px_rgba(36,59,53,0.08)]">
      {/* Top Utility Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <BrandLogo to="/app/dashboard" />
          <div className="hidden xl:flex items-center gap-1.5 pl-3 ml-1 border-l border-[#E2EEEA] text-xs text-[#526D65]">
            <Building2 className="w-3.5 h-3.5 text-[#22A88D]" />
            <span className="truncate max-w-[190px] font-medium">
              {isBn ? pharmacy.nameBn : pharmacy.name}
            </span>
          </div>
        </div>

        {/* Quick Search Bar */}
        <form
          onSubmit={handleQuickSearch}
          className="hidden md:flex items-center flex-1 max-w-sm lg:max-w-md mx-2 relative"
        >
          <Search className="w-4 h-4 text-[#5B776F] absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={quickQuery}
            onChange={(e) => setQuickQuery(e.target.value)}
            placeholder={t(language, 'searchPlaceholder')}
            className="w-full pl-9 pr-10 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F9F8] text-sm text-[#243B35] placeholder:text-[#6B857D] focus:outline-none focus:border-[#24B497] focus:bg-white transition-colors"
          />
          <Link
            to="/app/assistant"
            title={t(language, 'sidebarVoice')}
            className="absolute right-2 p-1 rounded-lg text-[#1F9D83] hover:bg-[#E6F7F1] transition-colors"
          >
            <Mic className="w-4 h-4" />
          </Link>
        </form>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Staff Role Switcher */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#F5F9F8] border border-[#DCEAE5] text-xs">
            <UserCircle2 className="w-3.5 h-3.5 text-[#22A88D]" />
            <select
              aria-label="Staff Role Switcher"
              value={currentUser.role}
              onChange={(e) => setCurrentUserRole(e.target.value as UserRole)}
              className="bg-transparent font-medium text-[#243B35] focus:outline-none cursor-pointer"
            >
              <option value="pharmacist">Pharmacist</option>
              <option value="assistant">Assistant</option>
              <option value="owner">Owner / Admin</option>
            </select>
          </div>

          <LanguageToggle />

          {/* Lighter Soft-Mint Speak Medicine Button */}
          <Link
            to="/app/assistant"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#34C6A8] to-[#20A58A] hover:from-[#2AB89B] hover:to-[#1B937A] text-white text-xs sm:text-sm font-semibold shadow-xs transition-all"
          >
            <span className="w-5 h-5 rounded-full bg-white/25 flex items-center justify-center">
              <Mic className="w-3.5 h-3.5" />
            </span>
            <span className="hidden sm:inline">{t(language, 'voiceShortcut')}</span>
            <span className="sm:hidden">{isBn ? 'ভয়েস' : 'Speak'}</span>
          </Link>

          {/* Mobile/Tablet Menubar Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-xl border border-[#DCEAE5] bg-white hover:bg-[#F5F8F7] text-[#243B35] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Horizontal Menubar */}
      <div className="hidden lg:block border-t border-[#EDF4F1] bg-[#FAFDFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-2">
          <nav className="flex items-center gap-1 overflow-x-auto" aria-label="Main Menubar">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-[#E6F7F1] text-[#158A72] font-semibold ring-1 ring-[#BDE8D9]'
                        : 'text-[#47635B] hover:bg-[#EEF7F4] hover:text-[#243B35]'
                    }`
                  }
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                  {item.isAi && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#DDF3EB] text-[#158A72] font-bold">
                      AI
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#5B776F] hover:bg-red-50 hover:text-red-700 transition-colors shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t(language, 'logout')}</span>
          </Link>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Menubar */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E8F1EE] bg-white px-4 py-4 space-y-3 shadow-lg">
          <form onSubmit={handleQuickSearch} className="relative md:hidden">
            <Search className="w-4 h-4 text-[#5B776F] absolute left-3 top-3" />
            <input
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder={t(language, 'searchPlaceholder')}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm"
            />
          </form>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-[#E6F7F1] text-[#158A72] font-semibold border border-[#BDE8D9]'
                        : 'bg-[#F5F8F7] text-[#243B35] hover:bg-[#E6F7F1]/50'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </NavLink>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#E8F1EE] text-xs">
            <div className="flex items-center gap-2 text-[#526D65]">
              <UserCircle2 className="w-4 h-4 text-[#22A88D]" />
              <select
                value={currentUser.role}
                onChange={(e) => setCurrentUserRole(e.target.value as UserRole)}
                className="bg-[#F5F8F7] border border-[#DCEAE5] rounded-lg px-2 py-1 font-medium text-[#243B35]"
              >
                <option value="pharmacist">Pharmacist</option>
                <option value="assistant">Assistant</option>
                <option value="owner">Owner / Admin</option>
              </select>
            </div>

            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-red-700 bg-red-50 font-semibold"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t(language, 'logout')}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
