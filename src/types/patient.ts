export interface VitalReading {
  value: number;
  levels: string;
}

export interface BloodPressureReading {
  systolic: VitalReading;
  diastolic: VitalReading;
}

export interface DiagnosisHistoryEntry {
  month: string;
  year: number;
  blood_pressure: BloodPressureReading;
  heart_rate: VitalReading;
  respiratory_rate: VitalReading;
  temperature: VitalReading;
}

export interface DiagnosticItem {
  name: string;
  description: string;
  status: string;
}

export interface PatientRecord {
  id: string;
  name: string;
  gender: 'Female' | 'Male' | string;
  age: number;
  profile_picture?: string;
  date_of_birth: string;
  phone_number: string;
  emergency_contact: string;
  insurance_type: string;
  diagnosis_history: DiagnosisHistoryEntry[];
  diagnostic_list: DiagnosticItem[];
  lab_results: string[];
}

export type NavTab = 'Overview' | 'Patients' | 'Schedule' | 'Message' | 'Transactions';

export type TimeframeOption = '3' | '6' | '12';
