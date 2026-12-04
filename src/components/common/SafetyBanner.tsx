import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { t } from '../../utils/i18n';

export const SafetyBanner: React.FC<{ variant?: 'compact' | 'full' }> = ({
  variant = 'compact',
}) => {
  const { language } = useApp();

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
      <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
      <div className="space-y-0.5">
        <p className="font-medium leading-snug">{t(language, 'safetyBoundaryNotice')}</p>
        {variant === 'full' && (
          <p className="text-xs text-amber-800">{t(language, 'illustrativeBanner')}</p>
        )}
      </div>
    </div>
  );
};
