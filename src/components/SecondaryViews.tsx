import { ArrowLeft, Calendar, CheckCircle2, Clock, CreditCard, MessageSquare, Users } from 'lucide-react';
import { useState } from 'react';
import type { NavTab, PatientRecord } from '../types/patient';
import { PatientAvatar } from './PatientAvatar';

interface SecondaryViewsProps {
  activeTab: Exclude<NavTab, 'Patients'>;
  patients: PatientRecord[];
  onOpenPatient: (patient: PatientRecord) => void;
  onBackToPatients: () => void;
}

export function SecondaryViews({
  activeTab,
  patients,
  onOpenPatient,
  onBackToPatients,
}: SecondaryViewsProps) {
  const [messageInput, setMessageInput] = useState('');
  const [activeThreadIndex, setActiveThreadIndex] = useState(0);
  const [sentMessages, setSentMessages] = useState<Record<number, string[]>>({});

  if (activeTab === 'Overview') {
    const elevatedCount = patients.filter((p) => {
      const latest = p.diagnosis_history[p.diagnosis_history.length - 1];
      return latest && latest.blood_pressure.systolic.value >= 130;
    }).length;

    const totalDiagnoses = patients.reduce(
      (sum, p) => sum + p.diagnostic_list.length,
      0
    );

    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl border border-[#EDEDED] p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-[#072635]">Clinic Overview</h1>
            <p className="text-sm text-[#707070] mt-1">
              Active patient roster summary and blood pressure screening metrics.
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToPatients}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#01F0D0] text-sm font-bold text-[#072635] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Users className="w-4 h-4" aria-hidden="true" />
            <span>Open Patient Workspace</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-[#E0F3FA] rounded-2xl p-5">
            <p className="text-sm font-medium text-[#072635] mb-1">Active Patients</p>
            <p className="text-3xl font-extrabold text-[#072635] tabular-nums">{patients.length}</p>
            <p className="text-xs text-[#072635]/80 mt-2">General Practice Roster</p>
          </div>
          <div className="bg-[#FFE6E9] rounded-2xl p-5">
            <p className="text-sm font-medium text-[#072635] mb-1">Elevated BP Watch</p>
            <p className="text-3xl font-extrabold text-[#072635] tabular-nums">{elevatedCount}</p>
            <p className="text-xs text-[#072635]/80 mt-2">Systolic ≥ 130 mmHg</p>
          </div>
          <div className="bg-[#FFE6F1] rounded-2xl p-5">
            <p className="text-sm font-medium text-[#072635] mb-1">Tracked Conditions</p>
            <p className="text-3xl font-extrabold text-[#072635] tabular-nums">{totalDiagnoses}</p>
            <p className="text-xs text-[#072635]/80 mt-2">Across Diagnostic Lists</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#EDEDED] p-6">
          <h2 className="text-lg font-extrabold text-[#072635] mb-4">Recent Patient Check-ins</h2>
          <div className="divide-y divide-[#EDEDED]">
            {patients.slice(0, 6).map((patient) => {
              const latest = patient.diagnosis_history[patient.diagnosis_history.length - 1];
              return (
                <div
                  key={patient.id}
                  className="py-3.5 flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <PatientAvatar
                      src={patient.profile_picture}
                      name={patient.name}
                      sizeClass="w-11 h-11"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#072635]">{patient.name}</p>
                      <p className="text-xs text-[#707070] tabular-nums">
                        {patient.gender}, {patient.age} · {patient.insurance_type}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    {latest && (
                      <div className="text-right tabular-nums">
                        <p className="text-sm font-bold text-[#072635]">
                          {latest.blood_pressure.systolic.value}/{latest.blood_pressure.diastolic.value} mmHg
                        </p>
                        <p className="text-xs text-[#707070]">
                          {latest.month} {latest.year}
                        </p>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenPatient(patient)}
                      className="px-4 py-2 rounded-full bg-[#D8FCF7] text-xs font-bold text-[#072635] hover:bg-[#01F0D0] transition-colors cursor-pointer"
                    >
                      Inspect Chart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'Schedule') {
    const appointments = patients.slice(0, 6).map((p, idx) => ({
      time: `${9 + idx}:00 AM`,
      patient: p,
      visitType: p.diagnostic_list[0]?.name ?? 'Annual Wellness Exam',
      room: `Exam Room ${idx + 1}`,
    }));

    return (
      <div className="bg-white rounded-2xl border border-[#EDEDED] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EDEDED]">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-[#072635]" aria-hidden="true" />
            <div>
              <h1 className="text-2xl font-extrabold text-[#072635]">Today&apos;s Schedule</h1>
              <p className="text-sm text-[#707070]">Dr. Jose Simmons · General Practice Clinic</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onBackToPatients}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F6F7F8] text-sm font-bold text-[#072635] hover:bg-[#D8FCF7] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Patients</span>
          </button>
        </div>

        <div className="divide-y divide-[#EDEDED] mt-2">
          {appointments.map((appt) => (
            <div
              key={appt.patient.id}
              className="py-4 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#072635] tabular-nums w-24">
                  <Clock className="w-4 h-4 text-[#707070]" aria-hidden="true" />
                  {appt.time}
                </span>
                <PatientAvatar
                  src={appt.patient.profile_picture}
                  name={appt.patient.name}
                  sizeClass="w-11 h-11"
                />
                <div>
                  <p className="text-sm font-bold text-[#072635]">{appt.patient.name}</p>
                  <p className="text-xs text-[#707070]">
                    {appt.visitType} · {appt.room}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenPatient(appt.patient)}
                className="px-4 py-2 rounded-full bg-[#D8FCF7] text-xs font-bold text-[#072635] hover:bg-[#01F0D0] transition-colors cursor-pointer"
              >
                Open Patient Record
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeTab === 'Message') {
    const threads = patients.slice(0, 4).map((p, idx) => ({
      patient: p,
      preview:
        idx === 0
          ? 'Checking in about my updated blood pressure readings from this week.'
          : idx === 1
            ? 'Could I get a copy of my latest lab results before Friday?'
            : 'Thank you for adjusting my prescription schedule.',
      time: idx === 0 ? '10:15 AM' : idx === 1 ? 'Yesterday' : 'Mar 24',
    }));

    const activeThread = threads[activeThreadIndex] ?? threads[0];
    const extraReplies = sentMessages[activeThreadIndex] ?? [];

    return (
      <div className="bg-white rounded-2xl border border-[#EDEDED] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[520px]">
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#EDEDED] p-5">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-extrabold text-[#072635]">Messages</h1>
            <button
              type="button"
              onClick={onBackToPatients}
              className="text-xs font-bold text-[#072635] hover:underline cursor-pointer"
            >
              Patients View
            </button>
          </div>
          <div className="space-y-1.5">
            {threads.map((thread, idx) => (
              <button
                key={thread.patient.id}
                type="button"
                onClick={() => setActiveThreadIndex(idx)}
                className={`w-full p-3 rounded-xl text-left flex items-start gap-3 transition-colors cursor-pointer ${
                  activeThreadIndex === idx ? 'bg-[#D8FCF7]' : 'hover:bg-[#F6F7F8]'
                }`}
              >
                <PatientAvatar
                  src={thread.patient.profile_picture}
                  name={thread.patient.name}
                  sizeClass="w-10 h-10"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#072635] truncate">
                      {thread.patient.name}
                    </p>
                    <span className="text-xs text-[#707070] shrink-0">{thread.time}</span>
                  </div>
                  <p className="text-xs text-[#707070] truncate mt-0.5">{thread.preview}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col justify-between p-6">
          {activeThread && (
            <>
              <div className="flex items-center justify-between pb-4 border-b border-[#EDEDED]">
                <div className="flex items-center gap-3">
                  <PatientAvatar
                    src={activeThread.patient.profile_picture}
                    name={activeThread.patient.name}
                    sizeClass="w-11 h-11"
                  />
                  <div>
                    <p className="text-base font-bold text-[#072635]">
                      {activeThread.patient.name}
                    </p>
                    <p className="text-xs text-[#707070]">
                      {activeThread.patient.gender}, {activeThread.patient.age}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPatient(activeThread.patient)}
                  className="px-4 py-2 rounded-full bg-[#F6F7F8] text-xs font-bold text-[#072635] hover:bg-[#D8FCF7] transition-colors cursor-pointer"
                >
                  View Chart
                </button>
              </div>

              <div className="py-6 space-y-4 flex-1">
                <div className="max-w-md bg-[#F6F7F8] rounded-2xl p-4 text-sm text-[#072635]">
                  <p>{activeThread.preview}</p>
                  <p className="text-xs text-[#707070] mt-2">{activeThread.time}</p>
                </div>
                {extraReplies.map((msg, i) => (
                  <div
                    key={i}
                    className="ml-auto max-w-md bg-[#D8FCF7] rounded-2xl p-4 text-sm text-[#072635]"
                  >
                    <p>{msg}</p>
                    <p className="text-xs text-[#707070] mt-2">Sent just now</p>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const trimmed = messageInput.trim();
                  if (!trimmed) return;
                  setSentMessages((prev) => ({
                    ...prev,
                    [activeThreadIndex]: [...(prev[activeThreadIndex] ?? []), trimmed],
                  }));
                  setMessageInput('');
                }}
                className="flex items-center gap-3 pt-4 border-t border-[#EDEDED]"
              >
                <MessageSquare className="w-5 h-5 text-[#707070] shrink-0" aria-hidden="true" />
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder={`Reply to ${activeThread.patient.name}...`}
                  className="flex-1 bg-[#F6F7F8] border border-[#E3E4E6] rounded-full px-4 py-2.5 text-sm text-[#072635] focus:outline-none focus:bg-white focus:border-[#072635]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-[#01F0D0] text-sm font-bold text-[#072635] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Send
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    );
  }

  // Transactions Tab
  const transactions = patients.slice(0, 6).map((p, idx) => ({
    id: `INV-2024-${1042 + idx}`,
    patient: p,
    service: idx % 2 === 0 ? 'Comprehensive Vital & Lab Review' : 'Follow-up Consultation',
    amount: idx % 2 === 0 ? '$240.00' : '$150.00',
    status: idx === 2 ? 'Pending Insurance' : 'Settled',
  }));

  return (
    <div className="bg-white rounded-2xl border border-[#EDEDED] p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EDEDED]">
        <div className="flex items-center gap-3">
          <CreditCard className="w-6 h-6 text-[#072635]" aria-hidden="true" />
          <div>
            <h1 className="text-2xl font-extrabold text-[#072635]">Billing &amp; Transactions</h1>
            <p className="text-sm text-[#707070]">Insurance claims and patient visit settlements</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onBackToPatients}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F6F7F8] text-sm font-bold text-[#072635] hover:bg-[#D8FCF7] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Patients</span>
        </button>
      </div>

      <div className="overflow-x-auto mt-4">
        <div className="min-w-[600px]">
          <div className="grid grid-cols-12 gap-4 bg-[#F6F7F8] rounded-full px-5 py-3 text-sm font-bold text-[#072635]">
            <div className="col-span-2">Invoice</div>
            <div className="col-span-3">Patient</div>
            <div className="col-span-4">Service</div>
            <div className="col-span-1 text-right">Amount</div>
            <div className="col-span-2 text-right">Status</div>
          </div>
          <div className="divide-y divide-[#EDEDED]">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="grid grid-cols-12 gap-4 px-5 py-4 text-sm text-[#072635] items-center"
              >
                <div className="col-span-2 font-medium tabular-nums">{tx.id}</div>
                <div className="col-span-3 font-bold">
                  <button
                    type="button"
                    onClick={() => onOpenPatient(tx.patient)}
                    className="hover:underline text-left cursor-pointer"
                  >
                    {tx.patient.name}
                  </button>
                </div>
                <div className="col-span-4 text-[#707070]">{tx.service}</div>
                <div className="col-span-1 text-right font-bold tabular-nums">{tx.amount}</div>
                <div className="col-span-2 text-right inline-flex items-center justify-end gap-1.5 text-xs font-semibold">
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${
                      tx.status === 'Settled' ? 'text-[#072635]' : 'text-[#707070]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{tx.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
