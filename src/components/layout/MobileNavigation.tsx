import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Mic, Search, FileScan, History } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const MobileNavigation: React.FC = () => {
  const { language } = useApp();

  const items = [
    {
      to: '/app/dashboard',
      label: language === 'bn' ? 'হোম' : 'Home',
      icon: LayoutDashboard,
    },
    {
      to: '/app/medicines/search',
      label: language === 'bn' ? 'খুঁজুন' : 'Search',
      icon: Search,
    },
    {
      to: '/app/assistant',
      label: language === 'bn' ? 'ভয়েস' : 'Voice',
      icon: Mic,
      center: true,
    },
    {
      to: '/app/prescription/scan',
      label: language === 'bn' ? 'স্ক্যান' : 'Scan',
      icon: FileScan,
    },
    {
      to: '/app/history',
      label: language === 'bn' ? 'ইতিহাস' : 'History',
      icon: History,
    },
  ];

  return (
    <nav
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-[#DCEAE5] px-2 py-1.5 flex items-center justify-around shadow-lg"
      aria-label="Mobile Bottom Navigation"
    >
      {items.map((item) => {
        const Icon = item.icon;
        if (item.center) {
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className="flex flex-col items-center -mt-5"
            >
              <span className="w-12 h-12 rounded-full bg-gradient-to-r from-[#34C6A8] to-[#20A58A] text-white flex items-center justify-center shadow-md ring-4 ring-white">
                <Icon className="w-5 h-5" />
              </span>
              <span className="text-[11px] font-semibold text-[#178F76] mt-0.5">
                {item.label}
              </span>
            </NavLink>
          );
        }
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[11px] font-medium ${
                isActive ? 'text-[#178F76]' : 'text-[#526D65]'
              }`
            }
          >
            <Icon className="w-4 h-4" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};
