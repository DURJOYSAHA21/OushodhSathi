import React from 'react';
import { Mic, Square, RotateCcw } from 'lucide-react';
import { Waveform } from './Waveform';
import { useApp } from '../../context/AppContext';
import { t } from '../../utils/i18n';

interface VoiceRecorderProps {
  isRecording: boolean;
  seconds: number;
  onToggleRecord: () => void;
  onReset: () => void;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({
  isRecording,
  seconds,
  onToggleRecord,
  onReset,
}) => {
  const { language } = useApp();
  const isBn = language === 'bn';

  const formattedTime = `00:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="flex flex-col items-center text-center space-y-5 py-2">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F7F1] text-[#178F76] text-xs font-semibold">
        <span
          className={`w-2 h-2 rounded-full ${
            isRecording ? 'bg-red-500 animate-pulse' : 'bg-[#2BB89C]'
          }`}
        />
        <span>
          {isRecording
            ? isBn
              ? `শুনছি... ${formattedTime}`
              : `Listening... ${formattedTime}`
            : `${t(language, 'voiceReady')} · ${formattedTime}`}
        </span>
      </div>

      <div className="space-y-1">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#243B35]">
          {t(language, 'voicePromptBn')}
        </h2>
        <p className="text-sm text-[#526D65]">{t(language, 'voiceHint')}</p>
      </div>

      {/* Large Tap Microphone Button with Lighter Mint Gradient */}
      <div className="relative flex items-center justify-center py-3">
        {isRecording && (
          <span className="absolute w-32 h-32 rounded-full bg-[#34C6A8]/30 animate-pulse-ring" />
        )}
        <button
          type="button"
          onClick={onToggleRecord}
          aria-label={isRecording ? 'Stop recording' : 'Start voice recording'}
          className={`relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center shadow-lg transition-all cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#DDF3EB] ${
            isRecording
              ? 'bg-red-500 hover:bg-red-600 text-white scale-105'
              : 'bg-gradient-to-br from-[#35C9AB] to-[#1FA489] hover:from-[#2AB89B] hover:to-[#189179] text-white'
          }`}
        >
          {isRecording ? <Square className="w-9 h-9" /> : <Mic className="w-10 h-10" />}
        </button>
      </div>

      <Waveform active={isRecording} />

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleRecord}
          className="px-4 py-2 rounded-xl bg-[#E6F7F1] hover:bg-[#D4F1E7] text-[#178F76] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
        >
          {isRecording
            ? isBn
              ? 'রেকর্ডিং থামান'
              : 'Stop recording'
            : isBn
            ? 'মাইক্রোফোন চালু করুন'
            : 'Tap to speak'}
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#CFE2DC] bg-white hover:bg-[#F5F8F7] text-xs sm:text-sm font-medium text-[#526D65] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t(language, 'clearRetry')}</span>
        </button>
      </div>
    </div>
  );
};
