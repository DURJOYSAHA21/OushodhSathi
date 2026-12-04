import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShieldCheck, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MedicineCatalogue: React.FC = () => {
  const { language, medicines } = useApp();
  const isBn = language === 'bn';
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return medicines;
    return medicines.filter((m) =>
      `${m.brandName} ${m.brandNameBn} ${m.genericName} ${m.manufacturer} ${m.dgdaRef}`
        .toLowerCase()
        .includes(q)
    );
  }, [medicines, query]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#DCEAE5] p-5 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#243B35]">
              {isBn ? 'যাচাইকৃত ওষুধ ক্যাটালগ' : 'Trusted Medicine Catalogue'}
            </h2>
            <p className="text-xs text-[#526D65]">
              {isBn
                ? 'ক্যাটালগে কেবল যাচাইকৃত ওষুধের রেকর্ড ব্যবহৃত হয় — ব্যবহারকারী-সৃষ্ট কোনো ড্রাগ তথ্য নয়।'
                : 'Uses trusted regulatory medicine records — never user-generated drug information.'}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#DDF3EB] text-[#137D68]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{filtered.length} records</span>
          </span>
        </div>

        <div className="relative max-w-lg">
          <Search className="w-4 h-4 text-[#526D65] absolute left-3.5 top-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isBn
                ? 'ব্র্যান্ড, জেনেরিক, প্রস্তুতকারক বা ডিজিডিএ রেফারেন্স দিয়ে খুঁজুন...'
                : 'Search brand, generic, manufacturer, or DGDA reference...'
            }
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm focus:bg-white focus:outline-none focus:border-[#137D68]"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#DCEAE5] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5F8F7] text-xs uppercase text-[#526D65] border-b border-[#E8F1EE]">
              <tr>
                <th className="px-5 py-3 font-semibold">{isBn ? 'ব্র্যান্ড ও জেনেরিক' : 'Brand & generic'}</th>
                <th className="px-5 py-3 font-semibold">{isBn ? 'স্ট্রেংথ ও ফর্ম' : 'Strength & form'}</th>
                <th className="px-5 py-3 font-semibold">{isBn ? 'প্রস্তুতকারক' : 'Manufacturer'}</th>
                <th className="px-5 py-3 font-semibold">{isBn ? 'নিবন্ধন রেফারেন্স' : 'Registration ref'}</th>
                <th className="px-5 py-3 font-semibold">{isBn ? 'উৎস ও যাচাই' : 'Source & verified'}</th>
                <th className="px-5 py-3 font-semibold text-right">{isBn ? 'তথ্য' : 'Details'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8F1EE]">
              {filtered.map((med) => (
                <tr key={med.id} className="hover:bg-[#F5F8F7]/60">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={med.imageUrl}
                        alt={med.brandName}
                        className="w-16 h-10 rounded-lg object-cover border border-[#DCEAE5] shrink-0"
                      />
                      <div>
                        <div className="font-semibold text-[#243B35]">
                          {isBn ? med.brandNameBn : med.brandName}
                        </div>
                        <div className="text-xs text-[#526D65]">{med.genericName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-xs sm:text-sm">
                    <span className="font-semibold text-[#243B35]">{med.strength}</span> ·{' '}
                    {med.dosageForm}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-[#526D65]">{med.manufacturer}</td>
                  <td className="px-5 py-3.5 font-mono text-xs text-[#243B35]">{med.dgdaRef}</td>
                  <td className="px-5 py-3.5 text-xs text-[#526D65]">
                    <div>{med.sourceName}</div>
                    <div>Verified: {med.lastVerified}</div>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <Link
                      to={`/app/medicines/${med.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#137D68] hover:underline"
                    >
                      <span>{isBn ? 'দেখুন' : 'View'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
