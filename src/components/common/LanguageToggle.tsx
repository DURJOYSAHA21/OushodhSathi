import React from 'react';
import { Languages } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const LanguageToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { language, setLanguage } = useApp();

  return (
    <div
      className={`inline-flex items-center rounded-lg border border-[#CFE2DC] bg-white p-0.5 text-xs font-medium ${className}`}
      role="group"
      aria-label="Language selector"
    >
      <span className="pl-2 pr-1 text-[#526D65] hidden sm:inline">
        <Languages className="w-3.5 h-3.5" />
      </span>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
          language === 'en'
            ? 'bg-[#137D68] text-white'
            : 'text-[#243B35] hover:bg-[#DDF3EB]/60'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('bn')}
        className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
          language === 'bn'
            ? 'bg-[#137D68] text-white'
            : 'text-[#243B35] hover:bg-[#DDF3EB]/60'
        }`}
      >
        বাংলা
      </button>
    </div>
  );
};
