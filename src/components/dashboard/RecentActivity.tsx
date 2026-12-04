import React from 'react';
import { Link } from 'react-router-dom';
import { Mic, Keyboard, FileScan, ArrowUpRight } from 'lucide-react';
import type { ActivityRecord, DispensingStatus } from '../../types';
import { useApp } from '../../context/AppContext';

export const StatusBadge: React.FC<{ status: DispensingStatus }> = ({ status }) => {
  const styles: Record<DispensingStatus, string> = {
    Reviewed: 'bg-[#DDF3EB] text-[#137D68] border-[#B6E4D4]',
    Completed: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    'Needs review': 'bg-amber-50 text-amber-900 border-amber-200',
    'Hold for clarification': 'bg-amber-100 text-amber-950 border-amber-300',
    Referred: 'bg-red-50 text-red-800 border-red-200',
    Cancelled: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}
    >
      {status}
    </span>
  );
};

export const RecentActivity: React.FC<{ items: ActivityRecord[]; limit?: number }> = ({
  items,
  limit = 5,
}) => {
  const { language } = useApp();
  const isBn = language === 'bn';
  const rows = items.slice(0, limit);

  const methodIcon = (method: ActivityRecord['method']) => {
    if (method === 'Voice') return <Mic className="w-3.5 h-3.5 text-[#137D68]" />;
    if (method === 'Scan') return <FileScan className="w-3.5 h-3.5 text-amber-700" />;
    return <Keyboard className="w-3.5 h-3.5 text-[#526D65]" />;
  };

  return (
    <div className="bg-white rounded-2xl border border-[#DCEAE5] overflow-hidden shadow-xs">
      <div className="px-5 py-4 border-b border-[#E8F1EE] flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-base text-[#243B35]">
            {isBn ? 'সাম্প্রতিক কার্যকলাপ' : 'Recent activity'}
          </h2>
          <p className="text-xs text-[#526D65]">
            {isBn
              ? 'প্রদর্শনীর জন্য নমুনা ইন্টারফেস ডেটা, প্রকৃত ফার্মেসি রেকর্ড নয়।'
              : 'Illustrative interface data, not real pharmacy activity.'}
          </p>
        </div>
        <Link
          to="/app/history"
          className="text-xs font-semibold text-[#137D68] hover:underline inline-flex items-center gap-1"
        >
          <span>{isBn ? 'সব দেখুন' : 'View all'}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F5F8F7] text-xs uppercase text-[#526D65] border-b border-[#E8F1EE]">
            <tr>
              <th className="px-5 py-3 font-semibold">
                {isBn ? 'ওষুধ অনুসন্ধান' : 'Medicine query'}
              </th>
              <th className="px-5 py-3 font-semibold">{isBn ? 'পদ্ধতি' : 'Method'}</th>
              <th className="px-5 py-3 font-semibold">{isBn ? 'অবস্থা' : 'Status'}</th>
              <th className="px-5 py-3 font-semibold text-right">
                {isBn ? 'পদক্ষেপ' : 'Action'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8F1EE]">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-[#F5F8F7]/60 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="font-medium text-[#243B35]">{row.query}</div>
                  <div className="text-xs text-[#526D65]">
                    {row.matchedBrand} · {row.timestamp}
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3C5850]">
                    {methodIcon(row.method)}
                    {row.method}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={row.status} />
                </td>
                <td className="px-5 py-3.5 text-right">
                  {row.matchedMedicineId ? (
                    <Link
                      to={
                        row.status === 'Needs review' && row.prescriptionId
                          ? `/app/prescription/${row.prescriptionId}/verify`
                          : `/app/medicines/${row.matchedMedicineId}`
                      }
                      className="text-xs font-semibold text-[#137D68] hover:underline"
                    >
                      {row.status === 'Needs review'
                        ? isBn
                          ? 'পর্যালোচনা করুন'
                          : 'Review'
                        : isBn
                        ? 'বিস্তারিত'
                        : 'Open'}
                    </Link>
                  ) : (
                    <span className="text-xs text-[#6B857D]">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
