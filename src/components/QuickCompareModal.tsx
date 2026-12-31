import React from 'react';
import { X, ArrowRight } from 'lucide-react';
import { LanguageMode, LocalizedText, ModuleId, resolveText } from '../types';

interface QuickCompareModalProps {
  open: boolean;
  languageMode: LanguageMode;
  onClose: () => void;
  onJumpToModule: (id: ModuleId) => void;
}

const ROWS: {
  id: ModuleId;
  name: LocalizedText;
  target: LocalizedText;
  landmark: LocalizedText;
  keyCheck: LocalizedText;
  neverForget: LocalizedText;
  topEmergency: LocalizedText;
}[] = [
  {
    id: 'icc',
    name: { plain: 'Chest Drain (ICC)', clinical: 'ICC (Chest Tube)' },
    target: {
      plain: 'Thin space around the lung',
      clinical: 'Pleural space (between parietal & visceral pleura)',
    },
    landmark: {
      plain: 'Side of chest · 4th–5th rib gap · ABOVE lower rib',
      clinical: 'Safe Triangle · 4th–5th ICS · superior to lower rib',
    },
    keyCheck: {
      plain: 'Water swing, air bubbles, hourly fluid & bottle below chest',
      clinical: 'Tidaling (swing), bubbling, hourly volume & UWSD below thorax',
    },
    neverForget: {
      plain: 'NEVER clamp a bubbling drain routinely (traps pressure in chest).',
      clinical: 'NEVER routinely clamp a bubbling ICC (tension pneumothorax risk).',
    },
    topEmergency: {
      plain: 'Trapped high chest pressure / heavy bleeding / tube pulled out',
      clinical: 'Tension pneumothorax / massive haemothorax / dislodgement',
    },
  },
  {
    id: 'tracheostomy',
    name: 'Tracheostomy',
    target: {
      plain: 'Front of windpipe below the voice box',
      clinical: 'Anterior trachea below vocal cords (rings 2–4)',
    },
    landmark: {
      plain: 'Below neck ring, directly in front of food pipe',
      clinical: 'Sub-cricoid anterior trachea, anterior to oesophagus',
    },
    keyCheck: {
      plain: 'Cuff pressure 20–30 cmH2O, moist air, inner liner & spare bedside kit',
      clinical: 'Cuff manometry 20–30 cmH2O, humidification, inner cannula & NTSP kit',
    },
    neverForget: {
      plain: 'NEVER clip on a speaking valve or cap while cuff is inflated.',
      clinical: 'NEVER attach a speaking valve or cap while cuff is inflated.',
    },
    topEmergency: {
      plain: 'Mucus plug blockage / tube slipped out / pulsing neck bleed',
      clinical: 'Mucus plugging / accidental decannulation / sentinel bleed (TIF)',
    },
  },
  {
    id: 'ng-tube',
    name: 'NG Tube',
    target: {
      plain: 'Stomach body (below diaphragm muscle)',
      clinical: 'Gastric body/fundus (inferior to diaphragm & LES)',
    },
    landmark: {
      plain: 'Flat nasal floor → behind windpipe → down food pipe',
      clinical: 'Inferior meatus → posterior to epiglottis & trachea → oesophagus',
    },
    keyCheck: {
      plain: 'Nostril cm mark + stomach acid strip pH ≤ 5.5 (or 4-point CXR)',
      clinical: 'External cm mark + gastric aspirate pH ≤ 5.5 (or 4-point CXR)',
    },
    neverForget: {
      plain: 'NEVER use the air "whoosh test"; avoid nose in skull-base fracture.',
      clinical: 'NEVER use air-insufflation "whoosh test"; contraindicated in basal skull fracture.',
    },
    topEmergency: {
      plain: 'Feeding into lung airway or nose-roof injury',
      clinical: 'Pulmonary/bronchial misplacement or intracranial insertion',
    },
  },
  {
    id: 'pigtail',
    name: { plain: 'Pigtail Drain', clinical: 'Pigtail Catheter' },
    target: {
      plain: 'Chest, belly, abscess, or kidney fluid pocket',
      clinical: 'Pleural, peritoneal, abscess, renal, or pericardial cavity',
    },
    landmark: {
      plain: 'Ultrasound/CT keyhole guidewire entry',
      clinical: 'US/CT-guided percutaneous Seldinger tract',
    },
    keyCheck: {
      plain: '3-way tap OFF arrow faces side flush cap; watch for skin leaking',
      clinical: 'Stopcock OFF faces side flush port; watch for pericatheter leak',
    },
    neverForget: {
      plain: 'ALWAYS unlock or cut the inner thread BEFORE pulling out!',
      clinical: 'ALWAYS unlock hub or sever internal locking suture BEFORE withdrawal!',
    },
    topEmergency: {
      plain: 'Internal tear pulling locked curl / blocked drain infection / bleeding',
      clinical: 'Visceral laceration pulling locked coil / blocked drain sepsis / haemorrhage',
    },
  },
  {
    id: 'epidural',
    name: { plain: 'Epidural Pain Tube', clinical: 'Epidural Catheter' },
    target: {
      plain: 'Outer cushion space OUTSIDE spinal fluid sac',
      clinical: 'Extradural space OUTSIDE dura mater (fat & nerve roots)',
    },
    landmark: {
      plain: 'Lower back L3–L5 (below cord end) · Past golden ligament',
      clinical: 'Lumbar L3–L4/L4–L5 (below L1/L2 cord) · LOR past lig. flavum',
    },
    keyCheck: {
      plain: 'Blood pressure, ice-cold level, leg lifting, bladder, blood thinners',
      clinical: 'BP/HR, cold dermatome height, Bromage motor score, bladder, coags',
    },
    neverForget: {
      plain: 'YELLOW LINE = EPIDURAL ONLY (never IV); check blood thinners pre-removal!',
      clinical: 'YELLOW NRFit = EPIDURAL ONLY (never IV); verify anticoagulant hold pre-removal!',
    },
    topEmergency: {
      plain: 'Spinal bruise/infection (urgent MRI!) / too-high block / vessel entry',
      clinical: 'Epidural haematoma/abscess (urgent MRI!) / High spinal / LAST',
    },
  },
];

export const QuickCompareModal: React.FC<QuickCompareModalProps> = ({
  open,
  languageMode,
  onClose,
  onJumpToModule,
}) => {
  if (!open) return null;
  const t = (val: LocalizedText) => resolveText(val, languageMode);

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
              {languageMode === 'clinical'
                ? 'High-yield anatomical targets, bedside checks, golden rules, and emergencies side by side.'
                : 'Plain-English targets, bedside checks, safety rules, and warning signs side by side.'}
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
                <th className="py-2.5 px-3.5 font-semibold">
                  {languageMode === 'clinical' ? 'Anatomical Target' : 'Where It Sits'}
                </th>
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
                      {t(row.name)}
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </td>
                  <td className="py-3 px-3.5 align-top text-[#334155] leading-relaxed">
                    {t(row.target)}
                  </td>
                  <td className="py-3 px-3.5 align-top text-[#334155] leading-relaxed">
                    {t(row.landmark)}
                  </td>
                  <td className="py-3 px-3.5 align-top text-[#334155] leading-relaxed">
                    {t(row.keyCheck)}
                  </td>
                  <td className="py-3 px-3.5 align-top font-medium text-[#0f172a] leading-relaxed">
                    {t(row.neverForget)}
                  </td>
                  <td className="py-3 px-3.5 align-top text-[#9f1239] font-medium leading-relaxed">
                    {t(row.topEmergency)}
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
