import { ClinicalModule } from '../types';

export const NURSING_MODULES: ClinicalModule[] = [
  {
    id: 'icc',
    discipline: 'nursing',
    shortName: { plain: 'Chest Drain (ICC)', clinical: 'ICC (Chest Tube)' },
    fullName: {
      plain: 'Chest Drain & Water-Seal Bottle',
      clinical: 'Intercostal Catheter (ICC) & Underwater Seal Drain (UWSD)',
    },
    subtitle: {
      plain: 'Gently draining trapped air or fluid around the lung so it can re-inflate',
      clinical: 'Pleural space decompression, negative intrapleural pressure & UWSD safety',
    },
    anatomicalRegion: {
      plain: 'Side of Chest · Between 4th & 5th Ribs',
      clinical: 'Thorax · 4th–5th Intercostal Space (Safe Triangle)',
    },
    whatIsIt: {
      plain:
        'A chest drain is a soft, sterile plastic tube placed through the side of the chest wall into the thin space around your lung. It connects to a sealed bedside bottle with a water valve that lets trapped air, fluid, or blood drain safely out — without letting air rush back in — so your lung can fully expand again.',
      clinical:
        'An Intercostal Catheter (ICC) is a sterile fenestrated pleural tube inserted via the lateral thoracic wall into the pleural space and attached to a one-way Underwater Seal Drain (UWSD). Evacuating abnormal intrapleural air, blood, or fluid restores negative intrapleural pressure (-3 to -8 cmH2O) to permit full pulmonary re-expansion.',
    },
    plates: [
      {
        id: 'icc-anatomy',
        label: {
          plain: '1. Side-of-Chest Entry & Lung Space Diagram',
          clinical: '1. Thoracic Cutaway & Safe Triangle Entry',
        },
        shortLabel: '1. Anatomy',
        imageSrc: './media/nursing/icc-anatomy.jpg',
        alt: 'Chest drain placement diagram',
        caption: {
          plain:
            'Chest cutaway showing safe entry along the side of the ribcage directly above the lower rib to avoid blood vessels and nerves, drainage holes sitting around the lung, and the bedside water-seal bottle below chest height.',
          clinical:
            'Thoracic cutaway demonstrating Safe Triangle entry directly superior to the lower rib margin (avoiding intercostal VAN), intrapleural fenestrations, and gravity-dependent UWSD tubing.',
        },
      },
      {
        id: 'icc-uwsd',
        label: {
          plain: '2. Bedside Three-Chamber Water-Seal Drain',
          clinical: '2. Three-Chamber UWSD Close-Up & Clamp Safety',
        },
        shortLabel: { plain: '2. Water-Seal Drain', clinical: '2. UWSD Chambers' },
        imageSrc: './media/nursing/icc-uwsd.jpg',
        alt: 'Three-chamber chest drain bottle diagram',
        caption: {
          plain:
            'Close-up of the bedside drain: fluid measurement chamber (left), blue one-way water valve showing gentle breath movement and air bubbles (centre), optional suction control (right), and spare clamps kept unattached beside the tubing.',
          clinical:
            'Three-chamber UWSD unit: graduated pleural collection chamber (left), 2 cmH2O one-way blue water-seal chamber for tidaling/air-leak assessment (centre), regulated suction chamber (right), and unapplied bedside clamps.',
        },
      },
    ],
    quickSpecs: [
      {
        label: { plain: 'Where It Enters', clinical: 'Insertion Zone' },
        value: {
          plain: 'Side of chest ("Safe Triangle", 4th–5th rib gap)',
          clinical: 'Safe Triangle (4th–5th ICS, mid-axillary line)',
        },
      },
      {
        label: { plain: 'Rib Safety Rule', clinical: 'Costal Entry Rule' },
        value: {
          plain: 'Always placed ABOVE the lower rib edge',
          clinical: 'Directly superior to lower rib (clear of inferior VAN)',
        },
      },
      {
        label: { plain: 'Tube Width', clinical: 'Calibre Selection' },
        value: {
          plain: 'Slim for air (12–16 Fr) · Wider for blood/fluid (24–32 Fr)',
          clinical: '12–16 Fr (pneumothorax) · 24–32 Fr (haemothorax / empyema)',
        },
      },
      {
        label: { plain: 'Bottle Height', clinical: 'UWSD Positioning' },
        value: {
          plain: 'Always kept upright and BELOW chest level',
          clinical: 'Maintained strictly upright & inferior to thoracic plane',
        },
      },
    ],
    indicationsTitle: { plain: 'Why Might Someone Need One?', clinical: 'Primary Indications' },
    indications: [
      {
        plain: 'Collapsed lung from trapped air around the lung',
        clinical: 'Pneumothorax (spontaneous, traumatic, post-needle tension decompression, or iatrogenic)',
      },
      {
        plain: 'Blood collecting around the lung after injury or surgery',
        clinical: 'Haemothorax or haemopneumothorax requiring blood evacuation and output monitoring',
      },
      {
        plain: 'Large build-up of extra fluid pressing on the lung',
        clinical: 'Symptomatic large or malignant pleural effusion',
      },
      {
        plain: 'Infected fluid pocket around the lung needing drainage',
        clinical: 'Empyema or complicated parapneumonic pleural effusion',
      },
      {
        plain: 'Routine fluid drainage after heart or lung surgery',
        clinical: 'Post-cardiothoracic surgical mediastinal / pleural drainage',
      },
    ],
    componentsTitle: { plain: 'Main Parts of the Drain', clinical: 'Key Device Components' },
    components: [
      {
        name: { plain: 'Chest Tube with Side Holes', clinical: 'Fenestrated Pleural Tube & Sentinel Eyelet' },
        role: {
          plain: 'Soft clear tube with several drainage holes near the tip and an X-ray stripe so doctors can confirm every hole sits safely inside the chest.',
          clinical: 'Radiopaque-striped tube with multiple lateral eyelets; the radiopaque line interrupts at the most proximal ("sentinel") hole for immediate CXR confirmation of intrapleural seating.',
        },
      },
      {
        name: { plain: 'Fluid Collection Chamber (Left)', clinical: 'Graduated Collection Chamber' },
        role: {
          plain: 'Collects draining fluid or blood so nurses can measure exact hourly amounts.',
          clinical: 'First UWSD chamber enabling strict hourly fluid volume marking and haemorrhagic trend tracking.',
        },
      },
      {
        name: { plain: 'Blue Water-Seal Valve (Centre)', clinical: 'Water-Seal Chamber (2 cmH2O)' },
        role: {
          plain: 'Works like a one-way door: trapped air bubbles out when you breathe or cough, while the 2 cm water barrier blocks outside air from being pulled back in.',
          clinical: 'Mechanical one-way valve venting positive expiratory pleural air as bubbles while preventing retrograde atmospheric air entry during inspiration.',
        },
      },
      {
        name: { plain: 'Suction Control Chamber (Right)', clinical: 'Regulated Suction Control Chamber' },
        role: {
          plain: 'Optional gentle vacuum setting used if gravity alone is not draining air or fluid fast enough.',
          clinical: 'Delivers prescribed continuous negative suction (typically -15 to -20 cmH2O) when free underwater gravity drainage is insufficient.',
        },
      },
    ],
    landmarks: [
      {
        id: 'icc-nv-bundle',
        plateId: 'icc-anatomy',
        label: { plain: 'Under-Rib Blood Vessels & Nerve', clinical: 'Intercostal Neurovascular Bundle (VAN)' },
        shortTag: { plain: 'Under-Rib Vessels', clinical: 'Intercostal VAN' },
        category: 'safety',
        x: 31,
        y: 30,
        labelX: 23,
        labelY: 22,
        labelAlign: 'left',
        zoom: 2.15,
        description: {
          plain: 'A vein, artery, and nerve run tucked along the BOTTOM edge of every rib.',
          clinical: 'The intercostal Vein, Artery, and Nerve (VAN) travel snugly inside the costal groove along the INFERIOR border of each rib.',
        },
        clinicalPearl: {
          plain: 'Clinicians always pass the tube directly OVER the top edge of the lower rib ("over the rib, never under") so these vessels stay untouched.',
          clinical: 'Always dissect directly superior to the lower rib margin ("over the rib, never under") to prevent severe intercostal arterial haemorrhage.',
        },
      },
      {
        id: 'icc-safe-triangle',
        plateId: 'icc-anatomy',
        label: { plain: 'Safe Side-of-Chest Entry Zone', clinical: 'Safe Triangle (4th–5th ICS Mid-Axillary)' },
        shortTag: { plain: 'Safe Entry Zone', clinical: 'Safe Triangle' },
        category: 'safety',
        x: 29,
        y: 54,
        labelX: 23,
        labelY: 56,
        labelAlign: 'left',
        zoom: 2.0,
        description: {
          plain: 'A soft window on the side of the chest below the armpit (4th–5th rib space) that avoids thick chest muscles, breast tissue, and deeper organs.',
          clinical: 'Bounded by pectoralis major anteriorly, latissimus dorsi posteriorly, 5th ICS inferiorly, and the axillary base superiorly.',
        },
        clinicalPearl: {
          plain: 'Entering too low risks getting close to the breathing muscle, liver (right side), or spleen (left side).',
          clinical: 'Entry inferior to the 5th–6th ICS risks subdiaphragmatic injury to the diaphragm, liver (right), or spleen (left).',
        },
      },
      {
        id: 'icc-pleural-space',
        plateId: 'icc-anatomy',
        label: { plain: 'Lung Space & Partially Collapsed Lung', clinical: 'Pleural Space & Retracted Pulmonary Margin' },
        shortTag: { plain: 'Lung Space', clinical: 'Pleural Space' },
        category: 'anatomy',
        x: 42,
        y: 35,
        labelX: 59,
        labelY: 24,
        labelAlign: 'right',
        zoom: 1.95,
        description: {
          plain: 'Normally a thin, vacuum-sealed gap around the lung keeping it inflated. When air or fluid sneaks in, the stretchy lung shrinks inward until the drain lets it escape.',
          clinical: 'Potential space between parietal and visceral pleura holding negative pressure (-3 to -8 cmH2O); intrapleural air or fluid breaks vacuum, causing elastic lung recoil.',
        },
        clinicalPearl: {
          plain: 'Large fluid build-ups are drained steadily (usually capped around 1–1.5 L initially) so the lung re-expands gently without getting waterlogged.',
          clinical: 'Cap rapid chronic effusion drainage at 1–1.5 L per local protocol to prevent re-expansion pulmonary oedema.',
        },
      },
      {
        id: 'icc-sentinel-eye',
        plateId: 'icc-anatomy',
        label: { plain: 'Drainage Holes & X-Ray Check Line', clinical: 'Fenestrated Eyelets & Radiopaque Sentinel Line' },
        shortTag: { plain: 'Drainage Holes', clinical: 'Sentinel Eyelets' },
        category: 'device',
        x: 40,
        y: 45,
        labelX: 59,
        labelY: 42,
        labelAlign: 'right',
        zoom: 2.15,
        description: {
          plain: 'Multiple side holes let air and fluid exit smoothly. A tiny gap in the tube’s X-ray stripe marks the last hole so staff can confirm none have slipped out under the skin.',
          clinical: 'Lateral drainage fenestrations must ALL lie intrapleurally; the radiopaque line break at the proximal sentinel hole flags subcutaneous migration on CXR.',
        },
        clinicalPearl: {
          plain: 'If a hole slips out under the skin, air can leak into the chest wall — feeling like crunchy "bubble wrap" under the skin.',
          clinical: 'A migrated sentinel eyelet outside the pleura causes persistent air leak and palpable subcutaneous surgical emphysema (crepitus).',
        },
      },
      {
        id: 'icc-uwsd',
        plateId: 'icc-anatomy',
        label: { plain: 'Bedside Water-Seal Drain (Kept Below Chest)', clinical: 'Underwater Seal Drain (Gravity Position)' },
        shortTag: { plain: 'Bedside Drain Bottle', clinical: 'Bedside UWSD' },
        category: 'device',
        x: 79,
        y: 74,
        labelX: 67,
        labelY: 76,
        labelAlign: 'left',
        zoom: 1.9,
        description: {
          plain: 'Always kept standing upright on the floor or low stand BELOW chest height so fluid drains downhill and never flows backward into the chest.',
          clinical: 'Closed drainage unit kept upright below thoracic height to maintain hydrostatic drainage and prevent retrograde fluid siphoning.',
        },
        clinicalPearl: {
          plain: 'Keep tubing smooth without hanging loops, and never lift the bottle onto your lap or bed during walks or scans.',
          clinical: 'Eliminate dependent tubing loops and keep the chamber below chest level during transfers and ambulation.',
        },
      },
      {
        id: 'icc-uwsd-collection',
        plateId: 'icc-uwsd',
        label: { plain: 'Fluid Measurement Chamber', clinical: 'Graduated Pleural Collection Chamber' },
        shortTag: { plain: 'Fluid Chamber', clinical: 'Collection Chamber' },
        category: 'device',
        x: 41,
        y: 68,
        labelX: 29,
        labelY: 56,
        labelAlign: 'left',
        zoom: 1.9,
        description: {
          plain: 'Shows exactly how much fluid or blood has drained and what colour it is, marked hour by hour on the numbered scale.',
          clinical: 'Calibrated collection reservoir for hourly output tracking and classification (serous, serosanguinous, purulent, or frank haematic).',
        },
        clinicalPearl: {
          plain: 'Staff escalate urgently if heavy bright-red bleeding exceeds 200 mL/hour for 2+ hours (or >1500 mL at once).',
          clinical: 'Massive haemothorax trigger: >1500 mL immediate bloody drainage or >200 mL/hr for 2–4 consecutive hours warrants urgent surgical escalation.',
        },
      },
      {
        id: 'icc-uwsd-seal',
        plateId: 'icc-uwsd',
        label: { plain: 'One-Way Blue Water Seal (Swing & Bubbles)', clinical: 'Water-Seal Chamber (2 cmH2O Tidaling & Leak)' },
        shortTag: { plain: 'One-Way Water Seal', clinical: 'Water-Seal (2 cm)' },
        category: 'safety',
        x: 53,
        y: 58,
        labelX: 69,
        labelY: 58,
        labelAlign: 'right',
        zoom: 2.05,
        description: {
          plain: 'Two reassuring signs live here: gentle up-and-down water movement ("swing") proves the tube is open, and occasional bubbles mean trapped air is escaping from the chest.',
          clinical: '2 cmH2O one-way valve: respiratory tidaling (oscillation) verifies intrapleural patency, while intermittent bubbling indicates active pleural air evacuation.',
        },
        clinicalPearl: {
          plain: 'If the water stops swinging suddenly, either the lung has fully healed OR the tube is kinked/blocked — always check the patient and tubing first!',
          clinical: 'Abrupt cessation of tidaling signifies either full lung re-expansion OR tube kinking/clot occlusion — assess patient oxygenation and circuit patency immediately.',
        },
      },
      {
        id: 'icc-uwsd-suction',
        plateId: 'icc-uwsd',
        label: { plain: 'Optional Gentle Suction Control', clinical: 'Regulated Suction Control Chamber' },
        shortTag: { plain: 'Suction Control', clinical: 'Suction Control' },
        category: 'device',
        x: 62,
        y: 34,
        labelX: 69,
        labelY: 32,
        labelAlign: 'right',
        zoom: 2.0,
        description: {
          plain: 'Applies mild, controlled vacuum (typically -15 to -20 cmH2O) only when prescribed by the doctor to help stubborn air or fluid clear faster.',
          clinical: 'Applies prescribed regulated negative pressure (commonly -15 to -20 cmH2O) via dry-dial or wet-column control.',
        },
        clinicalPearl: {
          plain: 'Gentle steady bubbling here is normal on wet suction; loud vigorous bubbling only evaporates water faster without adding suction.',
          clinical: 'In wet-suction chambers, suction magnitude is dictated by water column depth rather than wall-regulator flow rate.',
        },
      },
      {
        id: 'icc-uwsd-clamp',
        plateId: 'icc-uwsd',
        label: { plain: 'Spare Bedside Clamps (Kept OFF the Tube)', clinical: 'Unapplied Guarded Clamps (Emergency Only)' },
        shortTag: { plain: 'Clamps Kept OFF', clinical: 'Unapplied Clamps' },
        category: 'safety',
        x: 24,
        y: 86,
        labelX: 29,
        labelY: 75,
        labelAlign: 'left',
        zoom: 2.0,
        description: {
          plain: 'Kept unattached at the bedside for rare emergency bottle swaps ONLY — never clipped onto a bubbling drain during routine care or transport.',
          clinical: 'Guarded forceps remain unapplied at bedside; brief clamping is restricted strictly to senior-directed UWSD bottle exchange or external leak localisation.',
        },
        clinicalPearl: {
          plain: 'NEVER clamp a bubbling chest tube! Blocking escaping air lets pressure build rapidly inside the chest.',
          clinical: 'Routine clamping of an active air-leaking ICC rapidly precipitates tension pneumothorax and obstructive shock.',
        },
      },
    ],
    operationSteps: [
      {
        id: 'icc-step-1',
        stepNumber: 1,
        title: {
          plain: 'Safe Side Entry Directly Above the Lower Rib',
          clinical: 'Safe Triangle Access Superior to Lower Rib Margin',
        },
        summary: {
          plain: 'The doctor numbs the side of the chest in the "Safe Triangle" (4th–5th rib space) and slides the tube directly over the top edge of the lower rib.',
          clinical: 'Localise the 4th–5th ICS in the mid-axillary Safe Triangle and dissect bluntly directly over the superior margin of the inferior rib.',
        },
        physiology: {
          plain: 'Hugging the top of the lower rib stays safely away from the vein, artery, and nerve tucked underneath the upper rib.',
          clinical: 'Protects the intercostal neurovascular bundle (VAN) in the inferior costal groove; blunt finger sweep excludes pleural adhesions before tube advancement.',
        },
        plateId: 'icc-anatomy',
        focusX: 32,
        focusY: 46,
        zoom: 1.85,
        highlightLandmarkIds: ['icc-safe-triangle', 'icc-nv-bundle'],
        stateCallout: {
          title: { plain: 'Over the Rib, Never Under', clinical: 'Costal Entry Rule: Superior to Lower Rib' },
          detail: {
            plain: 'Protects the blood vessels and nerve hidden in the groove underneath each rib.',
            clinical: 'Avoids intercostal arterial laceration along the inferior costal groove.',
          },
          tone: 'info',
        },
      },
      {
        id: 'icc-step-2',
        stepNumber: 2,
        title: {
          plain: 'Trapped Air or Fluid Drains Out Around the Lung',
          clinical: 'Intrapleural Air / Fluid Evacuation & Re-Expansion',
        },
        summary: {
          plain: 'With all side holes safely inside the chest space, breathing out and coughing push trapped air or fluid down the tube.',
          clinical: 'Positive expiratory and cough intrapleural pressures drive air or effusion through intrapleural fenestrations toward the UWSD.',
        },
        physiology: {
          plain: 'As trapped air or fluid leaves, natural vacuum returns around the lung so the lung gently puffs back up against the chest wall.',
          clinical: 'Progressive restoration of negative intrapleural pressure (-3 to -8 cmH2O) re-apposes visceral and parietal pleura.',
        },
        plateId: 'icc-anatomy',
        focusX: 40,
        focusY: 41,
        zoom: 1.8,
        highlightLandmarkIds: ['icc-pleural-space', 'icc-sentinel-eye'],
        stateCallout: {
          title: { plain: 'Every Drainage Hole Stays Inside', clinical: 'Confirm Intrapleural Sentinel Eyelet on CXR' },
          detail: {
            plain: 'Good pain relief helps patients take deep breaths and cough — speeding up lung re-expansion.',
            clinical: 'Monitor external cm mark and palpate surrounding chest wall for subcutaneous emphysema.',
          },
          tone: 'info',
        },
      },
      {
        id: 'icc-step-3',
        stepNumber: 3,
        title: {
          plain: 'How the 3-Chamber Bedside Bottle Works',
          clinical: 'Three-Chamber UWSD Interpretation (Tidaling & Bubbling)',
        },
        summary: {
          plain: 'Fluid collects on the left, the blue water column in the middle acts as a one-way valve (swinging with each breath), and gentle suction sits on the right if needed.',
          clinical: 'Track hourly drainage in Chamber 1, assess respiratory oscillation and air-leak bubbling across the 2 cm water seal (Chamber 2), and confirm gravity vs. prescribed suction (Chamber 3).',
        },
        physiology: {
          plain: 'When you breathe in normally, the blue water level gently rises and falls. Bubbles mean trapped air is escaping — while water stops outside air going backward.',
          clinical: 'During spontaneous inspiration, negative intrapleural pressure elevates the water-seal column (reverses in positive-pressure ventilation); persistent continuous bubbling suggests bronchopleural fistula or loose circuit.',
        },
        plateId: 'icc-uwsd',
        focusX: 52,
        focusY: 56,
        zoom: 1.55,
        highlightLandmarkIds: ['icc-uwsd-collection', 'icc-uwsd-seal', 'icc-uwsd-suction'],
        stateCallout: {
          title: { plain: 'Swing = Open Tube · Bubbles = Air Escaping', clinical: 'Tidaling = Patent · Bubbling = Air Leak' },
          detail: {
            plain: 'Always keep the bottle upright on the floor or stand below chest height.',
            clinical: 'Verify airtight tape-free connections if sudden continuous bubbling emerges.',
          },
          tone: 'success',
        },
      },
      {
        id: 'icc-step-4',
        stepNumber: 4,
        title: {
          plain: 'Why You Never Clamp a Bubbling Chest Tube',
          clinical: 'Clamp Hazard — Iatrogenic Tension Pneumothorax',
        },
        summary: {
          plain: 'Clamping a tube that is venting air traps pressure inside the chest — rapidly squeezing the lung and heart.',
          clinical: 'Clamping an active air-leaking ICC prevents intrapleural air egress, rapidly converting simple pneumothorax into tension pneumothorax.',
        },
        physiology: {
          plain: 'Trapped high-pressure air pushes the heart and major blood vessels sideways, causing sudden breathlessness and a dangerous blood-pressure drop.',
          clinical: 'Rising positive intrapleural pressure shifts the mediastinum contralaterally, kinking the venae cavae and collapsing venous return and cardiac output.',
        },
        plateId: 'icc-uwsd',
        focusX: 36,
        focusY: 70,
        zoom: 1.65,
        highlightLandmarkIds: ['icc-uwsd-clamp', 'icc-uwsd-seal'],
        stateCallout: {
          title: { plain: 'DANGER: Never Routinely Clamp a Bubbling Drain!', clinical: 'HAZARD: Clamping Active Leak → Tension Pneumothorax!' },
          detail: {
            plain: 'Keep the tube unclamped and bottle upright below chest level even when moving to scans.',
            clinical: 'Keep unclamped during patient transfer; immediately unclamp if respiratory or haemodynamic deterioration occurs.',
          },
          tone: 'danger',
        },
      },
    ],
    scenarios: [
      {
        id: 'icc-sc-triangle',
        label: { plain: 'Safe Entry & Rib Rule', clinical: 'Safe Triangle & VAN' },
        plateId: 'icc-anatomy',
        focusX: 32,
        focusY: 46,
        zoom: 1.9,
        highlightLandmarkIds: ['icc-safe-triangle', 'icc-nv-bundle'],
        callout: {
          title: { plain: 'Safe Entry (4th–5th Rib Space)', clinical: '4th–5th ICS Safe Triangle' },
          detail: {
            plain: 'Always enter directly ABOVE the lower rib edge to keep clear of the under-rib vessels and nerve.',
            clinical: 'Dissect superior to the inferior rib margin to protect the intercostal VAN bundle.',
          },
          tone: 'info',
        },
      },
      {
        id: 'icc-sc-uwsd',
        label: { plain: 'Water-Seal Bottle', clinical: 'UWSD Chambers' },
        plateId: 'icc-uwsd',
        focusX: 52,
        focusY: 54,
        zoom: 1.45,
        highlightLandmarkIds: ['icc-uwsd-collection', 'icc-uwsd-seal', 'icc-uwsd-suction'],
        callout: {
          title: { plain: '3-Chamber Bedside Check', clinical: 'Three-Chamber UWSD Assessment' },
          detail: {
            plain: '1) Measure hourly fluid · 2) Watch blue water swing & bubbles · 3) Confirm bottle stays upright below chest.',
            clinical: '1) Mark hourly drainage volume · 2) Assess water-seal tidaling & bubbling · 3) Verify gravity vs. prescribed suction.',
          },
          tone: 'success',
        },
      },
      {
        id: 'icc-sc-clamp',
        label: 'Clamp Hazard Demo',
        plateId: 'icc-uwsd',
        focusX: 36,
        focusY: 72,
        zoom: 1.75,
        highlightLandmarkIds: ['icc-uwsd-clamp', 'icc-uwsd-seal'],
        isHazard: true,
        callout: {
          title: { plain: 'DANGER: Clamping Active Air Leak Traps Pressure!', clinical: 'DANGER: Clamping Active Air Leak → Tension Pneumothorax!' },
          detail: {
            plain: 'If someone gets suddenly short of breath and water stops swinging, immediately check for accidental clamps or tube kinks.',
            clinical: 'Acute hypoxia + absent tidaling: immediately inspect for inadvertent clamping, dependent tubing kinks, or clot occlusion.',
          },
          tone: 'danger',
        },
      },
    ],
    routineChecksTitle: { plain: 'Routine Bedside Checks', clinical: 'Routine Bedside Monitoring' },
    routineChecks: [
      {
        title: { plain: 'Breathing & Comfort', clinical: 'Respiratory Status & Multimodal Analgesia' },
        detail: {
          plain: 'Check oxygen levels, breathing rate, even chest rise, and give regular pain relief so deep breathing and coughing stay comfortable.',
          clinical: 'Monitor SpO2, RR, work of breathing, bilateral air entry, and titrate analgesia to permit effective deep breathing and incentive spirometry.',
        },
      },
      {
        title: { plain: 'Water Swing & Air Bubbles', clinical: 'Tidaling & Air-Leak Documentation' },
        detail: {
          plain: 'Note whether the blue water column moves gently with breathing (proves the tube is open) and whether bubbles appear at rest or on coughing.',
          clinical: 'Document hourly/shift water-seal oscillation (patency) and bubbling grading (absent, on cough, intermittent, or continuous).',
        },
      },
      {
        title: { plain: 'Hourly Fluid Level & Colour', clinical: 'Drainage Volume & Haemorrhagic Surveillance' },
        detail: {
          plain: 'Mark the fluid level on the bottle scale. Escalate urgently if bright blood exceeds >200 mL/hr for 2+ hours (or >1500 mL immediately).',
          clinical: 'Mark meniscus on graduated scale; escalate immediately for massive haemothorax (>1500 mL immediate or >200 mL/hr × 2–4 hrs).',
        },
      },
      {
        title: { plain: 'Dressing, Tube Length & Skin Check', clinical: 'Site Integrity, External Length & Crepitus' },
        detail: {
          plain: 'Make sure the clear dressing is sealed, the tube cm mark has not shifted, tubing has no kinks/loops, and skin around the site does not feel crackly.',
          clinical: 'Confirm intact occlusive dressing, documented cm mark at skin, kink-free tubing without dependent loops, and absence of subcutaneous surgical emphysema.',
        },
      },
    ],
    goldenRules: [
      {
        plain: 'Always keep the drain bottle upright and BELOW chest level so fluid cannot run backward into the chest.',
        clinical: 'Maintain the UWSD strictly upright and below thoracic level at all times to prevent retrograde pleural siphoning.',
      },
      {
        plain: 'NEVER routinely clamp a chest tube — especially during walks, transfers, or if air bubbles are present.',
        clinical: 'NEVER routinely clamp a bubbling or actively draining ICC — high risk of iatrogenic tension pneumothorax.',
      },
      {
        plain: 'Insertion always passes directly ABOVE the lower rib edge to protect blood vessels tucked under the rib.',
        clinical: 'Insert strictly superior to the lower rib margin to avoid injuring the intercostal neurovascular bundle (VAN).',
      },
      {
        plain: 'Keep bedside emergency items ready: sterile occlusive dressing (3-sided tape if dislodged), sterile water, and unattached guarded clamps.',
        clinical: 'Maintain mandatory bedside ICC emergency kit: sterile occlusive dressing (3-sided flutter tape), sterile water, and unapplied guarded clamps.',
      },
      {
        plain: 'Drain large chronic fluid collections gradually (typically ≤1–1.5 L at first) so the lung re-expands comfortably.',
        clinical: 'Limit initial rapid pleural effusion evacuation to 1–1.5 L per local guideline to avoid re-expansion pulmonary oedema.',
      },
    ],
    redFlags: [
      {
        title: { plain: 'Trapped High Pressure (Tension Pneumothorax)', clinical: 'Suspected Tension Pneumothorax (Occluded / Clamped ICC)' },
        presentation: {
          plain: 'Sudden severe shortness of breath, falling oxygen, racing heart, low blood pressure, no breath sounds on one side, and water column stops moving.',
          clinical: 'Acute dyspnoea, hypoxia, tachycardia, hypotension, absent ipsilateral breath sounds, abrupt loss of tidaling, and late contralateral tracheal deviation.',
        },
        immediateAction: {
          plain: 'Immediately UNCLAMP and straighten any kinks in the tubing. Call emergency medical help and apply high-flow oxygen.',
          clinical: 'Immediately UNCLAMP, clear tubing kinks/obstruction, activate MET / Code Blue, and administer high-flow oxygen.',
        },
      },
      {
        title: { plain: 'Tube Accidentally Pulled Out', clinical: 'Accidental ICC Dislodgement' },
        presentation: {
          plain: 'Chest tube slips out leaving an open spot on the chest wall, or drainage side holes become visible outside the skin.',
          clinical: 'Complete dislodgement leaving an open sucking chest wound or exposed proximal sentinel eyelet outside the skin.',
        },
        immediateAction: {
          plain: 'Cover the opening right away with a sterile sealed dressing taped on 3 sides (acts as a one-way flap) as the patient breathes out, give oxygen, and call the senior team. Never push a dislodged tube back in.',
          clinical: 'Apply sterile occlusive dressing taped on 3 sides (flutter valve) during expiration, administer O2, and summon senior clinician. Never re-advance a dislodged tube.',
        },
      },
      {
        title: { plain: 'Heavy Ongoing Bleeding', clinical: 'Massive Haemothorax Output' },
        presentation: {
          plain: '>1500 mL immediate bright blood or >200 mL/hour over 2–4 consecutive hours with dizziness, fast pulse, or low blood pressure.',
          clinical: '>1500 mL initial frank blood evacuation or >200 mL/hr for 2–4 consecutive hours accompanied by haemodynamic instability.',
        },
        immediateAction: {
          plain: 'Urgent surgical review, activate blood-transfusion / emergency resuscitation pathway, and monitor vitals continuously.',
          clinical: 'Urgent cardiothoracic / trauma surgical escalation, activate massive transfusion protocol, and institute continuous haemodynamic monitoring.',
        },
      },
    ],
    quiz: [
      {
        id: 'icc-q1',
        scenario: {
          plain: 'During insertion of a chest tube in the 5th rib space, where should the clinician pass the instrument relative to the ribs?',
          clinical: 'During ICC insertion in the 5th intercostal space, where must the instrument pass relative to the costal margins?',
        },
        options: [
          { plain: 'Directly beneath the bottom edge of the 5th rib', clinical: 'Directly beneath the inferior border of the 5th rib' },
          { plain: 'Directly over the top edge of the 6th rib', clinical: 'Directly superior to the upper border of the 6th rib' },
          { plain: 'Through the exact centre of the rib muscle', clinical: 'Through the mid-substance of the internal intercostal belly' },
          { plain: 'Posteriorly alongside the spine', clinical: 'Posteriorly adjacent to the thoracic transverse process' },
        ],
        correctIndex: 1,
        rationale: {
          plain: 'The vein, artery, and nerve sit tucked underneath the bottom edge of every rib. Passing directly OVER the top edge of the lower rib keeps them safe.',
          clinical: 'The intercostal VAN bundle sits in the inferior costal groove; advancing directly superior to the lower rib prevents arterial haemorrhage.',
        },
        relatedLandmarkId: 'icc-nv-bundle',
      },
      {
        id: 'icc-q2',
        scenario: {
          plain: 'A patient with a collapsed lung has a chest drain that bubbles occasionally. They need to travel to CT scan. What should you do with the drain for transport?',
          clinical: 'A patient with a pneumothorax has an intermittently bubbling ICC and requires transfer to CT. How must the UWSD be managed during transport?',
        },
        options: [
          { plain: 'Double-clamp the chest tube near the chest wall', clinical: 'Double-clamp the ICC close to the chest wall' },
          { plain: 'Rest the drain bottle on the patient’s lap so it doesn’t snag', clinical: 'Place the UWSD on the patient’s abdomen for tubing security' },
          { plain: 'Keep the tube unclamped and keep the drain bottle upright below chest level', clinical: 'Maintain the tube strictly unclamped with the UWSD upright below thoracic level' },
          { plain: 'Disconnect the bottle and cap the tube with a bung', clinical: 'Disconnect from the UWSD and seal with a sterile bung' },
        ],
        correctIndex: 2,
        rationale: {
          plain: 'Never clamp a bubbling chest drain — trapped air can quickly build life-threatening pressure. Keep it unclamped, upright, and below chest height.',
          clinical: 'Clamping an active air leak risks rapid tension pneumothorax; maintain unclamped gravity drainage upright below chest height.',
        },
        relatedLandmarkId: 'icc-uwsd-clamp',
      },
      {
        id: 'icc-q3',
        scenario: {
          plain: 'The blue water column that was gently swinging yesterday has completely stopped moving, and the patient looks slightly more short of breath. What is your FIRST step?',
          clinical: 'An ICC water-seal column that was tidaling yesterday has ceased oscillating and the patient appears mildly tachypnoeic. What is your FIRST priority?',
        },
        options: [
          { plain: 'Assume the lung is healed and prepare to remove the tube', clinical: 'Assume full pulmonary re-expansion and prepare for ICC removal' },
          { plain: 'Check the patient’s breathing/oxygen first and inspect the tubing for kinks, loops, or clots', clinical: 'Assess patient observations/SpO2/breath sounds and inspect tubing for kinks, dependent loops, or clot occlusion' },
          { plain: 'Squeeze and strip the tubing aggressively', clinical: 'Aggressively milk and strip the drainage tubing' },
          { plain: 'Turn wall suction up to maximum', clinical: 'Escalate wall suction to -60 cmH2O' },
        ],
        correctIndex: 1,
        rationale: {
          plain: 'Stopped swing means either full healing OR a blocked/kinked tube. Because the patient is breathing harder, assess the patient and check the tubing straight away.',
          clinical: 'Loss of tidaling reflects either full re-expansion or mechanical occlusion; tachypnoea mandates immediate patient assessment and patency check.',
        },
        relatedLandmarkId: 'icc-uwsd-seal',
      },
    ],
    sources: [
      'NSW Agency for Clinical Innovation (ACI) — Pleural Drains in Adults Consensus Guideline',
      'British Thoracic Society (BTS) — Pleural Disease Guideline (2023)',
      'Safer Care Victoria / Royal Melbourne Hospital — Underwater Seal Drain Clinical Guidance',
    ],
  },
  {
    id: 'tracheostomy',
    discipline: 'nursing',
    shortName: 'Tracheostomy',
    fullName: {
      plain: 'Tracheostomy (Neck Breathing Tube)',
      clinical: 'Tracheostomy Tube & Anterior Neck Airway',
    },
    subtitle: {
      plain: 'Direct airway opening in the front of the neck, cuff safety & keeping it clear',
      clinical: 'Surgical upper-airway bypass, cuff manometry (20–30 cmH2O) & emergency patency',
    },
    anatomicalRegion: {
      plain: 'Front of Neck · Windpipe (Below Voice Box)',
      clinical: 'Anterior Neck · Tracheal Rings 2–4 (Sub-Cricoid)',
    },
    whatIsIt: {
      plain:
        'A tracheostomy is a small opening made in the lower front of the neck straight into the windpipe, sitting below the voice box. A smooth curved breathing tube keeps the airway open for breathing support, clears chest mucus easily, or bypasses a blockage higher up in the throat.',
      clinical:
        'A tracheostomy is a surgical or percutaneous stoma created anteriorly into the trachea between tracheal rings 2–4 (inferior to the cricoid cartilage). A curved tracheostomy cannula maintains airway patency, permits prolonged mechanical ventilation, reduces anatomical dead space, and facilitates subglottic secretion clearance.',
    },
    plates: [
      {
        id: 'trach-anatomy',
        label: { plain: '1. Side Neck Airway & Windpipe Diagram', clinical: '1. Sagittal Head & Neck Airway Cutaway' },
        shortLabel: { plain: '1. Airway Diagram', clinical: '1. Airway Anatomy' },
        imageSrc: './media/nursing/trach-anatomy.jpg',
        alt: 'Tracheostomy neck airway anatomy diagram',
        caption: {
          plain:
            'Side view showing the tube entering the front of the windpipe below the voice box, the soft air-filled cuff sealing the airway, the external blue check balloon, and the food pipe sitting directly behind.',
          clinical:
            'Sagittal cutaway demonstrating sub-cricoid anterior tracheal entry, inflated low-pressure cuff sealing the tracheal lumen, external pilot balloon valve, and the directly posterior oesophagus.',
        },
      },
      {
        id: 'trach-device',
        label: { plain: '2. Tracheostomy Tube Parts & Bedside Kit', clinical: '2. Tracheostomy Hardware & Bedside Emergency Kit' },
        shortLabel: '2. Tube & Kit',
        imageSrc: './media/nursing/trach-device.jpg',
        alt: 'Tracheostomy tube components and bedside accessories diagram',
        caption: {
          plain:
            'Close-up of the breathing tube and bedside parts: main outer tube & neck flange, slide-out inner liner (for fast mucus clearing), soft cuff & blue pilot balloon, rounded insertion guide, spare liner, and one-way speaking valve.',
          clinical:
            'Bedside hardware: outer cannula & flange, removable inner cannula, low-pressure cuff & pilot balloon, rounded obturator (insertion only), spare inner cannula, and Passy-Muir style one-way speaking valve.',
        },
      },
    ],
    quickSpecs: [
      {
        label: { plain: 'Where It Sits', clinical: 'Anatomical Site' },
        value: {
          plain: 'Front of windpipe, safely below the voice box',
          clinical: 'Anterior trachea (rings 2–4, inferior to cricoid)',
        },
      },
      {
        label: { plain: 'Safe Cuff Pressure', clinical: 'Manometer Target' },
        value: {
          plain: '20–30 cmH2O (gentle seal, never over-tight)',
          clinical: '20–30 cmH2O (below mucosal capillary perfusion pressure)',
        },
      },
      {
        label: { plain: 'Quick-Clean Part', clinical: 'Rapid Unplug Mechanism' },
        value: {
          plain: 'Removable inner liner (clears mucus fast)',
          clinical: 'Removable inner cannula (inspect/clean q4–8h & PRN)',
        },
      },
      {
        label: { plain: 'Moist Air Needed', clinical: 'Humidification' },
        value: {
          plain: 'Always (bypasses warm, moist nose & mouth)',
          clinical: 'Mandatory heated humidification or HME filter',
        },
      },
    ],
    indicationsTitle: { plain: 'Why Might Someone Have One?', clinical: 'Primary Indications' },
    indications: [
      {
        plain: 'Needing breathing-machine support for more than a week or two (more comfortable than a mouth tube)',
        clinical: 'Prolonged mechanical ventilation (reduces laryngeal trauma, sedation requirements, and dead space)',
      },
      {
        plain: 'Bypassing swelling, narrowing, or blockage higher up in the throat or voice box',
        clinical: 'Upper airway obstruction (tumour, bilateral vocal cord palsy, severe angioedema, laryngeal trauma)',
      },
      {
        plain: 'Helping clear thick chest secretions safely in nerve, brain, or swallowing conditions',
        clinical: 'Airway protection and pulmonary toilet in severe neurological injury or bulbar dysfunction',
      },
      {
        plain: 'Making it easier and gentler to step down off a ventilator in ICU',
        clinical: 'Facilitating ventilator weaning in ICU / high-dependency patients',
      },
    ],
    componentsTitle: { plain: 'Main Parts of the Tube', clinical: 'Key Device Components' },
    components: [
      {
        name: { plain: 'Outer Tube & Soft Neck Flange', clinical: 'Outer Cannula & Neck Flange' },
        role: {
          plain: 'The main curved tube that keeps the neck opening open, held gently in place with soft neck ties (snug enough for 1–2 fingers underneath).',
          clinical: 'Primary curved cannula maintaining stomal tract patency; anchored via soft twill/Velcro ties permitting 1–2 finger clearance.',
        },
      },
      {
        name: { plain: 'Removable Inner Liner', clinical: 'Removable Inner Cannula' },
        role: {
          plain: 'Clips inside the main tube so staff can slide it out in seconds to wash away thick dried mucus without removing the whole airway.',
          clinical: 'Locks coaxially inside the outer hub for rapid bedside clearance of inspissated secretions without risking stoma loss.',
        },
      },
      {
        name: { plain: 'Soft Air Cushion (Cuff) & Blue Check Balloon', clinical: 'Low-Pressure High-Volume Cuff & Pilot Balloon' },
        role: {
          plain: 'A tiny soft balloon around the tube seals the windpipe during ventilator support; the hanging blue pilot balloon lets staff measure exact pressure.',
          clinical: 'Seals positive-pressure circuits and limits gross aspiration; external pilot balloon links to manometer for 20–30 cmH2O verification.',
        },
      },
      {
        name: { plain: 'Insertion Guide & Speaking Valve', clinical: 'Obturator & One-Way Speaking Valve' },
        role: {
          plain: 'The smooth guide is ONLY used while placing a tube (pulled straight out so air flows!). A one-way speaking valve lets exhaled air reach the voice box — ONLY when the cuff is 100% deflated!',
          clinical: 'Rounded obturator guides atraumatic insertion ONLY (occludes lumen while seated!). One-way valve directs expiratory flow trans-glottally — strictly contraindicated with inflated cuff!',
        },
      },
    ],
    landmarks: [
      {
        id: 'trach-larynx',
        plateId: 'trach-anatomy',
        label: { plain: 'Voice Box & Vocal Cords', clinical: 'Larynx, Vocal Cords & Cricoid Cartilage' },
        shortTag: { plain: 'Voice Box / Cords', clinical: 'Larynx & Cords' },
        category: 'anatomy',
        x: 48,
        y: 65,
        labelX: 30,
        labelY: 56,
        labelAlign: 'left',
        zoom: 2.1,
        description: {
          plain: 'Sits above the neck tube. While the inner air cuff is inflated, breathed-out air leaves through the neck opening rather than passing the vocal cords — which is why speech is paused until the cuff is deflated.',
          clinical: 'Lies superior to the stoma; an inflated cuff diverts expiratory flow through the cannula, bypassing the vocal folds and preventing phonation.',
        },
        clinicalPearl: {
          plain: 'A standard tracheostomy sits below the sturdy neck ring so the vocal cords stay completely protected.',
          clinical: 'Tracheostomy enters below the cricoid ring (rings 2–4), whereas emergency cricothyroidotomy pierces the cricothyroid membrane superiorly.',
        },
      },
      {
        id: 'trach-rings',
        plateId: 'trach-anatomy',
        label: { plain: 'Neck Opening & Flange', clinical: 'Anterior Tracheal Stoma (Rings 2–4)' },
        shortTag: { plain: 'Neck Opening (Stoma)', clinical: 'Tracheal Stoma' },
        category: 'anatomy',
        x: 43,
        y: 76,
        labelX: 30,
        labelY: 73,
        labelAlign: 'left',
        zoom: 2.1,
        description: {
          plain: 'Sturdy C-shaped cartilage rings hold the windpipe open while the soft flange rests gently against the front of the neck.',
          clinical: 'C-shaped hyaline cartilage rings maintain anterior tracheal patency while the outer flange stabilises the tube against cervical skin.',
        },
        clinicalPearl: {
          plain: 'A brand-new neck opening takes about 7–10 days to form a stable tunnel — never blindly force a slipped tube back into a fresh opening.',
          clinical: 'Fresh surgical tracts require ~7–10 days to mature; blind forced reinsertion risks creating a lethal false passage into pretracheal/mediastinal planes.',
        },
      },
      {
        id: 'trach-cuff',
        plateId: 'trach-anatomy',
        label: { plain: 'Soft Air-Filled Cuff', clinical: 'Inflated Low-Pressure Tracheal Cuff' },
        shortTag: { plain: 'Soft Air Cuff', clinical: 'Low-Pressure Cuff' },
        category: 'safety',
        x: 50.5,
        y: 85,
        labelX: 68,
        labelY: 86,
        labelAlign: 'right',
        zoom: 2.2,
        description: {
          plain: 'Kept gently inflated (20–30 cmH2O) to seal breathing-machine air and help stop saliva slipping down, without pressing too hard on the delicate windpipe lining.',
          clinical: 'Maintained at 20–30 cmH2O to seal positive-pressure ventilation below tracheal mucosal capillary perfusion pressure (~30 cmH2O).',
        },
        clinicalPearl: {
          plain: 'GOLDEN RULE: Never attach a speaking valve or cap while this cuff is inflated — exhaled air would have nowhere to escape!',
          clinical: 'NEVER fit a Passy-Muir speaking valve or decannulation cap with an inflated cuff — causes immediate complete expiratory obstruction and arrest!',
        },
      },
      {
        id: 'trach-esophagus',
        plateId: 'trach-anatomy',
        label: { plain: 'Food Pipe Behind Windpipe', clinical: 'Posterior Oesophagus & Trachealis Wall' },
        shortTag: { plain: 'Food Pipe (Behind)', clinical: 'Posterior Oesophagus' },
        category: 'safety',
        x: 53,
        y: 76,
        labelX: 68,
        labelY: 70,
        labelAlign: 'right',
        zoom: 2.2,
        description: {
          plain: 'The muscular food pipe runs right behind the soft back wall of the windpipe.',
          clinical: 'The membranous posterior trachealis wall directly abuts the anterior oesophageal wall.',
        },
        clinicalPearl: {
          plain: 'Over-inflating the cuff (>30 cmH2O) pinches tiny blood vessels against this shared wall — nurses check exact pressure with a gauge every shift.',
          clinical: 'Sustained cuff pressure >30 cmH2O risks mucosal ischaemia, necrosis, tracheal stenosis, or tracheo-oesophageal fistula.',
        },
      },
      {
        id: 'trach-pilot',
        plateId: 'trach-anatomy',
        label: { plain: 'Blue Check Balloon', clinical: 'Blue Pilot Balloon & One-Way Valve' },
        shortTag: { plain: 'Blue Check Balloon', clinical: 'Pilot Balloon' },
        category: 'device',
        x: 39.5,
        y: 91,
        labelX: 30,
        labelY: 90,
        labelAlign: 'left',
        zoom: 2.1,
        description: {
          plain: 'Small outside valve connected to the internal cuff so staff can measure pressure with a cuff gauge or deflate the cuff safely with a syringe.',
          clinical: 'External spring-loaded Luer port communicating with the tracheal cuff for manometry and syringe deflation.',
        },
        clinicalPearl: {
          plain: 'Squeezing the blue balloon with fingers is inaccurate — always use a calibrated pressure gauge targeting 20–30 cmH2O.',
          clinical: 'Digital palpation of the pilot balloon correlates poorly with intracuff pressure; verify via calibrated manometer each shift.',
        },
      },
      {
        id: 'trach-inner',
        plateId: 'trach-device',
        label: { plain: 'Slide-Out Inner Liner', clinical: 'Removable Inner Cannula' },
        shortTag: { plain: 'Slide-Out Inner Liner', clinical: 'Inner Cannula' },
        category: 'device',
        x: 66,
        y: 25,
        labelX: 74,
        labelY: 22,
        labelAlign: 'right',
        zoom: 1.9,
        description: {
          plain: 'Unclips and slides smoothly out for regular cleaning every 4–8 hours, or instantly clears dried mucus if breathing suddenly feels tight.',
          clinical: 'Unlocks and withdraws along the cannula arc for q4–8h cleaning or emergent clearing of mucus plugs without losing the outer stoma.',
        },
        clinicalPearl: {
          plain: 'If someone with a tracheostomy suddenly struggles to breathe, pulling out this inner liner is often the fastest life-saving fix!',
          clinical: 'By Poiseuille’s law, halving lumen radius with inspissated mucus increases resistance 16-fold — removing the inner cannula restores calibre immediately.',
        },
      },
      {
        id: 'trach-obturator',
        plateId: 'trach-device',
        label: { plain: 'Rounded Insertion Guide', clinical: 'Rounded-Tip Obturator (Insertion Guide)' },
        shortTag: { plain: 'Insertion Guide', clinical: 'Obturator' },
        category: 'safety',
        x: 34,
        y: 75,
        labelX: 25,
        labelY: 74,
        labelAlign: 'left',
        zoom: 1.95,
        description: {
          plain: 'Smooth rounded wand kept ready at the bedside only to help guide a spare tube smoothly in during an emergency replacement.',
          clinical: 'Atraumatic introducer kept at bedside for tube reinsertion; completely occludes the internal airway lumen while inserted.',
        },
        clinicalPearl: {
          plain: 'It completely blocks the tube while inside — pull it straight out the instant the outer tube is seated so air can flow!',
          clinical: 'Withdraw the obturator IMMEDIATELY once the outer cannula seats in the trachea.',
        },
      },
      {
        id: 'trach-valve',
        plateId: 'trach-device',
        label: { plain: 'One-Way Speaking Valve', clinical: 'One-Way Speaking Valve (Passy-Muir Style)' },
        shortTag: { plain: 'Speaking Valve', clinical: 'Speaking Valve' },
        category: 'safety',
        x: 75,
        y: 76,
        labelX: 74,
        labelY: 54,
        labelAlign: 'right',
        zoom: 1.95,
        description: {
          plain: 'Lets air IN through the neck tube on breath-in, then closes on breath-out so air travels gently upward past the vocal cords for talking and stronger coughing.',
          clinical: 'Bias-closed silicone diaphragm opens on inspiration and seals on expiration, routing expiratory airflow trans-laryngeally for phonation and subglottic pressure.',
        },
        clinicalPearl: {
          plain: 'MANDATORY CHECK: Deflate the inner air cuff 100% AND confirm upper airway airflow BEFORE clipping on any speaking valve!',
          clinical: 'Absolute prerequisite: 100% cuff deflation and confirmed upper-airway patency prior to attaching any speaking valve.',
        },
      },
    ],
    operationSteps: [
      {
        id: 'trach-step-1',
        stepNumber: 1,
        title: { plain: 'Air Enters Below the Voice Box (Needs Moisture!)', clinical: 'Sub-Glottic Airway Access & Mandatory Humidification' },
        summary: {
          plain: 'Air flows straight into the windpipe through the neck opening, skipping the nose and mouth which normally warm and moisten every breath.',
          clinical: 'Bypassing the nasopharynx eliminates physiological warming, filtration, and humidification — requiring continuous heated humidification or HME.',
        },
        physiology: {
          plain: 'Because dry room air quickly turns chest mucus into hard plugs, a warm humidifier or moist filter cap is worn continuously.',
          clinical: 'Unconditioned dry gas rapidly desiccates secretions, provoking mucociliary stasis and life-threatening luminal crusting.',
        },
        plateId: 'trach-anatomy',
        focusX: 46,
        focusY: 75,
        zoom: 1.85,
        highlightLandmarkIds: ['trach-larynx', 'trach-rings'],
        stateCallout: {
          title: { plain: 'Always Check Bedhead Airway Sign', clinical: 'Verify Tracheostomy vs. Laryngectomy Bedhead Sign' },
          detail: {
            plain: 'Tracheostomy patients usually still have an open mouth/nose route; laryngectomy patients breathe through the neck ONLY.',
            clinical: 'Laryngectomy patients are permanent neck-only breathers — oral/nasal oxygenation and intubation are anatomically impossible.',
          },
          tone: 'info',
        },
      },
      {
        id: 'trach-step-2',
        stepNumber: 2,
        title: { plain: 'Gentle Air Cuff Seal (20–30 cmH2O)', clinical: 'Cuff Manometry & Tracheal Wall Protection (20–30 cmH2O)' },
        summary: {
          plain: 'When inflated gently, the soft cuff seals the windpipe for breathing support without squeezing the delicate wall shared with the food pipe behind.',
          clinical: 'Cuff inflation to 20–30 cmH2O seals positive-pressure ventilation while remaining below mucosal capillary perfusion pressure.',
        },
        physiology: {
          plain: 'Keeping pressure under 30 cmH2O protects blood flow to the windpipe lining and prevents soreness, scarring, or breakdown.',
          clinical: 'Pressures >30 cmH2O risk ischaemic necrosis, tracheal stenosis, or tracheo-oesophageal fistula; <20 cmH2O raises micro-aspiration risk.',
        },
        plateId: 'trach-anatomy',
        focusX: 49,
        focusY: 84,
        zoom: 2.0,
        highlightLandmarkIds: ['trach-cuff', 'trach-esophagus', 'trach-pilot'],
        stateCallout: {
          title: { plain: 'Gauge Target: 20–30 cmH2O', clinical: 'Manometer Target: 20–30 cmH2O' },
          detail: {
            plain: 'Checked every shift using a cuff pressure gauge on the blue pilot balloon.',
            clinical: 'Verify via calibrated cuff manometer every shift — never rely solely on pilot-balloon palpation.',
          },
          tone: 'warning',
        },
      },
      {
        id: 'trach-step-3',
        stepNumber: 3,
        title: { plain: 'Talking Again: Deflate Cuff First Before Speaking Valve!', clinical: 'Cuff Deflation & Speaking Valve Safety Protocol' },
        summary: {
          plain: 'To speak with a one-way valve, the inner cuff MUST be completely emptied of air so exhaled breath can float upward around the tube through the vocal cords.',
          clinical: 'Complete cuff deflation is mandatory prior to one-way valve or cap placement so expiratory airflow exits peri-tubally through the larynx.',
        },
        physiology: {
          plain: 'If a speaking valve or cap is placed while the cuff is still inflated, air can enter on breath-in but is completely trapped on breath-out.',
          clinical: 'One-way valve + inflated cuff produces total expiratory obstruction, dynamic hyperinflation, hypoxia, and rapid arrest.',
        },
        plateId: 'trach-device',
        focusX: 66,
        focusY: 64,
        zoom: 1.6,
        highlightLandmarkIds: ['trach-valve'],
        stateCallout: {
          title: { plain: 'NEVER Fit Speaking Valve With Cuff Inflated!', clinical: 'CRITICAL: Deflate Cuff 100% Before Speaking Valve!' },
          detail: {
            plain: 'Always empty the cuff completely via the blue pilot balloon first and verify comfortable breath-out through the mouth.',
            clinical: 'Aspirate pilot balloon completely and confirm audible upper-airway leak before attaching any speaking valve.',
          },
          tone: 'danger',
        },
      },
      {
        id: 'trach-step-4',
        stepNumber: 4,
        title: { plain: 'Fastest Emergency Fix: Slide Out the Inner Liner', clinical: 'Emergent Inner Cannula Removal (NTSP Algorithm)' },
        summary: {
          plain: 'If breathing suddenly sounds tight or a suction tube hits a blockage, sliding out the removable inner liner clears dried mucus plugs instantly.',
          clinical: 'In sudden hypoxia or obstructed suction passage, remove the inner cannula immediately while applying high-flow oxygen to both face and stoma.',
        },
        physiology: {
          plain: 'Even a thin ring of dried mucus dramatically narrows airflow — removing the inner liner restores full breathing width while the outer tube holds the opening safe.',
          clinical: 'Restores full luminal cross-sectional area immediately while maintaining stoma security via the outer cannula.',
        },
        plateId: 'trach-device',
        focusX: 56,
        focusY: 36,
        zoom: 1.55,
        highlightLandmarkIds: ['trach-inner', 'trach-obturator'],
        stateCallout: {
          title: { plain: 'Emergency Steps', clinical: 'NTSP Airway Distress Sequence' },
          detail: {
            plain: 'Call for help → Oxygen to BOTH face & neck → Pull out inner liner → Suction → Deflate cuff if still blocked.',
            clinical: 'Call help → High-flow O2 to face + stoma → Remove inner cannula → Pass suction catheter → Deflate cuff if obstructed.',
          },
          tone: 'success',
        },
      },
    ],
    scenarios: [
      {
        id: 'trach-sc-cuff',
        label: { plain: 'Soft Air Cuff Seal', clinical: 'Inflated Cuff Seal' },
        plateId: 'trach-anatomy',
        focusX: 49,
        focusY: 83,
        zoom: 2.0,
        highlightLandmarkIds: ['trach-cuff', 'trach-esophagus', 'trach-pilot'],
        callout: {
          title: { plain: 'Gentle Seal (20–30 cmH2O)', clinical: 'Sealed Airway (20–30 cmH2O)' },
          detail: {
            plain: 'Guides all ventilated air into the lungs while protecting the windpipe lining and food pipe behind.',
            clinical: 'Prevents ventilator leak while avoiding tracheal mucosal ischaemia and posterior oesophageal injury.',
          },
          tone: 'info',
        },
      },
      {
        id: 'trach-sc-speech',
        label: 'Speaking Valve Safety',
        plateId: 'trach-device',
        focusX: 70,
        focusY: 66,
        zoom: 1.75,
        highlightLandmarkIds: ['trach-valve'],
        isHazard: true,
        callout: {
          title: { plain: 'SAFETY RULE: Deflate Cuff 100% Before Speaking Valve!', clinical: 'CRITICAL RULE: 100% Cuff Deflation Pre-Valve!' },
          detail: {
            plain: 'Exhaled air must travel upward past the tube to the voice box — an inflated cuff completely blocks breathing out.',
            clinical: 'One-way valve closes on expiration; an inflated cuff causes complete expiratory obstruction.',
          },
          tone: 'danger',
        },
      },
      {
        id: 'trach-sc-inner',
        label: { plain: 'Slide-Out Inner Liner', clinical: 'Inner Cannula Swap' },
        plateId: 'trach-device',
        focusX: 60,
        focusY: 28,
        zoom: 1.75,
        highlightLandmarkIds: ['trach-inner'],
        callout: {
          title: { plain: 'Fastest Bedside Mucus-Plug Fix', clinical: 'Rapid Luminal Clearance via Inner Cannula' },
          detail: {
            plain: 'Unclip and slide out the inner liner to restore clear airflow while the outer tube keeps the neck opening open.',
            clinical: 'Immediately clears inspissated secretions while outer cannula maintains stomal patency.',
          },
          tone: 'success',
        },
      },
    ],
    routineChecksTitle: { plain: 'Routine Bedside Checks', clinical: 'Routine Bedside Safety Checks' },
    routineChecks: [
      {
        title: { plain: 'Bedside Emergency Box Always Present', clinical: 'Mandatory Bedside Emergency Airway Kit' },
        detail: {
          plain: 'Check every shift: spare same-size tube + one-size-smaller tube, insertion guide, dilators, 10 mL syringe, suction gear, resuscitation bag, and bedhead airway sign.',
          clinical: 'Verify shift-start: spare same-size + one-size-smaller tube, obturator, tracheal dilators, 10 mL syringe, suction, BVM, and NTSP bedhead sign.',
        },
      },
      {
        title: { plain: 'Cuff Pressure & Moist Air', clinical: 'Cuff Manometry & Continuous Humidification' },
        detail: {
          plain: 'Measure cuff pressure with a gauge (20–30 cmH2O) and keep warm humidification or a moist filter cap working to prevent mucus crusts.',
          clinical: 'Record manometer pressure (20–30 cmH2O) and verify heated humidification or HME to prevent luminal crusting.',
        },
      },
      {
        title: { plain: 'Inner Liner & Neck Skin Care', clinical: 'Inner Cannula Hygiene & Peristomal Assessment' },
        detail: {
          plain: 'Clean/swap the inner liner every 4–8 hours (or when needed), keep skin around the neck opening clean and dry, and confirm soft ties allow 1–2 fingers underneath.',
          clinical: 'Clean/replace inner cannula q4–8h PRN; inspect peristomal skin for pressure injury/infection and verify 1–2 finger tie tension.',
        },
      },
      {
        title: { plain: 'Know Tracheostomy vs. Laryngectomy', clinical: 'Upper Airway Patency Verification' },
        detail: {
          plain: 'Check the bedhead sign: a laryngectomy patient breathes ONLY through the neck stoma (mouth/nose is no longer connected to the lungs).',
          clinical: 'Confirm patent upper airway (tracheostomy) vs. permanent end-stoma (laryngectomy — oral intubation impossible).',
        },
      },
    ],
    goldenRules: [
      {
        plain: 'NEVER attach a speaking valve or cap while the cuff is inflated — the person would not be able to breathe out!',
        clinical: 'NEVER fit a speaking valve or cap while a tracheostomy cuff is inflated — causes fatal complete expiratory obstruction.',
      },
      {
        plain: 'Always verify the emergency spare-tube kit is right at the bedside at the start of every shift.',
        clinical: 'Verify complete bedside emergency airway box (same size, one size smaller, tracheal dilators, suction) at every handover.',
      },
      {
        plain: 'Know whether the person can also breathe through mouth/nose (tracheostomy) vs. neck only (laryngectomy).',
        clinical: 'Confirm upper airway continuity (tracheostomy vs. laryngectomy) before an airway crisis occurs.',
      },
      {
        plain: 'In sudden breathing distress: Call for help → Oxygen to BOTH face & neck → Pull inner liner → Suction → Deflate cuff if still blocked.',
        clinical: 'NTSP emergency sequence: Call help → O2 to face + stoma → Remove inner cannula → Attempt suction → Deflate cuff if obstructed.',
      },
      {
        plain: 'Never blindly force a slipped tube back into a fresh (<7 day) surgical opening.',
        clinical: 'Never force blind reinsertion into an immature (<7–10 day) stoma — high risk of fatal mediastinal false passage.',
      },
    ],
    redFlags: [
      {
        title: { plain: 'Blocked Tube (Mucus Plug)', clinical: 'Occluded / Mucus-Plugged Tracheostomy' },
        presentation: {
          plain: 'Sudden shortness of breath, falling oxygen, noisy or silent breathing, high ventilator alarms, suction tube won’t pass.',
          clinical: 'Acute hypoxia, stridor or absent air entry, elevated peak airway pressures, inability to pass suction catheter, agitation.',
        },
        immediateAction: {
          plain: 'Call airway emergency team, put high-flow oxygen on BOTH face & neck, PULL OUT the inner liner immediately, try suction. If still blocked, deflate the cuff so air can pass around the tube.',
          clinical: 'Summon airway emergency team, apply high-flow O2 to stoma + face, REMOVE inner cannula immediately, attempt suction; if obstructed, deflate cuff and prepare for tube removal.',
        },
      },
      {
        title: { plain: 'Tube Accidentally Slips Out', clinical: 'Accidental Decannulation' },
        presentation: {
          plain: 'Tube visibly out of the neck opening, noisy air leak, puffy crackly neck skin, low oxygen.',
          clinical: 'Visible cannula displacement, audible stomal leak, subcutaneous emphysema, desaturation.',
        },
        immediateAction: {
          plain: 'Call emergency help and apply oxygen to both face and neck. Trained staff can gently reinsert a spare/smaller tube if the opening is healed (>7–10 days); if fresh, support breathing via the mouth/nose rather than forcing blindly.',
          clinical: 'Call emergency team, apply dual O2 (face + stoma). Reinsert spare/smaller tube with obturator only if mature tract (>7–10 d); if immature, oxygenate/manage via patent upper airway.',
        },
      },
      {
        title: { plain: 'Bright Pulsing Bleeding at Neck Opening', clinical: 'Sentinel Bleed / Tracheo-Innominate Fistula (TIF)' },
        presentation: {
          plain: 'Bright red blood pulsing around or through the tube (classically 1–3 weeks post-op) or visible tube throbbing.',
          clinical: 'Pulsatile bright red peristomal/intratracheal haemorrhage (typically 1–3 weeks post-op) or rhythmic cannula pulsation.',
        },
        immediateAction: {
          plain: 'Immediate surgical emergency! Staff temporarily over-inflate the cuff to press against the bleeding vessel while summoning ENT/surgical emergency teams immediately.',
          clinical: 'Surgical emergency! Temporarily over-inflate cuff to tamponade arterial bleeding against anterior tracheal wall while summoning ENT/cardiothoracic surgery immediately.',
        },
      },
    ],
    quiz: [
      {
        id: 'trach-q1',
        scenario: {
          plain: 'Before clipping a one-way speaking valve onto a cuffed tracheostomy tube, what MUST happen first?',
          clinical: 'Before attaching a one-way speaking valve (Passy-Muir style) to a cuffed tracheostomy tube, what mandatory step must occur?',
        },
        options: [
          { plain: 'Inflate the cuff tighter to 35 cmH2O', clinical: 'Inflate the cuff to 35 cmH2O to prevent leak' },
          { plain: 'Completely empty (deflate) the cuff so breathed-out air can escape up through the voice box', clinical: 'Completely deflate the cuff and verify peri-tubal trans-laryngeal airflow' },
          { plain: 'Remove the outer tube and insert the rounded guide', clinical: 'Remove the outer cannula and insert the obturator' },
          { plain: 'Turn off moist air humidification for 2 hours', clinical: 'Suspend humidification for 2 hours' },
        ],
        correctIndex: 1,
        rationale: {
          plain: 'One-way speaking valves close when breathing out so air travels upward over the vocal cords. If the cuff stays inflated, exhaled air is completely trapped.',
          clinical: 'Expiratory airflow must escape upward around the outer cannula through the larynx; an inflated cuff causes complete expiratory obstruction.',
        },
        relatedLandmarkId: 'trach-valve',
      },
      {
        id: 'trach-q2',
        scenario: {
          plain: 'A person with a tracheostomy suddenly struggles to breathe, oxygen drops to 82%, and a suction tube will not pass down. What is the fastest bedside step while calling for help?',
          clinical: 'A tracheostomy patient abruptly desaturates to 82% and a suction catheter fails to advance past the hub. What is the fastest bedside manoeuvre while calling for help?',
        },
        options: [
          { plain: 'Pump extra air into the cuff', clinical: 'Increase cuff inflation pressure to 40 cmH2O' },
          { plain: 'Slide out the removable inner liner to clear a likely mucus plug', clinical: 'Remove the removable inner cannula to clear a likely inspissated mucus plug' },
          { plain: 'Pour 20 mL of water into the windpipe', clinical: 'Instill 20 mL of sterile water intratracheally' },
          { plain: 'Tape over the neck opening', clinical: 'Occlude the stoma and ventilate orally' },
        ],
        correctIndex: 1,
        rationale: {
          plain: 'Thick dried mucus builds up inside the removable inner liner. Pulling it out clears the blockage immediately while the outer tube keeps the airway open.',
          clinical: 'Inspissated secretions preferentially narrow the removable inner cannula; removing it rapidly restores lumen calibre while preserving stoma patency.',
        },
        relatedLandmarkId: 'trach-inner',
      },
      {
        id: 'trach-q3',
        scenario: {
          plain: 'Why is the soft air cuff kept strictly between 20 and 30 cmH2O?',
          clinical: 'Why must tracheostomy cuff pressure be maintained strictly within 20–30 cmH2O?',
        },
        options: [
          { plain: 'Higher pressure squeezes blood flow in the windpipe wall, risking soreness, scarring, or breakdown into the food pipe behind', clinical: 'Pressures >30 cmH2O exceed tracheal mucosal capillary perfusion pressure, risking ischaemia, stenosis, or tracheo-oesophageal fistula' },
          { plain: 'Lower pressure melts the plastic tube', clinical: 'Pressures <20 cmH2O soften the PVC outer cannula' },
          { plain: 'Higher pressure makes talking too loud', clinical: 'High intracuff pressure distorts laryngeal phonation' },
          { plain: 'It only matters on day one', clinical: 'Manometry is only indicated during the first 24 hours post-op' },
        ],
        correctIndex: 0,
        rationale: {
          plain: 'Keeping cuff pressure under 30 cmH2O seals breathing gently without cutting off blood supply to the delicate windpipe lining and adjacent food pipe.',
          clinical: 'Cuff pressure >30 cmH2O compromises mucosal capillary perfusion against cartilage rings and posterior oesophagus; <20 cmH2O raises micro-aspiration risk.',
        },
        relatedLandmarkId: 'trach-esophagus',
      },
    ],
    sources: [
      'NSW Agency for Clinical Innovation (ACI) — Care of Adult Patients in Acute Care Facilities with a Tracheostomy',
      'UK National Tracheostomy Safety Project (NTSP) — Emergency Airway Algorithms',
      'Australian & New Zealand Intensive Care Society (ANZICS) — Airway Safety Guidance',
    ],
  },
  {
    id: 'ng-tube',
    discipline: 'nursing',
    shortName: 'NG Tube',
    fullName: {
      plain: 'Nasogastric (NG) Feeding & Stomach Tube',
      clinical: 'Nasogastric Tube & Upper Gastrointestinal Tract',
    },
    subtitle: {
      plain: 'Soft nose-to-stomach tube for liquid nutrition, medicines, or relieving stomach pressure',
      clinical: 'Nasal-to-gastric access, pH ≤ 5.5 verification & ENFit vs. Salem Sump mechanics',
    },
    anatomicalRegion: {
      plain: 'Nose → Food Pipe → Stomach',
      clinical: 'Nasopharynx · Oesophagus · Gastric Body',
    },
    whatIsIt: {
      plain:
        'A Nasogastric (NG) tube is a thin, bendy tube guided gently along the bottom floor of one nostril, down the back of the throat into the food pipe (safely behind the windpipe), and right into the stomach. Slim soft tubes deliver liquid food and medicines, while wider double-channel tubes gently drain trapped stomach fluid and gas.',
      clinical:
        'A Nasogastric (NG) tube traverses the inferior nasal meatus into the nasopharynx, descends posteriorly down the oesophagus (behind the trachea and heart), crosses the lower oesophageal sphincter, and terminates sub-diaphragmatically within the stomach for enteral nutrition/pharmacotherapy or gastric decompression.',
    },
    plates: [
      {
        id: 'ng-anatomy',
        label: { plain: '1. Nose-to-Stomach Pathway Diagram', clinical: '1. Sagittal Upper-GI Pathway & Airway Crossroads' },
        shortLabel: { plain: '1. Pathway Diagram', clinical: '1. Pathway Anatomy' },
        imageSrc: './media/nursing/ng-anatomy.jpg',
        alt: 'Nasogastric tube pathway diagram from nose to stomach',
        caption: {
          plain:
            'Side cutaway showing the tube sliding straight back along the nasal floor, turning safely behind the windpipe down the pink food pipe, and resting in acidic stomach fluid.',
          clinical:
            'Sagittal pathway: horizontal inferior nasal floor entry → posterior pharynx behind anterior ringed trachea → oesophagus posterior to heart → sub-diaphragmatic gastric body.',
        },
      },
      {
        id: 'ng-device',
        label: { plain: '2. Feeding Tube vs. Stomach-Drain Tube & Acid Strip', clinical: '2. Fine-Bore ENFit vs. Salem Sump & pH Verification' },
        shortLabel: { plain: '2. Tubes & Acid Check', clinical: '2. Tubes & pH Check' },
        imageSrc: './media/nursing/ng-device.jpg',
        alt: 'Feeding NG tube versus Salem Sump tube and pH check strip diagram',
        caption: {
          plain:
            'Comparing the two main NG tubes: slim soft feeding tube with purple feeding-only port (top), wider stomach-suction tube with blue air-vent tail (middle), plus purple feeding syringe and acidic pH ≤ 5.5 safety test strip (bottom).',
          clinical:
            'Equipment comparison: fine-bore 8–12 Fr polyurethane ENFit feeding tube (top), dual-lumen 14–18 Fr Salem Sump decompression tube with blue atmospheric air vent (middle), enteral syringe & CE-marked pH ≤ 5.5 strip (bottom).',
        },
      },
    ],
    quickSpecs: [
      {
        label: { plain: 'Measuring Depth', clinical: 'Insertion Estimate' },
        value: { plain: 'Nose → Ear → Bottom of breastbone', clinical: 'NEX: Nose → Earlobe → Xiphisternum' },
      },
      {
        label: { plain: '1st-Line Safety Check', clinical: '1st-Line Confirmation' },
        value: { plain: 'Stomach acid test strip pH ≤ 5.5 (never "whoosh"!)', clinical: 'Gastric aspirate pH ≤ 5.5 (or 4-point CXR review)' },
      },
      {
        label: { plain: 'Slim Feeding Tube', clinical: 'Fine-Bore Enteral' },
        value: { plain: 'Soft 8–12 Fr + purple feeding-only port', clinical: '8–12 Fr polyurethane · ISO 80369-3 ENFit hub' },
      },
      {
        label: { plain: 'Stomach-Drain Tube', clinical: 'Wide-Bore Decompression' },
        value: { plain: 'Wider 14–18 Fr Salem Sump (open blue vent)', clinical: '14–18 Fr dual-lumen Salem Sump (blue air vent)' },
      },
    ],
    indicationsTitle: { plain: 'Why Might Someone Need One?', clinical: 'Primary Indications' },
    indications: [
      {
        plain: 'Giving liquid nutrition and medicines safely when swallowing is temporarily unsafe (e.g., after a stroke or throat surgery)',
        clinical: 'Enteral nutrition and medication delivery in dysphagia / unsafe swallow (stroke, ICU, head & neck surgery)',
      },
      {
        plain: 'Relieving nausea, bloating, and pressure during a bowel blockage or sluggish bowel',
        clinical: 'Gastric decompression in small bowel obstruction (SBO), paralytic ileus, or intractable emesis',
      },
      {
        plain: 'Emptying the stomach safely before urgent procedures when aspiration risk is high',
        clinical: 'Pre-intubation or perioperative gastric emptying in high aspiration-risk presentations',
      },
      {
        plain: 'Short-term nutrition support during hospital recovery',
        clinical: 'Selected toxicology lavage / activated charcoal administration or short-term nutritional support',
      },
    ],
    componentsTitle: { plain: 'Main Parts & Tube Types', clinical: 'Key Device Components' },
    components: [
      {
        name: { plain: 'Slim Soft Feeding Tube (8–12 Fr)', clinical: 'Fine-Bore Feeding Tube (8–12 Fr Polyurethane)' },
        role: {
          plain: 'Very soft, comfy tube for nutrition and liquid medicines. Uses a special purple connector that physically cannot plug into IV lines.',
          clinical: 'Soft enteral catheter (often stylet-guided; remove guidewire immediately post-confirmation) with purple ISO ENFit connector preventing IV misconnection.',
        },
      },
      {
        name: { plain: 'Wider Stomach-Drain Tube (14–18 Fr)', clinical: 'Dual-Lumen Salem Sump Tube (14–18 Fr)' },
        role: {
          plain: 'Slightly firmer tube for gentle stomach suction, fitted with a second blue "air-vent" tail so suction never pinches the stomach lining.',
          clinical: 'Main suction channel paired with a blue atmospheric air-vent pigtail that prevents negative pressure from drawing gastric mucosa into the drainage eyelets.',
        },
      },
      {
        name: { plain: 'Centimetre Marks & X-Ray Line', clinical: 'Depth Graduations & Radiopaque Stripe' },
        role: {
          plain: 'Numbered cm marks at the nostril let nurses confirm the tube has not slipped; the X-ray stripe shows exact tip location if a chest X-ray is needed.',
          clinical: 'External nostril cm markings detect migration before every feed; radiopaque line enables formal 4-point CXR confirmation.',
        },
      },
      {
        name: { plain: 'Acid Test Strips (Target pH ≤ 5.5)', clinical: 'CE-Marked Gastric pH Indicator Strips (≤ 5.5)' },
        role: {
          plain: 'A tiny drop of fluid is tested before every feed — stomach juice is naturally acidic (pH 5.5 or lower), proving the tip sits safely in the stomach.',
          clinical: 'Validated 1st-line bedside differentiation of acidic gastric aspirate from alkaline tracheobronchial secretions.',
        },
      },
    ],
    landmarks: [
      {
        id: 'ng-nasal-floor',
        plateId: 'ng-anatomy',
        label: { plain: 'Flat Floor of Nose (Straight Back Entry)', clinical: 'Nasal Floor & Inferior Meatus' },
        shortTag: { plain: 'Nasal Floor Entry', clinical: 'Inferior Meatus' },
        category: 'safety',
        x: 42.5,
        y: 27.5,
        labelX: 33,
        labelY: 22,
        labelAlign: 'left',
        zoom: 2.25,
        description: {
          plain: 'The lubricated tube glides straight back along the flat floor of the nose — never angled upward toward the roof of the nose.',
          clinical: 'Advance strictly horizontally along the inferior nasal meatus — never superiorly toward the cribriform plate.',
        },
        clinicalPearl: {
          plain: 'Never placed through the nose if someone has a suspected base-of-skull or severe facial fracture (use a mouth-to-stomach tube instead).',
          clinical: 'Absolute contraindication in suspected base-of-skull or severe midfacial fracture due to catastrophic intracranial insertion risk — place an OG tube instead.',
        },
      },
      {
        id: 'ng-epiglottis',
        plateId: 'ng-anatomy',
        label: { plain: 'Back of Throat Crossroads', clinical: 'Oropharynx & Epiglottis Crossroads' },
        shortTag: { plain: 'Throat Crossroads', clinical: 'Epiglottis Fork' },
        category: 'safety',
        x: 48.5,
        y: 35,
        labelX: 66,
        labelY: 32,
        labelAlign: 'right',
        zoom: 2.2,
        description: {
          plain: 'Tucking the chin toward the chest and taking small sips of water flips the throat flap closed over the windpipe, steering the tube smoothly into the food pipe.',
          clinical: 'Cervical chin-tuck flexion and swallowing tilt the epiglottis over the glottic inlet, steering the tip posteriorly into the oesophagus.',
        },
        clinicalPearl: {
          plain: 'Sudden coughing, gagging, voice loss, or falling oxygen means it may be near the windpipe — STOP and pull back immediately.',
          clinical: 'Persistent coughing, aphonia, stridor, or SpO2 drop indicates likely laryngeal/tracheal entry — cease and withdraw immediately.',
        },
      },
      {
        id: 'ng-trachea-fork',
        plateId: 'ng-anatomy',
        label: { plain: 'Front Windpipe (Must Stay Clear!)', clinical: 'Anterior Trachea & Carina (Misplacement Risk)' },
        shortTag: { plain: 'Windpipe (Avoid)', clinical: 'Anterior Trachea' },
        category: 'safety',
        x: 49.5,
        y: 53,
        labelX: 33,
        labelY: 52,
        labelAlign: 'left',
        zoom: 2.1,
        description: {
          plain: 'The ringed windpipe sits right in front of the food pipe. Sleepy or weak patients might not cough even if a tube slips into a lung airway!',
          clinical: 'Lies immediately anterior to the oesophagus; obtunded or sedated patients frequently tolerate silent right main-bronchus cannulation without coughing.',
        },
        clinicalPearl: {
          plain: 'This is why nurses ALWAYS test acid pH ≤ 5.5 (or check a formal chest X-ray) before putting even a single drop of water or feed down the tube.',
          clinical: '4-point CXR check: tube descends midline, bisects the carina, crosses the diaphragm centrally, and terminates in the LUQ stomach.',
        },
      },
      {
        id: 'ng-esophagus',
        plateId: 'ng-anatomy',
        label: { plain: 'Food Pipe Behind Heart', clinical: 'Posterior Oesophagus & Lower Oesophageal Sphincter' },
        shortTag: { plain: 'Food Pipe', clinical: 'Posterior Oesophagus' },
        category: 'anatomy',
        x: 52,
        y: 65,
        labelX: 66,
        labelY: 62,
        labelAlign: 'right',
        zoom: 2.05,
        description: {
          plain: 'Soft muscular tube carrying food straight down behind the windpipe and heart, passing through the diaphragm muscle into the stomach.',
          clinical: 'Muscular conduit descending behind the trachea and left atrium, piercing the diaphragm at T10 through the Lower Oesophageal Sphincter (LES).',
        },
        clinicalPearl: {
          plain: 'Checking the cm mark at the nostril ensures the tip has not pulled halfway back up into the food pipe (which could cause reflux).',
          clinical: 'A tip resting proximal to the LES inside the distal oesophagus triggers severe regurgitation and aspiration pneumonia.',
        },
      },
      {
        id: 'ng-stomach',
        plateId: 'ng-anatomy',
        label: { plain: 'Stomach & Acidic Fluid Pool', clinical: 'Gastric Body & Radiopaque Weighted Tip' },
        shortTag: { plain: 'Stomach Tip (Acid)', clinical: 'Gastric Body (Tip)' },
        category: 'device',
        x: 50,
        y: 91.5,
        labelX: 66,
        labelY: 88,
        labelAlign: 'right',
        zoom: 2.1,
        description: {
          plain: 'The final destination below the diaphragm. Natural stomach acid tests at pH 5.5 or lower, confirming safe placement.',
          clinical: 'Sub-diaphragmatic gastric reservoir holding acidic secretions (pH 1–5.5); radiopaque tip verified below diaphragm in LUQ if CXR required.',
        },
        clinicalPearl: {
          plain: 'Acid-suppressing tablets (like omeprazole) can raise stomach pH above 5.5 — if pH is too high or no fluid comes back, a chest X-ray is used instead.',
          clinical: 'PPI therapy frequently elevates gastric pH > 5.5 — never "test flush"; obtain formal 4-point CXR confirmation.',
        },
      },
      {
        id: 'ng-fine-bore',
        plateId: 'ng-device',
        label: { plain: 'Slim Soft Feeding Tube & Purple Connector', clinical: 'Fine-Bore Feeding Tube & Purple ENFit Hub' },
        shortTag: { plain: 'Slim Feeding Tube', clinical: 'Fine-Bore ENFit' },
        category: 'device',
        x: 49,
        y: 25,
        labelX: 25,
        labelY: 16,
        labelAlign: 'left',
        zoom: 1.8,
        description: {
          plain: 'Slim soft tube designed for comfortable multi-week nutrition and liquid medicines. Purple connectors prevent mix-ups with IV drips.',
          clinical: '8–12 Fr polyurethane enteral catheter with ISO 80369-3 purple ENFit connector preventing catastrophic enteral-to-intravenous misconnection.',
        },
        clinicalPearl: {
          plain: 'Flushing gently with 15–30 mL water before and after medicines keeps the slim tube from getting blocked.',
          clinical: 'Flush 15–30 mL water pre/post individual drug doses and verify formulation compatibility with pharmacy before crushing MR/EC tablets.',
        },
      },
      {
        id: 'ng-sump-vent',
        plateId: 'ng-device',
        label: { plain: 'Blue Air-Vent Tail (Pressure Equaliser)', clinical: 'Salem Sump Blue Atmospheric Air-Vent ("Pigtail")' },
        shortTag: { plain: 'Blue Air-Vent Tail', clinical: 'Salem Sump Air Vent' },
        category: 'safety',
        x: 83,
        y: 50,
        labelX: 74,
        labelY: 38,
        labelAlign: 'right',
        zoom: 1.95,
        description: {
          plain: 'Small secondary blue tube that lets tiny amounts of room air in so gentle suction never pulls the stomach wall onto the drainage holes.',
          clinical: 'Secondary open atmospheric lumen relieving continuous wall-suction vacuum to prevent gastric mucosal invagination, ischaemia, and occlusion.',
        },
        clinicalPearl: {
          plain: 'Keep the blue air vent OPEN and pinned above stomach height — never clamp it or push feeds down it!',
          clinical: 'Maintain blue pigtail strictly unclamped and elevated above gastric plane; never administer feeds or medications via the vent lumen.',
        },
      },
      {
        id: 'ng-ph-strip',
        plateId: 'ng-device',
        label: { plain: 'Stomach Acid Test Strip (pH ≤ 5.5)', clinical: 'CE-Marked Acidic pH Indicator Strip (≤ 5.5)' },
        shortTag: { plain: 'Acid Strip (pH ≤ 5.5)', clinical: 'pH ≤ 5.5 Strip' },
        category: 'safety',
        x: 68,
        y: 81,
        labelX: 75,
        labelY: 70,
        labelAlign: 'right',
        zoom: 1.95,
        description: {
          plain: 'Simple colour-change strip checking that aspirated fluid is acidic stomach juice before every single feed or medicine.',
          clinical: '1st-line validated confirmation prior to initial use and before every bolus feed, drug dose, or shift continuous-feed check.',
        },
        clinicalPearl: {
          plain: 'NEVER use the old "air whoosh" stethoscope test — air pushed into a lung sounds identical over the belly and is banned for safety!',
          clinical: 'Epigastric air-insufflation auscultation ("whoosh test") and water-bubbling tests are banned Never Events with high false-positive rates in bronchial placement.',
        },
      },
    ],
    operationSteps: [
      {
        id: 'ng-step-1',
        stepNumber: 1,
        title: { plain: 'Measure Length & Glide Straight Back Along Nose Floor', clinical: 'NEX Measurement & Inferior Meatus Advancement' },
        summary: {
          plain: 'Staff measure nose → ear → bottom of breastbone to estimate depth, then slide the lubricated tip straight back along the flat bottom of the nostril.',
          clinical: 'Estimate depth via NEX (Nose → Earlobe → Xiphisternum) and advance horizontally along the inferior nasal floor after excluding base-of-skull trauma.',
        },
        physiology: {
          plain: 'Aiming straight back avoids delicate upper nasal bones. If a skull-base or facial fracture is suspected, the nasal route is avoided completely.',
          clinical: 'Horizontal passage follows the inferior meatus cleanly away from the cribriform plate; use orogastric access in suspected basal skull fracture.',
        },
        plateId: 'ng-anatomy',
        focusX: 44,
        focusY: 28,
        zoom: 2.0,
        highlightLandmarkIds: ['ng-nasal-floor'],
        stateCallout: {
          title: { plain: 'Rule Out Skull-Base Injury First', clinical: 'Screen for Basal Skull Fracture Pre-Insertion' },
          detail: {
            plain: 'Bruising around eyes/ears or facial fractures = never insert through the nose (use mouth route).',
            clinical: 'Raccoon eyes, Battle’s sign, haemotympanum, or CSF rhinorrhoea strictly contraindicate nasal insertion.',
          },
          tone: 'warning',
        },
      },
      {
        id: 'ng-step-2',
        stepNumber: 2,
        title: { plain: 'Chin Tuck & Swallow Guides It Into the Food Pipe', clinical: 'Clearing the Anterior Airway Into Posterior Oesophagus' },
        summary: {
          plain: 'Tucking the chin and swallowing steers the soft tube past the front windpipe and smoothly down the rear food pipe.',
          clinical: 'Cervical flexion and swallowing close the glottis, steering the catheter posterior to the anterior trachea down the oesophagus.',
        },
        physiology: {
          plain: 'Because a sleepy patient may not cough if the tube enters an airway, visual appearance alone is never enough to confirm safe placement.',
          clinical: 'Silent bronchial misplacement is well documented in sedated or neurological patients — making objective pH/CXR confirmation mandatory.',
        },
        plateId: 'ng-anatomy',
        focusX: 50,
        focusY: 54,
        zoom: 1.85,
        highlightLandmarkIds: ['ng-epiglottis', 'ng-trachea-fork', 'ng-esophagus'],
        stateCallout: {
          title: { plain: 'Front = Windpipe · Back = Food Pipe', clinical: 'Anterior = Trachea · Posterior = Oesophagus' },
          detail: {
            plain: 'Always test pH or confirm on chest X-ray before flushing or feeding.',
            clinical: 'Absence of coughing NEVER excludes tracheobronchial misplacement.',
          },
          tone: 'info',
        },
      },
      {
        id: 'ng-step-3',
        stepNumber: 3,
        title: { plain: 'Prove Stomach Position (Acid pH ≤ 5.5 or Chest X-Ray)', clinical: 'Objective Gastric Confirmation (pH ≤ 5.5 or 4-Point CXR)' },
        summary: {
          plain: 'Draw back a tiny drop of fluid with a purple syringe and test pH ≤ 5.5. If no fluid returns or pH is > 5.5, confirm with a 4-point chest X-ray check.',
          clinical: 'Aspirate via ENFit syringe for pH ≤ 5.5 (1st-line); escalate to formal 4-point CXR review if unobtainable or pH > 5.5.',
        },
        physiology: {
          plain: 'Stomach acid sits below pH 5.5 whereas lung secretions are more neutral — making pH strips the gold-standard 1st-line bedside safety check.',
          clinical: '4-point CXR verification: midline trajectory, bisects carina, crosses diaphragm centrally, tip seated in LUQ stomach.',
        },
        plateId: 'ng-anatomy',
        focusX: 50,
        focusY: 88,
        zoom: 1.9,
        highlightLandmarkIds: ['ng-stomach'],
        stateCallout: {
          title: { plain: 'No pH ≤ 5.5 or X-Ray = DO NOT FEED OR FLUSH!', clinical: 'Unconfirmed Position = ZERO Feed, Drug, or Flush!' },
          detail: {
            plain: 'The old stethoscope "whoosh test" is unsafe and banned.',
            clinical: 'Air-insufflation auscultation ("whoosh") is an unreliable Never Event.',
          },
          tone: 'danger',
        },
      },
      {
        id: 'ng-step-4',
        stepNumber: 4,
        title: { plain: 'Slim Feeding Tube vs. Vented Stomach-Drain Tube', clinical: 'Matching Catheter Design: Fine-Bore ENFit vs. Salem Sump' },
        summary: {
          plain: 'Slim soft tubes with purple connectors deliver gentle nutrition; wider Salem Sump tubes use their open blue air-vent tail for comfortable stomach suction.',
          clinical: 'Deploy 8–12 Fr polyurethane ENFit catheters for nutrition and 14–18 Fr dual-lumen Salem Sump tubes (open atmospheric air vent) for low wall suction.',
        },
        physiology: {
          plain: 'Air drifting down the blue vent relieves suction against the stomach lining so it stays healthy and never clogs.',
          clinical: 'Continuous atmospheric venting equalises intragastric vacuum, preventing mucosal trauma/ulceration and eyelet occlusion.',
        },
        plateId: 'ng-device',
        focusX: 56,
        focusY: 52,
        zoom: 1.35,
        highlightLandmarkIds: ['ng-fine-bore', 'ng-sump-vent', 'ng-ph-strip'],
        stateCallout: {
          title: { plain: 'Keep the Blue Air Vent Open & Above Stomach Level', clinical: 'Maintain Salem Sump Blue Vent Open & Elevated' },
          detail: {
            plain: 'Never clamp or flush feeds down the blue pigtail vent.',
            clinical: 'Clamping the blue vent risks gastric mucosal invagination and lumen occlusion.',
          },
          tone: 'success',
        },
      },
    ],
    scenarios: [
      {
        id: 'ng-sc-fork',
        label: { plain: 'Windpipe vs. Food Pipe', clinical: 'Airway vs. Oesophagus' },
        plateId: 'ng-anatomy',
        focusX: 49,
        focusY: 46,
        zoom: 1.95,
        highlightLandmarkIds: ['ng-epiglottis', 'ng-trachea-fork', 'ng-esophagus'],
        callout: {
          title: { plain: 'Passing Safely Behind the Windpipe', clinical: 'High-Risk Bronchial Crossroads' },
          detail: {
            plain: 'Tube must travel behind the front ringed windpipe. Zero coughing does NOT prove stomach placement!',
            clinical: 'Tube must pass posterior to the anterior trachea; always confirm via pH ≤ 5.5 or 4-point CXR.',
          },
          tone: 'warning',
        },
      },
      {
        id: 'ng-sc-ph',
        label: { plain: 'Acid Test (pH ≤ 5.5)', clinical: 'pH ≤ 5.5 Verification' },
        plateId: 'ng-device',
        focusX: 56,
        focusY: 78,
        zoom: 1.75,
        highlightLandmarkIds: ['ng-ph-strip'],
        callout: {
          title: { plain: '1st-Line Bedside Safety Check', clinical: 'Validated 1st-Line Gastric Confirmation' },
          detail: {
            plain: 'Check purple-syringe drop reads pH ≤ 5.5 before EVERY feed or drug. Never use the air "whoosh" test!',
            clinical: 'Verify ENFit aspirate pH ≤ 5.5 before every bolus/drug dose; escalate to CXR if > 5.5.',
          },
          tone: 'success',
        },
      },
      {
        id: 'ng-sc-sump',
        label: { plain: 'Blue Air-Vent Rule', clinical: 'Salem Sump Blue Vent' },
        plateId: 'ng-device',
        focusX: 68,
        focusY: 52,
        zoom: 1.75,
        highlightLandmarkIds: ['ng-sump-vent', 'ng-fine-bore'],
        isHazard: true,
        callout: {
          title: { plain: 'Never Clamp or Feed Down the Blue Air Vent', clinical: 'Keep Salem Sump Blue Vent Open & Dedicated' },
          detail: {
            plain: 'The blue tail balances suction so stomach lining isn’t sucked into the tube holes.',
            clinical: 'Clamping the atmospheric vent causes gastric mucosal suction trauma and luminal blockage.',
          },
          tone: 'danger',
        },
      },
    ],
    routineChecksTitle: { plain: 'Routine Bedside Checks', clinical: 'Routine Bedside Monitoring' },
    routineChecks: [
      {
        title: { plain: 'Check Position Before EVERY Feed or Medicine', clinical: 'Pre-Use Position Verification (cm Mark + pH ≤ 5.5)' },
        detail: {
          plain: 'Verify the nostril cm mark hasn’t moved AND test a drop of stomach fluid reads pH ≤ 5.5.',
          clinical: 'Confirm external nostril cm depth AND gastric aspirate pH ≤ 5.5 prior to every bolus, medication, or shift continuous-feed review.',
        },
      },
      {
        title: { plain: 'Sit Upright (30°–45°) During Feeds', clinical: 'Semi-Recumbent Positioning (30°–45° HOB)' },
        detail: {
          plain: 'Propping the head of the bed up during feeds and for 30–60 minutes after prevents reflux into the lungs.',
          clinical: 'Maintain 30°–45° head-of-bed elevation throughout enteral feeds and 30–60 min post-bolus to reduce aspiration pneumonia risk.',
        },
      },
      {
        title: { plain: 'Protect Nostril Skin', clinical: 'Nasal Alar Pressure-Injury Prevention' },
        detail: {
          plain: 'Check the edge of the nostril daily and tape the tube smoothly so it doesn’t press or rub against the nose.',
          clinical: 'Inspect the nasal ala daily and secure without lateral or superior tension against alar cartilage.',
        },
      },
      {
        title: { plain: 'Water Flushes & Medicine Safety', clinical: 'Luminal Patency Flushes & Formulation Review' },
        detail: {
          plain: 'Flush with 15–30 mL water before/after medicines (one at a time) and check with pharmacy before crushing slow-release tablets.',
          clinical: 'Administer 15–30 mL water flushes between individual drugs; consult pharmacy before altering MR/enteric-coated formulations.',
        },
      },
    ],
    goldenRules: [
      {
        plain: 'NEVER rely on the "whoosh test" (pushing air while listening with a stethoscope) — it cannot tell stomach from lung!',
        clinical: 'NEVER use epigastric air-insufflation auscultation ("whoosh test") — banned Never Event due to fatal pulmonary feeding.',
      },
      {
        plain: '1st-line confirmation is stomach acid pH ≤ 5.5; if unavailable or pH > 5.5 (e.g., on reflux tablets), get a formal 4-point chest X-ray check.',
        clinical: '1st-line check is aspirate pH ≤ 5.5; if unobtainable or pH > 5.5 (e.g., PPI use), obtain documented 4-point CXR confirmation.',
      },
      {
        plain: 'NEVER place a nose tube if a base-of-skull or severe facial fracture is suspected.',
        clinical: 'Strictly contraindicated in suspected basal skull or severe midface fracture (intracranial insertion risk).',
      },
      {
        plain: 'Re-check the nostril cm length before every use — even a small slip can pull the tip back into the food pipe.',
        clinical: 'Verify external nostril cm mark before every administration — outward migration >2 cm risks oesophageal displacement.',
      },
      {
        plain: 'Use only purple enteral feeding syringes and never clamp or flush a Salem Sump blue air vent.',
        clinical: 'Use dedicated ISO purple ENFit enteral hardware exclusively and keep Salem Sump blue air-vent lumens unclamped.',
      },
    ],
    redFlags: [
      {
        title: { plain: 'Possible Airway / Lung Misplacement', clinical: 'Pulmonary / Bronchial Misplacement' },
        presentation: {
          plain: 'Sudden coughing, low oxygen, breathing trouble during placement, or X-ray showing tube branching into a lung airway.',
          clinical: 'Coughing, desaturation, respiratory distress on insertion, or CXR showing deviation off midline into a mainstem bronchus.',
        },
        immediateAction: {
          plain: 'DO NOT put feed, medicine, or water down the tube! Pull the tube straight out, give oxygen, monitor breathing, and notify the doctor.',
          clinical: 'Instill NOTHING (not even water flush). Withdraw tube immediately, administer O2, monitor respiratory status, and escalate to medical team.',
        },
      },
      {
        title: { plain: 'Tube Has Moved or Acid Test > 5.5', clinical: 'Tube Migration or Non-Acidic Aspirate (pH > 5.5)' },
        presentation: {
          plain: 'Nostril cm mark shifted >2 cm, vomiting/retching episode, or acid strip reads 6.0 or higher.',
          clinical: 'External depth shifted >2 cm, retching/emesis event, or aspirate pH ≥ 6.0.',
        },
        immediateAction: {
          plain: 'PAUSE all feeds and medicines immediately. Never do a "test flush". Re-test later or arrange a chest X-ray check per hospital policy.',
          clinical: 'HOLD all enteral feeds/medications immediately. Never "test flush". Re-aspirate in 30–60 min or arrange 4-point CXR verification.',
        },
      },
      {
        title: { plain: 'Heavy Nosebleed or Skull-Base Injury Signs', clinical: 'Severe Epistaxis or Basal Skull-Fracture Signs' },
        presentation: {
          plain: 'Heavy nose bleeding, bruising around eyes/ears, clear fluid from nose, or hard bony resistance.',
          clinical: 'Brisk epistaxis, periorbital ecchymosis, Battle’s sign, CSF rhinorrhoea, or solid osseous resistance.',
        },
        immediateAction: {
          plain: 'Stop right away — never push against resistance. Pinch soft part of nose gently if bleeding and call the medical team.',
          clinical: 'Abort insertion immediately — never force against resistance. Apply external nasal compression if bleeding and escalate for medical/ENT review.',
        },
      },
    ],
    quiz: [
      {
        id: 'ng-q1',
        scenario: {
          plain: 'You have just placed a slim NG tube for liquid nutrition. What is the safest FIRST-LINE bedside check that the tip is in the stomach?',
          clinical: 'Following insertion of a fine-bore feeding NG tube, which method is the recommended FIRST-LINE bedside confirmation of gastric position?',
        },
        options: [
          { plain: 'Push 30 mL of air and listen for a "whoosh" with a stethoscope', clinical: 'Insufflate 30 mL of air while auscultating the epigastrium ("whoosh test")' },
          { plain: 'Dip the end in a cup of water and look for bubbles', clinical: 'Submerge the proximal hub in water to observe bubbling' },
          { plain: 'Draw back a drop of fluid and test with a pH strip targeting pH ≤ 5.5', clinical: 'Aspirate gastric contents and verify pH ≤ 5.5 on CE-marked strips' },
          { plain: 'Flush 50 mL of water and see if the person coughs', clinical: 'Flush 50 mL water and observe for cough reflex' },
        ],
        correctIndex: 2,
        rationale: {
          plain: 'Testing aspirate acidity (pH ≤ 5.5) is the safest validated 1st-line bedside check (with chest X-ray as 2nd-line). The air whoosh test is unreliable and unsafe.',
          clinical: 'Gastric aspirate pH ≤ 5.5 is the safest validated 1st-line bedside confirmation (4-point CXR as 2nd-line); auscultation and bubbling tests are banned.',
        },
        relatedLandmarkId: 'ng-ph-strip',
      },
      {
        id: 'ng-q2',
        scenario: {
          plain: 'An accident patient has bruising around both eyes ("raccoon eyes") and facial fractures, and needs stomach decompression. What is the safest route?',
          clinical: 'A trauma patient presents with periorbital ecchymosis, haemotympanum, and midfacial fractures requiring gastric decompression. What is the safest access route?',
        },
        options: [
          { plain: 'Slide an NG tube gently up the wider nostril', clinical: 'Advance a lubricated NG tube through the wider naris' },
          { plain: 'Avoid the nose completely and place a mouth-to-stomach (orogastric) tube instead', clinical: 'Avoid the nasal route entirely and insert an Orogastric (OG) tube' },
          { plain: 'Angle the NG tube sharply upward', clinical: 'Angle the NG tube superiorly to bypass the septum' },
          { plain: 'Use a stiff metal wire to guide it through the nose', clinical: 'Use a rigid stylet to guide nasal insertion' },
        ],
        correctIndex: 1,
        rationale: {
          plain: 'Signs of a skull-base fracture make nasal tubes strictly unsafe; a mouth-to-stomach (OG) tube avoids the fragile roof of the nose completely.',
          clinical: 'Basal skull fracture signs contraindicate nasal tubes due to cribriform-plate intracranial entry risk; OG access bypasses the skull base.',
        },
        relatedLandmarkId: 'ng-nasal-floor',
      },
      {
        id: 'ng-q3',
        scenario: {
          plain: 'A patient with a bowel blockage has a Salem Sump NG tube on gentle wall suction. What does the extra blue tail ("pigtail") do?',
          clinical: 'A patient with small bowel obstruction has a dual-lumen Salem Sump NG tube on low continuous suction. What is the function of the blue secondary pigtail?',
        },
        options: [
          { plain: 'Delivers IV fluids at the same time', clinical: 'Permits simultaneous IV fluid infusion' },
          { plain: 'Lets in a tiny stream of air so suction doesn’t pinch or bruise the stomach lining', clinical: 'Acts as an atmospheric air vent preventing vacuum invagination of gastric mucosa into drainage eyelets' },
          { plain: 'Inflates an anchoring balloon', clinical: 'Inflates an internal gastric retention balloon' },
          { plain: 'Must be tightly clamped whenever suction is on', clinical: 'Must remain clamped whenever wall suction is active' },
        ],
        correctIndex: 1,
        rationale: {
          plain: 'The blue pigtail acts as an air vent that prevents continuous suction from pulling the stomach wall against the drainage holes.',
          clinical: 'Atmospheric airflow equalises negative pressure at the gastric wall, preventing mucosal ulceration and tube occlusion.',
        },
        relatedLandmarkId: 'ng-sump-vent',
      },
    ],
    sources: [
      'Australian Commission on Safety and Quality in Health Care (ACSQHC) — Nasogastric Tube Safety Alerts',
      'NHS England National Patient Safety Alert — Confirming Placement of Nasogastric Tubes (pH ≤ 5.5 & 4-Point CXR)',
      'NSW Health / Safer Care Victoria — Enteral Feeding & Gastric Tube Clinical Guidelines',
    ],
  },
  {
    id: 'pigtail',
    discipline: 'nursing',
    shortName: 'Pigtail Catheter',
    fullName: {
      plain: 'Pigtail Drain (Curled-Tip Fluid Drain)',
      clinical: 'Pigtail Locking-Loop Drainage Catheter',
    },
    subtitle: {
      plain: 'Slim keyhole fluid drain with a gentle curled loop — and the #1 rule before removal',
      clinical: 'Small-bore Seldinger cavity drainage & internal locking-suture removal safety',
    },
    anatomicalRegion: {
      plain: 'Chest, Belly, Abscess, or Kidney Fluid Pocket',
      clinical: 'Pleural, Peritoneal, Abscess, or Renal Cavity',
    },
    whatIsIt: {
      plain:
        'A pigtail drain is a slim, soft keyhole tube guided by ultrasound or CT scan into a pocket of trapped fluid (such as fluid around the lung, an abdominal abscess, belly fluid, or a blocked kidney). Once inside, its tip curls into a gentle circle like a pig’s tail — held securely by a thin internal thread so it stays gently put until it is unlocked for removal.',
      clinical:
        'A pigtail catheter is a small-bore (8–14 Fr) flexible percutaneous drain inserted via image-guided Seldinger technique whose distal tip forms a 360° locking retention coil inside a fluid collection. An internal tensioned suture locks the coil at the hub to prevent dislodgement and MUST be released or severed prior to withdrawal.',
    },
    plates: [
      {
        id: 'pigtail-anatomy',
        label: { plain: '1. Fluid Pocket, Curled Loop & 3-Way Tap Diagram', clinical: '1. Cavity Cutaway, Retention Coil & 3-Way Stopcock' },
        shortLabel: '1. In-Situ Drain',
        imageSrc: './media/nursing/pigtail-anatomy.jpg',
        alt: 'Pigtail catheter curled inside fluid pocket diagram',
        caption: {
          plain:
            'Inside view showing the soft curled loop resting comfortably inside a fluid pocket with drainage holes tucked along the inside curve, clear skin dressing, open blue 3-way tap, and collection bag.',
          clinical:
            'In-situ pigtail drain: atraumatic 360° distal coil with inner-curve fenestrations inside an amber collection, percutaneous fixation, open 3-way stopcock, and closed gravity bag.',
        },
      },
      {
        id: 'pigtail-mechanism',
        label: { plain: '2. Safe Removal: Locked Curl vs. Unlocked Straight Tip', clinical: '2. Locking-Suture Mechanism: Locked Coil vs. Unlocked Removal' },
        shortLabel: '2. Lock vs. Unlock',
        imageSrc: './media/nursing/pigtail-mechanism.jpg',
        alt: 'Locked curled pigtail versus unlocked straightened tip diagram',
        caption: {
          plain:
            'Critical safety comparison: while LOCKED (left), a tight inner thread holds the curl firm so it won’t fall out; before removal, UNLOCKING the hub (right) relaxes the thread so the tip straightens smoothly.',
          clinical:
            'Removal safety mechanics: locked coil with taut internal retention suture (left) versus unlocked hub collar slackening the suture so the tip straightens for atraumatic removal (right).',
        },
      },
    ],
    quickSpecs: [
      {
        label: { plain: 'Tube Width', clinical: 'Catheter Calibre' },
        value: { plain: 'Slim 8–14 Fr (far gentler than wide drains)', clinical: '8–14 Fr small-bore percutaneous catheter' },
      },
      {
        label: { plain: 'How It Goes In', clinical: 'Placement Technique' },
        value: { plain: 'Ultrasound or CT keyhole guidewire placement', clinical: 'Image-guided Seldinger wire-exchange technique' },
      },
      {
        label: { plain: 'What Holds It In', clinical: 'Retention Mechanism' },
        value: { plain: 'Curled tip + thin internal locking thread', clinical: '360° distal loop + internal locking suture' },
      },
      {
        label: { plain: '#1 Removal Rule', clinical: 'Mandatory Removal Rule' },
        value: { plain: 'ALWAYS unlock or cut thread BEFORE pulling!', clinical: 'MUST release hub lock or sever string pre-withdrawal!' },
      },
    ],
    indicationsTitle: { plain: 'Why Might Someone Need One?', clinical: 'Primary Indications' },
    indications: [
      {
        plain: 'Draining clear fluid around the lung or a small uncomplicated air leak (connected to a one-way water-seal drain)',
        clinical: 'Uncomplicated pleural effusion or small/moderate non-traumatic pneumothorax (attached to UWSD/Heimlich)',
      },
      {
        plain: 'Draining a deep infection pocket (abscess) in the abdomen, liver, or pelvis without major surgery',
        clinical: 'Ultrasound/CT-guided percutaneous drainage of intra-abdominal, hepatic, or pelvic abscesses',
      },
      {
        plain: 'Relieving backed-up urine from a blocked kidney',
        clinical: 'Percutaneous nephrostomy for obstructed renal collecting systems',
      },
      {
        plain: 'Draining stubborn fluid build-up in the belly or around the heart',
        clinical: 'Pericardiocentesis or refractory malignant ascites drainage',
      },
    ],
    componentsTitle: { plain: 'Main Parts of the Drain', clinical: 'Key Device Components' },
    components: [
      {
        name: { plain: 'Soft Curled Tip ("Pigtail" Loop)', clinical: 'Curled Distal Retention Loop' },
        role: {
          plain: 'Curls smoothly into a soft circle inside the fluid pocket so it cushions nearby organs and cannot accidentally slip out.',
          clinical: 'Forms an atraumatic 360° coil cushioning adjacent viscera (lung, bowel, liver) while resisting inadvertent dislodgement.',
        },
      },
      {
        name: { plain: 'Inside-Edge Drainage Holes', clinical: 'Inner-Curve Fenestrations' },
        role: {
          plain: 'Tiny drainage openings sit along the INSIDE of the curl so the pocket walls do not squash onto and plug them as it empties.',
          clinical: 'Positioned along the inner loop margin so collapsing cavity walls cannot appose and seal the ports.',
        },
      },
      {
        name: { plain: 'Internal Locking Thread & Hub Latch', clinical: 'Internal Locking Suture & Hub Collar' },
        role: {
          plain: 'A fine hidden string runs up inside the tube to a small lock near the hub. Opening the lock (or snipping the shaft below the hub) lets the curl unroll straight before coming out.',
          clinical: 'Tensioned internal filament anchored at the hub latch; releasing the lock or cutting the shaft below the hub drops suture tension so the coil straightens completely.',
        },
      },
      {
        name: { plain: '3-Way Tap & Drainage Bag', clinical: '3-Way Stopcock & Closed Drainage System' },
        role: {
          plain: 'Simple valve letting nurses switch between normal draining and gentle sterile salt-water flushes to keep the slim tube clear.',
          clinical: 'Directs gravity drainage vs. ordered aseptic saline flushes (OFF tab always indicates the CLOSED channel).',
        },
      },
    ],
    landmarks: [
      {
        id: 'pig-cavity',
        plateId: 'pigtail-anatomy',
        label: { plain: 'Fluid Pocket Being Drained', clinical: 'Target Fluid Cavity (Effusion / Abscess)' },
        shortTag: { plain: 'Fluid Pocket', clinical: 'Fluid Cavity' },
        category: 'anatomy',
        x: 34,
        y: 48,
        labelX: 24,
        labelY: 32,
        labelAlign: 'left',
        zoom: 1.95,
        description: {
          plain: 'A trapped collection of fluid located cleanly using ultrasound or CT imaging so the slim drain enters safely with minimal soreness.',
          clinical: 'Localised fluid collection accessed percutaneously under real-time ultrasound or CT Seldinger guidance.',
        },
        clinicalPearl: {
          plain: 'Slim pigtails drain thin fluid easily, but thick pus or clots can plug them — watch closely if bag output drops suddenly.',
          clinical: 'Small-bore 8–14 Fr lumens excel for serous fluid/air but occlude readily with thick purulent debris or clot.',
        },
      },
      {
        id: 'pig-loop',
        plateId: 'pigtail-anatomy',
        label: { plain: 'Curled Tip & Inner Drainage Holes', clinical: 'Coiled Pigtail Loop & Inner-Curve Eyelets' },
        shortTag: { plain: 'Curled Loop & Holes', clinical: 'Pigtail Loop' },
        category: 'device',
        x: 38,
        y: 60,
        labelX: 24,
        labelY: 76,
        labelAlign: 'left',
        zoom: 2.1,
        description: {
          plain: 'Soft 360° circle holding the drain gently inside the cavity with drainage holes protected on the inside rim.',
          clinical: 'Atraumatic 360° retention loop housing protected inner-rim fenestrations.',
        },
        clinicalPearl: {
          plain: 'Chest (pleural) pigtails MUST connect to a one-way water-seal bottle or flutter valve — never an open urine-style bag!',
          clinical: 'Pleural pigtails must connect strictly to an airtight UWSD or Heimlich valve — never an open gravity drainage bag.',
        },
      },
      {
        id: 'pig-skin-entry',
        plateId: 'pigtail-anatomy',
        label: { plain: 'Keyhole Skin Entry & Clear Dressing', clinical: 'Percutaneous Exit Site, Suture & Dressing' },
        shortTag: { plain: 'Skin Site & Dressing', clinical: 'Skin Entry Site' },
        category: 'anatomy',
        x: 66,
        y: 38,
        labelX: 54,
        labelY: 20,
        labelAlign: 'left',
        zoom: 2.0,
        description: {
          plain: 'Small keyhole entry held smoothly flat so the soft tubing does not bend or kink right where it exits the skin.',
          clinical: 'Small-bore exit tract stabilised flush to prevent sharp kinking of the soft catheter shaft at skin level.',
        },
        clinicalPearl: {
          plain: 'Fluid leaking onto the dressing around the outside of the tube is the classic sign that the slim tube is kinked or blocked inside!',
          clinical: 'Pericatheter leakage soaking the dressing strongly signals internal luminal occlusion or kinking.',
        },
      },
      {
        id: 'pig-stopcock',
        plateId: 'pigtail-anatomy',
        label: { plain: 'Blue 3-Way Tap ("OFF" = Closed Side)', clinical: '3-Way Stopcock Tap Orientation' },
        shortTag: { plain: 'Blue 3-Way Tap', clinical: '3-Way Stopcock' },
        category: 'safety',
        x: 75,
        y: 32,
        labelX: 74,
        labelY: 16,
        labelAlign: 'right',
        zoom: 2.1,
        description: {
          plain: 'The arm marked OFF always points to whichever side is SHUT. During normal draining, OFF points to the capped side port so fluid flows straight from body to bag.',
          clinical: 'The OFF arm marks the closed port; orient OFF toward the capped flush port to keep patient-to-bag drainage continuously open.',
        },
        clinicalPearl: {
          plain: 'Always double-check the tap after flushing — leaving OFF aimed toward the patient silently stops all drainage.',
          clinical: 'Verify stopcock alignment after every flush so drainage is not inadvertently left closed toward the patient.',
        },
      },
      {
        id: 'pig-locked',
        plateId: 'pigtail-mechanism',
        label: { plain: 'Locked Curl & Tight Inner Thread', clinical: 'Locked Coil & Taut Internal Suture (In-Situ)' },
        shortTag: { plain: 'Locked Curl (Tight)', clinical: 'Locked Coil (Taut)' },
        category: 'safety',
        x: 17,
        y: 54,
        labelX: 28,
        labelY: 84,
        labelAlign: 'left',
        zoom: 2.05,
        description: {
          plain: 'While locked, the tight white inner thread holds the curl firmly closed so everyday movement won’t pull the drain out accidentally.',
          clinical: 'Taut internal suture maintains firm distal coil geometry to prevent accidental dislodgement while in-situ.',
        },
        clinicalPearl: {
          plain: 'Pulling a still-locked curl acts like a hook inside the body — risking severe pain and tearing tissue!',
          clinical: 'Withdrawing a locked coil acts like an internal grappling hook, risking severe visceral laceration and haemorrhage.',
        },
      },
      {
        id: 'pig-string',
        plateId: 'pigtail-mechanism',
        label: { plain: 'Locked Hub Collar (Holds Thread Tight)', clinical: 'Locked Hub Retention Mechanism' },
        shortTag: { plain: 'Locked Hub Collar', clinical: 'Locked Hub Lock' },
        category: 'device',
        x: 39,
        y: 38,
        labelX: 36,
        labelY: 16,
        labelAlign: 'left',
        zoom: 2.05,
        description: {
          plain: 'Small twist-ring, clip, or fold-over latch near the hub that anchors the internal thread.',
          clinical: 'Hub-mounted locking collar, clip, or twist-latch maintaining tension on the internal retention suture.',
        },
        clinicalPearl: {
          plain: 'Always check how your specific drain unlocks before removal — or snip the tube shaft below the hub (per local protocol) to release the inner thread cleanly.',
          clinical: 'Verify brand-specific unlock mechanics pre-removal — if uncertain, cutting the shaft below the hub cleanly severs the suture (per local protocol).',
        },
      },
      {
        id: 'pig-unlocked',
        plateId: 'pigtail-mechanism',
        label: { plain: 'Unlocked Hub & Loose Thread', clinical: 'Unlocked Hub Latches & Slack Suture' },
        shortTag: { plain: 'Unlocked Hub (Loose)', clinical: 'Unlocked (Slack)' },
        category: 'safety',
        x: 79,
        y: 46,
        labelX: 70,
        labelY: 16,
        labelAlign: 'right',
        zoom: 2.0,
        description: {
          plain: 'Opening the hub latch instantly drops tension on the internal string so the curl relaxes completely.',
          clinical: 'Releasing the locking mechanism immediately drops internal filament tension, freeing the distal memory loop.',
        },
        clinicalPearl: {
          plain: 'If you feel ANY tug or firm resistance while removing a pigtail, STOP straight away and re-check the thread!',
          clinical: 'Any unexpected resistance during withdrawal mandates stopping immediately to confirm complete suture release.',
        },
      },
      {
        id: 'pig-straight-tip',
        plateId: 'pigtail-mechanism',
        label: { plain: 'Straightened Soft Tip (Glides Out Gently)', clinical: 'Straightened Atraumatic Tip (Safe Removal)' },
        shortTag: { plain: 'Straightened Tip', clinical: 'Straightened Tip' },
        category: 'device',
        x: 64,
        y: 61,
        labelX: 70,
        labelY: 84,
        labelAlign: 'right',
        zoom: 2.0,
        description: {
          plain: 'Once unlocked, the soft tip uncurls straight so it slides smoothly out of the tiny skin opening with minimal discomfort.',
          clinical: 'Relaxed thermoplastic catheter uncurls straight for low-friction, atraumatic percutaneous withdrawal.',
        },
        clinicalPearl: {
          plain: 'For chest pigtails, withdraw while breathing out / holding breath gently and seal immediately with an airtight dressing.',
          clinical: 'Withdraw pleural pigtails during Valsalva/expiration and seal immediately with an airtight occlusive dressing, confirming intact tip.',
        },
      },
    ],
    operationSteps: [
      {
        id: 'pig-step-1',
        stepNumber: 1,
        title: { plain: 'Keyhole Placement & Soft Curled Anchor', clinical: 'Seldinger Placement & Distal Coil Deployment' },
        summary: {
          plain: 'Guided gently over a wire using ultrasound or CT, the tip curls into a protective circle once inside the fluid pocket.',
          clinical: 'Inserted straightened over a stiffener/guidewire under US/CT guidance; withdrawing the wire permits the distal tip to curl into a 360° anchor.',
        },
        physiology: {
          plain: 'Inner-rim drainage holes keep draining even as the fluid pocket shrinks, while the smooth curl avoids poking nearby organs.',
          clinical: 'Inner-curve fenestrations resist wall collapse while the rounded coil protects adjacent lung, bowel, or renal parenchyma.',
        },
        plateId: 'pigtail-anatomy',
        focusX: 40,
        focusY: 54,
        zoom: 1.8,
        highlightLandmarkIds: ['pig-cavity', 'pig-loop'],
        stateCallout: {
          title: { plain: 'Gentle Slim Keyhole Drain', clinical: 'Small-Bore Atraumatic 360° Coil' },
          detail: {
            plain: 'Much smaller and more comfortable than traditional surgical drains.',
            clinical: '8–14 Fr Seldinger catheter minimises insertion trauma and post-procedure discomfort.',
          },
          tone: 'info',
        },
      },
      {
        id: 'pig-step-2',
        stepNumber: 2,
        title: { plain: 'Check the 3-Way Tap & Keep Slim Tubing Clear', clinical: '3-Way Stopcock Patency & Ordered Saline Flushes' },
        summary: {
          plain: 'Confirm the 3-way tap OFF arm points to the side flush cap so fluid flows downhill into the bag; watch for leaking around the skin dressing.',
          clinical: 'Ensure stopcock OFF faces the side flush port for continuous gravity drainage; monitor for pericatheter leak signalling blockage.',
        },
        physiology: {
          plain: 'Because slim tubes clog easily with thick fluid, doctors sometimes prescribe gentle sterile saline flushes for abscess/kidney drains (never push air into chest drains!).',
          clinical: 'Higher hydraulic resistance in small-bore lumens (Poiseuille’s law) often warrants ordered aseptic 5–10 mL NS flushes for abscess/nephrostomy drains.',
        },
        plateId: 'pigtail-anatomy',
        focusX: 72,
        focusY: 36,
        zoom: 1.85,
        highlightLandmarkIds: ['pig-skin-entry', 'pig-stopcock'],
        stateCallout: {
          title: { plain: 'Leaking Around Skin = Often a Blocked Tube!', clinical: 'Pericatheter Leak + Zero Output = Suspected Occlusion' },
          detail: {
            plain: 'Check for skin-level kinks and confirm the 3-way tap is open toward the bag.',
            clinical: 'Verify stopcock orientation and skin exit kinks; escalate for ordered flush if occluded.',
          },
          tone: 'warning',
        },
      },
      {
        id: 'pig-step-3',
        stepNumber: 3,
        title: { plain: 'Why You NEVER Pull While Locked', clinical: 'Inspect Internal Locking Suture Prior to Removal' },
        summary: {
          plain: 'See how the tight white inner thread locks the distal curl into a firm loop while the drain is working.',
          clinical: 'While hub-locked, the taut internal retention suture holds the distal loop rigid against withdrawal.',
        },
        physiology: {
          plain: 'Tugging a locked loop pulls a rigid circle straight through delicate internal tissue, risking severe pain, tearing, or bleeding.',
          clinical: 'Pulling a locked coil risks severe visceral laceration, tract avulsion, and internal haemorrhage.',
        },
        plateId: 'pigtail-mechanism',
        focusX: 28,
        focusY: 48,
        zoom: 1.75,
        highlightLandmarkIds: ['pig-locked', 'pig-string'],
        stateCallout: {
          title: { plain: 'STOP: Never Pull a Locked Pigtail!', clinical: 'HAZARD: Never Withdraw a Locked Pigtail Catheter!' },
          detail: {
            plain: 'Always release the hub lock (or cut the shaft to free the inner thread) first.',
            clinical: 'Taut internal suture holds coil rigid — unlock hub or cut shaft below hub first.',
          },
          tone: 'danger',
        },
      },
      {
        id: 'pig-step-4',
        stepNumber: 4,
        title: { plain: 'Unlock Hub → Thread Relaxes → Tip Slides Out Straight', clinical: 'Unlock Hub → Slacken Suture → Atraumatic Removal' },
        summary: {
          plain: 'Releasing the latch relaxes the inner thread so the curl unrolls smoothly before gentle removal.',
          clinical: 'Opening the hub latch drops suture tension so the catheter uncurls linearly before gentle withdrawal.',
        },
        physiology: {
          plain: 'Always inspect the tip after removal to be 100% certain the whole catheter came out cleanly in one piece.',
          clinical: 'Confirm intact distal tip on removal and document zero retained fragments.',
        },
        plateId: 'pigtail-mechanism',
        focusX: 72,
        focusY: 54,
        zoom: 1.75,
        highlightLandmarkIds: ['pig-unlocked', 'pig-straight-tip'],
        stateCallout: {
          title: { plain: 'Unlocked & Straightened — Safe Removal', clinical: 'Suture Released — Safe Atraumatic Withdrawal' },
          detail: {
            plain: 'Stop immediately if any unexpected tug is felt and call Interventional Radiology / the senior team.',
            clinical: 'Halt immediately on resistance and escalate to Interventional Radiology / surgical team.',
          },
          tone: 'success',
        },
      },
    ],
    scenarios: [
      {
        id: 'pig-sc-locked',
        label: { plain: 'Locked Curl (In Place)', clinical: 'Locked Coil (In-Situ)' },
        plateId: 'pigtail-mechanism',
        focusX: 28,
        focusY: 48,
        zoom: 1.8,
        highlightLandmarkIds: ['pig-locked', 'pig-string'],
        isHazard: true,
        callout: {
          title: { plain: 'LOCKED — Do NOT Pull!', clinical: 'LOCKED COIL — Do NOT Withdraw!' },
          detail: {
            plain: 'The tight inner thread holds the curl firm. Unlocking first prevents internal tissue injury.',
            clinical: 'Taut locking suture holds loop rigid; pulling risks visceral laceration and haemorrhage.',
          },
          tone: 'danger',
        },
      },
      {
        id: 'pig-sc-unlocked',
        label: 'Unlocked Safe Removal',
        plateId: 'pigtail-mechanism',
        focusX: 72,
        focusY: 54,
        zoom: 1.8,
        highlightLandmarkIds: ['pig-unlocked', 'pig-straight-tip'],
        callout: {
          title: { plain: 'UNLOCKED — Straight & Smooth', clinical: 'UNLOCKED — Suture Slack & Tip Straight' },
          detail: {
            plain: 'Inner thread is slack so the tip uncurls and glides gently out.',
            clinical: 'Hub latch open; internal suture tension released for atraumatic withdrawal.',
          },
          tone: 'success',
        },
      },
      {
        id: 'pig-sc-tap',
        label: '3-Way Tap Check',
        plateId: 'pigtail-anatomy',
        focusX: 72,
        focusY: 36,
        zoom: 1.9,
        highlightLandmarkIds: ['pig-stopcock', 'pig-skin-entry'],
        callout: {
          title: { plain: 'Check OFF Arm & Skin Dressing', clinical: 'Verify Stopcock Orientation & Pericatheter Site' },
          detail: {
            plain: 'OFF should point to the side cap so fluid drains straight into the bag.',
            clinical: 'Confirm OFF tab faces capped flush port and inspect dressing for pericatheter leakage.',
          },
          tone: 'info',
        },
      },
    ],
    routineChecksTitle: { plain: 'Routine Bedside Checks', clinical: 'Routine Bedside Monitoring' },
    routineChecks: [
      {
        title: { plain: '3-Way Tap Position', clinical: '3-Way Stopcock Orientation' },
        detail: {
          plain: 'Check every round that OFF points to the capped side port and the drainage bag hangs lower than the fluid pocket.',
          clinical: 'Verify OFF arm faces capped flush port and gravity collection bag remains inferior to the drained cavity.',
        },
      },
      {
        title: { plain: 'Daily Fluid Volume & Colour', clinical: '24-Hour Output Trend & Character' },
        detail: {
          plain: 'Track how much fluid drains and its appearance. A sudden drop to zero often means a kink or clog rather than an empty pocket.',
          clinical: 'Document 24-hr totals and clarity (serous, purulent, bilious, haematic); abrupt zero output suggests mechanical occlusion.',
        },
      },
      {
        title: { plain: 'Doctor-Ordered Flushes Only', clinical: 'Ordered Aseptic Patency Flushes' },
        detail: {
          plain: 'Gentle sterile saline flushes keep abscess/kidney pigtails flowing (strictly per medical order; chest drains must remain airtight).',
          clinical: 'Perform strict aseptic saline flushes only per medical order (abscess/nephrostomy); maintain airtight technique for pleural drains.',
        },
      },
      {
        title: { plain: 'Dressing & Skin Leak Check', clinical: 'Site Assessment & Pericatheter Leakage' },
        detail: {
          plain: 'Inspect for redness, kinks at the skin, or dampness leaking around the outside of the tube.',
          clinical: 'Inspect for erythema, purulence, skin-exit kinking, or pericatheter leakage signalling luminal obstruction.',
        },
      },
    ],
    goldenRules: [
      {
        plain: 'NEVER pull out a pigtail drain without first unlocking the hub latch (or cutting the shaft below the hub to free the inner thread)!',
        clinical: 'NEVER withdraw a pigtail catheter without first releasing the hub lock (or cutting the shaft below the hub to sever the internal locking suture).',
      },
      {
        plain: 'On a 3-way tap, the arm marked OFF always points to the CLOSED side.',
        clinical: 'On any 3-way stopcock, the lever marked OFF designates the CLOSED channel.',
      },
      {
        plain: 'Chest pigtails MUST connect to a one-way water-seal drain or flutter valve — never an open bag.',
        clinical: 'Pleural pigtails require connection to an UWSD or Heimlich valve — never an open drainage bag or air flush.',
      },
      {
        plain: 'Fluid leaking onto the skin dressing usually means the slim tube inside is kinked or clogged.',
        clinical: 'Pericatheter fluid soaking the dressing is a classic bedside indicator of small-bore luminal occlusion.',
      },
      {
        plain: 'Stop pulling immediately if you feel firm resistance during removal.',
        clinical: 'Cease withdrawal immediately on unexpected resistance — never tug forcefully against a locked coil.',
      },
    ],
    redFlags: [
      {
        title: { plain: 'Firm Resistance or Sharp Pain During Removal', clinical: 'Tug Resistance / Acute Pain on Withdrawal' },
        presentation: {
          plain: 'Strong tugging feeling or sharp internal pain when trying to slide out a pigtail drain.',
          clinical: 'Firm mechanical resistance or acute visceral pain during attempted catheter removal.',
        },
        immediateAction: {
          plain: 'STOP pulling immediately! Confirm the locking thread is fully unlocked/cut; never tug forcefully — contact Interventional Radiology or senior doctors.',
          clinical: 'STOP withdrawal immediately! Verify complete suture release/transection; escalate to Interventional Radiology or senior surgical team.',
        },
      },
      {
        title: { plain: 'Fresh Bright Blood or Feeling Dizzy/Faint', clinical: 'Acute Frank Haemorrhage / Haemodynamic Drop' },
        presentation: {
          plain: 'Sudden bright red blood filling the tubing/bag with racing pulse, low blood pressure, or worsening pain.',
          clinical: 'Bright red blood filling circuit accompanied by tachycardia, hypotension, or escalating flank/abdominal/chest pain.',
        },
        immediateAction: {
          plain: 'Call senior medical team immediately, check observations and blood count, keep IV access ready, and do NOT pull out the drain.',
          clinical: 'Urgent senior / IR escalation, serial observations and Hb check, maintain IV access, and leave catheter in-situ (may tamponade tract).',
        },
      },
      {
        title: { plain: 'Drain Suddenly Stops + New Fever or Shakes', clinical: 'Abrupt Zero Output + Sepsis / Rigors' },
        presentation: {
          plain: 'Abscess or kidney drain stops draining, leaks onto skin, and the person develops fever, chills, or worsening pain.',
          clinical: 'Abrupt cessation of abscess/nephrostomy output with pericatheter leak, rigors, fever, or worsening local tenderness.',
        },
        immediateAction: {
          plain: 'Check for kinks or a closed 3-way tap; escalate promptly for an ordered flush, scan, or drain replacement to prevent serious infection.',
          clinical: 'Rule out external kinks/closed tap; escalate urgently for ordered flush, imaging, or IR exchange to prevent urosepsis / septic shock.',
        },
      },
    ],
    quiz: [
      {
        id: 'pig-q1',
        scenario: {
          plain: 'Before removing an abdominal abscess pigtail drain, what essential step MUST happen first?',
          clinical: 'Prior to withdrawing an intra-abdominal abscess pigtail catheter, which mandatory step must be performed?',
        },
        options: [
          { plain: 'Inflate an anchor balloon with 10 mL of salt water', clinical: 'Inflate the distal retention balloon with 10 mL NS' },
          { plain: 'Unlock the hub latch (or cut the shaft below the hub) to free the inner locking thread so the curl straightens', clinical: 'Unlock the hub mechanism (or transect shaft below hub) to release the internal locking suture so the coil uncurls' },
          { plain: 'Turn wall suction up to maximum while pulling fast', clinical: 'Apply maximal wall suction during rapid traction' },
          { plain: 'Twist the catheter 360° clockwise while tugging', clinical: 'Rotate the catheter 360° clockwise under firm traction' },
        ],
        correctIndex: 1,
        rationale: {
          plain: 'The inner string holds the distal tip locked in a tight loop. Unlocking or cutting it lets the tip straighten smoothly so it won’t tear internal tissue.',
          clinical: 'The taut internal suture maintains a rigid distal coil; failing to release or sever it risks visceral laceration and haemorrhage.',
        },
        relatedLandmarkId: 'pig-unlocked',
      },
      {
        id: 'pig-q2',
        scenario: {
          plain: 'During normal continuous drainage into the bag, where should the arm labelled "OFF" on a 3-way tap point?',
          clinical: 'On a 3-way stopcock attached to a pigtail drain, where should the "OFF" arm point during routine continuous gravity drainage?',
        },
        options: [
          { plain: 'Toward the patient', clinical: 'Toward the patient lumen' },
          { plain: 'Toward the collection bag', clinical: 'Toward the drainage bag' },
          { plain: 'Toward the capped side flush port (leaving straight flow open from patient to bag)', clinical: 'Toward the capped side flush port (maintaining direct flow between patient and bag)' },
          { plain: 'Halfway at a 45° angle', clinical: 'Midway at 45°' },
        ],
        correctIndex: 2,
        rationale: {
          plain: 'The OFF tab marks the closed port — pointing OFF at the capped side port opens a direct path from patient to drainage bag.',
          clinical: 'The OFF lever closes that channel; aiming OFF toward the side flush port keeps patient-to-bag drainage open.',
        },
        relatedLandmarkId: 'pig-stopcock',
      },
      {
        id: 'pig-q3',
        scenario: {
          plain: 'Fluid starts soaking the skin dressing around an abscess pigtail while bag output drops to 0 mL over 6 hours. What is the most likely reason?',
          clinical: 'Pericatheter fluid soaks the dressing of an abscess pigtail while collection-bag output drops to 0 mL over 6 hours. What is the most likely cause?',
        },
        options: [
          { plain: 'The infection has completely vanished', clinical: 'Complete abscess resolution' },
          { plain: 'The slim tube is kinked or clogged inside, forcing fluid out around the outside of the skin tunnel', clinical: 'Small-bore luminal kinking or fibrinous/purulent occlusion forcing pressurised fluid around the exterior tract' },
          { plain: 'The curled tip dissolved', clinical: 'Dissolution of the distal pigtail loop' },
          { plain: 'The person drank too much water', clinical: 'Excess oral hydration' },
        ],
        correctIndex: 1,
        rationale: {
          plain: 'Thick debris easily clogs slim 8–14 Fr tubes, forcing backed-up fluid around the outside onto the dressing. Check kinks/tap and ask the team about an ordered flush.',
          clinical: 'Small-bore pigtails readily clog with thick pus/fibrin, causing pericatheter tracking; inspect kinks/stopcock and escalate for ordered saline flush.',
        },
        relatedLandmarkId: 'pig-skin-entry',
      },
    ],
    sources: [
      'Cardiovascular and Interventional Radiological Society of Europe (CIRSE) — Percutaneous Drainage Standards',
      'NSW Agency for Clinical Innovation (ACI) — Small-Bore Seldinger Pleural & Cavity Drain Safety',
      'Royal Children’s Hospital / Austin Health Melbourne — Pigtail Drain Care & Removal Guidelines',
    ],
  },
  {
    id: 'epidural',
    discipline: 'nursing',
    shortName: 'Epidural Catheter',
    fullName: {
      plain: 'Lower-Back Epidural Pain Relief',
      clinical: 'Lumbar Epidural Analgesia & Spinal Anatomy',
    },
    subtitle: {
      plain: 'Targeted numbing around lower spinal nerves — staying safely OUTSIDE the spinal fluid sac',
      clinical: 'Extradural segmental analgesia, Bromage monitoring & ISO 80369-6 NRFit safety',
    },
    anatomicalRegion: {
      plain: 'Lower Back (L3–L5) · Outside the Spinal Fluid Sac',
      clinical: 'Lumbar Spine (L3–L4 / L4–L5) · Extradural Space',
    },
    whatIsIt: {
      plain:
        'An epidural uses a hair-thin, bright yellow flexible tube placed gently into a narrow cushion space in the lower back — sitting safely OUTSIDE the protective sac that holds your spinal cord fluid. A slow, steady drip of mild numbing medicine bathes the pain nerves as they exit the spine, giving strong pain relief while keeping you awake.',
      clinical:
        'An epidural catheter is a fine, safety-yellow neuraxial micro-catheter threaded into the potential extradural space OUTSIDE the dura mater. Continuous infusion of dilute local anaesthetic (± low-dose opioid) diffuses across dural nerve-root sleeves to provide targeted segmental analgesia without general anaesthesia.',
    },
    plates: [
      {
        id: 'epidural-anatomy',
        label: { plain: '1. Lower-Back Spine Layers (L3–L5) Diagram', clinical: '1. Lumbar Spine Sagittal Cutaway (L3–L5)' },
        shortLabel: { plain: '1. Spine Layers', clinical: '1. Spinal Layers' },
        imageSrc: './media/nursing/epidural-anatomy.jpg',
        alt: 'Lower-back lumbar spine epidural space diagram',
        caption: {
          plain:
            'Side cutaway of the lower spine (L3–L5): the curved needle passes through the firm golden ligament into the outer epidural space, guiding the yellow tube upward while leaving the pearly spinal fluid sac completely untouched.',
          clinical:
            'Lumbar sagittal cutaway (L3–L5): curved Tuohy needle traversing golden ligamentum flavum into the extradural space, threading the yellow catheter cephalad while pearly dura mater and CSF remain completely intact.',
        },
      },
      {
        id: 'epidural-device',
        label: { plain: '2. Safety-Yellow Epidural Tubing & Placement Kit', clinical: '2. Yellow ISO NRFit Neuraxial Kit & Tuohy Hardware' },
        shortLabel: { plain: '2. Yellow Safety Kit', clinical: '2. Neuraxial Kit' },
        imageSrc: './media/nursing/epidural-device.jpg',
        alt: 'Safety-yellow epidural catheter, filter, and needle kit diagram',
        caption: {
          plain:
            'Dedicated neuraxial hardware: curved placement needle & smooth feel-test syringe (top), thin yellow-striped tube (middle), and bright safety-yellow germ filter & special non-IV connector (bottom).',
          clinical:
            'Neuraxial hardware flat-lay: curved-tip Tuohy needle & low-friction loss-of-resistance syringe (top), graduated yellow epidural catheter (centre), and ISO safety-yellow 0.2 µm bacterial filter & NRFit connector (bottom).',
        },
      },
    ],
    quickSpecs: [
      {
        label: { plain: 'Where It Sits', clinical: 'Target Plane' },
        value: { plain: 'Epidural space — OUTSIDE the spinal fluid sac', clinical: 'Extradural space (OUTSIDE dura mater)' },
      },
      {
        label: { plain: 'Safety Colour Code', clinical: 'Line Standard' },
        value: { plain: 'BRIGHT YELLOW (epidural ONLY — never IV!)', clinical: 'YELLOW · ISO 80369-6 NRFit (NEVER IV!)' },
      },
      {
        label: { plain: 'Placement Feel', clinical: 'Needle Technique' },
        value: { plain: 'Curved needle · Sudden "Loss of Resistance"', clinical: 'Curved Huber Tuohy · Loss of Resistance (LOR)' },
      },
      {
        label: { plain: 'Regular Checks', clinical: 'Core Monitoring' },
        value: { plain: 'Blood pressure, ice-cold check, leg strength, blood thinners', clinical: 'BP/HR, cold sensory height, Bromage score, coags' },
      },
    ],
    indicationsTitle: { plain: 'When Is an Epidural Used?', clinical: 'Primary Indications' },
    indications: [
      {
        plain: 'Gold-standard pain relief during labour and childbirth while staying fully alert',
        clinical: 'Obstetric labour and delivery analgesia preserving maternal alertness',
      },
      {
        plain: 'Strong targeted pain control after major chest, abdominal, pelvic, or leg surgery',
        clinical: 'Major thoracic, abdominal, pelvic, or lower-limb surgical analgesia (supports coughing & early mobilisation)',
      },
      {
        plain: 'Relieving severe pain from multiple broken ribs so taking deep breaths stays possible',
        clinical: 'Multilevel rib-fracture analgesia to prevent splinting, atelectasis, and pneumonia',
      },
      {
        plain: 'Targeted pain-relief injections for pinched lower-back nerves',
        clinical: 'Targeted interventional chronic radicular pain procedures',
      },
    ],
    componentsTitle: { plain: 'Main Parts of an Epidural', clinical: 'Key Device Components' },
    components: [
      {
        name: { plain: 'Curved Placement Needle (Removed After Setup)', clinical: 'Curved-Tip Tuohy Needle (Insertion Only)' },
        role: {
          plain: 'Blunt curved tip gently guides the soft yellow tube upward and pushes aside — rather than cutting — the spinal fluid sac. Only used for a few minutes during setup.',
          clinical: '16–18G hollow needle with blunt curved Huber tip designed to deflect (not slice) the dura mater and steer the catheter cephalad.',
        },
      },
      {
        name: { plain: 'Smooth "Feel-Test" Syringe', clinical: 'Low-Friction Loss-of-Resistance Syringe' },
        role: {
          plain: 'Helps the anaesthetist feel the firm golden spinal ligament give way suddenly the exact millimetre the tip reaches the epidural space.',
          clinical: 'Detects crisp firm resistance within ligamentum flavum followed by abrupt loss of plunger resistance on exiting into the epidural space.',
        },
      },
      {
        name: { plain: 'Hair-Thin Yellow Tube & Germ Filter', clinical: 'Yellow Micro-Catheter & 0.2 µm Bacterial Filter' },
        role: {
          plain: 'Soft yellow tube stays comfortably taped up the back and passes through a flat bacteria filter to keep the spinal area sterile.',
          clinical: 'Graduated yellow-coded neuraxial catheter threaded 3–5 cm cephalad, protected externally by a flat 0.2 µm antimicrobial filter.',
        },
      },
      {
        name: { plain: 'Locked Yellow Pain Pump', clinical: 'Dedicated Yellow NRFit Pump (PCEA)' },
        role: {
          plain: 'Delivers a steady gentle background drip (plus optional safe patient-button top-ups) using special yellow fittings that cannot connect to IV drips.',
          clinical: 'Locked neuraxial infusion pump delivering continuous background local anaesthetic ± opioid + patient-controlled boluses via non-Luer NRFit ports.',
        },
      },
    ],
    landmarks: [
      {
        id: 'epi-ligaments',
        plateId: 'epidural-anatomy',
        label: { plain: 'Firm Golden Back Ligament', clinical: 'Posterior Ligaments & Golden Ligamentum Flavum' },
        shortTag: { plain: 'Golden Ligament', clinical: 'Ligamentum Flavum' },
        category: 'anatomy',
        x: 59,
        y: 44,
        labelX: 74,
        labelY: 36,
        labelAlign: 'right',
        zoom: 2.1,
        description: {
          plain: 'A tough, stretchy yellow ligament linking the spine bones right behind the epidural space.',
          clinical: 'Dense elastic golden ligament traversed posteriorly after skin, supraspinous, and interspinous ligaments immediately behind the epidural space.',
        },
        clinicalPearl: {
          plain: 'Pushing gently on the syringe feels firm inside this ligament — the instant the tip crosses its front edge, the plunger glides smoothly!',
          clinical: 'Firm gritty syringe resistance inside ligamentum flavum yields instantaneously ("Loss of Resistance") upon entering the epidural space.',
        },
      },
      {
        id: 'epi-space',
        plateId: 'epidural-anatomy',
        label: { plain: 'Outer Cushion Zone (Epidural Space)', clinical: 'Epidural Space (Fat & Batson’s Venous Plexus)' },
        shortTag: { plain: 'Epidural Space', clinical: 'Epidural Space' },
        category: 'device',
        x: 53,
        y: 46,
        labelX: 25,
        labelY: 42,
        labelAlign: 'left',
        zoom: 2.2,
        description: {
          plain: 'A narrow fatty cushion sitting OUTSIDE the spinal fluid sac where nerves exit toward the body. The hair-thin yellow tube rests safely here.',
          clinical: 'Potential extradural plane between ligamentum flavum and dura mater containing fat, lymphatics, and valveless Batson’s epidural veins.',
        },
        clinicalPearl: {
          plain: 'Epidural vs. Spinal: An epidural stays OUTSIDE the fluid sac (steady continuous drip); a spinal uses a tiny needle directly INTO the spinal fluid for a fast single block.',
          clinical: 'Epidural sits OUTSIDE dura (continuous catheter, larger volume, 15–20 min onset); Spinal pierces dura INTO CSF (tiny volume, rapid dense block).',
        },
      },
      {
        id: 'epi-tuohy',
        plateId: 'epidural-anatomy',
        label: { plain: 'Curved Needle Tip (Stops Before Sac)', clinical: 'Curved Tuohy Needle Tip (Extradural Halt)' },
        shortTag: { plain: 'Curved Needle Tip', clinical: 'Tuohy Needle Tip' },
        category: 'safety',
        x: 56,
        y: 56,
        labelX: 74,
        labelY: 74,
        labelAlign: 'right',
        zoom: 2.25,
        description: {
          plain: 'Stops immediately upon reaching the epidural space without piercing the pearly fluid sac; once the yellow tube is threaded in, the needle is removed completely.',
          clinical: 'Curved Huber bevel halts immediately upon LOR to steer the catheter cephalad without breaching the dural sleeve.',
        },
        clinicalPearl: {
          plain: 'If the fluid sac is accidentally nicked, a mild fluid leak can cause a classic "sit-up headache" that feels better lying flat.',
          clinical: 'Inadvertent dural puncture leaks CSF → classic positional Post-Dural Puncture Headache (worse upright, relieved supine).',
        },
      },
      {
        id: 'epi-catheter-spine',
        plateId: 'epidural-anatomy',
        label: { plain: 'Yellow Tube Bathing Pain Nerves', clinical: 'Yellow Epidural Catheter Bathing Nerve Roots' },
        shortTag: { plain: 'Yellow Pain Tube', clinical: 'Yellow Catheter' },
        category: 'device',
        x: 54,
        y: 28,
        labelX: 25,
        labelY: 22,
        labelAlign: 'left',
        zoom: 2.1,
        description: {
          plain: 'Mild numbing medicine gently coats the outgoing pain nerves first, easing surgical or labour pain while aiming to keep leg movement light.',
          clinical: 'Threaded 3–5 cm cephalad so dilute local anaesthetic blocks exiting A-delta/C pain fibres preferentially across dural root sleeves.',
        },
        clinicalPearl: {
          plain: 'Nurses regularly check blood pressure (relaxed vessels can dip BP) and test leg lifting so legs never become unexpectedly heavy.',
          clinical: 'Sympathetic blockade causes vasodilation (monitor BP); progressive motor spread weakens legs (track Bromage scale regularly).',
        },
      },
      {
        id: 'epi-dura',
        plateId: 'epidural-anatomy',
        label: { plain: 'Intact Spinal Fluid Sac & Lower Nerves', clinical: 'Intact Dura Mater & Subarachnoid CSF / Cauda Equina' },
        shortTag: { plain: 'Spinal Fluid Sac', clinical: 'Dura Mater & CSF' },
        category: 'safety',
        x: 47,
        y: 54,
        labelX: 25,
        labelY: 62,
        labelAlign: 'left',
        zoom: 2.2,
        description: {
          plain: 'Tough pearly sleeve holding clear spinal fluid and floating lower nerves (below where the solid spinal cord safely ends around L1–L2).',
          clinical: 'Fibrous outer meningeal sac enclosing clear CSF and mobile cauda equina nerve roots inferior to the adult conus medullaris (L1–L2).',
        },
        clinicalPearl: {
          plain: 'Keeping this sac intact keeps medicine safely in the outer epidural space — epidural doses must NEVER enter spinal fluid.',
          clinical: 'Inadvertent intrathecal injection of an epidural dose causes catastrophic High / Total Spinal block (apnoea, severe hypotension, LOC).',
        },
      },
      {
        id: 'epi-lor-syringe',
        plateId: 'epidural-device',
        label: { plain: 'Curved Needle & Smooth Feel-Test Syringe', clinical: 'Tuohy Needle & Loss-of-Resistance Syringe' },
        shortTag: { plain: 'Feel-Test Syringe', clinical: 'LOR Syringe' },
        category: 'device',
        x: 64,
        y: 19,
        labelX: 74,
        labelY: 16,
        labelAlign: 'right',
        zoom: 1.85,
        description: {
          plain: 'Ultra-smooth syringe that lets the anaesthetist detect the exact millimetre the needle enters the epidural space.',
          clinical: 'Low-friction saline/air syringe paired with depth-banded Tuohy needle for tactile ligamentum flavum exit detection.',
        },
        clinicalPearl: {
          plain: 'Before starting medicine, the team always confirms no blood or clear spinal fluid draws back through the tube.',
          clinical: 'Always verify negative aspiration for blood (epidural vein → LAST) and clear fluid (CSF → intrathecal placement) prior to dosing.',
        },
      },
      {
        id: 'epi-catheter-hub',
        plateId: 'epidural-device',
        label: { plain: 'Safety-Yellow Germ Filter', clinical: 'Safety-Yellow 0.2 µm Bacterial Filter' },
        shortTag: { plain: 'Yellow Germ Filter', clinical: '0.2 µm Yellow Filter' },
        category: 'safety',
        x: 39,
        y: 82,
        labelX: 26,
        labelY: 84,
        labelAlign: 'left',
        zoom: 1.95,
        description: {
          plain: 'Flat yellow antimicrobial filter keeping bacteria out of the spinal line — colour-coded bright yellow across hospitals worldwide.',
          clinical: 'Inline 0.2 µm flat bacterial filter protecting central neuraxial space, universally colour-coded safety-yellow.',
        },
        clinicalPearl: {
          plain: 'YELLOW = EPIDURAL ONLY! Staff trace the yellow line from pump straight to the back every single shift so epidural medicine is never given into a vein.',
          clinical: 'Physically trace yellow neuraxial lines pump-to-back every shift — accidental IV bupivacaine causes refractory cardiac arrest (LAST).',
        },
      },
      {
        id: 'epi-yellow-clamp',
        plateId: 'epidural-device',
        label: { plain: 'Special Non-IV Lock & Blood-Thinner Check', clinical: 'ISO Yellow NRFit Connector & Anticoagulation Rule' },
        shortTag: { plain: 'Yellow Non-IV Lock', clinical: 'Yellow NRFit Lock' },
        category: 'safety',
        x: 60,
        y: 82,
        labelX: 74,
        labelY: 84,
        labelAlign: 'right',
        zoom: 1.95,
        description: {
          plain: 'Dedicated yellow fitting engineered so regular IV syringes cannot plug in by mistake.',
          clinical: 'ISO 80369-6 NRFit neuraxial connector mechanically incompatible with standard IV Luer fittings.',
        },
        clinicalPearl: {
          plain: 'CRITICAL REMOVAL RULE: Staff MUST check blood-thinner timing (e.g., Clexane/heparin/blood-thinning tablets) BEFORE removing the back tube to prevent spinal bruising!',
          clinical: 'MANDATORY REMOVAL CHECK: Verify LMWH/heparin/DOAC hold windows and INR/platelets BEFORE removing an epidural catheter to prevent spinal haematoma!',
        },
      },
    ],
    operationSteps: [
      {
        id: 'epi-step-1',
        stepNumber: 1,
        title: { plain: 'Placed Safely Below Where the Spinal Cord Ends', clinical: 'Lumbar Tissue Layers & Ligamentum Flavum Engagement' },
        summary: {
          plain: 'In adults, the solid spinal cord finishes higher up at L1–L2. A lumbar epidural is placed lower down at L3–L5, passing through the firm golden back ligament.',
          clinical: 'Positioned at L3–L4 or L4–L5 (safely below adult conus medullaris at L1/L2), advancing midline into dense golden ligamentum flavum.',
        },
        physiology: {
          plain: 'This lower space holds mobile floating nerve roots rather than solid spinal cord, giving an extra margin of safety during setup.',
          clinical: 'Below L1–L2, mobile cauda equina roots float in CSF while ligamentum flavum generates firm tactile plunger resistance.',
        },
        plateId: 'epidural-anatomy',
        focusX: 56,
        focusY: 48,
        zoom: 1.85,
        highlightLandmarkIds: ['epi-ligaments', 'epi-tuohy'],
        stateCallout: {
          title: { plain: 'Adult Spinal Cord Ends at L1–L2', clinical: 'Conus Medullaris Terminates at L1–L2' },
          detail: {
            plain: 'Lower-back placement (L3–L5) enters through the firm golden ligament safely below the cord.',
            clinical: 'L3–L5 midline access engages ligamentum flavum prior to loss of resistance.',
          },
          tone: 'info',
        },
      },
      {
        id: 'epi-step-2',
        stepNumber: 2,
        title: { plain: 'Stopping Safely OUTSIDE the Spinal Fluid Sac', clinical: 'Loss of Resistance — Extradural Halt Outside Dura' },
        summary: {
          plain: 'The instant the curved tip exits the golden ligament, syringe resistance drops suddenly — stopping safely outside the pearly white fluid sac.',
          clinical: 'Exiting the anterior face of ligamentum flavum drops syringe resistance instantaneously; curved Huber tip halts outside intact dura mater.',
        },
        physiology: {
          plain: 'Leaving the fluid sac untouched keeps pain medicine bathing the outer nerve roots gently without causing a sudden high spinal block.',
          clinical: 'Zero CSF return confirms extradural seating, preventing PDPH and high/total spinal spread.',
        },
        plateId: 'epidural-anatomy',
        focusX: 51,
        focusY: 52,
        zoom: 2.0,
        highlightLandmarkIds: ['epi-space', 'epi-dura'],
        stateCallout: {
          title: { plain: 'Epidural = Outside Sac · Spinal = Inside Fluid', clinical: 'Extradural Space ≠ Subarachnoid CSF' },
          detail: {
            plain: 'The pearly white fluid sac stays completely intact during a standard epidural.',
            clinical: 'Intact dura mater separates extradural infusion from cerebrospinal fluid.',
          },
          tone: 'warning',
        },
      },
      {
        id: 'epi-step-3',
        stepNumber: 3,
        title: { plain: 'Soft Yellow Tube Stays In & Regular Leg Checks', clinical: 'Catheter Threading & Bromage / Sensory Monitoring' },
        summary: {
          plain: 'The metal needle comes straight back out, leaving only the hair-thin yellow tube taped smoothly up the back while nurses check BP, cold feel, and leg movement.',
          clinical: 'Withdraw Tuohy needle over yellow catheter, infuse dilute local anaesthetic ± opioid, and monitor BP, bilateral ice dermatomes, and Bromage motor score.',
        },
        physiology: {
          plain: 'Small pain fibres numb first; checking leg lifting makes sure the numbing stays comfortable and immediately flags any unusual nerve pressure.',
          clinical: 'Preferential Na+-channel blockade targets A-delta/C fibres first, followed by sympathetic (hypotension/urinary retention) and motor fibres (Bromage red flag!).',
        },
        plateId: 'epidural-anatomy',
        focusX: 52,
        focusY: 36,
        zoom: 1.85,
        highlightLandmarkIds: ['epi-catheter-spine', 'epi-space'],
        stateCallout: {
          title: { plain: 'Why Nurses Keep Testing Leg Strength!', clinical: 'Bromage Motor Monitoring Saves Cord Function!' },
          detail: {
            plain: 'Sudden severe back pain + unexpected inability to lift legs = STOP drip & get urgent MRI (rule out spinal bruise/infection).',
            clinical: 'New severe back pain + progressive motor block = STOP infusion & urgent MRI for epidural haematoma/abscess!',
          },
          tone: 'danger',
        },
      },
      {
        id: 'epi-step-4',
        stepNumber: 4,
        title: { plain: 'Yellow-Only Safety Line & Blood-Thinner Check Before Removal', clinical: 'Yellow NRFit Discipline & Anticoagulant Hold Windows' },
        summary: {
          plain: 'Bright yellow tubing prevents IV mix-ups, and staff always check exact blood-thinner timing before gently sliding the tube out when pain settles.',
          clinical: 'Enforce yellow NRFit neuraxial separation, maintain patent IV access, and verify anticoagulant hold intervals BEFORE catheter removal.',
        },
        physiology: {
          plain: 'Waiting the safe hold window after blood thinners prevents bleeding inside the tight spinal canal.',
          clinical: 'Valveless epidural veins (Batson’s plexus) carry high spinal haematoma risk if catheter is removed while anticoagulated (e.g., ≥12 h prophylactic / ≥24 h therapeutic LMWH).',
        },
        plateId: 'epidural-device',
        focusX: 50,
        focusY: 70,
        zoom: 1.45,
        highlightLandmarkIds: ['epi-catheter-hub', 'epi-yellow-clamp', 'epi-lor-syringe'],
        stateCallout: {
          title: { plain: 'Trace Yellow Line & Check Blood Thinners Pre-Removal', clinical: 'Trace Yellow Line Pump-to-Back & Verify Coags Pre-Removal' },
          detail: {
            plain: 'Always confirm the tiny coloured tip marker comes out intact when removed.',
            clinical: 'Confirm ANZCA anticoagulant hold timing + intact tip marker documentation upon removal.',
          },
          tone: 'success',
        },
      },
    ],
    scenarios: [
      {
        id: 'epi-sc-lor',
        label: { plain: 'Golden Ligament Feel', clinical: 'Lig. Flavum LOR' },
        plateId: 'epidural-anatomy',
        focusX: 56,
        focusY: 50,
        zoom: 2.0,
        highlightLandmarkIds: ['epi-ligaments', 'epi-tuohy'],
        callout: {
          title: { plain: 'Loss-of-Resistance Plane', clinical: 'Ligamentum Flavum Loss of Resistance' },
          detail: {
            plain: 'Curved tip exits the firm golden ligament and halts immediately inside the dark-red epidural cushion space.',
            clinical: 'Tuohy bevel exits ligamentum flavum and stops cleanly in the extradural plane.',
          },
          tone: 'info',
        },
      },
      {
        id: 'epi-sc-dura',
        label: { plain: 'Outside vs. Inside Sac', clinical: 'Epidural vs. Dura/CSF' },
        plateId: 'epidural-anatomy',
        focusX: 50,
        focusY: 50,
        zoom: 2.05,
        highlightLandmarkIds: ['epi-space', 'epi-dura'],
        callout: {
          title: { plain: 'Spinal Fluid Sac Stays Intact', clinical: 'Intact Dura Mater Separates Epidural From CSF' },
          detail: {
            plain: 'Epidural medicine bathes nerves OUTSIDE the white sac; spinal blocks go inside the pale-blue fluid.',
            clinical: 'Epidural infusion stays extradural; spinal injection intentionally enters subarachnoid CSF.',
          },
          tone: 'warning',
        },
      },
      {
        id: 'epi-sc-yellow',
        label: { plain: 'Yellow Line & Blood Thinners', clinical: 'Yellow NRFit & Coags' },
        plateId: 'epidural-device',
        focusX: 50,
        focusY: 78,
        zoom: 1.75,
        highlightLandmarkIds: ['epi-catheter-hub', 'epi-yellow-clamp'],
        isHazard: true,
        callout: {
          title: { plain: 'YELLOW = EPIDURAL ONLY · Check Blood Thinners First!', clinical: 'YELLOW = NEURAXIAL ONLY · Verify Coags Pre-Removal!' },
          detail: {
            plain: 'Never connect to an IV line, and always check LMWH/blood-thinner hold times before removal.',
            clinical: 'Prevent fatal IV bupivacaine LAST; verify ANZCA anticoagulant hold windows pre-removal.',
          },
          tone: 'danger',
        },
      },
    ],
    routineChecksTitle: { plain: 'Routine Bedside Checks', clinical: 'Routine Bedside Monitoring' },
    routineChecks: [
      {
        title: { plain: 'Leg Strength Check', clinical: 'Bromage Motor Block Scale' },
        detail: {
          plain: 'Regularly test straight-leg lift, knee bend, and ankle movement (every 1–4 hours). Unexpected dense leg heaviness is an urgent warning sign.',
          clinical: 'Assess straight-leg raise, knee flexion, and ankle dorsiflexion q1–4h; progressive dense motor block warrants urgent review for haematoma.',
        },
      },
      {
        title: { plain: 'Cold / Ice Numbness Height', clinical: 'Bilateral Dermatomal Sensory Level (Ice Test)' },
        detail: {
          plain: 'Touch ice gently up both sides of the tummy/chest to confirm the numbed zone stays safely below upper chest level (T4).',
          clinical: 'Map upper/lower cold-sensation dermatomes bilaterally; block creeping above T4 risks bradycardia, hypotension, and respiratory compromise.',
        },
      },
      {
        title: { plain: 'Blood Pressure & Bladder Check', clinical: 'Haemodynamics & Urinary Retention Surveillance' },
        detail: {
          plain: 'Check BP/heart rate (numbing can mildly relax blood vessels) and monitor passing urine, as numbness can hide a full bladder.',
          clinical: 'Monitor BP/HR closely for sympathetic vasodilation and monitor bladder volume for silent sacral parasympathetic urinary retention.',
        },
      },
      {
        title: { plain: 'Back Site, Tip Check & Blood Thinners', clinical: 'Insertion Site, Tip Integrity & Anticoagulation Timing' },
        detail: {
          plain: 'Check the back dressing for redness or tenderness, ALWAYS verify blood-thinner hold times before removing the tube, and confirm the coloured tip comes out intact.',
          clinical: 'Inspect dorsal site for erythema/pus/tenderness, confirm ANZCA anticoagulant hold intervals pre-removal, and document intact coloured tip marker.',
        },
      },
    ],
    goldenRules: [
      {
        plain: 'YELLOW LINE = EPIDURAL ONLY! Always trace the yellow tubing from locked pump straight to the back — never mix with IV drips.',
        clinical: 'YELLOW LINE = EPIDURAL ONLY! Physically trace pump-to-back every shift; never administer IV drugs neuraxially or bupivacaine IV.',
      },
      {
        plain: 'Check blood-thinner timing BEFORE both placing AND removing an epidural tube (e.g., wait ≥12 hr after low-dose or ≥24 hr after full-dose LMWH — follow local rules).',
        clinical: 'Verify anticoagulant hold intervals BEFORE both insertion AND removal (e.g., ≥12 h prophylactic / ≥24 h therapeutic LMWH per ANZCA/local protocol).',
      },
      {
        plain: 'New severe back pain + suddenly heavy/weak legs + bladder/bowel trouble = URGENT MRI to rule out a spinal bruise or infection!',
        clinical: 'New severe back pain + progressive Bromage motor block + sphincter dysfunction = EMERGENCY MRI spine (decompress within 8 hrs!).',
      },
      {
        plain: 'Always check and record that the tiny coloured tip comes out intact on removal.',
        clinical: 'Inspect and document intact distal catheter tip marker immediately upon removal.',
      },
      {
        plain: 'Keep a working IV drip cannula in place while an epidural runs in case blood pressure dips.',
        clinical: 'Maintain patent IV access throughout epidural therapy for rapid vasopressor/fluid rescue or Intralipid LAST therapy.',
      },
    ],
    redFlags: [
      {
        title: { plain: 'Spinal Canal Bruise or Infection', clinical: 'Epidural Haematoma or Abscess (Cord Compression)' },
        presentation: {
          plain: 'New severe back pain, worsening leg weakness that does NOT improve after pausing the drip, numbness, or bladder/bowel loss (plus fever/redness if infected).',
          clinical: 'New severe localised back pain, progressive lower-limb weakness (worsening Bromage despite pausing infusion), sensory loss, or bowel/bladder dysfunction (± fever/erythema).',
        },
        immediateAction: {
          plain: 'STOP the epidural drip immediately and call anaesthetics/neurosurgery urgently for an emergency spine MRI. Do NOT pull the tube before checking blood-clotting status!',
          clinical: 'STOP infusion immediately and escalate as neurosurgical/anaesthetic emergency for urgent MRI spine. Do NOT blindly pull catheter before verifying coagulation status.',
        },
      },
      {
        title: { plain: 'Too-High Numbing Spread', clinical: 'High / Total Spinal Block' },
        presentation: {
          plain: 'Numbness or tingling climbing rapidly into hands/arms, weak voice or trouble catching breath, very low BP, slow pulse, or sudden drowsiness.',
          clinical: 'Rapidly ascending upper-limb weakness/paraesthesia, dyspnoea, aphonia, severe hypotension, bradycardia, or loss of consciousness.',
        },
        immediateAction: {
          plain: 'STOP the drip immediately, call emergency response/anaesthetics, support breathing with 100% oxygen, and give IV fluids/blood-pressure support.',
          clinical: 'STOP infusion immediately, activate MET/anaesthetics, support airway/ventilation with 100% O2, and administer IV fluids/vasopressors.',
        },
      },
      {
        title: { plain: 'Medicine Entering a Blood Vessel (LAST)', clinical: 'Local Anaesthetic Systemic Toxicity (LAST)' },
        presentation: {
          plain: 'Metallic taste, numb lips/tongue, ringing ears, confusion or sudden seizures, progressing to serious heart rhythm trouble.',
          clinical: 'Intravascular migration → metallic taste, perioral numbness, tinnitus, agitation, seizures, progressing to ventricular arrhythmias / cardiac arrest.',
        },
        immediateAction: {
          plain: 'STOP the drip immediately, call emergency code, give 100% oxygen, treat seizures, and give 20% IV Lipid Emulsion (Intralipid) per emergency protocol!',
          clinical: 'STOP infusion immediately, call Code Blue, secure airway/100% O2, treat seizures (benzodiazepine), and administer 20% IV Lipid Emulsion (Intralipid) per ANZCA LAST guideline!',
        },
      },
    ],
    quiz: [
      {
        id: 'epi-q1',
        scenario: {
          plain: 'A post-surgery patient with a lumbar epidural develops sudden severe mid-back pain and can no longer lift either leg (whereas 2 hours ago they easily bent their knees). What is your FIRST action?',
          clinical: 'A post-op patient on lumbar epidural analgesia develops abrupt severe mid-back pain and Bromage grade 3 bilateral motor block (vs. Bromage 1 two hours earlier). What is your FIRST action?',
        },
        options: [
          { plain: 'Give an extra epidural top-up for the back pain', clinical: 'Administer an extra PCEA bolus for the back pain' },
          { plain: 'Reassure them heavy legs are normal and re-check in 4 hours', clinical: 'Reassure the patient and reassess Bromage score in 4 hours' },
          { plain: 'STOP the epidural drip immediately and call anaesthetics/surgery urgently to rule out a spinal haematoma', clinical: 'STOP the epidural infusion immediately and urgently escalate to anaesthetics/surgery to exclude epidural haematoma' },
          { plain: 'Pull out the epidural tube straight away before telling anyone', clinical: 'Immediately withdraw the epidural catheter yourself prior to review' },
        ],
        correctIndex: 2,
        rationale: {
          plain: 'Sudden severe back pain plus worsening leg weakness is a red flag for pressure on the spinal cord. Stop the drip and get urgent MRI review — never pull the tube before checking blood-thinner status!',
          clinical: 'Severe back pain + rapid Bromage deterioration signals potential spinal cord compression; stop infusion and summon urgent MRI evaluation without blindly pulling the catheter pre-coag check.',
        },
        relatedLandmarkId: 'epi-space',
      },
      {
        id: 'epi-q2',
        scenario: {
          plain: 'What is the main anatomical difference between an Epidural and a Spinal block?',
          clinical: 'What is the fundamental anatomical distinction between an Epidural and a Spinal (subarachnoid) block?',
        },
        options: [
          { plain: 'An epidural sits OUTSIDE the spinal fluid sac; a spinal goes directly INTO the spinal fluid', clinical: 'An epidural sits OUTSIDE the dura mater in the extradural space; a spinal pierces dura mater directly into subarachnoid CSF' },
          { plain: 'An epidural goes inside the spinal cord itself; a spinal goes into muscle', clinical: 'An epidural enters spinal cord parenchyma; a spinal targets paraspinal muscle' },
          { plain: 'An epidural only uses yellow water; a spinal uses antibiotics', clinical: 'An epidural infuses yellow saline; a spinal delivers antibiotics' },
          { plain: 'There is no anatomical difference', clinical: 'There is no anatomical difference — only patient positioning differs' },
        ],
        correctIndex: 0,
        rationale: {
          plain: 'An epidural stays safely outside the tough spinal fluid sac so a soft tube can run continuously; a spinal punctures into spinal fluid for a fast single-shot block.',
          clinical: 'Epidural targets the extradural space (continuous catheter, larger volume, slower onset); spinal intentionally enters CSF (tiny dose, rapid dense block).',
        },
        relatedLandmarkId: 'epi-dura',
      },
      {
        id: 'epi-q3',
        scenario: {
          plain: 'Before removing a lower-back epidural tube on day 3 after surgery, what crucial medication check MUST you perform?',
          clinical: 'Prior to removing a lumbar epidural catheter on post-op day 3, what mandatory medication-chart review must occur?',
        },
        options: [
          { plain: 'When they last took paracetamol', clinical: 'Timing of last paracetamol dose' },
          { plain: 'Exact timing of all blood thinners (Clexane/LMWH, heparin, blood-thinning tablets) plus blood-clotting results', clinical: 'Verification of all anticoagulant hold windows (LMWH, heparin, DOACs) plus platelet/coagulation profile' },
          { plain: 'Whether they ate breakfast', clinical: 'Confirmation of fasting status' },
          { plain: 'Whether they took a reflux tablet 1 hour earlier', clinical: 'Verification of PPI administration' },
        ],
        correctIndex: 1,
        rationale: {
          plain: 'Removing an epidural tube carries nearly the same risk of spinal canal bleeding as inserting it — safe blood-thinner hold windows must always be confirmed first.',
          clinical: 'Catheter withdrawal carries nearly equal epidural haematoma risk as insertion; strict ANZCA/ASRA anticoagulant hold intervals must be verified pre- and post-removal.',
        },
        relatedLandmarkId: 'epi-yellow-clamp',
      },
    ],
    sources: [
      'ANZCA (Australian and New Zealand College of Anaesthetists) — Regional Anaesthesia & Anticoagulation / LAST Guidelines',
      'ACSQHC — National Standard for User-Applied Labelling & ISO 80369-6 NRFit Neuraxial Connectors',
      'ASRA Pain Medicine — Evidence-Based Guidelines for Neuraxial Procedures in Patients Receiving Antithrombotic Therapy',
    ],
  },
];
