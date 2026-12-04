import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Keyboard, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VoiceRecorder } from '../components/voice/VoiceRecorder';
import { TranscriptEditor } from '../components/voice/TranscriptEditor';
import { SafetyBanner } from '../components/common/SafetyBanner';

const VOICE_PRESETS = [
  { label: 'Napa পাঁচশো', recognized: 'Napa পাঁচশো', normalized: 'Napa 500' },
  { label: 'Seclo বিশ', recognized: 'Seclo বিশ', normalized: 'Seclo 20' },
  { label: 'Azithro পাঁচশো', recognized: 'Azithro পাঁচশো', normalized: 'Azithro 500' },
  { label: 'Moxacil ২৫০', recognized: 'Moxacil ২৫০', normalized: 'Moxacil 250' },
];

export const VoiceAssistant: React.FC = () => {
  const {
    language,
    voiceDialect,
    setVoiceDialect,
    setLastTranscript,
    recordActivity,
    currentUser,
  } = useApp();
  const isBn = language === 'bn';
  const navigate = useNavigate();

  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [recognizedSpeech, setRecognizedSpeech] = useState('Napa পাঁচশো');
  const [editableTranscript, setEditableTranscript] = useState('Napa 500');
  const [manualFallback, setManualFallback] = useState('');

  useEffect(() => {
    if (!isRecording) return;
    const timer = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRecording]);

  const handleToggleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      // Simulate Bangla/mixed STT output if empty
      if (!editableTranscript.trim()) {
        setRecognizedSpeech('Napa পাঁচশো');
        setEditableTranscript('Napa 500');
      }
    } else {
      setSeconds(0);
      setIsRecording(true);
    }
  };

  const handleReset = () => {
    setIsRecording(false);
    setSeconds(0);
    setRecognizedSpeech('');
    setEditableTranscript('');
  };

  const handlePreset = (preset: (typeof VOICE_PRESETS)[number]) => {
    setIsRecording(false);
    setSeconds(2);
    setRecognizedSpeech(preset.recognized);
    setEditableTranscript(preset.normalized);
  };

  const handleSearch = () => {
    const query = editableTranscript.trim();
    if (!query) return;
    setLastTranscript(query);
    recordActivity({
      query: recognizedSpeech ? `${query} (${recognizedSpeech})` : query,
      method: 'Voice',
      matchedBrand: 'Candidate review opened',
      status: 'Reviewed',
      staffName: currentUser.name,
      staffRole: currentUser.role,
    });
    navigate(`/app/medicines/search?q=${encodeURIComponent(query)}&source=voice`);
  };

  const handleManualFallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualFallback.trim()) return;
    navigate(`/app/medicines/search?q=${encodeURIComponent(manualFallback.trim())}&source=text`);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header badge */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#243B35]">
            {isBn ? 'ওষুধসাথী ভয়েস অ্যাসিস্ট্যান্ট' : 'OushodhSathi Voice Assistant'}
          </h2>
          <p className="text-xs text-[#526D65]">
            {isBn
              ? 'সহজ বাংলা-প্রথম ইন্টারফেস — যেকোনো স্তরের ডিজিটাল দক্ষতার কর্মীদের জন্য।'
              : 'Illustrative static interface — tap mic or choose a sample Bangla/English utterance.'}
          </p>
        </div>

        {/* Speech Language Selector */}
        <div
          className="inline-flex rounded-xl border border-[#CFE2DC] bg-white p-1 text-xs font-medium"
          role="group"
          aria-label="Voice recognition language mode"
        >
          {(
            [
              { id: 'bangla', label: isBn ? 'বাংলা' : 'Bangla' },
              { id: 'english', label: isBn ? 'ইংরেজি' : 'English' },
              { id: 'mixed', label: isBn ? 'মিশ্র' : 'Mixed speech' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setVoiceDialect(opt.id)}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                voiceDialect === opt.id
                  ? 'bg-[#137D68] text-white'
                  : 'text-[#526D65] hover:bg-[#F5F8F7]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Voice Card */}
      <div className="bg-white rounded-3xl border border-[#CFE2DC] shadow-sm p-6 sm:p-8 space-y-6">
        <VoiceRecorder
          isRecording={isRecording}
          seconds={seconds}
          onToggleRecord={handleToggleRecord}
          onReset={handleReset}
        />

        {/* Sample Voice Simulation Pills */}
        <div className="border-t border-b border-[#E8F1EE] py-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#526D65]">
            <Sparkles className="w-3.5 h-3.5 text-[#137D68]" />
            <span>
              {isBn
                ? 'নমুনা ভয়েস কমান্ড (ক্লিক করে পরীক্ষা করুন):'
                : 'Quick voice utterance presets (tap to test speech):'}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {VOICE_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => handlePreset(preset)}
                className="px-3 py-1.5 rounded-full bg-[#F5F8F7] hover:bg-[#DDF3EB] border border-[#DCEAE5] text-xs font-medium text-[#243B35] transition-colors cursor-pointer"
              >
                “{preset.label}”
              </button>
            ))}
          </div>
        </div>

        {/* Editable Transcript */}
        <TranscriptEditor
          recognizedSpeech={recognizedSpeech}
          editableTranscript={editableTranscript}
          onChangeTranscript={setEditableTranscript}
          onSearch={handleSearch}
        />
      </div>

      {/* Manual Keyboard Fallback */}
      <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#243B35]">
          <Keyboard className="w-4 h-4 text-[#137D68]" />
          <span>
            {isBn ? 'ম্যানুয়াল কীবোর্ড বিকল্প (শব্দময় পরিবেশের জন্য)' : 'Manual keyboard fallback (for noisy environments)'}
          </span>
        </div>
        <form onSubmit={handleManualFallbackSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={manualFallback}
            onChange={(e) => setManualFallback(e.target.value)}
            placeholder={
              isBn
                ? 'ওষুধের ব্র্যান্ড বা জেনেরিক নাম টাইপ করুন (যেমন: Seclo 20)...'
                : 'Type medicine brand or generic name (e.g., Seclo 20)...'
            }
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl border border-[#137D68] text-[#137D68] hover:bg-[#DDF3EB] font-semibold text-sm transition-colors cursor-pointer"
          >
            {isBn ? 'কীবোর্ড দিয়ে খুঁজুন' : 'Search by text'}
          </button>
        </form>
      </div>

      <SafetyBanner />
    </div>
  );
};
