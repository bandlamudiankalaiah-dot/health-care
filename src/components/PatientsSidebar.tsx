import { useEffect, useRef, useState } from 'react';
import { MoreHorizontal, Search, X } from 'lucide-react';
import type { PatientRecord } from '../types/patient';
import { PatientAvatar } from './PatientAvatar';

interface PatientsSidebarProps {
  patients: PatientRecord[];
  selectedPatientId: string;
  onSelectPatient: (patient: PatientRecord) => void;
  onInspectProfile: (patient: PatientRecord) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  isLoading: boolean;
}

export function PatientsSidebar({
  patients,
  selectedPatientId,
  onSelectPatient,
  onInspectProfile,
  searchQuery,
  onSearchChange,
  isLoading,
}: PatientsSidebarProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleToggleSearch = () => {
    if (searchOpen) {
      onSearchChange('');
      setSearchOpen(false);
      return;
    }
    setSearchOpen(true);
    requestAnimationFrame(() => searchInputRef.current?.focus());
  };

  return (
    <aside
      aria-label="Patients list"
      className="bg-white rounded-2xl border border-[#EDEDED] flex flex-col w-full lg:max-h-[1054px]"
    >
      {/* Sidebar Header */}
      <div className="px-5 pt-5 pb-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-extrabold text-[#072635]">Patients</h2>
          <button
            type="button"
            onClick={handleToggleSearch}
            aria-label={searchOpen ? 'Close patient search' : 'Search patients'}
            aria-expanded={searchOpen}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#072635] ${
              searchOpen || searchQuery
                ? 'bg-[#D8FCF7] text-[#072635]'
                : 'text-[#072635] hover:bg-[#F6F7F8]'
            }`}
          >
            {searchOpen ? (
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Search className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Search Filter Input (toggled by Search icon button) */}
        {(searchOpen || searchQuery) && (
          <div className="mt-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#707070] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    onSearchChange('');
                    setSearchOpen(false);
                  }
                }}
                placeholder="Search patients by name..."
                aria-label="Filter patients by name"
                className="w-full bg-[#F6F7F8] border border-[#E3E4E6] rounded-full pl-9 pr-9 py-2 text-sm text-[#072635] placeholder:text-[#707070] focus:outline-none focus:bg-white focus:border-[#072635] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#707070] hover:text-[#072635] hover:bg-[#E3E4E6]/60 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Scrollable Patient List */}
      <div
        ref={menuContainerRef}
        className="flex-1 overflow-y-auto techcare-scrollbar pb-3"
      >
        {isLoading ? (
          <div className="px-5 py-2 space-y-3" aria-label="Loading patients">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="flex items-center gap-3 py-2 animate-pulse">
                <div className="w-12 h-12 rounded-full bg-[#EDEDED] shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-3.5 w-32 bg-[#EDEDED] rounded" />
                  <div className="h-3 w-20 bg-[#F6F7F8] rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : patients.length === 0 ? (
          <div className="px-6 py-10 text-center">
            <p className="text-sm font-bold text-[#072635] mb-1">No matching patients</p>
            <p className="text-xs text-[#707070] mb-4">
              No records match &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="px-4 py-2 rounded-full bg-[#D8FCF7] text-xs font-bold text-[#072635] hover:bg-[#01F0D0] transition-colors cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-transparent">
            {patients.map((patient) => {
              const isSelected = patient.id === selectedPatientId;
              const isMenuOpen = openMenuId === patient.id;

              return (
                <li key={patient.id} className="relative">
                  <div
                    className={`flex items-center justify-between gap-2 px-5 py-3.5 transition-colors duration-150 ${
                      isSelected ? 'bg-[#D8FCF7]' : 'hover:bg-[#F6F7F8]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectPatient(patient);
                        setOpenMenuId(null);
                      }}
                      className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#072635] rounded-lg"
                    >
                      <PatientAvatar
                        src={patient.profile_picture}
                        name={patient.name}
                        sizeClass="w-12 h-12"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#072635] truncate">
                          {patient.name}
                        </p>
                        <p className="text-sm text-[#707070] truncate tabular-nums">
                          {patient.gender}, {patient.age}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenMenuId(isMenuOpen ? null : patient.id);
                      }}
                      aria-label={`More actions for ${patient.name}`}
                      aria-expanded={isMenuOpen}
                      className="w-9 h-9 rounded-full flex items-center justify-center text-[#072635] hover:bg-black/5 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#072635]"
                    >
                      <MoreHorizontal className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  {isMenuOpen && (
                    <div
                      role="menu"
                      className="absolute right-5 top-14 w-48 bg-white rounded-xl border border-[#E3E4E6] py-1.5 z-20 shadow-sm"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          onSelectPatient(patient);
                          setOpenMenuId(null);
                        }}
                        className="w-full px-3.5 py-2 text-left text-xs font-semibold text-[#072635] hover:bg-[#F6F7F8] cursor-pointer"
                      >
                        Load Diagnosis History
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          onSelectPatient(patient);
                          onInspectProfile(patient);
                          setOpenMenuId(null);
                        }}
                        className="w-full px-3.5 py-2 text-left text-xs font-semibold text-[#072635] hover:bg-[#F6F7F8] cursor-pointer"
                      >
                        View Contact &amp; Lab Results
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}
