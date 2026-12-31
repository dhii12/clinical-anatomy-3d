import React from 'react';
import { X, ArrowRight } from 'lucide-react';
import { DisciplineId, ModuleId } from '../types';

interface QuickCompareModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToModule: (id: ModuleId) => void;
}

const ROWS: {
  id: ModuleId;
  discipline: DisciplineId;
  name: string;
  target: string;
  landmark: string;
  keyCheck: string;
  neverForget: string;
  topEmergency: string;
}[] = [
  {
    id: 'achilles-tendinosis',
    discipline: 'physio',
    name: 'Achilles Tendinosis',
    target: 'Mid-portion Achilles tendon (degenerative collagen overload)',
    landmark: 'Hypovascular watershed zone · 2–6 cm proximal to calcaneus',
    keyCheck: '24-hr morning stiffness, Arc Sign, single-leg heel raise & VISA-A',
    neverForget: 'Load progressively (straight + bent knee); avoid deep heel drops if insertional (<2 cm)!',
    topEmergency: 'Complete rupture (+ve Thompson squeeze test) / fluoroquinolone tendinopathy / DVT',
  },
  {
    id: 'icc',
    discipline: 'nursing',
    name: 'ICC (Chest Tube)',
    target: 'Pleural space (between parietal & visceral pleura)',
    landmark: 'Safe Triangle · 4th–5th ICS · ABOVE lower rib',
    keyCheck: 'Tidaling (swinging), bubbling, hourly volume & bottle below chest',
    neverForget: 'NEVER clamp a bubbling drain routinely (tension pneumothorax risk).',
    topEmergency: 'Tension pneumothorax / massive haemothorax / accidental dislodgement',
  },
  {
    id: 'tracheostomy',
    discipline: 'nursing',
    name: 'Tracheostomy',
    target: 'Anterior trachea below vocal cords (rings 2–4)',
    landmark: 'Below cricoid cartilage, anterior to oesophagus',
    keyCheck: 'Cuff pressure 20–30 cmH2O, humidification, inner cannula & spare bedside kit',
    neverForget: 'NEVER attach a speaking valve or cap while cuff is inflated.',
    topEmergency: 'Mucus plugging / accidental decannulation / sentinel bleed (TIF)',
  },
  {
    id: 'ng-tube',
    discipline: 'nursing',
    name: 'NG Tube',
    target: 'Stomach body/fundus (below diaphragm & LES)',
    landmark: 'Nasal floor → posterior to epiglottis & trachea → oesophagus',
    keyCheck: 'Nostril cm mark + gastric aspirate pH ≤ 5.5 (or 4-point CXR)',
    neverForget: 'NEVER use the air "whoosh test"; contraindicated in skull-base fracture.',
    topEmergency: 'Pulmonary/bronchial feeding misplacement or intracranial insertion',
  },
  {
    id: 'pigtail',
    discipline: 'nursing',
    name: 'Pigtail Catheter',
    target: 'Pleural, peritoneal, abscess, renal, or pericardial cavity',
    landmark: 'Ultrasound/CT-guided percutaneous Seldinger tract',
    keyCheck: '3-way tap OFF arrow faces side flush port; watch for pericatheter leak',
    neverForget: 'ALWAYS unlock/cut the internal locking string BEFORE pulling out!',
    topEmergency: 'Organ laceration pulling locked coil / blocked drain sepsis / bleeding',
  },
  {
    id: 'epidural',
    discipline: 'nursing',
    name: 'Epidural Catheter',
    target: 'Epidural space OUTSIDE dura mater (fat & nerve roots)',
    landmark: 'Lumbar L3–L4/L4–L5 (below L1/L2 cord) · Loss of Resistance past lig. flavum',
    keyCheck: 'BP/HR, cold sensory height, Bromage leg strength, bladder, coag timing',
    neverForget: 'YELLOW LINE = EPIDURAL ONLY (never IV); verify anticoagulants pre-removal!',
    topEmergency: 'Epidural haematoma/abscess (urgent MRI!) / High spinal / LAST',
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
      aria-label="Clinical Modules Quick Comparison"
    >
      <div className="bg-white border border-[#cbd5e1] rounded-lg max-w-6xl w-full max-h-[86vh] flex flex-col overflow-hidden shadow-lg">
        <div className="px-5 py-3.5 border-b border-[#e2e8f0] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#0f172a]">
              Quick Reference — Physiotherapy &amp; Nursing Clinical Atlas
            </h2>
            <p className="text-xs text-[#475569] mt-0.5">
              High-yield anatomical targets, clinical monitoring, golden safety rules, and red flags side by side.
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
                <th className="py-2.5 px-3.5 font-semibold">Module</th>
                <th className="py-2.5 px-3.5 font-semibold">Anatomical Target</th>
                <th className="py-2.5 px-3.5 font-semibold">Key Landmark</th>
                <th className="py-2.5 px-3.5 font-semibold">Primary Check</th>
                <th className="py-2.5 px-3.5 font-semibold">Must-Know Rule</th>
                <th className="py-2.5 px-3.5 font-semibold text-[#9f1239]">Top Red Flag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {ROWS.map((row) => {
                const isPhysio = row.discipline === 'physio';
                return (
                  <tr key={row.id} className="hover:bg-[#f8fafc]">
                    <td className="py-3 px-3.5 align-top whitespace-nowrap">
                      <span
                        className={`inline-block mb-1 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${
                          isPhysio
                            ? 'bg-indigo-50 text-[#4338ca] border-indigo-200'
                            : 'bg-teal-50 text-[#0f766e] border-teal-200'
                        }`}
                      >
                        {isPhysio ? 'Physio' : 'Nursing'}
                      </span>
                      <div>
                        <button
                          type="button"
                          onClick={() => {
                            onJumpToModule(row.id);
                            onClose();
                          }}
                          className={`inline-flex items-center gap-1 font-semibold hover:underline cursor-pointer ${
                            isPhysio ? 'text-[#4338ca]' : 'text-[#0f766e]'
                          }`}
                        >
                          {row.name}
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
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
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
