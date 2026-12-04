import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AppHeader } from './AppHeader';
import { MobileNavigation } from './MobileNavigation';
import { useApp } from '../../context/AppContext';

export const AppLayout: React.FC = () => {
  const { pathname } = useLocation();
  const { language, currentUser } = useApp();

  const getPageTitle = () => {
    if (pathname.includes('/dashboard'))
      return language === 'bn' ? 'ফার্মেসি ড্যাশবোর্ড' : 'Pharmacy Dashboard';
    if (pathname.includes('/assistant'))
      return language === 'bn' ? 'বাংলা ভয়েস অ্যাসিস্ট্যান্ট' : 'Bangla Voice Assistant';
    if (pathname.includes('/medicines/search') || pathname === '/app/medicines')
      return language === 'bn' ? 'ওষুধ অনুসন্ধান ফলাফল' : 'Medicine Search Results';
    if (pathname.includes('/medicines/'))
      return language === 'bn' ? 'ওষুধের বিস্তারিত তথ্য' : 'Medicine Details';
    if (pathname.includes('/prescription/scan'))
      return language === 'bn' ? 'প্রেসক্রিপশন আপলোড ও ওসিআর' : 'Prescription Upload & OCR';
    if (pathname.includes('/verify'))
      return language === 'bn' ? 'প্রেসক্রিপশন যাচাইকরণ' : 'Prescription Verification';
    if (pathname.includes('/dispense'))
      return language === 'bn' ? 'ডিসপেন্সিং নিরাপত্তা যাচাই' : 'Dispensing Safety Check';
    if (pathname.includes('/history'))
      return language === 'bn' ? 'ওষুধ কার্যকলাপ ইতিহাস' : 'Medicine Activity History';
    if (pathname.includes('/admin/staff'))
      return language === 'bn' ? 'ফার্মেসি ও স্টাফ ব্যবস্থাপনা' : 'Pharmacy & Staff Management';
    if (pathname.includes('/catalogue'))
      return language === 'bn' ? 'যাচাইকৃত ওষুধ ক্যাটালগ' : 'Medicine Catalogue';
    if (pathname.includes('/settings'))
      return language === 'bn' ? 'সেটিংস' : 'Settings';
    return 'OushodhSathi';
  };

  return (
    <div className="min-h-screen flex flex-col text-[#243B35]">
      <AppHeader />
      <main className="flex-1 px-4 sm:px-6 pt-5 pb-24 lg:pb-10 max-w-7xl w-full mx-auto space-y-5">
        {/* Subtle Page Context Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-5 rounded-full bg-gradient-to-b from-[#35C9AB] to-[#1F9D83]" />
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-[#243B35]">
              {getPageTitle()}
            </h1>
          </div>
          <span className="text-xs text-[#5B776F]">
            {currentUser.name} · <span className="capitalize font-medium">{currentUser.role}</span>
          </span>
        </div>

        <Outlet />
      </main>
      <MobileNavigation />
    </div>
  );
};
