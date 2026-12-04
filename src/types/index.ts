export type Language = 'en' | 'bn';

export type UserRole = 'owner' | 'pharmacist' | 'assistant';

export type MatchQuality = 'Strong match' | 'Review required' | 'Partial match';

export type PrescriptionClassification =
  | 'Prescription Required'
  | 'Over-the-Counter (OTC)'
  | 'Schedule / Restricted';

export interface MedicineRecord {
  id: string;
  brandName: string;
  brandNameBn: string;
  genericName: string;
  strength: string;
  dosageForm: 'Tablet' | 'Capsule' | 'Syrup' | 'Suspension' | 'Injection' | 'Inhaler';
  manufacturer: string;
  dgdaRef: string;
  prescriptionClass: PrescriptionClassification;
  sourceName: string;
  lastVerified: string;
  imageUrl: string;
  officialWarnings: string[];
  contraindications: string[];
  pharmacistNotes: string[];
  keywords: string[];
  illustrativeNote: string;
}

export interface MedicineMatch {
  medicine: MedicineRecord;
  quality: MatchQuality;
  matchReason: string;
}

export interface ExtractedField {
  id: string;
  medicineText: string;
  matchedMedicineId: string;
  strength: string;
  frequency: string;
  frequencyUncertain: boolean;
  duration: string;
  durationUncertain: boolean;
  humanVerified: boolean;
}

export interface PrescriptionRecord {
  id: string;
  referenceCode: string;
  uploadedAt: string;
  documentLabel: string;
  authenticated: false; // Always false — OCR is never prescription authentication
  extractedItems: ExtractedField[];
}

export type DispensingStatus =
  | 'Reviewed'
  | 'Completed'
  | 'Needs review'
  | 'Hold for clarification'
  | 'Referred'
  | 'Cancelled';

export interface ActivityRecord {
  id: string;
  timestamp: string;
  dateBucket: 'today' | 'week';
  query: string;
  method: 'Voice' | 'Text' | 'Scan';
  matchedMedicineId?: string;
  matchedBrand: string;
  status: DispensingStatus;
  staffName: string;
  staffRole: UserRole;
  prescriptionId?: string;
  notes?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  nameBn: string;
  role: UserRole;
  phone: string;
  email: string;
  status: 'Active' | 'Invited';
  lastActive: string;
  checksCompleted: number;
}

export interface PharmacyProfile {
  name: string;
  nameBn: string;
  ownerName: string;
  district: string;
  upazila: string;
  address: string;
  licenseRef: string;
  phone: string;
  email: string;
}
