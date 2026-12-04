import React from 'react';
import { AlertTriangle, Search, Edit3 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { t } from '../../utils/i18n';

interface TranscriptEditorProps {
  recognizedSpeech: string;
  editableTranscript: string;
  onChangeTranscript: (val: string) => void;
  onSearch: () => void;
}

export const TranscriptEditor: React.FC<TranscriptEditorProps> = ({
  recognizedSpeech,
  editableTranscript,
  onChangeTranscript,
  onSearch,
}) => {
  const { language } = useApp();
  const isBn = language === 'bn';

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-[#F5F8F7] border border-[#DCEAE5] p-4 space-y-1">
        <span className="text-[11px] uppercase tracking-wider font-semibold text-[#526D65]">
          {t(language, 'recognizedSpeech')}
        </span>
        <p className="text-base font-medium text-[#243B35]">
          {recognizedSpeech ? `"${recognizedSpeech}"` : '—'}
        </p>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="editable-transcript"
          className="flex items-center justify-between text-xs font-semibold text-[#243B35]"
        >
          <span className="inline-flex items-center gap-1.5">
            <Edit3 className="w-3.5 h-3.5 text-[#1F9D83]" />
            <span>{t(language, 'editableTranscript')}</span>
          </span>
          <span className="text-[11px] font-normal text-[#526D65]">
            {isBn ? 'অনুসন্ধানের আগে সম্পাদনা করুন' : 'Edit before matching'}
          </span>
        </label>
        <input
          id="editable-transcript"
          type="text"
          value={editableTranscript}
          onChange={(e) => onChangeTranscript(e.target.value)}
          placeholder={isBn ? 'যেমন: Napa 500' : 'e.g. Napa 500'}
          className="w-full px-4 py-3.5 rounded-xl border-2 border-[#34C6A8]/50 bg-white text-base sm:text-lg font-semibold text-[#243B35] focus:outline-none focus:border-[#20A58A]"
        />
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950 flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <span>
          {isBn
            ? 'শুধুমাত্র ভয়েস রিকগনিশনের ওপর নির্ভর করবেন না। ওষুধের নামের উচ্চারণ কাছাকাছি হতে পারে—অনুসন্ধানের আগে লেখাটি যাচাই করুন।'
            : 'Do not rely on voice recognition alone. Medicine names often sound similar—confirm or edit the text before searching.'}
        </span>
      </div>

      <button
        type="button"
        onClick={onSearch}
        disabled={!editableTranscript.trim()}
        className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#34C6A8] to-[#20A58A] hover:from-[#29B699] hover:to-[#199178] disabled:opacity-50 text-white font-semibold text-base flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
      >
        <Search className="w-5 h-5" />
        <span>{t(language, 'searchMedicineBtn')}</span>
      </button>
    </div>
  );
};
