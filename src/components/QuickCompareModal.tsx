import React from 'react';
import { X, ArrowRight } from 'lucide-react';
import { ModuleId } from '../types';

interface QuickCompareModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToModule: (id: ModuleId) => void;
}

const ROWS: {
  id: ModuleId;
  name: string;
  target: string;
  landmark: string;
  keyCheck: string;
  neverForget: string;
  topEmergency: string;
}[] = [
  {
    id: 'icc',
    name: 'ICC (Chest Tube)',
    target: 'Space around the lung (pleural space)',
    landmark: 'Safe Triangle · 4th–5th rib space · ABOVE lower rib',
    keyCheck: 'Water swing, air bubbles, hourly fluid & bottle below chest',
    neverForget: 'NEVER clamp a bubbling drain routinely (traps pressure in chest).',
    topEmergency: 'Tension pneumothorax / heavy bleeding / tube pulled out',
  },
  {
    id: 'tracheostomy',
    name: 'Tracheostomy',
    target: 'Front of windpipe below voice box (rings 2–4)',
    landmark: 'Below cricoid ring, directly in front of food pipe',
    keyCheck: 'Cuff pressure 20–30 cmH2O, moist air, inner liner & spare bedside kit',
    neverForget: 'NEVER clip on a speaking valve or cap while cuff is inflated.',
    topEmergency: 'Mucus plug blockage / tube slipped out / pulsing neck bleed',
  },
  {
    id: 'ng-tube',
    name: 'NG Tube',
    target: 'Stomach body (below diaphragm muscle)',
    landmark: 'Flat nasal floor → behind windpipe → down food pipe',
    keyCheck: 'Nostril cm mark + stomach acid strip pH ≤ 5.5 (or 4-point CXR)',
    neverForget: 'NEVER use the air "whoosh test"; avoid nose in skull-base fracture.',
    topEmergency: 'Feeding into lung airway or nose-roof injury',
  },
  {
    id: 'pigtail',
    name: 'Pigtail Catheter',
    target: 'Chest, belly, abscess, or kidney fluid pocket',
    landmark: 'Ultrasound/CT keyhole guidewire entry',
    keyCheck: '3-way tap OFF arrow faces side flush cap; watch for skin leaking',
    neverForget: 'ALWAYS unlock or cut the inner thread BEFORE pulling out!',
    topEmergency: 'Internal tear pulling locked curl / blocked drain infection / bleeding',
  },
  {
    id: 'epidural',
    name: 'Epidural Catheter',
    target: 'Outer cushion space OUTSIDE spinal fluid sac (dura)',
    landmark: 'Lower back L3–L5 (below cord end) · Loss of Resistance past golden ligament',
    keyCheck: 'Blood pressure, ice-cold level, leg lifting (Bromage), bladder, blood thinners',
    neverForget: 'YELLOW LINE = EPIDURAL ONLY (never IV); check blood thinners pre-removal!',
    topEmergency: 'Spinal haematoma/abscess (urgent MRI!) / High spinal / LAST',
  },
];

export const QuickCompareModal: React.FC<QuickCompareModalProps> = ({
  open,
  onClose,
  onJumpToModule,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Nursing Devices Quick Comparison"
    >
      <div className="bg-white border border-[#cbd5e1] rounded-lg max-w-6xl w-full max-h-[86vh] flex flex-col overflow-hidden shadow-lg">
        <div className="px-5 py-3.5 border-b border-[#e2e8f0] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#0f172a]">
              Quick Reference — Compare All 5 Nursing Procedures
            </h2>
            <p className="text-xs text-[#475569] mt-0.5">
              Plain-English targets, bedside checks, safety rules, and emergencies side by side.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#475569] hover:text-[#0f172a] hover:bg-[#f1f5f9] cursor-pointer"
            aria-label="Close comparison table"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-auto flex-1">
          <table className="w-full min-w-[820px] text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#f8fafc] border-b border-[#e2e8f0] text-[#475569]">
                <th className="py-2.5 px-3.5 font-semibold">Procedure / Device</th>
                <th className="py-2.5 px-3.5 font-semibold">Where It Sits</th>
                <th className="py-2.5 px-3.5 font-semibold">Key Landmark</th>
                <th className="py-2.5 px-3.5 font-semibold">Routine Check</th>
                <th className="py-2.5 px-3.5 font-semibold">Golden Safety Rule</th>
                <th className="py-2.5 px-3.5 font-semibold text-[#9f1239]">Top Emergency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {ROWS.map((row) => (
                <tr key={row.id} className="hover:bg-[#f8fafc]">
                  <td className="py-3 px-3.5 align-top whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => {
                        onJumpToModule(row.id);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1 font-semibold text-[#0f766e] hover:underline cursor-pointer"
                    >
                      {row.name}
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </td>
                  <td className="py-3 px-3.5 align-top text-[#334155] leading-relaxed">
                    {row.target}
                  </td>
                  <td className="py-3 px-3.5 align-top text-[#334155] leading-relaxed">
                    {row.landmark}
                  </td>
                  <td className="py-3 px-3.5 align-top text-[#334155] leading-relaxed">
                    {row.keyCheck}
                  </td>
                  <td className="py-3 px-3.5 align-top font-medium text-[#0f172a] leading-relaxed">
                    {row.neverForget}
                  </td>
                  <td className="py-3 px-3.5 align-top text-[#9f1239] font-medium leading-relaxed">
                    {row.topEmergency}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
