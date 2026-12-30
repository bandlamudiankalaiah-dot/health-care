import type { DiagnosticItem } from '../types/patient';

interface DiagnosticListCardProps {
  diagnostics: DiagnosticItem[];
  isLoading: boolean;
}

export function DiagnosticListCard({ diagnostics, isLoading }: DiagnosticListCardProps) {
  return (
    <section
      aria-labelledby="diagnostic-list-heading"
      className="bg-white rounded-2xl border border-[#EDEDED] p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-4 mb-5">
        <h2
          id="diagnostic-list-heading"
          className="text-2xl font-extrabold text-[#072635]"
        >
          Diagnostic List
        </h2>
        {!isLoading && (
          <span className="text-xs font-medium text-[#707070] tabular-nums">
            {diagnostics.length} {diagnostics.length === 1 ? 'condition' : 'conditions'}
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3 animate-pulse">
          <div className="h-11 bg-[#F6F7F8] rounded-full" />
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="h-12 bg-[#F6F7F8]/60 rounded-lg" />
          ))}
        </div>
      ) : diagnostics.length === 0 ? (
        <div className="py-10 text-center text-sm text-[#707070]">
          No active or historical diagnoses on file for this patient.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <div className="min-w-[540px]">
            {/* Rounded Header Row */}
            <div className="grid grid-cols-12 gap-4 bg-[#F6F7F8] rounded-full px-5 py-3.5 text-sm font-bold text-[#072635]">
              <div className="col-span-4">Problem/Diagnosis</div>
              <div className="col-span-5">Description</div>
              <div className="col-span-3">Status</div>
            </div>

            {/* Scrollable Body */}
            <div className="max-h-[260px] overflow-y-auto techcare-scrollbar divide-y divide-[#EDEDED] mt-1">
              {diagnostics.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="grid grid-cols-12 gap-4 px-5 py-4 text-sm text-[#072635] items-center hover:bg-[#F6F7F8]/70 transition-colors"
                >
                  <div className="col-span-4 font-medium text-[#072635] pr-2">
                    {item.name}
                  </div>
                  <div className="col-span-5 text-[#072635]/90 pr-2">
                    {item.description}
                  </div>
                  <div className="col-span-3 font-medium text-[#072635]">
                    {item.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
