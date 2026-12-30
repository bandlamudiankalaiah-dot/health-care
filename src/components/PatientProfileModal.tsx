import { Calendar, Download, Phone, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import type { PatientRecord } from '../types/patient';
import { PatientAvatar } from './PatientAvatar';

interface PatientProfileModalProps {
  patient: PatientRecord;
  onClose: () => void;
}

export function PatientProfileModal({ patient, onClose }: PatientProfileModalProps) {
  const [downloadedItem, setDownloadedItem] = useState<string | null>(null);

  const handleDownloadLab = (labName: string) => {
    const content = [
      `Tech.Care Clinical Lab Summary`,
      `Patient: ${patient.name} (${patient.gender}, ${patient.age})`,
      `Date of Birth: ${patient.date_of_birth}`,
      `Insurance: ${patient.insurance_type}`,
      `Report: ${labName}`,
      `Status: Verified`,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${patient.name.toLowerCase().replace(/\s+/g, '-')}-${labName.toLowerCase().replace(/\s+/g, '-')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setDownloadedItem(labName);
    setTimeout(() => setDownloadedItem(null), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#072635]/40 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="patient-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl border border-[#EDEDED] w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto techcare-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#EDEDED]">
          <div className="flex items-center gap-4">
            <PatientAvatar
              src={patient.profile_picture}
              name={patient.name}
              sizeClass="w-16 h-16"
            />
            <div>
              <h3 id="patient-modal-title" className="text-xl font-extrabold text-[#072635]">
                {patient.name}
              </h3>
              <p className="text-sm text-[#707070] tabular-nums">
                {patient.gender} · {patient.age} years old
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close patient details"
            className="p-2 rounded-full text-[#072635] hover:bg-[#F6F7F8] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Demographics & Contact */}
        <div className="py-5 space-y-4 border-b border-[#EDEDED]">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#F6F7F8] flex items-center justify-center shrink-0">
              <Calendar className="w-4 h-4 text-[#072635]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-[#707070]">Date of Birth</p>
              <p className="text-sm font-bold text-[#072635]">{patient.date_of_birth}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#F6F7F8] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 text-[#072635]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-[#707070]">Contact Info</p>
              <p className="text-sm font-bold text-[#072635] tabular-nums">
                {patient.phone_number}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#F6F7F8] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 text-[#072635]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-[#707070]">Emergency Contact</p>
              <p className="text-sm font-bold text-[#072635] tabular-nums">
                {patient.emergency_contact}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#F6F7F8] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#072635]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-[#707070]">Insurance Provider</p>
              <p className="text-sm font-bold text-[#072635]">{patient.insurance_type}</p>
            </div>
          </div>
        </div>

        {/* Lab Results */}
        <div className="pt-5">
          <h4 className="text-base font-extrabold text-[#072635] mb-3">Lab Results</h4>
          {patient.lab_results.length === 0 ? (
            <p className="text-sm text-[#707070]">No lab reports attached.</p>
          ) : (
            <ul className="space-y-1.5">
              {patient.lab_results.map((lab) => (
                <li
                  key={lab}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-lg hover:bg-[#F6F7F8] transition-colors"
                >
                  <span className="text-sm text-[#072635] font-medium">{lab}</span>
                  <button
                    type="button"
                    onClick={() => handleDownloadLab(lab)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#072635] px-2.5 py-1.5 rounded-full hover:bg-[#D8FCF7] transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>{downloadedItem === lab ? 'Saved' : 'Download'}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
