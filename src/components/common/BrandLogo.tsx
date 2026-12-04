import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

interface BrandLogoProps {
  to?: string;
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ to = '/', compact = false }) => {
  const { language } = useApp();

  return (
    <Link to={to} className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div className="w-9 h-9 rounded-xl shadow-xs group-hover:scale-[1.03] transition-transform shrink-0 overflow-hidden">
        <img src="/logo.svg" alt="OushodhSathi logo" className="w-9 h-9" />
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-[#243B35] text-base tracking-tight">
              {language === 'bn' ? 'ওষুধসাথী' : 'OushodhSathi'}
            </span>
            <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded-md bg-[#E6F7F1] text-[#179178]">
              {language === 'bn' ? 'OushodhSathi' : 'ওষুধসাথী'}
            </span>
          </div>
          <p className="text-[11px] text-[#5B776F] hidden sm:block">
            {language === 'bn' ? 'নিরাপদ ফার্মেসি সহকারী' : 'Safer Pharmacy Assistant'}
          </p>
        </div>
      )}
    </Link>
  );
};
