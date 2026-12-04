import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, AlertTriangle, ArrowRight, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PrescriptionUploader } from '../components/prescription/PrescriptionUploader';
import { ExtractedFields } from '../components/prescription/ExtractedFields';
import { SafetyBanner } from '../components/common/SafetyBanner';

export const PrescriptionScan: React.FC = () => {
  const { language, prescriptions, recordActivity, currentUser } = useApp();
  const isBn = language === 'bn';
  const navigate = useNavigate();

  const [selectedRxId, setSelectedRxId] = useState<'rx-101' | 'rx-102'>('rx-101');
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [customLabel, setCustomLabel] = useState<string | null>(null);
  const [ocrStatus, setOcrStatus] = useState<'idle' | 'processing' | 'done'>('done');

  const activeRx =
    prescriptions.find((p) => p.id === selectedRxId) ?? prescriptions[0];

  const handleExtract = () => {
    setOcrStatus('processing');
    window.setTimeout(() => {
      setOcrStatus('done');
      recordActivity({
        query: `${activeRx.referenceCode} (OCR Scan)`,
        method: 'Scan',
        matchedBrand: activeRx.extractedItems[0]?.medicineText ?? 'Rx Extract',
        status: 'Needs review',
        staffName: currentUser.name,
        staffRole: currentUser.role,
        prescriptionId: activeRx.id,
        notes: 'OCR completed with uncertain fields flagged for human inspection.',
      });
    }, 600);
  };

  return (
    <div className="space-y-6">
      {/* Important OCR Warning */}
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-sm text-amber-950">
        <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">
            {isBn
              ? 'ওসিআর টেক্সট উত্তোলন মানেই প্রেসক্রিপশনের সত্যতা প্রমাণ নয়'
              : 'Important: OCR extraction is not prescription authentication'}
          </p>
          <p className="text-xs sm:text-sm text-amber-900 mt-0.5">
            {isBn
              ? 'কর্মীদের অবশ্যই মূল প্রেসক্রিপশন ডকুমেন্ট দেখতে হবে এবং অস্পষ্ট ক্ষেত্রগুলো নিজেরা নিশ্চিত করতে হবে।'
              : 'Staff must inspect the original physical/digital prescription document and confirm all uncertain fields.'}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: Upload & Preview */}
        <div className="lg:col-span-6 space-y-4">
          <PrescriptionUploader
            previewTitle={customLabel ?? activeRx.documentLabel}
            uploadedImageUrl={uploadedImageUrl}
            onSelectFile={(url, name) => {
              setUploadedImageUrl(url);
              setCustomLabel(name);
              setOcrStatus('idle');
            }}
            onSelectSample={(sampleKey) => {
              setUploadedImageUrl(null);
              setCustomLabel(null);
              setSelectedRxId(sampleKey);
              setOcrStatus('done');
            }}
          />

          <button
            type="button"
            onClick={handleExtract}
            disabled={ocrStatus === 'processing'}
            className="w-full py-3.5 px-5 rounded-xl bg-[#137D68] hover:bg-[#0E6150] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            {ocrStatus === 'processing' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{isBn ? 'ওসিআর প্রক্রিয়াকরণ চলছে...' : 'Extracting text (OCR)...'}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>{isBn ? 'টেক্সট উত্তোলন করুন (ওসিআর)' : 'Extract text'}</span>
              </>
            )}
          </button>
        </div>

        {/* Right: OCR Status & Extracted Medicine List */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8F1EE] pb-3">
            <div>
              <h3 className="font-semibold text-base text-[#243B35]">
                {isBn ? 'উদ্ধৃত ওষুধের তালিকা' : 'Extracted medicine entries'}
              </h3>
              <p className="text-xs text-[#526D65]">
                {isBn
                  ? 'উদাহরণ ওসিআর আউটপুট, প্রকৃত প্রেসক্রিপশন নয়।'
                  : 'Example OCR output, not a real prescription.'}
              </p>
            </div>
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                ocrStatus === 'done'
                  ? 'bg-[#DDF3EB] text-[#137D68]'
                  : ocrStatus === 'processing'
                  ? 'bg-amber-100 text-amber-900'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {ocrStatus === 'done'
                ? 'OCR Ready for Review'
                : ocrStatus === 'processing'
                ? 'Processing...'
                : 'Ready to Extract'}
            </span>
          </div>

          <ExtractedFields items={activeRx.extractedItems} />

          <div className="pt-2 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate(`/app/prescription/${activeRx.id}/verify`)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#137D68] hover:bg-[#0E6150] text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
            >
              <span>
                {isBn
                  ? 'প্রেসক্রিপশন যাচাইয়ে এগিয়ে যান'
                  : 'Proceed to Prescription Verification'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <SafetyBanner />
    </div>
  );
};
