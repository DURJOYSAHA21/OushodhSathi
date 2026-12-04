import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, FileText, X, Mic, Keyboard, FileScan } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/dashboard/RecentActivity';
import type { ActivityRecord } from '../types';

export const ActivityHistory: React.FC = () => {
  const { language, activities } = useApp();
  const isBn = language === 'bn';

  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'week'>('all');
  const [methodFilter, setMethodFilter] = useState<'all' | 'Voice' | 'Text' | 'Scan'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'needs_review'>('all');
  const [nameSearch, setNameSearch] = useState('');
  const [selectedReport, setSelectedReport] = useState<ActivityRecord | null>(null);

  const filtered = useMemo(() => {
    return activities.filter((a) => {
      if (dateFilter !== 'all' && a.dateBucket !== dateFilter) return false;
      if (methodFilter !== 'all' && a.method !== methodFilter) return false;
      if (statusFilter === 'completed' && !['Completed', 'Reviewed'].includes(a.status))
        return false;
      if (
        statusFilter === 'needs_review' &&
        !['Needs review', 'Hold for clarification', 'Referred'].includes(a.status)
      )
        return false;
      if (
        nameSearch.trim() &&
        !`${a.query} ${a.matchedBrand}`.toLowerCase().includes(nameSearch.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [activities, dateFilter, methodFilter, statusFilter, nameSearch]);

  const methodIcon = (m: ActivityRecord['method']) => {
    if (m === 'Voice') return <Mic className="w-3.5 h-3.5 text-[#137D68]" />;
    if (m === 'Scan') return <FileScan className="w-3.5 h-3.5 text-amber-700" />;
    return <Keyboard className="w-3.5 h-3.5 text-[#526D65]" />;
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#243B35]">
              {isBn ? 'ওষুধ অনুসন্ধান ও যাচাইকরণ ইতিহাস' : 'Medicine activity history'}
            </h2>
            <p className="text-xs text-[#526D65]">
              {isBn
                ? 'ফার্মেসি মালিক ও প্রাতিষ্ঠানিক প্রতিবেদনের জন্য কার্যকলাপ লগ।'
                : 'Audit log of searches, OCR checks, and pharmacist decisions.'}
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#DDF3EB] text-[#137D68]">
            {filtered.length} {isBn ? 'টি রেকর্ড' : 'records'}
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#526D65] absolute left-3 top-2.5" />
            <input
              type="text"
              value={nameSearch}
              onChange={(e) => setNameSearch(e.target.value)}
              placeholder={isBn ? 'ওষুধের নাম...' : 'Filter by medicine name...'}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
            />
          </div>

          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value as 'all' | 'today' | 'week')}
            className="px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:outline-none focus:border-[#137D68]"
          >
            <option value="all">{isBn ? 'সব সময়' : 'All dates'}</option>
            <option value="today">{isBn ? 'আজ' : 'Today'}</option>
            <option value="week">{isBn ? 'গত সাত দিন' : 'Last seven days'}</option>
          </select>

          <select
            value={methodFilter}
            onChange={(e) =>
              setMethodFilter(e.target.value as 'all' | 'Voice' | 'Text' | 'Scan')
            }
            className="px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:outline-none focus:border-[#137D68]"
          >
            <option value="all">{isBn ? 'ভয়েস ও টেক্সট' : 'Voice, text & scan'}</option>
            <option value="Voice">{isBn ? 'ভয়েস' : 'Voice query'}</option>
            <option value="Text">{isBn ? 'টেক্সট' : 'Text query'}</option>
            <option value="Scan">{isBn ? 'প্রেসক্রিপশন স্ক্যান' : 'Prescription scan'}</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'all' | 'completed' | 'needs_review')
            }
            className="px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:outline-none focus:border-[#137D68]"
          >
            <option value="all">{isBn ? 'সব অবস্থা' : 'All statuses'}</option>
            <option value="completed">{isBn ? 'সম্পন্ন / পর্যালোচিত' : 'Completed / Reviewed'}</option>
            <option value="needs_review">{isBn ? 'পর্যালোচনা প্রয়োজন' : 'Needs review / Hold'}</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-[#DCEAE5] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5F8F7] text-xs uppercase text-[#526D65] border-b border-[#E8F1EE]">
              <tr>
                <th className="px-5 py-3 font-semibold">{isBn ? 'তারিখ ও সময়' : 'Date & time'}</th>
                <th className="px-5 py-3 font-semibold">{isBn ? 'ওষুধ ক্যোয়ারি' : 'Medicine query'}</th>
                <th className="px-5 py-3 font-semibold">{isBn ? 'পদ্ধতি' : 'Search method'}</th>
                <th className="px-5 py-3 font-semibold">{isBn ? 'মিলিত ফলাফল' : 'Matching result'}</th>
                <th className="px-5 py-3 font-semibold">{isBn ? 'অবস্থা' : 'Verification status'}</th>
                <th className="px-5 py-3 font-semibold">{isBn ? 'কর্মী' : 'Staff member'}</th>
                <th className="px-5 py-3 font-semibold text-right">{isBn ? 'প্রতিবেদন' : 'Report'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8F1EE]">
              {filtered.map((row) => (
                <tr key={row.id} className="hover:bg-[#F5F8F7]/60">
                  <td className="px-5 py-3.5 text-xs text-[#526D65] whitespace-nowrap">
                    {row.timestamp}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-[#243B35]">{row.query}</td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                      {methodIcon(row.method)}
                      {row.method}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-[#3C5850]">{row.matchedBrand}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={row.status} />
                  </td>
                  <td className="px-5 py-3.5 text-xs text-[#526D65]">
                    <span className="font-medium text-[#243B35]">{row.staffName}</span> ·{' '}
                    <span className="capitalize">{row.staffRole}</span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedReport(row)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#137D68] hover:underline cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>{isBn ? 'রিপোর্ট দেখুন' : 'View report'}</span>
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-sm text-[#526D65]">
                    {isBn ? 'কোনো রেকর্ড পাওয়া যায়নি।' : 'No matching records found.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Report Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#DCEAE5] max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E8F1EE] pb-3">
              <h3 className="font-bold text-base text-[#243B35]">
                {isBn ? 'যাচাইকরণ রেকর্ড প্রতিবেদন' : 'Verification Activity Report'}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                className="p-1 rounded-lg hover:bg-[#F5F8F7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-[#526D65]">Timestamp</dt>
                <dd className="font-medium">{selectedReport.timestamp}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#526D65]">Query</dt>
                <dd className="font-semibold">{selectedReport.query}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#526D65]">Method</dt>
                <dd className="font-medium">{selectedReport.method}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#526D65]">Matched Brand</dt>
                <dd className="font-semibold">{selectedReport.matchedBrand}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#526D65]">Status</dt>
                <dd>
                  <StatusBadge status={selectedReport.status} />
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#526D65]">Staff Member</dt>
                <dd className="font-medium capitalize">
                  {selectedReport.staffName} ({selectedReport.staffRole})
                </dd>
              </div>
              {selectedReport.notes && (
                <div className="pt-2 border-t border-[#E8F1EE]">
                  <dt className="text-xs font-semibold text-[#526D65] mb-1">Review Notes</dt>
                  <dd className="text-xs bg-[#F5F8F7] p-3 rounded-xl border border-[#DCEAE5]">
                    {selectedReport.notes}
                  </dd>
                </div>
              )}
            </dl>
            <div className="flex justify-end gap-2 pt-2">
              {selectedReport.matchedMedicineId && (
                <Link
                  to={`/app/medicines/${selectedReport.matchedMedicineId}`}
                  className="px-4 py-2 rounded-xl border border-[#137D68] text-[#137D68] text-xs font-semibold"
                >
                  Open Medicine Record
                </Link>
              )}
              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                className="px-4 py-2 rounded-xl bg-[#137D68] text-white text-xs font-semibold cursor-pointer"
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
