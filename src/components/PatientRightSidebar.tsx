import { Calendar, Download, Phone, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import type { PatientRecord } from '../types/patient';
import { PatientAvatar } from './PatientAvatar';

interface PatientRightSidebarProps {
  patient: PatientRecord;
  isLoading: boolean;
  onShowAllInfo: () => void;
}

function GenderGlyph({ gender }: { gender: string }) {
  const isMale = gender.toLowerCase() === 'male';
  if (isMale) {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#072635"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="10" cy="14" r="5" />
        <path d="M19 5l-5.4 5.4" />
        <path d="M15 5h4v4" />
      </svg>
    );
  }
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#072635"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="9" r="5" />
      <path d="M12 14v7" />
      <path d="M9 18h6" />
    </svg>
  );
}

export function PatientRightSidebar({
  patient,
  isLoading,
  onShowAllInfo,
}: PatientRightSidebarProps) {
  const [downloadedLab, setDownloadedLab] = useState<string | null>(null);

  const handleDownloadLab = (labName: string) => {
    const content = [
      'Tech.Care Clinical Lab Summary',
      `Patient: ${patient.name} (${patient.gender}, ${patient.age})`,
      `Date of Birth: ${patient.date_of_birth}`,
      `Insurance: ${patient.insurance_type}`,
      `Lab Report: ${labName}`,
      'Status: Verified',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${patient.name.toLowerCase().replace(/\s+/g, '-')}-${labName.toLowerCase().replace(/\s+/g, '-')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setDownloadedLab(labName);
    setTimeout(() => setDownloadedLab(null), 2000);
  };

  return (
    <aside
      aria-label="Patient profile and lab results"
      className="w-full lg:col-start-2 xl:col-start-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-6 items-start"
    >
      {/* Patient Profile Summary Card */}
      <section className="bg-white rounded-2xl border border-[#EDEDED] p-6">
        {isLoading ? (
          <div className="animate-pulse flex flex-col items-center space-y-4 py-4">
            <div className="w-44 h-44 rounded-full bg-[#EDEDED]" />
            <div className="h-6 w-40 bg-[#EDEDED] rounded" />
            <div className="w-full space-y-4 pt-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F6F7F8]" />
                  <div className="space-y-1.5 flex-1">
                    <div className="h-3 w-20 bg-[#F6F7F8] rounded" />
                    <div className="h-3.5 w-32 bg-[#EDEDED] rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col items-center text-center">
              <PatientAvatar
                src={patient.profile_picture}
                name={patient.name}
                sizeClass="w-44 h-44 xl:w-[196px] xl:h-[196px]"
              />
              <h2 className="text-2xl font-extrabold text-[#072635] mt-5 mb-6">
                {patient.name}
              </h2>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-[42px] h-[42px] rounded-full bg-[#F6F7F8] flex items-center justify-center shrink-0">
                  <Calendar className="w-[18px] h-[18px] text-[#072635]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#072635]">Date Of Birth</p>
                  <p className="text-sm font-bold text-[#072635] truncate">
                    {patient.date_of_birth}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-[42px] h-[42px] rounded-full bg-[#F6F7F8] flex items-center justify-center shrink-0">
                  <GenderGlyph gender={patient.gender} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#072635]">Gender</p>
                  <p className="text-sm font-bold text-[#072635] truncate">
                    {patient.gender}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-[42px] h-[42px] rounded-full bg-[#F6F7F8] flex items-center justify-center shrink-0">
                  <Phone className="w-[18px] h-[18px] text-[#072635]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#072635]">Contact Info.</p>
                  <p className="text-sm font-bold text-[#072635] tabular-nums truncate">
                    {patient.phone_number}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-[42px] h-[42px] rounded-full bg-[#F6F7F8] flex items-center justify-center shrink-0">
                  <Phone className="w-[18px] h-[18px] text-[#072635]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#072635]">Emergency Contacts</p>
                  <p className="text-sm font-bold text-[#072635] tabular-nums truncate">
                    {patient.emergency_contact}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-[42px] h-[42px] rounded-full bg-[#F6F7F8] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-[18px] h-[18px] text-[#072635]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#072635]">Insurance Provider</p>
                  <p className="text-sm font-bold text-[#072635] truncate">
                    {patient.insurance_type}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={onShowAllInfo}
                className="px-10 py-3 rounded-full bg-[#01F0D0] text-sm font-bold text-[#072635] hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#072635]"
              >
                Show All Information
              </button>
            </div>
          </>
        )}
      </section>

      {/* Lab Results Card */}
      <section className="bg-white rounded-2xl border border-[#EDEDED] p-6">
        <h2 className="text-2xl font-extrabold text-[#072635] mb-4">Lab Results</h2>

        {isLoading ? (
          <div className="space-y-2.5 animate-pulse">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="h-9 bg-[#F6F7F8] rounded-lg" />
            ))}
          </div>
        ) : patient.lab_results.length === 0 ? (
          <p className="text-sm text-[#707070]">No lab results recorded.</p>
        ) : (
          <ul className="max-h-[210px] overflow-y-auto techcare-scrollbar space-y-1 pr-1">
            {patient.lab_results.map((lab) => {
              const isSaved = downloadedLab === lab;
              return (
                <li key={lab}>
                  <button
                    type="button"
                    onClick={() => handleDownloadLab(lab)}
                    aria-label={`Download ${lab}`}
                    className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg text-left text-sm text-[#072635] hover:bg-[#F6F7F8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#072635]"
                  >
                    <span className="truncate font-normal">{lab}</span>
                    <span className="inline-flex items-center gap-1.5 shrink-0 text-xs font-bold text-[#072635]">
                      {isSaved && <span>Saved</span>}
                      <Download className="w-[18px] h-[18px]" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </aside>
  );
}
