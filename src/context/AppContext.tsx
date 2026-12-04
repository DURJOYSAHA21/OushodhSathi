import React, { createContext, useContext, useState } from 'react';
import {
  MOCK_ACTIVITIES,
  MOCK_MEDICINES,
  MOCK_PHARMACY,
  MOCK_PRESCRIPTIONS,
  MOCK_STAFF,
} from '../data/mockMedicines';
import type {
  ActivityRecord,
  DispensingStatus,
  Language,
  MedicineRecord,
  PharmacyProfile,
  PrescriptionRecord,
  StaffMember,
  UserRole,
} from '../types';

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  currentUser: {
    name: string;
    role: UserRole;
    email: string;
  };
  setCurrentUserRole: (role: UserRole) => void;
  pharmacy: PharmacyProfile;
  setPharmacy: React.Dispatch<React.SetStateAction<PharmacyProfile>>;
  medicines: MedicineRecord[];
  prescriptions: PrescriptionRecord[];
  addPrescription: (rx: PrescriptionRecord) => void;
  updatePrescriptionItem: (
    prescriptionId: string,
    itemId: string,
    patch: Partial<PrescriptionRecord['extractedItems'][number]>
  ) => void;
  activities: ActivityRecord[];
  recordActivity: (entry: Omit<ActivityRecord, 'id' | 'timestamp' | 'dateBucket'>) => void;
  updateActivityStatus: (id: string, status: DispensingStatus, notes?: string) => void;
  staff: StaffMember[];
  inviteStaff: (member: Omit<StaffMember, 'id' | 'status' | 'lastActive' | 'checksCompleted'>) => void;
  voiceDialect: 'bangla' | 'english' | 'mixed';
  setVoiceDialect: (d: 'bangla' | 'english' | 'mixed') => void;
  lastTranscript: string;
  setLastTranscript: (val: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    role: UserRole;
    email: string;
  }>({
    name: 'Rahim Mia',
    role: 'pharmacist',
    email: 'rahim@oushodhsathi.org',
  });
  const [pharmacy, setPharmacy] = useState<PharmacyProfile>(MOCK_PHARMACY);
  const [medicines] = useState<MedicineRecord[]>(MOCK_MEDICINES);
  const [prescriptions, setPrescriptions] = useState<PrescriptionRecord[]>(MOCK_PRESCRIPTIONS);
  const [activities, setActivities] = useState<ActivityRecord[]>(MOCK_ACTIVITIES);
  const [staff, setStaff] = useState<StaffMember[]>(MOCK_STAFF);
  const [voiceDialect, setVoiceDialect] = useState<'bangla' | 'english' | 'mixed'>('mixed');
  const [lastTranscript, setLastTranscript] = useState<string>('Napa 500');

  const toggleLanguage = () => setLanguage((prev) => (prev === 'en' ? 'bn' : 'en'));

  const setCurrentUserRole = (role: UserRole) => {
    const map: Record<UserRole, { name: string; email: string }> = {
      owner: { name: 'Md. Karim Uddin', email: 'karim@oushodhsathi.org' },
      pharmacist: { name: 'Rahim Mia', email: 'rahim@oushodhsathi.org' },
      assistant: { name: 'Taslima Akter', email: 'taslima@oushodhsathi.org' },
    };
    setCurrentUser({ role, ...map[role] });
  };

  const addPrescription = (rx: PrescriptionRecord) => {
    setPrescriptions((prev) => [rx, ...prev]);
  };

  const updatePrescriptionItem = (
    prescriptionId: string,
    itemId: string,
    patch: Partial<PrescriptionRecord['extractedItems'][number]>
  ) => {
    setPrescriptions((prev) =>
      prev.map((rx) =>
        rx.id === prescriptionId
          ? {
              ...rx,
              extractedItems: rx.extractedItems.map((it) =>
                it.id === itemId ? { ...it, ...patch } : it
              ),
            }
          : rx
      )
    );
  };

  const recordActivity = (entry: Omit<ActivityRecord, 'id' | 'timestamp' | 'dateBucket'>) => {
    const newItem: ActivityRecord = {
      ...entry,
      id: `act-${Date.now()}`,
      timestamp: 'Just now · Today',
      dateBucket: 'today',
    };
    setActivities((prev) => [newItem, ...prev]);
  };

  const updateActivityStatus = (id: string, status: DispensingStatus, notes?: string) => {
    setActivities((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status, notes: notes ?? a.notes } : a))
    );
  };

  const inviteStaff = (
    member: Omit<StaffMember, 'id' | 'status' | 'lastActive' | 'checksCompleted'>
  ) => {
    setStaff((prev) => [
      ...prev,
      {
        ...member,
        id: `staff-${Date.now()}`,
        status: 'Invited',
        lastActive: 'Pending acceptance',
        checksCompleted: 0,
      },
    ]);
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        currentUser,
        setCurrentUserRole,
        pharmacy,
        setPharmacy,
        medicines,
        prescriptions,
        addPrescription,
        updatePrescriptionItem,
        activities,
        recordActivity,
        updateActivityStatus,
        staff,
        inviteStaff,
        voiceDialect,
        setVoiceDialect,
        lastTranscript,
        setLastTranscript,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
