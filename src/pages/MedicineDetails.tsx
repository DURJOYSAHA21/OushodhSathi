import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, FileCheck2, ExternalLink, ClipboardCheck, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MedicineInfo } from '../components/medicine/MedicineInfo';
import { SafetyBanner } from '../components/common/SafetyBanner';

export const MedicineDetails: React.FC = () => {
  const { medicineId } = useParams();
  const { language, medicines } = useApp();
  const isBn = language === 'bn';
  const navigate = useNavigate();
  const [showSourceModal, setShowSourceModal] = useState(false);

  const medicine = medicines.find((m) => m.id === medicineId) ?? medicines[0];

  return (
    <div className="space-y-6">
      {/* Top Action Header with Medicine Product Picture */}
      <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-full sm:w-44 h-28 rounded-xl overflow-hidden border border-[#DCEAE5] bg-[#F5F9F8] shrink-0">
            <img
              src={medicine.imageUrl}
              alt={medicine.brandName}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => navigate('/app/medicines/search')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#178F76] hover:underline mb-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isBn ? 'অনুসন্ধানে ফিরে যান' : 'Return to search'}</span>
            </button>
            <h2 className="text-2xl font-bold text-[#243B35]">
              {isBn ? medicine.brandNameBn : medicine.brandName}
            </h2>
            <p className="text-sm text-[#526D65]">
              {medicine.genericName} · {medicine.strength} · {medicine.dosageForm}
            </p>
          </div>
        </div>

        {/* Available actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to={`/app/prescription/rx-101/verify?medicineId=${medicine.id}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#34C6A8] to-[#20A58A] hover:from-[#29B699] hover:to-[#199178] text-white text-sm font-semibold transition-all shadow-2xs"
          >
            <FileCheck2 className="w-4 h-4" />
            <span>{isBn ? 'প্রেসক্রিপশন যাচাই করুন' : 'Verify prescription'}</span>
          </Link>
          <Link
            to={`/app/dispense/case-${medicine.id}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E6F7F1] hover:bg-[#D4F1E7] text-[#178F76] text-sm font-semibold transition-colors"
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>{isBn ? 'ডিসপেন্সিং নিরাপত্তা যাচাই' : 'Dispensing safety check'}</span>
          </Link>
          <button
            type="button"
            onClick={() => setShowSourceModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#CFE2DC] bg-white hover:bg-[#F5F8F7] text-sm font-medium text-[#243B35] cursor-pointer"
          >
            <ExternalLink className="w-4 h-4 text-[#526D65]" />
            <span>{isBn ? 'উৎস তথ্য দেখুন' : 'View source information'}</span>
          </button>
        </div>
      </div>

      <MedicineInfo medicine={medicine} />

      <SafetyBanner variant="full" />

      {/* Source Info Modal */}
      {showSourceModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#DCEAE5] max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E8F1EE] pb-3">
              <h3 className="font-bold text-base text-[#243B35]">
                {isBn ? 'যাচাইকৃত তথ্যের উৎস' : 'Verified Source Record'}
              </h3>
              <button
                type="button"
                onClick={() => setShowSourceModal(false)}
                className="p-1 rounded-lg hover:bg-[#F5F8F7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-sm text-[#3C5850]">
              <p>
                <strong>Source:</strong> {medicine.sourceName}
              </p>
              <p>
                <strong>Reference ID:</strong> {medicine.dgdaRef}
              </p>
              <p>
                <strong>Last Verified:</strong> {medicine.lastVerified}
              </p>
              <p className="text-xs text-[#526D65] pt-2 border-t border-[#E8F1EE]">
                Authoritative medicine records in OushodhSathi are sourced strictly from verified
                regulatory datasets. The system does not generate treatment or dosage advice via
                an LLM.
              </p>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowSourceModal(false)}
                className="px-4 py-2 rounded-xl bg-[#20A58A] text-white text-sm font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
