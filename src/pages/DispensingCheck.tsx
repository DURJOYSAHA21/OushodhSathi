import React, { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  CheckSquare,
  PauseCircle,
  UserCheck,
  XCircle,
  ShieldAlert,
  ArrowLeft,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { DispensingStatus } from '../types';

export const DispensingCheck: React.FC = () => {
  const { caseId } = useParams();
  const [searchParams] = useSearchParams();
  const { language, medicines, prescriptions, currentUser, recordActivity } = useApp();
  const isBn = language === 'bn';
  const navigate = useNavigate();

  const medFromCase = medicines.find((m) => caseId?.includes(m.id)) ?? medicines[0];
  const rxId = searchParams.get('rx') ?? 'rx-101';
  const rx = prescriptions.find((p) => p.id === rxId) ?? prescriptions[0];

  const [notes, setNotes] = useState('');
  const [decisionRecorded, setDecisionRecorded] = useState<DispensingStatus | null>(null);

  const isAssistant = currentUser.role === 'assistant';

  const handleAction = (status: DispensingStatus) => {
    setDecisionRecorded(status);
    recordActivity({
      query: `${medFromCase.brandName} (${caseId ?? 'case'})`,
      method: 'Scan',
      matchedMedicineId: medFromCase.id,
      matchedBrand: medFromCase.brandName,
      status,
      staffName: currentUser.name,
      staffRole: currentUser.role,
      prescriptionId: rx.id,
      notes: notes.trim() || `Pharmacist decision recorded: ${status}`,
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to={`/app/prescription/${rx.id}/verify`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#137D68] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isBn ? 'প্রেসক্রিপশন যাচাইয়ে ফিরে যান' : 'Back to prescription verification'}</span>
          </Link>
          <h2 className="text-2xl font-bold text-[#243B35] mt-1">
            {isBn ? 'ডিসপেন্সিং নিরাপত্তা যাচাই' : 'Dispensing safety check'}
          </h2>
          <p className="text-xs text-[#526D65]">
            {isBn
              ? 'এই পৃষ্ঠাটি মানব-পর্যালোচিত সিদ্ধান্ত নথিভুক্ত করে; এটি ফার্মাসিস্টের পেশাদার বিচারবুদ্ধির বিকল্প নয়।'
              : 'This page records a human-reviewed decision; it does not replace the professional’s judgement.'}
          </p>
        </div>
        <span className="text-xs font-mono px-3 py-1 rounded-lg bg-white border border-[#DCEAE5] text-[#526D65]">
          Case: {caseId ?? 'case-1'}
        </span>
      </div>

      {/* Role restriction alert if assistant */}
      {isAssistant && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 flex items-start gap-2.5">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">
              {isBn
                ? 'সহকারী ভূমিকায় চূড়ান্ত নিশ্চিতকরণ সীমিত'
                : 'Confirmation actions require Pharmacist or Owner role'}
            </p>
            <p className="text-xs mt-0.5">
              {isBn
                ? 'আপনি বর্তমানে Assistant হিসেবে লগইন আছেন। চূড়ান্ত অনুমোদনের জন্য ফার্মাসিস্টের কাছে রেফার করুন (অথবা হেডার থেকে ভূমিকা পরিবর্তন করুন)।'
                : 'You are viewing as Pharmacy Assistant. Assistants can hold or refer to a Pharmacist, while Record reviewed requires Pharmacist authorization.'}
            </p>
          </div>
        </div>
      )}

      {/* Review Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-3 shadow-xs">
          <h3 className="font-semibold text-base text-[#243B35] border-b border-[#E8F1EE] pb-2">
            {isBn ? 'নির্বাচিত ওষুধ ও পরিচয়' : 'Selected medicine & identity'}
          </h3>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-[#526D65]">Brand</dt>
              <dd className="font-semibold">{medFromCase.brandName}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#526D65]">Generic</dt>
              <dd className="font-semibold">{medFromCase.genericName}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#526D65]">Strength & Form</dt>
              <dd className="font-semibold">
                {medFromCase.strength} · {medFromCase.dosageForm}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#526D65]">Regulatory Class</dt>
              <dd className="font-semibold text-red-700">{medFromCase.prescriptionClass}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-3 shadow-xs">
          <h3 className="font-semibold text-base text-[#243B35] border-b border-[#E8F1EE] pb-2">
            {isBn ? 'প্রেসক্রিপশন যাচাই ও অনিষ্পন্ন বিষয়' : 'Prescription check & unresolved issues'}
          </h3>
          <ul className="space-y-2 text-sm text-[#3C5850]">
            <li className="flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>
                <strong>Prescription document:</strong> Not authenticated automatically (visual inspection required).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                <strong>Unresolved OCR fields:</strong>{' '}
                {rx.extractedItems.some((i) => i.frequencyUncertain || i.durationUncertain)
                  ? 'Frequency or duration flagged for manual confirmation.'
                  : 'All extracted fields confirmed by staff.'}
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Official Warnings */}
      <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-2.5 shadow-xs">
        <h3 className="font-semibold text-base text-[#243B35]">
          {isBn ? 'উপলব্ধ সরকারি সতর্কবার্তা' : 'Available official warnings'}
        </h3>
        <ul className="list-disc pl-5 space-y-1 text-sm text-red-900">
          {medFromCase.officialWarnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      </div>

      {/* Pharmacist Confirmation & Actions */}
      <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="space-y-1">
          <h3 className="font-semibold text-base text-[#243B35]">
            {isBn ? 'ফার্মাসিস্ট নিশ্চিতকরণ নোট' : 'Pharmacist confirmation'}
          </h3>
          <p className="text-xs text-[#526D65]">
            {isBn
              ? 'কোনো এআই-তৈরি সবুজ টিক নিরাপত্তার প্রমাণ হিসেবে দেখানো হয় না। আপনার পর্যালোচনা নোট লিখুন।'
              : 'No AI-generated green tick is shown as proof of medical safety. Add review notes below.'}
          </p>
        </div>

        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={
            isBn
              ? 'যেমন: মূল প্রেসক্রিপশন যাচাই করা হয়েছে এবং স্ট্রেংথ নিশ্চিত করা হয়েছে...'
              : 'e.g., Inspected original paper prescription; confirmed 250 mg strength and dosage instructions...'
          }
          className="w-full p-3 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
        />

        {decisionRecorded ? (
          <div className="rounded-xl border border-[#B6E4D4] bg-[#DDF3EB] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-[#137D68]">
              <p className="font-bold">
                {isBn ? 'সিদ্ধান্ত রেকর্ড করা হয়েছে:' : 'Review outcome recorded:'}{' '}
                {decisionRecorded}
              </p>
              <p className="text-xs">
                {isBn
                  ? 'কার্যকলাপ ইতিহাসে সংরক্ষিত হয়েছে।'
                  : 'Logged under Activity History for pharmacy audit review.'}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => navigate('/app/history')}
                className="px-4 py-2 rounded-xl bg-[#137D68] text-white text-xs font-semibold cursor-pointer"
              >
                {isBn ? 'ইতিহাস দেখুন' : 'View Activity History'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/app/dashboard')}
                className="px-4 py-2 rounded-xl border border-[#137D68] text-[#137D68] text-xs font-semibold cursor-pointer"
              >
                {isBn ? 'ড্যাশবোর্ডে যান' : 'Dashboard'}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            <button
              type="button"
              disabled={isAssistant}
              onClick={() => handleAction('Reviewed')}
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#137D68] hover:bg-[#0E6150] disabled:opacity-40 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <CheckSquare className="w-4 h-4" />
              <span>{isBn ? 'পর্যালোচিত হিসেবে রেকর্ড' : 'Record reviewed'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleAction('Hold for clarification')}
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <PauseCircle className="w-4 h-4" />
              <span>{isBn ? 'স্পষ্টীকরণের জন্য স্থগিত' : 'Hold for clarification'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleAction('Referred')}
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-red-300 bg-red-50 hover:bg-red-100 text-red-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              <span>
                {isBn
                  ? 'ফার্মাসিস্ট / চিকিৎসকের কাছে রেফার'
                  : 'Refer to pharmacist / prescriber'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleAction('Cancelled')}
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-[#DCEAE5] bg-[#F5F8F7] hover:bg-slate-200 text-[#526D65] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <XCircle className="w-4 h-4" />
              <span>{isBn ? 'কর্মপ্রবাহ বাতিল করুন' : 'Cancel the workflow'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
