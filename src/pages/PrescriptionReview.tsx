import React from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, FileCheck2, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ExtractedFields } from '../components/prescription/ExtractedFields';
import { VerificationStatus } from '../components/prescription/VerificationStatus';
import { SafetyBanner } from '../components/common/SafetyBanner';

export const PrescriptionReview: React.FC = () => {
  const { prescriptionId } = useParams();
  const [searchParams] = useSearchParams();
  const { language, prescriptions, medicines, updatePrescriptionItem } = useApp();
  const isBn = language === 'bn';
  const navigate = useNavigate();

  const rx =
    prescriptions.find((p) => p.id === prescriptionId) ?? prescriptions[0];

  const paramMedId = searchParams.get('medicineId');
  const selectedMed =
    medicines.find((m) => m.id === (paramMedId ?? rx.extractedItems[0]?.matchedMedicineId)) ??
    medicines[0];

  const hasUncertainFields = rx.extractedItems.some(
    (item) => (item.frequencyUncertain || item.durationUncertain) && !item.humanVerified
  );
  const strengthMatched = rx.extractedItems.some(
    (item) =>
      item.strength.toLowerCase() === selectedMed.strength.toLowerCase() ||
      item.matchedMedicineId === selectedMed.id
  );

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div className="space-y-1">
          <Link
            to="/app/prescription/scan"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#137D68] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isBn ? 'স্ক্যান পেজে ফিরে যান' : 'Back to prescription scan'}</span>
          </Link>
          <h2 className="text-xl sm:text-2xl font-bold text-[#243B35]">
            {isBn ? 'প্রেসক্রিপশন যাচাইকরণ' : 'Prescription verification'} ·{' '}
            <span className="font-mono text-base text-[#137D68]">{rx.referenceCode}</span>
          </h2>
          <p className="text-xs text-[#526D65]">
            {isBn
              ? 'উদ্ধৃত প্রেসক্রিপশন তথ্য নির্বাচিত ওষুধের রেকর্ড এবং নিয়ন্ত্রক নিয়মের সাথে তুলনা করা হচ্ছে।'
              : 'Comparing extracted prescription details against verified medicine records and dispensing rules.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate(`/app/dispense/case-${selectedMed.id}?rx=${rx.id}`)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#137D68] hover:bg-[#0E6150] text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
        >
          <span>{isBn ? 'ডিসপেন্সিং নিরাপত্তা যাচাইয়ে যান' : 'Continue to Dispensing Check'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: Extracted Fields & Human Confirmation */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-4 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#E8F1EE] pb-3">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-[#137D68]" />
                <h3 className="font-semibold text-base text-[#243B35]">
                  {isBn
                    ? 'ওসিআর অনিশ্চয়তা ও মানব যাচাইকরণ'
                    : 'OCR uncertainty indicators & human verification'}
                </h3>
              </div>
              <span className="text-xs text-[#526D65]">
                {isBn ? 'মূল ডকুমেন্ট দেখে সম্পাদনা করুন' : 'Inspect & edit values'}
              </span>
            </div>

            <ExtractedFields
              items={rx.extractedItems}
              editable
              onUpdateItem={(itemId, patch) => updatePrescriptionItem(rx.id, itemId, patch)}
            />
          </div>

          {/* Required Prescription Info Checklist */}
          <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-3 shadow-xs">
            <h3 className="font-semibold text-base text-[#243B35]">
              {isBn ? 'প্রয়োজনীয় প্রেসক্রিপশন তথ্যের চেকলিস্ট' : 'Required prescription information'}
            </h3>
            <ul className="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#3C5850]">
              <li className="p-3 rounded-xl bg-[#F5F8F7] border border-[#DCEAE5]">
                ✓ {isBn ? 'নিবন্ধিত চিকিৎসকের নাম ও স্বাক্ষর' : 'Prescriber name & registration check'}
              </li>
              <li className="p-3 rounded-xl bg-[#F5F8F7] border border-[#DCEAE5]">
                ✓ {isBn ? 'প্রেসক্রিপশনের তারিখ (মেয়াদ যাচাই)' : 'Issue date within valid dispensing window'}
              </li>
              <li className="p-3 rounded-xl bg-[#F5F8F7] border border-[#DCEAE5]">
                ✓ {isBn ? 'ওষুধের নাম ও স্ট্রেংথ স্পষ্টতা' : 'Clear medicine name & strength match'}
              </li>
              <li className="p-3 rounded-xl bg-[#F5F8F7] border border-[#DCEAE5]">
                ✓ {isBn ? 'প্রস্তুতকারক ও ফর্মুলেশন মিল' : 'Dosage form & formulation confirmation'}
              </li>
            </ul>
          </div>
        </div>

        {/* Right: Matched Catalogue Record + Verification Summary */}
        <div className="lg:col-span-5 space-y-5">
          <VerificationStatus
            identityMatched={true}
            strengthMatched={strengthMatched}
            prescriptionRequired={selectedMed.prescriptionClass !== 'Over-the-Counter (OTC)'}
            hasUncertainFields={hasUncertainFields}
          />

          <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-base text-[#243B35]">
                {isBn ? 'নির্বাচিত ওষুধের রেকর্ড' : 'Selected medicine comparison'}
              </h3>
              <Link
                to={`/app/medicines/${selectedMed.id}`}
                className="text-xs font-semibold text-[#137D68] hover:underline"
              >
                {isBn ? 'সম্পূর্ণ তথ্য' : 'View full record'}
              </Link>
            </div>
            <div className="rounded-xl bg-[#F5F8F7] border border-[#E2EEEA] p-4 space-y-2 text-sm">
              <p className="font-bold text-[#243B35]">
                {isBn ? selectedMed.brandNameBn : selectedMed.brandName}
              </p>
              <p className="text-xs text-[#526D65]">
                {selectedMed.genericName} · {selectedMed.strength} · {selectedMed.dosageForm}
              </p>
              <div className="pt-2 border-t border-[#DCEAE5] flex items-center gap-2 text-xs">
                <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
                <span className="font-semibold text-red-800">{selectedMed.prescriptionClass}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SafetyBanner variant="full" />
    </div>
  );
};
