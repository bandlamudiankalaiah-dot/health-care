import { RefreshCw, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { BloodPressureChart } from './components/BloodPressureChart';
import { DiagnosticListCard } from './components/DiagnosticListCard';
import { PatientProfileModal } from './components/PatientProfileModal';
import { PatientRightSidebar } from './components/PatientRightSidebar';
import { PatientsSidebar } from './components/PatientsSidebar';
import { SecondaryViews } from './components/SecondaryViews';
import { TopNavBar } from './components/TopNavBar';
import { VitalCards } from './components/VitalCards';
import { FALLBACK_PATIENTS } from './data/fallbackPatients';
import { fetchPatients } from './services/api';
import type { NavTab, PatientRecord, TimeframeOption } from './types/patient';

function pickDefaultPatientId(list: PatientRecord[]): string {
  const jessica = list.find((p) => p.name.toLowerCase() === 'jessica taylor');
  return jessica?.id ?? list[0]?.id ?? '';
}

export default function App() {
  const [patients, setPatients] = useState<PatientRecord[]>(FALLBACK_PATIENTS);
  const [selectedPatientId, setSelectedPatientId] = useState<string>(() =>
    pickDefaultPatientId(FALLBACK_PATIENTS)
  );
  const [activeTab, setActiveTab] = useState<NavTab>('Patients');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeframe, setTimeframe] = useState<TimeframeOption>('6');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [apiNotice, setApiNotice] = useState<string | null>(null);
  const [profileModalPatient, setProfileModalPatient] =
    useState<PatientRecord | null>(null);

  const loadPatients = useCallback(async (isManualRetry = false) => {
    if (isManualRetry) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }

    const result = await fetchPatients();
    setPatients(result.patients);
    setSelectedPatientId((currentId) => {
      const stillExists = result.patients.some((p) => p.id === currentId);
      return stillExists ? currentId : pickDefaultPatientId(result.patients);
    });
    setApiNotice(result.source === 'fallback' && result.notice ? result.notice : null);
    setIsLoading(false);
    setIsRefreshing(false);
  }, []);

  useEffect(() => {
    void loadPatients(false);
  }, [loadPatients]);

  const filteredPatients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.gender.toLowerCase().includes(q) ||
        String(p.age).includes(q)
    );
  }, [patients, searchQuery]);

  const selectedPatient = useMemo(() => {
    return (
      patients.find((p) => p.id === selectedPatientId) ??
      patients[0] ??
      FALLBACK_PATIENTS[3]
    );
  }, [patients, selectedPatientId]);

  const latestDiagnosisEntry = useMemo(() => {
    const history = selectedPatient?.diagnosis_history ?? [];
    return history[history.length - 1];
  }, [selectedPatient]);

  return (
    <div className="min-h-screen bg-[#F6F7F8] text-[#072635]">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-5 py-[18px] space-y-6">
        <TopNavBar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onRefreshPatients={() => void loadPatients(true)}
          isRefreshing={isRefreshing}
        />

        {apiNotice && (
          <div
            role="status"
            className="bg-white border border-[#E3E4E6] rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#707070]"
          >
            <span>{apiNotice}</span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => void loadPatients(true)}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F6F7F8] text-[#072635] font-bold hover:bg-[#D8FCF7] transition-colors cursor-pointer disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>Retry Live API</span>
              </button>
              <button
                type="button"
                onClick={() => setApiNotice(null)}
                aria-label="Dismiss notice"
                className="p-1 rounded-full hover:bg-[#F6F7F8] text-[#707070] hover:text-[#072635] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'Patients' ? (
          <main className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[315px_minmax(0,1fr)_325px] 2xl:grid-cols-[367px_minmax(0,1fr)_367px] gap-6 xl:gap-7 items-start">
            {/* Left Sidebar: Patients List */}
            <PatientsSidebar
              patients={filteredPatients}
              selectedPatientId={selectedPatient.id}
              onSelectPatient={(patient) => setSelectedPatientId(patient.id)}
              onInspectProfile={(patient) => setProfileModalPatient(patient)}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              isLoading={isLoading}
            />

            {/* Center Content Area: Diagnosis History + Diagnostic List */}
            <div className="flex-1 min-w-0 w-full space-y-6">
              {/* Card 1: Diagnosis History */}
              <section
                aria-labelledby="diagnosis-history-heading"
                className="bg-white rounded-2xl border border-[#EDEDED] p-5 sm:p-6"
              >
                <h1
                  id="diagnosis-history-heading"
                  className="text-2xl font-extrabold text-[#072635] mb-5"
                >
                  Diagnosis History
                </h1>

                {isLoading ? (
                  <div className="space-y-5 animate-pulse">
                    <div className="h-[280px] bg-[#F4F0FE] rounded-xl" />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div className="h-52 bg-[#E0F3FA] rounded-xl" />
                      <div className="h-52 bg-[#FFE6E9] rounded-xl" />
                      <div className="h-52 bg-[#FFE6F1] rounded-xl" />
                    </div>
                  </div>
                ) : (
                  <>
                    <BloodPressureChart
                      history={selectedPatient.diagnosis_history}
                      timeframe={timeframe}
                      onTimeframeChange={setTimeframe}
                    />
                    <VitalCards latestEntry={latestDiagnosisEntry} />
                  </>
                )}
              </section>

              {/* Card 2: Diagnostic List */}
              <DiagnosticListCard
                diagnostics={selectedPatient.diagnostic_list}
                isLoading={isLoading}
              />
            </div>

            {/* Right Sidebar: Patient Profile Summary & Lab Results */}
            <PatientRightSidebar
              patient={selectedPatient}
              isLoading={isLoading}
              onShowAllInfo={() => setProfileModalPatient(selectedPatient)}
            />
          </main>
        ) : (
          <main>
            <SecondaryViews
              activeTab={activeTab}
              patients={patients}
              onOpenPatient={(patient) => {
                setSelectedPatientId(patient.id);
                setActiveTab('Patients');
              }}
              onBackToPatients={() => setActiveTab('Patients')}
            />
          </main>
        )}
      </div>

      {profileModalPatient && (
        <PatientProfileModal
          patient={profileModalPatient}
          onClose={() => setProfileModalPatient(null)}
        />
      )}
    </div>
  );
}
