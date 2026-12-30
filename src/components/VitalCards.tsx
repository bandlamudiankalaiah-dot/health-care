import type { DiagnosisHistoryEntry } from '../types/patient';
import {
  HeartBpmIcon,
  LungsIcon,
  ThermometerIcon,
  TriangleIndicator,
} from './MedicalIcons';

interface VitalCardsProps {
  latestEntry?: DiagnosisHistoryEntry;
}

function renderVitalStatus(levels: string) {
  const lower = levels.toLowerCase();
  if (lower.includes('higher')) {
    return (
      <div className="flex items-center gap-2 text-sm text-[#072635]">
        <TriangleIndicator direction="up" />
        <span>{levels}</span>
      </div>
    );
  }
  if (lower.includes('lower')) {
    return (
      <div className="flex items-center gap-2 text-sm text-[#072635]">
        <TriangleIndicator direction="down" />
        <span>{levels}</span>
      </div>
    );
  }
  return <div className="text-sm text-[#072635]">{levels}</div>;
}

export function VitalCards({ latestEntry }: VitalCardsProps) {
  const respiratory = latestEntry?.respiratory_rate ?? { value: 20, levels: 'Normal' };
  const temperature = latestEntry?.temperature ?? { value: 98.6, levels: 'Normal' };
  const heartRate = latestEntry?.heart_rate ?? { value: 78, levels: 'Lower than Average' };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-5">
      {/* Respiratory Rate */}
      <div className="bg-[#E0F3FA] rounded-xl p-4 sm:p-5 flex flex-col justify-between">
        <div className="mb-4">
          <LungsIcon className="w-24 h-24" />
        </div>
        <div>
          <p className="text-base font-medium text-[#072635] mb-1">Respiratory Rate</p>
          <p className="text-[30px] leading-tight font-extrabold text-[#072635] tabular-nums mb-3">
            {respiratory.value} bpm
          </p>
          {renderVitalStatus(respiratory.levels)}
        </div>
      </div>

      {/* Temperature */}
      <div className="bg-[#FFE6E9] rounded-xl p-4 sm:p-5 flex flex-col justify-between">
        <div className="mb-4">
          <ThermometerIcon className="w-24 h-24" />
        </div>
        <div>
          <p className="text-base font-medium text-[#072635] mb-1">Temperature</p>
          <p className="text-[30px] leading-tight font-extrabold text-[#072635] tabular-nums mb-3">
            {temperature.value}°F
          </p>
          {renderVitalStatus(temperature.levels)}
        </div>
      </div>

      {/* Heart Rate */}
      <div className="bg-[#FFE6F1] rounded-xl p-4 sm:p-5 flex flex-col justify-between">
        <div className="mb-4">
          <HeartBpmIcon className="w-24 h-24" />
        </div>
        <div>
          <p className="text-base font-medium text-[#072635] mb-1">Heart Rate</p>
          <p className="text-[30px] leading-tight font-extrabold text-[#072635] tabular-nums mb-3">
            {heartRate.value} bpm
          </p>
          {renderVitalStatus(heartRate.levels)}
        </div>
      </div>
    </div>
  );
}
