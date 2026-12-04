import React, { useState } from 'react';
import { Building2, UserPlus, ShieldCheck, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { UserRole } from '../types';

export const StaffManagement: React.FC = () => {
  const { language, pharmacy, staff, inviteStaff, activities } = useApp();
  const isBn = language === 'bn';

  const [showInvite, setShowInvite] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('assistant');

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    inviteStaff({
      name: name.trim(),
      nameBn: name.trim(),
      phone: phone.trim() || '+880 17XX-XXXXXX',
      email: email.trim() || 'staff@oushodhsathi.org',
      role,
    });
    setName('');
    setPhone('');
    setEmail('');
    setShowInvite(false);
  };

  const roleLabels: Record<UserRole, string> = {
    owner: isBn ? 'ফার্মেসি মালিক' : 'Pharmacy owner',
    pharmacist: isBn ? 'ফার্মাসিস্ট' : 'Pharmacist',
    assistant: isBn ? 'ফার্মেসি সহকারী' : 'Pharmacy assistant',
  };

  return (
    <div className="space-y-6">
      {/* Pharmacy Profile & Activity Overview */}
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#DCEAE5] p-5 sm:p-6 space-y-3 shadow-xs">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#DDF3EB] text-[#137D68] flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#243B35]">
                  {isBn ? pharmacy.nameBn : pharmacy.name}
                </h2>
                <p className="text-xs text-[#526D65]">
                  {pharmacy.address} · {pharmacy.upazila}, {pharmacy.district}
                </p>
              </div>
            </div>
            <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#F5F8F7] border border-[#DCEAE5] text-[#137D68]">
              {pharmacy.licenseRef}
            </span>
          </div>
          <div className="grid sm:grid-cols-3 gap-3 pt-2 text-xs text-[#526D65]">
            <div className="p-3 rounded-xl bg-[#F5F8F7] border border-[#E2EEEA]">
              <span className="block text-[11px] uppercase">Owner</span>
              <span className="font-semibold text-[#243B35]">{pharmacy.ownerName}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#F5F8F7] border border-[#E2EEEA]">
              <span className="block text-[11px] uppercase">Contact</span>
              <span className="font-semibold text-[#243B35]">{pharmacy.phone}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#F5F8F7] border border-[#E2EEEA]">
              <span className="block text-[11px] uppercase">Logged Actions</span>
              <span className="font-semibold text-[#243B35]">{activities.length} checks</span>
            </div>
          </div>
        </div>

        {/* Access Permissions Summary */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#DCEAE5] p-5 sm:p-6 space-y-3 shadow-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#137D68]" />
            <h3 className="font-semibold text-base text-[#243B35]">
              {isBn ? 'ভূমিকা-ভিত্তিক অনুমতি' : 'Access permissions'}
            </h3>
          </div>
          <div className="text-xs space-y-2 text-[#3C5850]">
            <div className="flex items-center justify-between py-1.5 border-b border-[#E8F1EE]">
              <span>Voice & text medicine lookup</span>
              <span className="font-semibold text-[#137D68]">All staff</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-[#E8F1EE]">
              <span>Prescription OCR upload</span>
              <span className="font-semibold text-[#137D68]">All staff</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-[#E8F1EE]">
              <span>Confirm & sign dispensing review</span>
              <span className="font-semibold text-amber-800">Pharmacist / Owner only</span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span>Invite staff & manage settings</span>
              <span className="font-semibold text-[#243B35]">Pharmacy Owner</span>
            </div>
          </div>
        </div>
      </div>

      {/* Staff List */}
      <div className="bg-white rounded-2xl border border-[#DCEAE5] overflow-hidden shadow-xs">
        <div className="px-5 py-4 border-b border-[#E8F1EE] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-base text-[#243B35]">
              {isBn ? 'ফার্মেসি কর্মী তালিকা' : 'Staff list'}
            </h3>
            <p className="text-xs text-[#526D65]">
              {isBn
                ? 'ফার্মাসিস্ট ভূমিকার পর্যালোচনা ও অনুমোদনের বিশেষ অধিকার রয়েছে।'
                : 'Pharmacist role includes dispensing review and confirmation actions.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowInvite(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#137D68] hover:bg-[#0E6150] text-white text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>{isBn ? 'স্টাফ আমন্ত্রণ জানান' : 'Invite staff member'}</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5F8F7] text-xs uppercase text-[#526D65] border-b border-[#E8F1EE]">
              <tr>
                <th className="px-5 py-3 font-semibold">{isBn ? 'নাম' : 'Staff member'}</th>
                <th className="px-5 py-3 font-semibold">{isBn ? 'ভূমিকা' : 'Role'}</th>
                <th className="px-5 py-3 font-semibold">{isBn ? 'অবস্থা' : 'Status'}</th>
                <th className="px-5 py-3 font-semibold">{isBn ? 'নিশ্চিতকরণ ক্ষমতা' : 'Confirm review'}</th>
                <th className="px-5 py-3 font-semibold text-right">{isBn ? 'যাচাই সংখ্যা' : 'Checks'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8F1EE]">
              {staff.map((member) => (
                <tr key={member.id} className="hover:bg-[#F5F8F7]/50">
                  <td className="px-5 py-3.5">
                    <div className="font-semibold text-[#243B35]">
                      {isBn ? member.nameBn : member.name}
                    </div>
                    <div className="text-xs text-[#526D65]">
                      {member.phone} · {member.lastActive}
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#DDF3EB] text-[#137D68]">
                      {roleLabels[member.role]}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        member.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-800'
                          : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      {member.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-xs">
                    {member.role === 'assistant' ? (
                      <span className="inline-flex items-center gap-1 text-[#6B857D]">
                        <X className="w-3.5 h-3.5" /> Escalate only
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#137D68] font-semibold">
                        <Check className="w-3.5 h-3.5" /> Authorized
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold text-[#243B35]">
                    {member.checksCompleted}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      {showInvite && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#DCEAE5] max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E8F1EE] pb-3">
              <h3 className="font-bold text-base text-[#243B35]">
                {isBn ? 'নতুন কর্মী আমন্ত্রণ' : 'Invite Staff Member'}
              </h3>
              <button
                type="button"
                onClick={() => setShowInvite(false)}
                className="p-1 rounded-lg hover:bg-[#F5F8F7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleInvite} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Full name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Nusrat Jahan"
                  className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Phone number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 17XX-XXXXXX"
                  className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="staff@pharmacy.org"
                  className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full px-3 py-2 rounded-xl border border-[#CFE2DC] bg-[#F5F8F7] text-sm"
                >
                  <option value="pharmacist">Pharmacist</option>
                  <option value="assistant">Pharmacy assistant</option>
                  <option value="owner">Pharmacy owner</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowInvite(false)}
                  className="px-4 py-2 rounded-xl border border-[#DCEAE5] text-xs font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#137D68] text-white text-xs font-semibold cursor-pointer"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
