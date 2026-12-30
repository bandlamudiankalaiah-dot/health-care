import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartData,
  type ChartOptions,
} from 'chart.js';
import { ChevronDown } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Line } from 'react-chartjs-2';
import type { DiagnosisHistoryEntry, TimeframeOption } from '../types/patient';
import { TriangleIndicator } from './MedicalIcons';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

interface BloodPressureChartProps {
  history: DiagnosisHistoryEntry[];
  timeframe: TimeframeOption;
  onTimeframeChange: (timeframe: TimeframeOption) => void;
}

function formatMonthLabel(month: string, year: number): string {
  return `${month.slice(0, 3)}, ${year}`;
}

function renderLevelBadge(levels: string) {
  const lower = levels.toLowerCase();
  if (lower.includes('higher')) {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-[#072635]">
        <TriangleIndicator direction="up" />
        <span>{levels}</span>
      </span>
    );
  }
  if (lower.includes('lower')) {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-[#072635]">
        <TriangleIndicator direction="down" />
        <span>{levels}</span>
      </span>
    );
  }
  return <span className="text-sm text-[#072635]">{levels}</span>;
}

export function BloodPressureChart({
  history,
  timeframe,
  onTimeframeChange,
}: BloodPressureChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const visibleEntries = useMemo(() => {
    const count = Number(timeframe);
    if (history.length <= count) return history;
    return history.slice(history.length - count);
  }, [history, timeframe]);

  const chartData: ChartData<'line'> = useMemo(
    () => ({
      labels: visibleEntries.map((entry) =>
        formatMonthLabel(entry.month, entry.year)
      ),
      datasets: [
        {
          label: 'Systolic',
          data: visibleEntries.map(
            (entry) => entry.blood_pressure.systolic.value
          ),
          borderColor: '#E66FD2',
          backgroundColor: '#C26EB4',
          borderWidth: 2,
          tension: 0.4,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointBackgroundColor: '#E66FD2',
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 1.5,
          pointHoverBackgroundColor: '#C26EB4',
          pointHoverBorderColor: '#FFFFFF',
          pointHoverBorderWidth: 2,
        },
        {
          label: 'Diastolic',
          data: visibleEntries.map(
            (entry) => entry.blood_pressure.diastolic.value
          ),
          borderColor: '#8C6FE6',
          backgroundColor: '#7E6CAB',
          borderWidth: 2,
          tension: 0.4,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointBackgroundColor: '#8C6FE6',
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 1.5,
          pointHoverBackgroundColor: '#7E6CAB',
          pointHoverBorderColor: '#FFFFFF',
          pointHoverBorderWidth: 2,
        },
      ],
    }),
    [visibleEntries]
  );

  const chartOptions: ChartOptions<'line'> = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false,
      },
      onHover: (_event, elements) => {
        if (elements.length > 0) {
          setHoveredIdx(elements[0].index);
        } else {
          setHoveredIdx(null);
        }
      },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: '#072635',
          titleColor: '#FFFFFF',
          bodyColor: '#FFFFFF',
          padding: 10,
          cornerRadius: 10,
          titleFont: {
            family: 'Manrope, sans-serif',
            size: 12,
            weight: 'bold',
          },
          bodyFont: {
            family: 'Manrope, sans-serif',
            size: 12,
          },
          displayColors: true,
          boxWidth: 8,
          boxHeight: 8,
          usePointStyle: true,
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
          border: {
            display: false,
          },
          ticks: {
            color: '#072635',
            font: {
              family: 'Manrope, sans-serif',
              size: 12,
              weight: 400,
            },
            maxRotation: 0,
            autoSkip: true,
            maxTicksLimit: 7,
          },
        },
        y: {
          min: 60,
          max: 180,
          border: {
            display: false,
          },
          grid: {
            color: '#CBC8D4',
            lineWidth: 1,
          },
          ticks: {
            stepSize: 20,
            color: '#072635',
            padding: 8,
            font: {
              family: 'Manrope, sans-serif',
              size: 12,
              weight: 400,
            },
          },
        },
      },
    }),
    []
  );

  const activeIndex =
    hoveredIdx !== null && hoveredIdx < visibleEntries.length
      ? hoveredIdx
      : visibleEntries.length - 1;
  const activeEntry = visibleEntries[activeIndex];

  return (
    <div className="bg-[#F4F0FE] rounded-xl p-4 sm:p-5 flex flex-col xl:flex-row gap-6">
      {/* Chart column */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="text-lg font-bold text-[#072635]">Blood Pressure</h3>

          <div className="relative">
            <label htmlFor="bp-timeframe" className="sr-only">
              Select blood pressure timeframe
            </label>
            <select
              id="bp-timeframe"
              value={timeframe}
              onChange={(e) => {
                setHoveredIdx(null);
                onTimeframeChange(e.target.value as TimeframeOption);
              }}
              className="appearance-none bg-transparent pr-7 pl-2 py-1 text-sm font-normal text-[#072635] rounded-lg cursor-pointer hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E6CAB] transition-colors whitespace-nowrap"
            >
              <option value="3">Last 3 months</option>
              <option value="6">Last 6 months</option>
              <option value="12">Last 12 months</option>
            </select>
            <ChevronDown
              className="w-4 h-4 text-[#072635] pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
          </div>
        </div>

        {visibleEntries.length === 0 ? (
          <div className="h-[224px] flex items-center justify-center text-sm text-[#707070]">
            No blood pressure readings recorded for this period.
          </div>
        ) : (
          <div
            className="h-[224px] w-full"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <Line data={chartData} options={chartOptions} />
          </div>
        )}
      </div>

      {/* Right-side Systolic & Diastolic Summary Callouts */}
      {activeEntry && (
        <div className="xl:w-[208px] shrink-0 flex flex-col justify-start pt-1">
          {hoveredIdx !== null && (
            <p className="text-xs font-bold text-[#7E6CAB] mb-2">
              {formatMonthLabel(activeEntry.month, activeEntry.year)}
            </p>
          )}

          {/* Systolic Callout */}
          <div className="pb-4 border-b border-[#CBC8D4]">
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className="w-3.5 h-3.5 rounded-full bg-[#E66FD2] border border-white shrink-0"
                aria-hidden="true"
              />
              <span className="text-sm font-bold text-[#072635]">Systolic</span>
            </div>
            <div className="text-[22px] leading-tight font-bold text-[#072635] tabular-nums mb-1.5">
              {activeEntry.blood_pressure.systolic.value}
            </div>
            {renderLevelBadge(activeEntry.blood_pressure.systolic.levels)}
          </div>

          {/* Diastolic Callout */}
          <div className="pt-4">
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className="w-3.5 h-3.5 rounded-full bg-[#8C6FE6] border border-white shrink-0"
                aria-hidden="true"
              />
              <span className="text-sm font-bold text-[#072635]">Diastolic</span>
            </div>
            <div className="text-[22px] leading-tight font-bold text-[#072635] tabular-nums mb-1.5">
              {activeEntry.blood_pressure.diastolic.value}
            </div>
            {renderLevelBadge(activeEntry.blood_pressure.diastolic.levels)}
          </div>
        </div>
      )}
    </div>
  );
}
