import React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { ExtractedField } from '../../types';
import { useApp } from '../../context/AppContext';

interface ExtractedFieldsProps {
  items: ExtractedField[];
  editable?: boolean;
  onUpdateItem?: (itemId: string, patch: Partial<ExtractedField>) => void;
}

export const ExtractedFields: React.FC<ExtractedFieldsProps> = ({
  items,
  editable = false,
  onUpdateItem,
}) => {
  const { language } = useApp();
  const isBn = language === 'bn';

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-xl border border-[#DCEAE5] bg-[#F5F8F7] p-4 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-[#243B35]">{item.medicineText}</span>
            {item.humanVerified ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#DDF3EB] text-[#137D68] border border-[#B6E4D4]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isBn ? 'কর্মী দ্বারা যাচাইকৃত' : 'Human verified'}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-950 border border-amber-300">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{isBn ? 'মানব যাচাই প্রয়োজন' : 'Human verification required'}</span>
              </span>
            )}
          </div>

          <div className="overflow-x-auto bg-white rounded-lg border border-[#DCEAE5]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#EEF4F2] text-[#526D65] text-xs uppercase">
                <tr>
                  <th className="px-3 py-2 font-semibold">{isBn ? 'ক্ষেত্র' : 'Field'}</th>
                  <th className="px-3 py-2 font-semibold">{isBn ? 'উদ্ধৃত মান' : 'Extracted value'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8F1EE]">
                <tr>
                  <td className="px-3 py-2 font-medium text-[#526D65]">
                    {isBn ? 'ওষুধ' : 'Medicine'}
                  </td>
                  <td className="px-3 py-2 font-semibold text-[#243B35]">{item.medicineText}</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-medium text-[#526D65]">
                    {isBn ? 'স্ট্রেংথ' : 'Strength'}
                  </td>
                  <td className="px-3 py-2 font-semibold text-[#243B35]">
                    {editable && onUpdateItem ? (
                      <input
                        type="text"
                        value={item.strength}
                        onChange={(e) => onUpdateItem(item.id, { strength: e.target.value })}
                        className="px-2 py-1 rounded border border-[#CFE2DC] text-xs font-semibold w-32"
                      />
                    ) : (
                      item.strength
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-medium text-[#526D65]">
                    {isBn ? 'মাত্রা / ফ্রিকোয়েন্সি' : 'Frequency'}
                  </td>
                  <td className="px-3 py-2">
                    {editable && onUpdateItem ? (
                      <input
                        type="text"
                        value={item.frequency}
                        onChange={(e) =>
                          onUpdateItem(item.id, {
                            frequency: e.target.value,
                            frequencyUncertain: false,
                          })
                        }
                        className={`px-2 py-1 rounded border text-xs font-semibold w-full max-w-xs ${
                          item.frequencyUncertain
                            ? 'border-amber-400 bg-amber-50 text-amber-950'
                            : 'border-[#CFE2DC] bg-white text-[#243B35]'
                        }`}
                      />
                    ) : (
                      <span
                        className={
                          item.frequencyUncertain
                            ? 'font-semibold text-amber-800'
                            : 'font-semibold text-[#243B35]'
                        }
                      >
                        {item.frequency}
                      </span>
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-medium text-[#526D65]">
                    {isBn ? 'সময়কাল' : 'Duration'}
                  </td>
                  <td className="px-3 py-2">
                    {editable && onUpdateItem ? (
                      <input
                        type="text"
                        value={item.duration}
                        onChange={(e) =>
                          onUpdateItem(item.id, {
                            duration: e.target.value,
                            durationUncertain: false,
                          })
                        }
                        className={`px-2 py-1 rounded border text-xs font-semibold w-40 ${
                          item.durationUncertain
                            ? 'border-amber-400 bg-amber-50 text-amber-950'
                            : 'border-[#CFE2DC] bg-white text-[#243B35]'
                        }`}
                      />
                    ) : (
                      <span
                        className={
                          item.durationUncertain
                            ? 'font-semibold text-amber-800'
                            : 'font-semibold text-[#243B35]'
                        }
                      >
                        {item.duration}
                      </span>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {editable && onUpdateItem && (
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#243B35] cursor-pointer">
              <input
                type="checkbox"
                checked={item.humanVerified}
                onChange={(e) =>
                  onUpdateItem(item.id, { humanVerified: e.target.checked })
                }
                className="accent-[#137D68] rounded"
              />
              <span>
                {isBn
                  ? 'মূল প্রেসক্রিপশন দেখে আমি এই ক্ষেত্রগুলো যাচাই করেছি'
                  : 'I have inspected the original document and confirmed these values'}
              </span>
            </label>
          )}
        </div>
      ))}
    </div>
  );
};
