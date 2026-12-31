import { ClinicalModule } from '../types';

export const NURSING_MODULES: ClinicalModule[] = [
  {
    id: 'icc',
    discipline: 'nursing',
    shortName: 'ICC (Chest Tube)',
    fullName: 'Chest Drain (Intercostal Catheter & Water-Seal Bottle)',
    subtitle: 'Gently draining trapped air or fluid around the lung so it can re-inflate',
    anatomicalRegion: 'Side of Chest · Between the 4th & 5th Ribs',
    whatIsIt:
      'A chest drain (Intercostal Catheter, or ICC) is a soft, sterile plastic tube placed through the side of the chest wall into the thin space around your lung (pleural space). It connects to a sealed bedside bottle with a water valve that lets trapped air, fluid, or blood drain safely out — without letting air rush back in — so your lung can fully expand again.',
    plates: [
      {
        id: 'icc-anatomy',
        label: '1. Side-of-Chest Entry & Lung Space Diagram',
        shortLabel: '1. Anatomy',
        imageSrc: './media/nursing/icc-anatomy.jpg',
        alt: 'Chest drain placement diagram',
        caption:
          'Chest cutaway showing safe entry along the side of the ribcage directly above the lower rib to avoid blood vessels and nerves, drainage holes sitting around the lung, and the bedside water-seal bottle below chest height.',
      },
      {
        id: 'icc-uwsd',
        label: '2. Bedside Three-Chamber Water-Seal Drain',
        shortLabel: '2. Water-Seal Drain',
        imageSrc: './media/nursing/icc-uwsd.jpg',
        alt: 'Three-chamber chest drain bottle diagram',
        caption:
          'Close-up of the bedside drain: fluid measurement chamber (left), blue one-way water valve showing gentle breath movement and air bubbles (centre), optional suction control (right), and spare clamps kept unattached beside the tubing.',
      },
    ],
    quickSpecs: [
      { label: 'Where It Enters', value: 'Side of chest ("Safe Triangle", 4th–5th rib gap)' },
      { label: 'Rib Safety Rule', value: 'Always placed ABOVE the lower rib edge' },
      { label: 'Tube Width', value: 'Slim for air (12–16 Fr) · Wider for blood/fluid (24–32 Fr)' },
      { label: 'Bottle Height', value: 'Always kept upright and BELOW chest level' },
    ],
    indicationsTitle: 'Why Might Someone Need One?',
    indications: [
      'Collapsed lung from trapped air around the lung (pneumothorax)',
      'Blood collecting around the lung after injury or surgery (haemothorax)',
      'Large build-up of extra fluid pressing on the lung (pleural effusion)',
      'Infected fluid pocket around the lung needing drainage (empyema)',
      'Routine fluid drainage after heart or lung surgery',
    ],
    componentsTitle: 'Main Parts of the Drain',
    components: [
      {
        name: 'Chest Tube with Side Holes',
        role: 'Soft clear tube with several drainage holes near the tip and an X-ray stripe so doctors can confirm every hole sits safely inside the chest.',
      },
      {
        name: 'Fluid Collection Chamber (Left)',
        role: 'Collects draining fluid or blood so nurses can measure exact hourly amounts.',
      },
      {
        name: 'Blue Water-Seal Valve (Centre)',
        role: 'Works like a one-way door: trapped air bubbles out when you breathe or cough, while the 2 cm water barrier blocks outside air from being pulled back in.',
      },
      {
        name: 'Suction Control Chamber (Right)',
        role: 'Optional gentle vacuum setting used if gravity alone is not draining air or fluid fast enough.',
      },
    ],
    landmarks: [
      {
        id: 'icc-nv-bundle',
        plateId: 'icc-anatomy',
        label: 'Under-Rib Blood Vessels & Nerve (Neurovascular Bundle)',
        shortTag: 'Under-Rib Vessels',
        category: 'safety',
        x: 31,
        y: 30,
        labelX: 23,
        labelY: 22,
        labelAlign: 'left',
        zoom: 2.15,
        description:
          'A vein, artery, and nerve (VAN) run tucked along the BOTTOM edge of every rib.',
        clinicalPearl:
          'Clinicians always pass the tube directly OVER the top edge of the lower rib ("over the rib, never under") so these vessels stay completely untouched.',
      },
      {
        id: 'icc-safe-triangle',
        plateId: 'icc-anatomy',
        label: 'Safe Side-of-Chest Entry Zone ("Safe Triangle")',
        shortTag: 'Safe Entry Zone',
        category: 'safety',
        x: 29,
        y: 54,
        labelX: 23,
        labelY: 56,
        labelAlign: 'left',
        zoom: 2.0,
        description:
          'A soft window on the side of the chest below the armpit (4th–5th rib space) that avoids thick chest muscles, breast tissue, and deeper organs.',
        clinicalPearl:
          'Entering too low risks getting close to the breathing muscle (diaphragm), liver (right side), or spleen (left side).',
      },
      {
        id: 'icc-pleural-space',
        plateId: 'icc-anatomy',
        label: 'Lung Space & Partially Collapsed Lung (Pleural Space)',
        shortTag: 'Lung Space',
        category: 'anatomy',
        x: 42,
        y: 35,
        labelX: 59,
        labelY: 24,
        labelAlign: 'right',
        zoom: 1.95,
        description:
          'Normally a thin, vacuum-sealed gap around the lung keeping it inflated. When air or fluid sneaks in, the stretchy lung shrinks inward until the drain lets it escape.',
        clinicalPearl:
          'Large fluid build-ups are drained steadily (usually capped around 1–1.5 L initially) so the lung re-expands gently without getting waterlogged.',
      },
      {
        id: 'icc-sentinel-eye',
        plateId: 'icc-anatomy',
        label: 'Drainage Holes & X-Ray Check Line',
        shortTag: 'Drainage Holes',
        category: 'device',
        x: 40,
        y: 45,
        labelX: 59,
        labelY: 42,
        labelAlign: 'right',
        zoom: 2.15,
        description:
          'Multiple side holes let air and fluid exit smoothly. A tiny gap in the tube’s X-ray stripe marks the last hole so staff can confirm none have slipped out under the skin.',
        clinicalPearl:
          'If a hole slips out under the skin, air can leak into the chest wall — feeling like crunchy "bubble wrap" under the skin (surgical emphysema).',
      },
      {
        id: 'icc-uwsd',
        plateId: 'icc-anatomy',
        label: 'Bedside Water-Seal Drain (Kept Below Chest)',
        shortTag: 'Bedside Drain Bottle',
        category: 'device',
        x: 79,
        y: 74,
        labelX: 67,
        labelY: 76,
        labelAlign: 'left',
        zoom: 1.9,
        description:
          'Always kept standing upright on the floor or low stand BELOW chest height so fluid drains downhill and never flows backward into the chest.',
        clinicalPearl:
          'Keep tubing smooth without hanging loops, and never lift the bottle onto your lap or bed during walks or scans.',
      },
      {
        id: 'icc-uwsd-collection',
        plateId: 'icc-uwsd',
        label: 'Fluid Measurement Chamber (Collection)',
        shortTag: 'Fluid Chamber',
        category: 'device',
        x: 41,
        y: 68,
        labelX: 29,
        labelY: 56,
        labelAlign: 'left',
        zoom: 1.9,
        description:
          'Shows exactly how much fluid or blood has drained and what colour it is, marked hour by hour on the numbered scale.',
        clinicalPearl:
          'Staff escalate urgently if heavy bright-red bleeding exceeds 200 mL/hour for 2+ hours (or >1500 mL at once).',
      },
      {
        id: 'icc-uwsd-seal',
        plateId: 'icc-uwsd',
        label: 'One-Way Blue Water Seal (Breath Swing & Bubbles)',
        shortTag: 'One-Way Water Seal',
        category: 'safety',
        x: 53,
        y: 58,
        labelX: 69,
        labelY: 58,
        labelAlign: 'right',
        zoom: 2.05,
        description:
          'Two reassuring signs live here: gentle up-and-down water movement ("swing") proves the tube is open, and occasional bubbles mean trapped air is escaping from the chest.',
        clinicalPearl:
          'If the water stops swinging suddenly, either the lung has fully healed OR the tube is kinked/blocked — always check the patient and tubing first!',
      },
      {
        id: 'icc-uwsd-suction',
        plateId: 'icc-uwsd',
        label: 'Optional Gentle Suction Control',
        shortTag: 'Suction Control',
        category: 'device',
        x: 62,
        y: 34,
        labelX: 69,
        labelY: 32,
        labelAlign: 'right',
        zoom: 2.0,
        description:
          'Applies mild, controlled vacuum (typically -15 to -20 cmH2O) only when prescribed by the doctor to help stubborn air or fluid clear faster.',
        clinicalPearl:
          'Gentle steady bubbling here is normal on wet suction; loud vigorous bubbling only evaporates water faster without adding suction.',
      },
      {
        id: 'icc-uwsd-clamp',
        plateId: 'icc-uwsd',
        label: 'Spare Bedside Clamps (Kept OFF the Tube)',
        shortTag: 'Clamps Kept OFF',
        category: 'safety',
        x: 24,
        y: 86,
        labelX: 29,
        labelY: 75,
        labelAlign: 'left',
        zoom: 2.0,
        description:
          'Kept unattached at the bedside for rare emergency bottle swaps ONLY — never clipped onto a bubbling drain during routine care or transport.',
        clinicalPearl:
          'NEVER clamp a bubbling chest tube! Blocking escaping air lets pressure build rapidly inside the chest (tension pneumothorax).',
      },
    ],
    operationSteps: [
      {
        id: 'icc-step-1',
        stepNumber: 1,
        title: 'Safe Side Entry Directly Above the Lower Rib',
        summary:
          'The doctor numbs the side of the chest in the "Safe Triangle" (4th–5th rib space) and slides the tube directly over the top edge of the lower rib.',
        physiology:
          'Hugging the top of the lower rib stays safely away from the vein, artery, and nerve tucked underneath the upper rib.',
        plateId: 'icc-anatomy',
        focusX: 32,
        focusY: 46,
        zoom: 1.85,
        highlightLandmarkIds: ['icc-safe-triangle', 'icc-nv-bundle'],
        stateCallout: {
          title: 'Over the Rib, Never Under',
          detail: 'Protects the blood vessels and nerve hidden in the groove underneath each rib.',
          tone: 'info',
        },
      },
      {
        id: 'icc-step-2',
        stepNumber: 2,
        title: 'Trapped Air or Fluid Drains Out Around the Lung',
        summary:
          'With all side holes safely inside the chest space, breathing out and coughing push trapped air or fluid down the tube.',
        physiology:
          'As trapped air or fluid leaves, natural vacuum returns around the lung so the lung gently puffs back up against the chest wall.',
        plateId: 'icc-anatomy',
        focusX: 40,
        focusY: 41,
        zoom: 1.8,
        highlightLandmarkIds: ['icc-pleural-space', 'icc-sentinel-eye'],
        stateCallout: {
          title: 'Every Drainage Hole Stays Inside',
          detail: 'Good pain relief helps patients take deep breaths and cough — speeding up lung re-expansion.',
          tone: 'info',
        },
      },
      {
        id: 'icc-step-3',
        stepNumber: 3,
        title: 'How the 3-Chamber Bedside Bottle Works',
        summary:
          'Fluid collects on the left, the blue water column in the middle acts as a one-way valve (swinging with each breath), and gentle suction sits on the right if needed.',
        physiology:
          'When you breathe in normally, the blue water level gently rises and falls ("tidaling"). Bubbles mean trapped air is escaping — while water stops outside air going backward.',
        plateId: 'icc-uwsd',
        focusX: 52,
        focusY: 56,
        zoom: 1.55,
        highlightLandmarkIds: ['icc-uwsd-collection', 'icc-uwsd-seal', 'icc-uwsd-suction'],
        stateCallout: {
          title: 'Swing = Open Tube · Bubbles = Air Escaping',
          detail: 'Always keep the bottle upright on the floor or stand below chest height.',
          tone: 'success',
        },
      },
      {
        id: 'icc-step-4',
        stepNumber: 4,
        title: 'Why You Never Clamp a Bubbling Chest Tube',
        summary:
          'Clamping a tube that is venting air traps pressure inside the chest — rapidly squeezing the lung and heart (tension pneumothorax).',
        physiology:
          'Trapped high-pressure air pushes the heart and major blood vessels sideways, causing sudden breathlessness and a dangerous blood-pressure drop.',
        plateId: 'icc-uwsd',
        focusX: 36,
        focusY: 70,
        zoom: 1.65,
        highlightLandmarkIds: ['icc-uwsd-clamp', 'icc-uwsd-seal'],
        stateCallout: {
          title: 'DANGER: Never Routinely Clamp a Bubbling Drain!',
          detail: 'Keep the tube unclamped and bottle upright below chest level even when moving to scans.',
          tone: 'danger',
        },
      },
    ],
    scenarios: [
      {
        id: 'icc-sc-triangle',
        label: 'Safe Entry & Rib Rule',
        plateId: 'icc-anatomy',
        focusX: 32,
        focusY: 46,
        zoom: 1.9,
        highlightLandmarkIds: ['icc-safe-triangle', 'icc-nv-bundle'],
        callout: {
          title: 'Safe Triangle Entry (4th–5th Rib Space)',
          detail: 'Always enter directly ABOVE the lower rib edge to keep clear of the under-rib vessels and nerve.',
          tone: 'info',
        },
      },
      {
        id: 'icc-sc-uwsd',
        label: 'Water-Seal Bottle',
        plateId: 'icc-uwsd',
        focusX: 52,
        focusY: 54,
        zoom: 1.45,
        highlightLandmarkIds: ['icc-uwsd-collection', 'icc-uwsd-seal', 'icc-uwsd-suction'],
        callout: {
          title: '3-Chamber Bedside Check',
          detail: '1) Measure hourly fluid · 2) Watch blue water swing & bubbles · 3) Confirm bottle stays upright below chest.',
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
          title: 'DANGER: Clamping Active Air Leak Traps Pressure!',
          detail: 'If someone gets suddenly short of breath and water stops swinging, immediately check for accidental clamps or tube kinks.',
          tone: 'danger',
        },
      },
    ],
    routineChecksTitle: 'Routine Bedside Checks',
    routineChecks: [
      {
        title: 'Breathing & Comfort',
        detail: 'Check oxygen levels, breathing rate, even chest rise, and give regular pain relief so deep breathing and coughing stay comfortable.',
      },
      {
        title: 'Water Swing & Air Bubbles',
        detail: 'Note whether the blue water column moves gently with breathing (proves the tube is open) and whether bubbles appear at rest or on coughing.',
      },
      {
        title: 'Hourly Fluid Level & Colour',
        detail: 'Mark the fluid level on the bottle scale. Escalate urgently if bright blood exceeds >200 mL/hr for 2+ hours (or >1500 mL immediately).',
      },
      {
        title: 'Dressing, Tube Length & Skin Check',
        detail: 'Make sure the clear dressing is sealed, the tube cm mark has not shifted, tubing has no kinks/loops, and skin around the site does not feel crackly.',
      },
    ],
    goldenRules: [
      'Always keep the drain bottle upright and BELOW chest level so fluid cannot run backward into the chest.',
      'NEVER routinely clamp a chest tube — especially during walks, transfers, or if air bubbles are present.',
      'Insertion always passes directly ABOVE the lower rib edge to protect blood vessels tucked under the rib.',
      'Keep bedside emergency items ready: sterile occlusive dressing (3-sided tape if dislodged), sterile water, and unattached guarded clamps.',
      'Drain large chronic fluid collections gradually (typically ≤1–1.5 L at first) so the lung re-expands comfortably.',
    ],
    redFlags: [
      {
        title: 'Trapped High Pressure (Tension Pneumothorax)',
        presentation: 'Sudden severe shortness of breath, falling oxygen, racing heart, low blood pressure, no breath sounds on one side, and water column stops moving.',
        immediateAction: 'Immediately UNCLAMP and straighten any kinks in the tubing. Call emergency medical help and apply high-flow oxygen.',
      },
      {
        title: 'Tube Accidentally Pulled Out',
        presentation: 'Chest tube slips out leaving an open spot on the chest wall, or drainage side holes become visible outside the skin.',
        immediateAction: 'Cover the opening right away with a sterile sealed dressing taped on 3 sides (acts as a one-way flap) as the patient breathes out, give oxygen, and call the senior team. Never push a dislodged tube back in.',
      },
      {
        title: 'Heavy Ongoing Bleeding (Massive Haemothorax)',
        presentation: '>1500 mL immediate bright blood or >200 mL/hour over 2–4 consecutive hours with dizziness, fast pulse, or low blood pressure.',
        immediateAction: 'Urgent surgical review, activate blood-transfusion / emergency resuscitation pathway, and monitor vitals continuously.',
      },
    ],
    quiz: [
      {
        id: 'icc-q1',
        scenario: 'During insertion of a chest tube in the 5th rib space, where should the clinician pass the instrument relative to the ribs?',
        options: [
          'Directly beneath the bottom edge of the 5th rib',
          'Directly over the top edge of the 6th rib',
          'Through the exact centre of the intercostal muscle belly',
          'Posteriorly alongside the spine',
        ],
        correctIndex: 1,
        rationale:
          'The intercostal vein, artery, and nerve (VAN) sit tucked underneath the bottom edge of every rib. Passing directly OVER the top edge of the lower rib keeps them safe.',
        relatedLandmarkId: 'icc-nv-bundle',
      },
      {
        id: 'icc-q2',
        scenario: 'A patient with a collapsed lung has a chest drain that bubbles occasionally. They need to travel to CT scan. What should you do with the drain for transport?',
        options: [
          'Double-clamp the chest tube near the chest wall',
          'Rest the drain bottle on the patient’s lap so it doesn’t snag',
          'Keep the tube unclamped and keep the drain bottle upright below chest level',
          'Disconnect the bottle and cap the tube with a bung',
        ],
        correctIndex: 2,
        rationale:
          'Never clamp a bubbling chest drain — trapped air can quickly build life-threatening pressure. Keep it unclamped, upright, and below chest height.',
        relatedLandmarkId: 'icc-uwsd-clamp',
      },
      {
        id: 'icc-q3',
        scenario: 'The blue water column that was gently swinging yesterday has completely stopped moving, and the patient looks slightly more short of breath. What is your FIRST step?',
        options: [
          'Assume the lung is healed and prepare to remove the tube',
          'Check the patient’s breathing/oxygen first and inspect the tubing for kinks, loops, or clots',
          'Squeeze and strip the tubing aggressively',
          'Turn wall suction up to maximum',
        ],
        correctIndex: 1,
        rationale:
          'Stopped swing means either full healing OR a blocked/kinked tube. Because the patient is breathing harder, assess the patient and check the tubing straight away.',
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
    fullName: 'Tracheostomy (Neck Breathing Tube)',
    subtitle: 'Direct airway opening in the front of the neck, cuff safety & keeping it clear',
    anatomicalRegion: 'Front of Neck · Windpipe (Tracheal Rings 2–4)',
    whatIsIt:
      'A tracheostomy is a small opening made in the lower front of the neck straight into the windpipe (trachea), sitting below the voice box. A smooth curved breathing tube keeps the airway open for breathing support, clears chest mucus easily, or bypasses a blockage higher up in the throat.',
    plates: [
      {
        id: 'trach-anatomy',
        label: '1. Side Neck Airway & Windpipe Diagram',
        shortLabel: '1. Airway Diagram',
        imageSrc: './media/nursing/trach-anatomy.jpg',
        alt: 'Tracheostomy neck airway anatomy diagram',
        caption:
          'Side view of the head and neck showing the tube entering the front of the windpipe below the voice box, the soft air-filled cuff sealing the airway, the external blue check balloon, and the food pipe sitting directly behind.',
      },
      {
        id: 'trach-device',
        label: '2. Tracheostomy Tube Parts & Bedside Kit',
        shortLabel: '2. Tube & Kit',
        imageSrc: './media/nursing/trach-device.jpg',
        alt: 'Tracheostomy tube components and bedside accessories diagram',
        caption:
          'Close-up of the breathing tube and bedside parts: main outer tube & neck flange, slide-out inner liner (for fast mucus clearing), soft cuff & blue pilot balloon, rounded insertion guide (obturator), spare liner, and one-way speaking valve.',
      },
    ],
    quickSpecs: [
      { label: 'Where It Sits', value: 'Front of windpipe, safely below the voice box' },
      { label: 'Safe Cuff Pressure', value: '20–30 cmH2O (gentle seal, never over-tight)' },
      { label: 'Quick-Clean Part', value: 'Removable inner liner (clears mucus fast)' },
      { label: 'Moist Air Needed', value: 'Always (bypasses warm, moist nose & mouth)' },
    ],
    indicationsTitle: 'Why Might Someone Have One?',
    indications: [
      'Needing breathing-machine support for more than a week or two (more comfortable than a mouth tube)',
      'Bypassing swelling, narrowing, or blockage higher up in the throat or voice box',
      'Helping clear thick chest secretions safely in nerve, brain, or swallowing conditions',
      'Making it easier and gentler to step down off a ventilator in ICU',
    ],
    componentsTitle: 'Main Parts of the Tube',
    components: [
      {
        name: 'Outer Tube & Soft Neck Flange',
        role: 'The main curved tube that keeps the neck opening open, held gently in place with soft neck ties (snug enough for 1–2 fingers underneath).',
      },
      {
        name: 'Removable Inner Liner (Inner Cannula)',
        role: 'Clips inside the main tube so staff can slide it out in seconds to wash away thick dried mucus without removing the whole airway.',
      },
      {
        name: 'Soft Air Cushion (Cuff) & Blue Check Balloon',
        role: 'A tiny soft balloon around the tube seals the windpipe during ventilator support; the hanging blue pilot balloon lets staff measure exact pressure.',
      },
      {
        name: 'Insertion Guide (Obturator) & Speaking Valve',
        role: 'The smooth guide is ONLY used while placing a tube (pulled straight out so air flows!). A one-way speaking valve lets exhaled air reach the voice box — ONLY when the cuff is 100% deflated!',
      },
    ],
    landmarks: [
      {
        id: 'trach-larynx',
        plateId: 'trach-anatomy',
        label: 'Voice Box & Vocal Cords (Larynx)',
        shortTag: 'Voice Box / Cords',
        category: 'anatomy',
        x: 48,
        y: 65,
        labelX: 30,
        labelY: 56,
        labelAlign: 'left',
        zoom: 2.1,
        description:
          'Sits above the neck tube. While the inner air cuff is inflated, breathed-out air leaves through the neck opening rather than passing the vocal cords — which is why speech is paused until the cuff is deflated.',
        clinicalPearl:
          'A standard tracheostomy sits below the sturdy cricoid ring (tracheal rings 2–4) so the vocal cords stay completely protected.',
      },
      {
        id: 'trach-rings',
        plateId: 'trach-anatomy',
        label: 'Neck Opening & Flange (Tracheal Stoma)',
        shortTag: 'Neck Opening (Stoma)',
        category: 'anatomy',
        x: 43,
        y: 76,
        labelX: 30,
        labelY: 73,
        labelAlign: 'left',
        zoom: 2.1,
        description:
          'Sturdy C-shaped cartilage rings hold the windpipe open while the soft flange rests gently against the front of the neck.',
        clinicalPearl:
          'A brand-new neck opening takes about 7–10 days to form a stable tunnel — never blindly force a slipped tube back into a fresh opening.',
      },
      {
        id: 'trach-cuff',
        plateId: 'trach-anatomy',
        label: 'Soft Air-Filled Cuff (Seals Windpipe)',
        shortTag: 'Soft Air Cuff',
        category: 'safety',
        x: 50.5,
        y: 85,
        labelX: 68,
        labelY: 86,
        labelAlign: 'right',
        zoom: 2.2,
        description:
          'Kept gently inflated (20–30 cmH2O) to seal breathing-machine air and help stop saliva slipping down, without pressing too hard on the delicate windpipe lining.',
        clinicalPearl:
          'GOLDEN RULE: Never attach a speaking valve or cap while this cuff is inflated — exhaled air would have nowhere to escape!',
      },
      {
        id: 'trach-esophagus',
        plateId: 'trach-anatomy',
        label: 'Food Pipe Behind Windpipe (Oesophagus)',
        shortTag: 'Food Pipe (Behind)',
        category: 'safety',
        x: 53,
        y: 76,
        labelX: 68,
        labelY: 70,
        labelAlign: 'right',
        zoom: 2.2,
        description:
          'The muscular food pipe (oesophagus) runs right behind the soft back wall of the windpipe.',
        clinicalPearl:
          'Over-inflating the cuff (>30 cmH2O) pinches tiny blood vessels against this shared wall — nurses check exact pressure with a gauge every shift.',
      },
      {
        id: 'trach-pilot',
        plateId: 'trach-anatomy',
        label: 'Blue Check Balloon (Pilot Balloon)',
        shortTag: 'Blue Check Balloon',
        category: 'device',
        x: 39.5,
        y: 91,
        labelX: 30,
        labelY: 90,
        labelAlign: 'left',
        zoom: 2.1,
        description:
          'Small outside valve connected to the internal cuff so staff can measure pressure with a cuff gauge or deflate the cuff safely with a syringe.',
        clinicalPearl:
          'Squeezing the blue balloon with fingers is inaccurate — always use a calibrated pressure gauge (manometer) targeting 20–30 cmH2O.',
      },
      {
        id: 'trach-inner',
        plateId: 'trach-device',
        label: 'Slide-Out Inner Liner (Inner Cannula)',
        shortTag: 'Slide-Out Inner Liner',
        category: 'device',
        x: 66,
        y: 25,
        labelX: 74,
        labelY: 22,
        labelAlign: 'right',
        zoom: 1.9,
        description:
          'Unclips and slides smoothly out for regular cleaning every 4–8 hours, or instantly clears dried mucus if breathing suddenly feels tight.',
        clinicalPearl:
          'If someone with a tracheostomy suddenly struggles to breathe, pulling out this inner liner is often the fastest life-saving fix!',
      },
      {
        id: 'trach-obturator',
        plateId: 'trach-device',
        label: 'Rounded Insertion Guide (Obturator)',
        shortTag: 'Insertion Guide',
        category: 'safety',
        x: 34,
        y: 75,
        labelX: 25,
        labelY: 74,
        labelAlign: 'left',
        zoom: 1.95,
        description:
          'Smooth rounded wand kept ready at the bedside only to help guide a spare tube smoothly in during an emergency replacement.',
        clinicalPearl:
          'It completely blocks the tube while inside — pull it straight out the instant the outer tube is seated so air can flow!',
      },
      {
        id: 'trach-valve',
        plateId: 'trach-device',
        label: 'One-Way Speaking Valve (Passy-Muir Style)',
        shortTag: 'Speaking Valve',
        category: 'safety',
        x: 75,
        y: 76,
        labelX: 74,
        labelY: 54,
        labelAlign: 'right',
        zoom: 1.95,
        description:
          'Lets air IN through the neck tube on breath-in, then closes on breath-out so air travels gently upward past the vocal cords for talking and stronger coughing.',
        clinicalPearl:
          'MANDATORY CHECK: Deflate the inner air cuff 100% AND confirm upper airway airflow BEFORE clipping on any speaking valve!',
      },
    ],
    operationSteps: [
      {
        id: 'trach-step-1',
        stepNumber: 1,
        title: 'Air Enters Below the Voice Box (Needs Moisture!)',
        summary:
          'Air flows straight into the windpipe through the neck opening, skipping the nose and mouth which normally warm and moisten every breath.',
        physiology:
          'Because dry room air quickly turns chest mucus into hard plugs, a warm humidifier or moist filter cap (HME) is worn continuously.',
        plateId: 'trach-anatomy',
        focusX: 46,
        focusY: 75,
        zoom: 1.85,
        highlightLandmarkIds: ['trach-larynx', 'trach-rings'],
        stateCallout: {
          title: 'Always Check Bedhead Airway Sign',
          detail: 'Tracheostomy patients usually still have an open mouth/nose route; laryngectomy patients breathe through the neck ONLY.',
          tone: 'info',
        },
      },
      {
        id: 'trach-step-2',
        stepNumber: 2,
        title: 'Gentle Air Cuff Seal (20–30 cmH2O)',
        summary:
          'When inflated gently, the soft cuff seals the windpipe for breathing support without squeezing the delicate wall shared with the food pipe behind.',
        physiology:
          'Keeping pressure under 30 cmH2O protects blood flow to the windpipe lining and prevents soreness, scarring, or breakdown.',
        plateId: 'trach-anatomy',
        focusX: 49,
        focusY: 84,
        zoom: 2.0,
        highlightLandmarkIds: ['trach-cuff', 'trach-esophagus', 'trach-pilot'],
        stateCallout: {
          title: 'Gauge Target: 20–30 cmH2O',
          detail: 'Checked every shift using a cuff pressure gauge on the blue pilot balloon.',
          tone: 'warning',
        },
      },
      {
        id: 'trach-step-3',
        stepNumber: 3,
        title: 'Talking Again: Deflate Cuff First Before Speaking Valve!',
        summary:
          'To speak with a one-way valve, the inner cuff MUST be completely emptied of air so exhaled breath can float upward around the tube through the vocal cords.',
        physiology:
          'If a speaking valve or cap is placed while the cuff is still inflated, air can enter on breath-in but is completely trapped on breath-out.',
        plateId: 'trach-device',
        focusX: 66,
        focusY: 64,
        zoom: 1.6,
        highlightLandmarkIds: ['trach-valve'],
        stateCallout: {
          title: 'NEVER Fit Speaking Valve With Cuff Inflated!',
          detail: 'Always empty the cuff completely via the blue pilot balloon first and verify comfortable breath-out through the mouth.',
          tone: 'danger',
        },
      },
      {
        id: 'trach-step-4',
        stepNumber: 4,
        title: 'Fastest Emergency Fix: Slide Out the Inner Liner',
        summary:
          'If breathing suddenly sounds tight or a suction tube hits a blockage, sliding out the removable inner liner clears dried mucus plugs instantly.',
        physiology:
          'Even a thin ring of dried mucus dramatically narrows airflow — removing the inner liner restores full breathing width while the outer tube holds the opening safe.',
        plateId: 'trach-device',
        focusX: 56,
        focusY: 36,
        zoom: 1.55,
        highlightLandmarkIds: ['trach-inner', 'trach-obturator'],
        stateCallout: {
          title: 'Emergency Steps',
          detail: 'Call for help → Oxygen to BOTH face & neck → Pull out inner liner → Suction → Deflate cuff if still blocked.',
          tone: 'success',
        },
      },
    ],
    scenarios: [
      {
        id: 'trach-sc-cuff',
        label: 'Soft Air Cuff Seal',
        plateId: 'trach-anatomy',
        focusX: 49,
        focusY: 83,
        zoom: 2.0,
        highlightLandmarkIds: ['trach-cuff', 'trach-esophagus', 'trach-pilot'],
        callout: {
          title: 'Gentle Seal (20–30 cmH2O)',
          detail: 'Guides all ventilated air into the lungs while protecting the windpipe lining and food pipe behind.',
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
          title: 'SAFETY RULE: Deflate Cuff 100% Before Speaking Valve!',
          detail: 'Exhaled air must travel upward past the tube to the voice box — an inflated cuff completely blocks breathing out.',
          tone: 'danger',
        },
      },
      {
        id: 'trach-sc-inner',
        label: 'Slide-Out Inner Liner',
        plateId: 'trach-device',
        focusX: 60,
        focusY: 28,
        zoom: 1.75,
        highlightLandmarkIds: ['trach-inner'],
        callout: {
          title: 'Fastest Bedside Mucus-Plug Fix',
          detail: 'Unclip and slide out the inner liner to restore clear airflow while the outer tube keeps the neck opening open.',
          tone: 'success',
        },
      },
    ],
    routineChecksTitle: 'Routine Bedside Checks',
    routineChecks: [
      {
        title: 'Bedside Emergency Box Always Present',
        detail: 'Check every shift: spare same-size tube + one-size-smaller tube, insertion guide, dilators, 10 mL syringe, suction gear, resuscitation bag, and bedhead airway sign.',
      },
      {
        title: 'Cuff Pressure & Moist Air',
        detail: 'Measure cuff pressure with a gauge (20–30 cmH2O) and keep warm humidification or a moist filter cap working to prevent mucus crusts.',
      },
      {
        title: 'Inner Liner & Neck Skin Care',
        detail: 'Clean/swap the inner liner every 4–8 hours (or when needed), keep skin around the neck opening clean and dry, and confirm soft ties allow 1–2 fingers underneath.',
      },
      {
        title: 'Know Tracheostomy vs. Laryngectomy',
        detail: 'Check the bedhead sign: a laryngectomy patient breathes ONLY through the neck stoma (mouth/nose is no longer connected to the lungs).',
      },
    ],
    goldenRules: [
      'NEVER attach a speaking valve or cap while the cuff is inflated — the person would not be able to breathe out!',
      'Always verify the emergency spare-tube kit is right at the bedside at the start of every shift.',
      'Know whether the person can also breathe through mouth/nose (tracheostomy) vs. neck only (laryngectomy).',
      'In sudden breathing distress: Call for help → Oxygen to BOTH face & neck → Pull inner liner → Suction → Deflate cuff if still blocked.',
      'Never blindly force a slipped tube back into a fresh (<7 day) surgical opening.',
    ],
    redFlags: [
      {
        title: 'Blocked Tube (Mucus Plug)',
        presentation: 'Sudden shortness of breath, falling oxygen, noisy or silent breathing, high ventilator alarms, suction tube won’t pass.',
        immediateAction: 'Call airway emergency team, put high-flow oxygen on BOTH face & neck, PULL OUT the inner liner immediately, try suction. If still blocked, deflate the cuff so air can pass around the tube.',
      },
      {
        title: 'Tube Accidentally Slips Out',
        presentation: 'Tube visibly out of the neck opening, noisy air leak, puffy crackly neck skin, low oxygen.',
        immediateAction: 'Call emergency help and apply oxygen to both face and neck. Trained staff can gently reinsert a spare/smaller tube if the opening is healed (>7–10 days); if fresh, support breathing via the mouth/nose rather than forcing blindly.',
      },
      {
        title: 'Bright Pulsing Bleeding at Neck Opening',
        presentation: 'Bright red blood pulsing around or through the tube (classically 1–3 weeks post-op) or visible tube throbbing.',
        immediateAction: 'Immediate surgical emergency! Staff temporarily over-inflate the cuff to press against the bleeding vessel while summoning ENT/surgical emergency teams immediately.',
      },
    ],
    quiz: [
      {
        id: 'trach-q1',
        scenario: 'Before clipping a one-way speaking valve onto a cuffed tracheostomy tube, what MUST happen first?',
        options: [
          'Inflate the cuff tighter to 35 cmH2O',
          'Completely empty (deflate) the cuff so breathed-out air can escape up through the voice box',
          'Remove the outer tube and insert the rounded guide',
          'Turn off moist air humidification for 2 hours',
        ],
        correctIndex: 1,
        rationale:
          'One-way speaking valves close when breathing out so air travels upward over the vocal cords. If the cuff stays inflated, exhaled air is completely trapped.',
        relatedLandmarkId: 'trach-valve',
      },
      {
        id: 'trach-q2',
        scenario: 'A person with a tracheostomy suddenly struggles to breathe, oxygen drops to 82%, and a suction tube will not pass down. What is the fastest bedside step while calling for help?',
        options: [
          'Pump extra air into the cuff',
          'Slide out the removable inner liner to clear a likely mucus plug',
          'Pour 20 mL of water into the windpipe',
          'Tape over the neck opening',
        ],
        correctIndex: 1,
        rationale:
          'Thick dried mucus builds up inside the removable inner liner. Pulling it out clears the blockage immediately while the outer tube keeps the airway open.',
        relatedLandmarkId: 'trach-inner',
      },
      {
        id: 'trach-q3',
        scenario: 'Why is the soft air cuff kept strictly between 20 and 30 cmH2O?',
        options: [
          'Higher pressure squeezes blood flow in the windpipe wall, risking soreness, scarring, or breakdown into the food pipe behind',
          'Lower pressure melts the plastic tube',
          'Higher pressure makes talking too loud',
          'It only matters on day one',
        ],
        correctIndex: 0,
        rationale:
          'Keeping cuff pressure under 30 cmH2O seals breathing gently without cutting off blood supply to the delicate windpipe lining and adjacent food pipe.',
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
    fullName: 'Nasogastric (NG) Feeding & Stomach Tube',
    subtitle: 'Soft nose-to-stomach tube for liquid nutrition, medicines, or relieving stomach pressure',
    anatomicalRegion: 'Nose → Food Pipe (Oesophagus) → Stomach',
    whatIsIt:
      'A Nasogastric (NG) tube is a thin, bendy tube guided gently along the bottom floor of one nostril, down the back of the throat into the food pipe (oesophagus — safely behind the windpipe), and right into the stomach. Slim soft tubes deliver liquid food and medicines, while wider double-channel tubes gently drain trapped stomach fluid and gas.',
    plates: [
      {
        id: 'ng-anatomy',
        label: '1. Nose-to-Stomach Pathway Diagram',
        shortLabel: '1. Pathway Diagram',
        imageSrc: './media/nursing/ng-anatomy.jpg',
        alt: 'Nasogastric tube pathway diagram from nose to stomach',
        caption:
          'Side body cutaway showing the tube sliding straight back along the nasal floor, turning safely behind the windpipe down the pink food pipe (oesophagus), and resting in acidic stomach fluid.',
      },
      {
        id: 'ng-device',
        label: '2. Feeding Tube vs. Stomach-Drain Tube & pH Strip',
        shortLabel: '2. Tubes & Acid Check',
        imageSrc: './media/nursing/ng-device.jpg',
        alt: 'Feeding NG tube versus Salem Sump tube and pH check strip diagram',
        caption:
          'Comparing the two main NG tubes: slim soft feeding tube with purple feeding-only port (top), wider stomach-suction tube with blue air-vent tail (middle), plus purple feeding syringe and acidic pH ≤ 5.5 safety test strip (bottom).',
      },
    ],
    quickSpecs: [
      { label: 'Measuring Depth', value: 'Nose → Ear → Bottom of breastbone (NEX)' },
      { label: '1st-Line Safety Check', value: 'Stomach acid test strip pH ≤ 5.5 (never "whoosh"!)' },
      { label: 'Slim Feeding Tube', value: 'Soft 8–12 Fr + purple feeding-only connector' },
      { label: 'Stomach-Drain Tube', value: 'Wider 14–18 Fr Salem Sump (open blue air vent)' },
    ],
    indicationsTitle: 'Why Might Someone Need One?',
    indications: [
      'Giving liquid nutrition and medicines safely when swallowing is temporarily unsafe (e.g., after a stroke or throat surgery)',
      'Relieving nausea, bloating, and pressure during a bowel blockage or sluggish bowel (ileus)',
      'Emptying the stomach safely before urgent procedures when aspiration risk is high',
      'Short-term nutrition support during hospital recovery',
    ],
    componentsTitle: 'Main Parts & Tube Types',
    components: [
      {
        name: 'Slim Soft Feeding Tube (8–12 Fr)',
        role: 'Very soft, comfy tube for nutrition and liquid medicines. Uses a special purple connector (ENFit) that physically cannot plug into IV lines.',
      },
      {
        name: 'Wider Stomach-Drain Tube (Salem Sump, 14–18 Fr)',
        role: 'Slightly firmer tube for gentle stomach suction, fitted with a second blue "air-vent" tail so suction never pinches the stomach lining.',
      },
      {
        name: 'Centimetre Marks & X-Ray Line',
        role: 'Numbered cm marks at the nostril let nurses confirm the tube has not slipped; the X-ray stripe shows exact tip location if a chest X-ray is needed.',
      },
      {
        name: 'Acid Test Strips (Target pH ≤ 5.5)',
        role: 'A tiny drop of fluid is tested before every feed — stomach juice is naturally acidic (pH 5.5 or lower), proving the tip sits safely in the stomach.',
      },
    ],
    landmarks: [
      {
        id: 'ng-nasal-floor',
        plateId: 'ng-anatomy',
        label: 'Flat Floor of Nose (Straight Back Entry)',
        shortTag: 'Nasal Floor Entry',
        category: 'safety',
        x: 42.5,
        y: 27.5,
        labelX: 33,
        labelY: 22,
        labelAlign: 'left',
        zoom: 2.25,
        description:
          'The lubricated tube glides straight back along the flat floor of the nose — never angled upward toward the roof of the nose.',
        clinicalPearl:
          'Never placed through the nose if someone has a suspected base-of-skull or severe facial fracture (use a mouth-to-stomach tube instead).',
      },
      {
        id: 'ng-epiglottis',
        plateId: 'ng-anatomy',
        label: 'Back of Throat Crossroads (Epiglottis)',
        shortTag: 'Throat Crossroads',
        category: 'safety',
        x: 48.5,
        y: 35,
        labelX: 66,
        labelY: 32,
        labelAlign: 'right',
        zoom: 2.2,
        description:
          'Tucking the chin toward the chest and taking small sips of water flips the throat flap (epiglottis) closed over the windpipe, steering the tube smoothly into the food pipe.',
        clinicalPearl:
          'Sudden coughing, gagging, voice loss, or falling oxygen means it may be near the windpipe — STOP and pull back immediately.',
      },
      {
        id: 'ng-trachea-fork',
        plateId: 'ng-anatomy',
        label: 'Front Windpipe (Airway — Must Stay Clear!)',
        shortTag: 'Windpipe (Avoid)',
        category: 'safety',
        x: 49.5,
        y: 53,
        labelX: 33,
        labelY: 52,
        labelAlign: 'left',
        zoom: 2.1,
        description:
          'The ringed windpipe sits right in front of the food pipe. Sleepy or weak patients might not cough even if a tube slips into a lung airway!',
        clinicalPearl:
          'This is why nurses ALWAYS test acid pH ≤ 5.5 (or check a formal chest X-ray) before putting even a single drop of water or feed down the tube.',
      },
      {
        id: 'ng-esophagus',
        plateId: 'ng-anatomy',
        label: 'Food Pipe Behind Heart (Oesophagus)',
        shortTag: 'Food Pipe (Oesophagus)',
        category: 'anatomy',
        x: 52,
        y: 65,
        labelX: 66,
        labelY: 62,
        labelAlign: 'right',
        zoom: 2.05,
        description:
          'Soft muscular tube carrying food straight down behind the windpipe and heart, passing through the diaphragm muscle into the stomach.',
        clinicalPearl:
          'Checking the cm mark at the nostril ensures the tip has not pulled halfway back up into the food pipe (which could cause reflux).',
      },
      {
        id: 'ng-stomach',
        plateId: 'ng-anatomy',
        label: 'Stomach & Acidic Fluid Pool (Safe Target)',
        shortTag: 'Stomach Tip (Acid)',
        category: 'device',
        x: 50,
        y: 91.5,
        labelX: 66,
        labelY: 88,
        labelAlign: 'right',
        zoom: 2.1,
        description:
          'The final destination below the diaphragm. Natural stomach acid tests at pH 5.5 or lower, confirming safe placement.',
        clinicalPearl:
          'Acid-suppressing tablets (like omeprazole/pantoprazole) can raise stomach pH above 5.5 — if pH is too high or no fluid comes back, a chest X-ray is used instead.',
      },
      {
        id: 'ng-fine-bore',
        plateId: 'ng-device',
        label: 'Slim Soft Feeding Tube & Purple Connector',
        shortTag: 'Slim Feeding Tube',
        category: 'device',
        x: 49,
        y: 25,
        labelX: 25,
        labelY: 16,
        labelAlign: 'left',
        zoom: 1.8,
        description:
          'Slim soft tube designed for comfortable multi-week nutrition and liquid medicines. Purple ENFit ports prevent mix-ups with IV drips.',
        clinicalPearl:
          'Flushing gently with 15–30 mL water before and after medicines keeps the slim tube from getting blocked.',
      },
      {
        id: 'ng-sump-vent',
        plateId: 'ng-device',
        label: 'Blue Air-Vent Tail (Salem Sump Pressure Equaliser)',
        shortTag: 'Blue Air-Vent Tail',
        category: 'safety',
        x: 83,
        y: 50,
        labelX: 74,
        labelY: 38,
        labelAlign: 'right',
        zoom: 1.95,
        description:
          'Small secondary blue tube that lets tiny amounts of room air in so gentle suction never pulls the stomach wall onto the drainage holes.',
        clinicalPearl:
          'Keep the blue air vent OPEN and pinned above stomach height — never clamp it or push feeds down it!',
      },
      {
        id: 'ng-ph-strip',
        plateId: 'ng-device',
        label: 'Stomach Acid Test Strip (Safe Target pH ≤ 5.5)',
        shortTag: 'Acid Strip (pH ≤ 5.5)',
        category: 'safety',
        x: 68,
        y: 81,
        labelX: 75,
        labelY: 70,
        labelAlign: 'right',
        zoom: 1.95,
        description:
          'Simple colour-change strip checking that aspirated fluid is acidic stomach juice before every single feed or medicine.',
        clinicalPearl:
          'NEVER use the old "air whoosh" stethoscope test — air pushed into a lung sounds identical over the belly and is banned for safety!',
      },
    ],
    operationSteps: [
      {
        id: 'ng-step-1',
        stepNumber: 1,
        title: 'Measure Length & Glide Straight Back Along Nose Floor',
        summary:
          'Staff measure nose → ear → bottom of breastbone (NEX) to estimate depth, then slide the lubricated tip straight back along the flat bottom of the nostril.',
        physiology:
          'Aiming straight back avoids delicate upper nasal bones. If a skull-base or facial fracture is suspected, the nasal route is avoided completely.',
        plateId: 'ng-anatomy',
        focusX: 44,
        focusY: 28,
        zoom: 2.0,
        highlightLandmarkIds: ['ng-nasal-floor'],
        stateCallout: {
          title: 'Rule Out Skull-Base Injury First',
          detail: 'Bruising around eyes/ears or facial fractures = never insert through the nose (use mouth route).',
          tone: 'warning',
        },
      },
      {
        id: 'ng-step-2',
        stepNumber: 2,
        title: 'Chin Tuck & Swallow Guides It Into the Food Pipe',
        summary:
          'Tucking the chin and swallowing steers the soft tube past the front windpipe and smoothly down the rear food pipe (oesophagus).',
        physiology:
          'Because a sleepy patient may not cough if the tube enters an airway, visual appearance alone is never enough to confirm safe placement.',
        plateId: 'ng-anatomy',
        focusX: 50,
        focusY: 54,
        zoom: 1.85,
        highlightLandmarkIds: ['ng-epiglottis', 'ng-trachea-fork', 'ng-esophagus'],
        stateCallout: {
          title: 'Front = Windpipe · Back = Food Pipe',
          detail: 'Always test pH or confirm on chest X-ray before flushing or feeding.',
          tone: 'info',
        },
      },
      {
        id: 'ng-step-3',
        stepNumber: 3,
        title: 'Prove Stomach Position (Acid pH ≤ 5.5 or Chest X-Ray)',
        summary:
          'Draw back a tiny drop of fluid with a purple syringe and test pH ≤ 5.5. If no fluid returns or pH is > 5.5, confirm with a 4-point chest X-ray check.',
        physiology:
          'Stomach acid sits below pH 5.5 whereas lung secretions are more neutral/alkaline — making pH strips the gold-standard 1st-line bedside safety check.',
        plateId: 'ng-anatomy',
        focusX: 50,
        focusY: 88,
        zoom: 1.9,
        highlightLandmarkIds: ['ng-stomach'],
        stateCallout: {
          title: 'No pH ≤ 5.5 or X-Ray = DO NOT FEED OR FLUSH!',
          detail: 'The old stethoscope "whoosh test" is unsafe and banned.',
          tone: 'danger',
        },
      },
      {
        id: 'ng-step-4',
        stepNumber: 4,
        title: 'Slim Feeding Tube vs. Vented Stomach-Drain Tube',
        summary:
          'Slim soft tubes with purple connectors deliver gentle nutrition; wider Salem Sump tubes use their open blue air-vent tail for comfortable stomach suction.',
        physiology:
          'Air drifting down the blue vent relieves suction against the stomach lining so it stays healthy and never clogs.',
        plateId: 'ng-device',
        focusX: 56,
        focusY: 52,
        zoom: 1.35,
        highlightLandmarkIds: ['ng-fine-bore', 'ng-sump-vent', 'ng-ph-strip'],
        stateCallout: {
          title: 'Keep the Blue Air Vent Open & Above Stomach Level',
          detail: 'Never clamp or flush feeds down the blue pigtail vent.',
          tone: 'success',
        },
      },
    ],
    scenarios: [
      {
        id: 'ng-sc-fork',
        label: 'Windpipe vs. Food Pipe',
        plateId: 'ng-anatomy',
        focusX: 49,
        focusY: 46,
        zoom: 1.95,
        highlightLandmarkIds: ['ng-epiglottis', 'ng-trachea-fork', 'ng-esophagus'],
        callout: {
          title: 'Passing Safely Behind the Windpipe',
          detail: 'Tube must travel behind the front ringed windpipe. Zero coughing does NOT prove stomach placement!',
          tone: 'warning',
        },
      },
      {
        id: 'ng-sc-ph',
        label: 'Acid Test (pH ≤ 5.5)',
        plateId: 'ng-device',
        focusX: 56,
        focusY: 78,
        zoom: 1.75,
        highlightLandmarkIds: ['ng-ph-strip'],
        callout: {
          title: '1st-Line Bedside Safety Check',
          detail: 'Check purple-syringe drop reads pH ≤ 5.5 before EVERY feed or drug. Never use the air "whoosh" test!',
          tone: 'success',
        },
      },
      {
        id: 'ng-sc-sump',
        label: 'Blue Air-Vent Rule',
        plateId: 'ng-device',
        focusX: 68,
        focusY: 52,
        zoom: 1.75,
        highlightLandmarkIds: ['ng-sump-vent', 'ng-fine-bore'],
        isHazard: true,
        callout: {
          title: 'Never Clamp or Feed Down the Blue Air Vent',
          detail: 'The blue tail balances suction so stomach lining isn’t sucked into the tube holes.',
          tone: 'danger',
        },
      },
    ],
    routineChecksTitle: 'Routine Bedside Checks',
    routineChecks: [
      {
        title: 'Check Position Before EVERY Feed or Medicine',
        detail: 'Verify the nostril cm mark hasn’t moved AND test a drop of stomach fluid reads pH ≤ 5.5.',
      },
      {
        title: 'Sit Upright (30°–45°) During Feeds',
        detail: 'Propping the head of the bed up during feeds and for 30–60 minutes after prevents reflux into the lungs.',
      },
      {
        title: 'Protect Nostril Skin',
        detail: 'Check the edge of the nostril daily and tape the tube smoothly so it doesn’t press or rub against the nose.',
      },
      {
        title: 'Water Flushes & Medicine Safety',
        detail: 'Flush with 15–30 mL water before/after medicines (one at a time) and check with pharmacy before crushing slow-release tablets.',
      },
    ],
    goldenRules: [
      'NEVER rely on the "whoosh test" (pushing air while listening with a stethoscope) — it cannot tell stomach from lung!',
      '1st-line confirmation is stomach acid pH ≤ 5.5; if unavailable or pH > 5.5 (e.g., on reflux tablets), get a formal 4-point chest X-ray check.',
      'NEVER place a nose tube if a base-of-skull or severe facial fracture is suspected.',
      'Re-check the nostril cm length before every use — even a small slip can pull the tip back into the food pipe.',
      'Use only purple enteral feeding syringes and never clamp or flush a Salem Sump blue air vent.',
    ],
    redFlags: [
      {
        title: 'Possible Airway / Lung Misplacement',
        presentation: 'Sudden coughing, low oxygen, breathing trouble during placement, or X-ray showing tube branching into a lung airway.',
        immediateAction: 'DO NOT put feed, medicine, or water down the tube! Pull the tube straight out, give oxygen, monitor breathing, and notify the doctor.',
      },
      {
        title: 'Tube Has Moved or Acid Test > 5.5',
        presentation: 'Nostril cm mark shifted >2 cm, vomiting/retching episode, or acid strip reads 6.0 or higher.',
        immediateAction: 'PAUSE all feeds and medicines immediately. Never do a "test flush". Re-test later or arrange a chest X-ray check per hospital policy.',
      },
      {
        title: 'Heavy Nosebleed or Skull-Base Injury Signs',
        presentation: 'Heavy nose bleeding, bruising around eyes/ears, clear fluid from nose, or hard bony resistance.',
        immediateAction: 'Stop right away — never push against resistance. Pinch soft part of nose gently if bleeding and call the medical team.',
      },
    ],
    quiz: [
      {
        id: 'ng-q1',
        scenario: 'You have just placed a slim NG tube for liquid nutrition. What is the safest FIRST-LINE bedside check that the tip is in the stomach?',
        options: [
          'Push 30 mL of air and listen for a "whoosh" with a stethoscope',
          'Dip the end in a cup of water and look for bubbles',
          'Draw back a drop of fluid and test with a pH strip targeting pH ≤ 5.5',
          'Flush 50 mL of water and see if the person coughs',
        ],
        correctIndex: 2,
        rationale:
          'Testing aspirate acidity (pH ≤ 5.5) is the safest validated 1st-line bedside check (with chest X-ray as 2nd-line). The air whoosh test is unreliable and unsafe.',
        relatedLandmarkId: 'ng-ph-strip',
      },
      {
        id: 'ng-q2',
        scenario: 'An accident patient has bruising around both eyes ("raccoon eyes") and facial fractures, and needs stomach decompression. What is the safest route?',
        options: [
          'Slide an NG tube gently up the wider nostril',
          'Avoid the nose completely and place a mouth-to-stomach (orogastric) tube instead',
          'Angle the NG tube sharply upward',
          'Use a stiff metal wire to guide it through the nose',
        ],
        correctIndex: 1,
        rationale:
          'Signs of a skull-base fracture make nasal tubes strictly unsafe; a mouth-to-stomach (OG) tube avoids the fragile roof of the nose completely.',
        relatedLandmarkId: 'ng-nasal-floor',
      },
      {
        id: 'ng-q3',
        scenario: 'A patient with a bowel blockage has a Salem Sump NG tube on gentle wall suction. What does the extra blue tail ("pigtail") do?',
        options: [
          'Delivers IV fluids at the same time',
          'Lets in a tiny stream of air so suction doesn’t pinch or bruise the stomach lining',
          'Inflates an anchoring balloon',
          'Must be tightly clamped whenever suction is on',
        ],
        correctIndex: 1,
        rationale:
          'The blue pigtail acts as an air vent that prevents continuous suction from pulling the stomach wall against the drainage holes.',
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
    fullName: 'Pigtail Drain (Curled-Tip Fluid Drain)',
    subtitle: 'Slim keyhole fluid drain with a gentle curled loop — and the #1 rule before removal',
    anatomicalRegion: 'Chest, Belly, Abscess, or Kidney Fluid Pocket',
    whatIsIt:
      'A pigtail drain is a slim, soft keyhole tube guided by ultrasound or CT scan into a pocket of trapped fluid (such as fluid around the lung, an abdominal abscess, belly fluid, or a blocked kidney). Once inside, its tip curls into a gentle circle like a pig’s tail — held securely by a thin internal thread so it stays gently put until it is unlocked for removal.',
    plates: [
      {
        id: 'pigtail-anatomy',
        label: '1. Fluid Pocket, Curled Loop & 3-Way Tap Diagram',
        shortLabel: '1. In-Situ Drain',
        imageSrc: './media/nursing/pigtail-anatomy.jpg',
        alt: 'Pigtail catheter curled inside fluid pocket diagram',
        caption:
          'Inside view showing the soft curled loop resting comfortably inside a fluid pocket with drainage holes tucked along the inside curve, clear skin dressing, open blue 3-way tap, and collection bag.',
      },
      {
        id: 'pigtail-mechanism',
        label: '2. Safe Removal: Locked Curl vs. Unlocked Straight Tip',
        shortLabel: '2. Lock vs. Unlock',
        imageSrc: './media/nursing/pigtail-mechanism.jpg',
        alt: 'Locked curled pigtail versus unlocked straightened tip diagram',
        caption:
          'Critical safety comparison: while LOCKED (left), a tight inner thread holds the curl firm so it won’t fall out; before removal, UNLOCKING the hub (right) relaxes the thread so the tip straightens smoothly.',
      },
    ],
    quickSpecs: [
      { label: 'Tube Width', value: 'Slim 8–14 Fr (far gentler than wide drains)' },
      { label: 'How It Goes In', value: 'Ultrasound or CT keyhole guidewire placement' },
      { label: 'What Holds It In', value: 'Curled tip + thin internal locking thread' },
      { label: '#1 Removal Rule', value: 'ALWAYS unlock or cut thread BEFORE pulling!' },
    ],
    indicationsTitle: 'Why Might Someone Need One?',
    indications: [
      'Draining clear fluid around the lung or a small uncomplicated air leak (connected to a one-way water-seal drain)',
      'Draining a deep infection pocket (abscess) in the abdomen, liver, or pelvis without major surgery',
      'Relieving backed-up urine from a blocked kidney (nephrostomy drain)',
      'Draining stubborn fluid build-up in the belly (ascites) or around the heart',
    ],
    componentsTitle: 'Main Parts of the Drain',
    components: [
      {
        name: 'Soft Curled Tip ("Pigtail" Loop)',
        role: 'Curls smoothly into a soft circle inside the fluid pocket so it cushions nearby organs and cannot accidentally slip out.',
      },
      {
        name: 'Inside-Edge Drainage Holes',
        role: 'Tiny drainage openings sit along the INSIDE of the curl so the pocket walls do not squash onto and plug them as it empties.',
      },
      {
        name: 'Internal Locking Thread & Hub Latch',
        role: 'A fine hidden string runs up inside the tube to a small lock near the hub. Opening the lock (or snipping the shaft below the hub) lets the curl unroll straight before coming out.',
      },
      {
        name: '3-Way Tap & Drainage Bag',
        role: 'Simple valve letting nurses switch between normal draining and gentle sterile salt-water flushes to keep the slim tube clear.',
      },
    ],
    landmarks: [
      {
        id: 'pig-cavity',
        plateId: 'pigtail-anatomy',
        label: 'Fluid Pocket Being Drained (Effusion / Abscess)',
        shortTag: 'Fluid Pocket',
        category: 'anatomy',
        x: 34,
        y: 48,
        labelX: 24,
        labelY: 32,
        labelAlign: 'left',
        zoom: 1.95,
        description:
          'A trapped collection of fluid located cleanly using ultrasound or CT imaging so the slim drain enters safely with minimal soreness.',
        clinicalPearl:
          'Slim pigtails drain thin fluid easily, but thick pus or clots can plug them — watch closely if bag output drops suddenly.',
      },
      {
        id: 'pig-loop',
        plateId: 'pigtail-anatomy',
        label: 'Curled Tip & Inner Drainage Holes',
        shortTag: 'Curled Loop & Holes',
        category: 'device',
        x: 38,
        y: 60,
        labelX: 24,
        labelY: 76,
        labelAlign: 'left',
        zoom: 2.1,
        description:
          'Soft 360° circle holding the drain gently inside the cavity with drainage holes protected on the inside rim.',
        clinicalPearl:
          'Chest (pleural) pigtails MUST connect to a one-way water-seal bottle or flutter valve — never an open urine-style bag!',
      },
      {
        id: 'pig-skin-entry',
        plateId: 'pigtail-anatomy',
        label: 'Keyhole Skin Entry, Stitch & Clear Dressing',
        shortTag: 'Skin Site & Dressing',
        category: 'anatomy',
        x: 66,
        y: 38,
        labelX: 54,
        labelY: 20,
        labelAlign: 'left',
        zoom: 2.0,
        description:
          'Small keyhole entry held smoothly flat so the soft tubing does not bend or kink right where it exits the skin.',
        clinicalPearl:
          'Fluid leaking onto the dressing around the outside of the tube is the classic sign that the slim tube is kinked or blocked inside!',
      },
      {
        id: 'pig-stopcock',
        plateId: 'pigtail-anatomy',
        label: 'Blue 3-Way Tap ("OFF" Shows Closed Side)',
        shortTag: 'Blue 3-Way Tap',
        category: 'safety',
        x: 75,
        y: 32,
        labelX: 74,
        labelY: 16,
        labelAlign: 'right',
        zoom: 2.1,
        description:
          'The arm marked OFF always points to whichever side is SHUT. During normal draining, OFF points to the capped side port so fluid flows straight from body to bag.',
        clinicalPearl:
          'Always double-check the tap after flushing — leaving OFF aimed toward the patient silently stops all drainage.',
      },
      {
        id: 'pig-locked',
        plateId: 'pigtail-mechanism',
        label: 'Locked Curl & Tight Inner Thread (While In Place)',
        shortTag: 'Locked Curl (Tight)',
        category: 'safety',
        x: 17,
        y: 54,
        labelX: 28,
        labelY: 84,
        labelAlign: 'left',
        zoom: 2.05,
        description:
          'While locked, the tight white inner thread holds the curl firmly closed so everyday movement won’t pull the drain out accidentally.',
        clinicalPearl:
          'Pulling a still-locked curl acts like a hook inside the body — risking severe pain and tearing tissue!',
      },
      {
        id: 'pig-string',
        plateId: 'pigtail-mechanism',
        label: 'Locked Hub Collar (Holds Thread Tight)',
        shortTag: 'Locked Hub Collar',
        category: 'device',
        x: 39,
        y: 38,
        labelX: 36,
        labelY: 16,
        labelAlign: 'left',
        zoom: 2.05,
        description:
          'Small twist-ring, clip, or fold-over latch near the hub that anchors the internal thread.',
        clinicalPearl:
          'Always check how your specific drain unlocks before removal — or snip the tube shaft below the hub (per local protocol) to release the inner thread cleanly.',
      },
      {
        id: 'pig-unlocked',
        plateId: 'pigtail-mechanism',
        label: 'Unlocked Hub & Loose Thread (Ready to Remove)',
        shortTag: 'Unlocked Hub (Loose)',
        category: 'safety',
        x: 79,
        y: 46,
        labelX: 70,
        labelY: 16,
        labelAlign: 'right',
        zoom: 2.0,
        description:
          'Opening the hub latch instantly drops tension on the internal string so the curl relaxes completely.',
        clinicalPearl:
          'If you feel ANY tug or firm resistance while removing a pigtail, STOP straight away and re-check the thread!',
      },
      {
        id: 'pig-straight-tip',
        plateId: 'pigtail-mechanism',
        label: 'Straightened Soft Tip (Glides Out Gently)',
        shortTag: 'Straightened Tip',
        category: 'device',
        x: 64,
        y: 61,
        labelX: 70,
        labelY: 84,
        labelAlign: 'right',
        zoom: 2.0,
        description:
          'Once unlocked, the soft tip uncurls straight so it slides smoothly out of the tiny skin opening with minimal discomfort.',
        clinicalPearl:
          'For chest pigtails, withdraw while breathing out / holding breath gently and seal immediately with an airtight dressing.',
      },
    ],
    operationSteps: [
      {
        id: 'pig-step-1',
        stepNumber: 1,
        title: 'Keyhole Placement & Soft Curled Anchor',
        summary:
          'Guided gently over a wire using ultrasound or CT, the tip curls into a protective circle once inside the fluid pocket.',
        physiology:
          'Inner-rim drainage holes keep draining even as the fluid pocket shrinks, while the smooth curl avoids poking nearby organs.',
        plateId: 'pigtail-anatomy',
        focusX: 40,
        focusY: 54,
        zoom: 1.8,
        highlightLandmarkIds: ['pig-cavity', 'pig-loop'],
        stateCallout: {
          title: 'Gentle Slim Keyhole Drain',
          detail: 'Much smaller and more comfortable than traditional surgical drains.',
          tone: 'info',
        },
      },
      {
        id: 'pig-step-2',
        stepNumber: 2,
        title: 'Check the 3-Way Tap & Keep Slim Tubing Clear',
        summary:
          'Confirm the 3-way tap OFF arm points to the side flush cap so fluid flows downhill into the bag; watch for leaking around the skin dressing.',
        physiology:
          'Because slim tubes clog easily with thick fluid, doctors sometimes prescribe gentle sterile saline flushes for abscess/kidney drains (never push air into chest drains!).',
        plateId: 'pigtail-anatomy',
        focusX: 72,
        focusY: 36,
        zoom: 1.85,
        highlightLandmarkIds: ['pig-skin-entry', 'pig-stopcock'],
        stateCallout: {
          title: 'Leaking Around Skin = Often a Blocked Tube!',
          detail: 'Check for skin-level kinks and confirm the 3-way tap is open toward the bag.',
          tone: 'warning',
        },
      },
      {
        id: 'pig-step-3',
        stepNumber: 3,
        title: 'Why You NEVER Pull While Locked',
        summary:
          'See how the tight white inner thread locks the distal curl into a firm loop while the drain is working.',
        physiology:
          'Tugging a locked loop pulls a rigid circle straight through delicate internal tissue, risking severe pain, tearing, or bleeding.',
        plateId: 'pigtail-mechanism',
        focusX: 28,
        focusY: 48,
        zoom: 1.75,
        highlightLandmarkIds: ['pig-locked', 'pig-string'],
        stateCallout: {
          title: 'STOP: Never Pull a Locked Pigtail!',
          detail: 'Always release the hub lock (or cut the shaft to free the inner thread) first.',
          tone: 'danger',
        },
      },
      {
        id: 'pig-step-4',
        stepNumber: 4,
        title: 'Unlock Hub → Thread Relaxes → Tip Slides Out Straight',
        summary:
          'Releasing the latch relaxes the inner thread so the curl unrolls smoothly before gentle removal.',
        physiology:
          'Always inspect the tip after removal to be 100% certain the whole catheter came out cleanly in one piece.',
        plateId: 'pigtail-mechanism',
        focusX: 72,
        focusY: 54,
        zoom: 1.75,
        highlightLandmarkIds: ['pig-unlocked', 'pig-straight-tip'],
        stateCallout: {
          title: 'Unlocked & Straightened — Safe Removal',
          detail: 'Stop immediately if any unexpected tug is felt and call Interventional Radiology / the senior team.',
          tone: 'success',
        },
      },
    ],
    scenarios: [
      {
        id: 'pig-sc-locked',
        label: 'Locked Curl (In Place)',
        plateId: 'pigtail-mechanism',
        focusX: 28,
        focusY: 48,
        zoom: 1.8,
        highlightLandmarkIds: ['pig-locked', 'pig-string'],
        isHazard: true,
        callout: {
          title: 'LOCKED — Do NOT Pull!',
          detail: 'The tight inner thread holds the curl firm. Unlocking first prevents internal tissue injury.',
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
          title: 'UNLOCKED — Straight & Smooth',
          detail: 'Inner thread is slack so the tip uncurls and glides gently out.',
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
          title: 'Check OFF Arm & Skin Dressing',
          detail: 'OFF should point to the side cap so fluid drains straight into the bag.',
          tone: 'info',
        },
      },
    ],
    routineChecksTitle: 'Routine Bedside Checks',
    routineChecks: [
      {
        title: '3-Way Tap Position',
        detail: 'Check every round that OFF points to the capped side port and the drainage bag hangs lower than the fluid pocket.',
      },
      {
        title: 'Daily Fluid Volume & Colour',
        detail: 'Track how much fluid drains and its appearance. A sudden drop to zero often means a kink or clog rather than an empty pocket.',
      },
      {
        title: 'Doctor-Ordered Flushes Only',
        detail: 'Gentle sterile saline flushes keep abscess/kidney pigtails flowing (strictly per medical order; chest drains must remain airtight).',
      },
      {
        title: 'Dressing & Skin Leak Check',
        detail: 'Inspect for redness, kinks at the skin, or dampness leaking around the outside of the tube.',
      },
    ],
    goldenRules: [
      'NEVER pull out a pigtail drain without first unlocking the hub latch (or cutting the shaft below the hub to free the inner thread)!',
      'On a 3-way tap, the arm marked OFF always points to the CLOSED side.',
      'Chest pigtails MUST connect to a one-way water-seal drain or flutter valve — never an open bag.',
      'Fluid leaking onto the skin dressing usually means the slim tube inside is kinked or clogged.',
      'Stop pulling immediately if you feel firm resistance during removal.',
    ],
    redFlags: [
      {
        title: 'Firm Resistance or Sharp Pain During Removal',
        presentation: 'Strong tugging feeling or sharp internal pain when trying to slide out a pigtail drain.',
        immediateAction: 'STOP pulling immediately! Confirm the locking thread is fully unlocked/cut; never tug forcefully — contact Interventional Radiology or senior doctors.',
      },
      {
        title: 'Fresh Bright Blood or Feeling Dizzy/Faint',
        presentation: 'Sudden bright red blood filling the tubing/bag with racing pulse, low blood pressure, or worsening pain.',
        immediateAction: 'Call senior medical team immediately, check observations and blood count, keep IV access ready, and do NOT pull out the drain.',
      },
      {
        title: 'Drain Suddenly Stops + New Fever or Shakes',
        presentation: 'Abscess or kidney drain stops draining, leaks onto skin, and the person develops fever, chills, or worsening pain.',
        immediateAction: 'Check for kinks or a closed 3-way tap; escalate promptly for an ordered flush, scan, or drain replacement to prevent serious infection.',
      },
    ],
    quiz: [
      {
        id: 'pig-q1',
        scenario: 'Before removing an abdominal abscess pigtail drain, what essential step MUST happen first?',
        options: [
          'Inflate an anchor balloon with 10 mL of salt water',
          'Unlock the hub latch (or cut the shaft below the hub) to free the inner locking thread so the curl straightens',
          'Turn wall suction up to maximum while pulling fast',
          'Twist the catheter 360° clockwise while tugging',
        ],
        correctIndex: 1,
        rationale:
          'The inner string holds the distal tip locked in a tight loop. Unlocking or cutting it lets the tip straighten smoothly so it won’t tear internal tissue.',
        relatedLandmarkId: 'pig-unlocked',
      },
      {
        id: 'pig-q2',
        scenario: 'During normal continuous drainage into the bag, where should the arm labelled "OFF" on a 3-way tap point?',
        options: [
          'Toward the patient',
          'Toward the collection bag',
          'Toward the capped side flush port (leaving straight flow open from patient to bag)',
          'Halfway at a 45° angle',
        ],
        correctIndex: 2,
        rationale:
          'The OFF tab marks the closed port — pointing OFF at the capped side port opens a direct path from patient to drainage bag.',
        relatedLandmarkId: 'pig-stopcock',
      },
      {
        id: 'pig-q3',
        scenario: 'Fluid starts soaking the skin dressing around an abscess pigtail while bag output drops to 0 mL over 6 hours. What is the most likely reason?',
        options: [
          'The infection has completely vanished',
          'The slim tube is kinked or clogged inside, forcing fluid out around the outside of the skin tunnel',
          'The curled tip dissolved',
          'The person drank too much water',
        ],
        correctIndex: 1,
        rationale:
          'Thick debris easily clogs slim 8–14 Fr tubes, forcing backed-up fluid around the outside onto the dressing. Check kinks/tap and ask the team about an ordered flush.',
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
    fullName: 'Lower-Back Epidural Pain Relief',
    subtitle: 'Targeted numbing around lower spinal nerves — staying safely OUTSIDE the spinal fluid sac',
    anatomicalRegion: 'Lower Back (L3–L5) · Outside the Spinal Fluid Sac',
    whatIsIt:
      'An epidural uses a hair-thin, bright yellow flexible tube placed gently into a narrow cushion space in the lower back — sitting safely OUTSIDE the protective sac that holds your spinal cord fluid (dura mater). A slow, steady drip of mild numbing medicine bathes the pain nerves as they exit the spine, giving strong pain relief while keeping you awake.',
    plates: [
      {
        id: 'epidural-anatomy',
        label: '1. Lower-Back Spine Layers (L3–L5) Diagram',
        shortLabel: '1. Spine Layers',
        imageSrc: './media/nursing/epidural-anatomy.jpg',
        alt: 'Lower-back lumbar spine epidural space diagram',
        caption:
          'Side cutaway of the lower spine (L3–L5): the curved needle passes through the firm golden ligament into the outer epidural space, guiding the yellow tube upward while leaving the pearly spinal fluid sac completely untouched.',
      },
      {
        id: 'epidural-device',
        label: '2. Safety-Yellow Epidural Tubing & Placement Kit',
        shortLabel: '2. Yellow Safety Kit',
        imageSrc: './media/nursing/epidural-device.jpg',
        alt: 'Safety-yellow epidural catheter, filter, and needle kit diagram',
        caption:
          'Dedicated neuraxial hardware: curved placement needle & smooth feel-test syringe (top), thin yellow-striped tube (middle), and bright safety-yellow germ filter & special non-IV connector (bottom).',
      },
    ],
    quickSpecs: [
      { label: 'Where It Sits', value: 'Epidural space — OUTSIDE the spinal fluid sac' },
      { label: 'Safety Colour Code', value: 'BRIGHT YELLOW (epidural ONLY — never IV!)' },
      { label: 'Placement Feel', value: 'Curved needle · Sudden "Loss of Resistance"' },
      { label: 'Regular Checks', value: 'Blood pressure, ice-cold check, leg strength, blood thinners' },
    ],
    indicationsTitle: 'When Is an Epidural Used?',
    indications: [
      'Gold-standard pain relief during labour and childbirth while staying fully alert',
      'Strong targeted pain control after major chest, abdominal, pelvic, or leg surgery',
      'Relieving severe pain from multiple broken ribs so taking deep breaths stays possible',
      'Targeted pain-relief injections for pinched lower-back nerves',
    ],
    componentsTitle: 'Main Parts of an Epidural',
    components: [
      {
        name: 'Curved Placement Needle (Tuohy — Removed After Setup)',
        role: 'Blunt curved tip gently guides the soft yellow tube upward and pushes aside — rather than cutting — the spinal fluid sac. Only used for a few minutes during setup.',
      },
      {
        name: 'Smooth "Feel-Test" Syringe (Loss of Resistance)',
        role: 'Helps the anaesthetist feel the firm golden spinal ligament give way suddenly the exact millimetre the tip reaches the epidural space.',
      },
      {
        name: 'Hair-Thin Yellow Tube & Germ Filter (0.2 µm)',
        role: 'Soft yellow tube stays comfortably taped up the back and passes through a flat bacteria filter to keep the spinal area sterile.',
      },
      {
        name: 'Locked Yellow Pain Pump',
        role: 'Delivers a steady gentle background drip (plus optional safe patient-button top-ups) using special yellow NRFit fittings that cannot connect to IV drips.',
      },
    ],
    landmarks: [
      {
        id: 'epi-ligaments',
        plateId: 'epidural-anatomy',
        label: 'Firm Golden Back Ligament (Ligamentum Flavum)',
        shortTag: 'Golden Ligament',
        category: 'anatomy',
        x: 59,
        y: 44,
        labelX: 74,
        labelY: 36,
        labelAlign: 'right',
        zoom: 2.1,
        description:
          'A tough, stretchy yellow ligament linking the spine bones right behind the epidural space.',
        clinicalPearl:
          'Pushing gently on the syringe feels firm inside this ligament — the instant the tip crosses its front edge, the plunger glides smoothly ("Loss of Resistance")!',
      },
      {
        id: 'epi-space',
        plateId: 'epidural-anatomy',
        label: 'Outer Cushion Zone (Epidural Space)',
        shortTag: 'Epidural Space',
        category: 'device',
        x: 53,
        y: 46,
        labelX: 25,
        labelY: 42,
        labelAlign: 'left',
        zoom: 2.2,
        description:
          'A narrow fatty cushion sitting OUTSIDE the spinal fluid sac where nerves exit toward the body. The hair-thin yellow tube rests safely here.',
        clinicalPearl:
          'Epidural vs. Spinal: An epidural stays OUTSIDE the fluid sac (steady continuous drip); a spinal uses a tiny needle directly INTO the spinal fluid for a fast, single-shot block.',
      },
      {
        id: 'epi-tuohy',
        plateId: 'epidural-anatomy',
        label: 'Curved Needle Tip (Stops Safely Before Sac)',
        shortTag: 'Curved Needle Tip',
        category: 'safety',
        x: 56,
        y: 56,
        labelX: 74,
        labelY: 74,
        labelAlign: 'right',
        zoom: 2.25,
        description:
          'Stops immediately upon reaching the epidural space without piercing the pearly fluid sac; once the yellow tube is threaded in, the needle is removed completely.',
        clinicalPearl:
          'If the fluid sac is accidentally nicked, a mild fluid leak can cause a classic "sit-up headache" (post-dural puncture headache) that feels better lying flat.',
      },
      {
        id: 'epi-catheter-spine',
        plateId: 'epidural-anatomy',
        label: 'Yellow Tube Bathing Exiting Pain Nerves',
        shortTag: 'Yellow Pain Tube',
        category: 'device',
        x: 54,
        y: 28,
        labelX: 25,
        labelY: 22,
        labelAlign: 'left',
        zoom: 2.1,
        description:
          'Mild numbing medicine gently coats the outgoing pain nerves first, easing surgical or labour pain while aiming to keep leg movement light.',
        clinicalPearl:
          'Nurses regularly check blood pressure (relaxed vessels can dip BP) and test leg lifting (Bromage check) so legs never become unexpectedly heavy.',
      },
      {
        id: 'epi-dura',
        plateId: 'epidural-anatomy',
        label: 'Intact Spinal Fluid Sac & Lower Nerve Bundle (Dura / CSF)',
        shortTag: 'Spinal Fluid Sac',
        category: 'safety',
        x: 47,
        y: 54,
        labelX: 25,
        labelY: 62,
        labelAlign: 'left',
        zoom: 2.2,
        description:
          'Tough pearly sleeve holding clear spinal fluid and floating lower nerves (below where the solid spinal cord safely ends around L1–L2).',
        clinicalPearl:
          'Keeping this sac intact keeps medicine safely in the outer epidural space — epidural doses must NEVER enter spinal fluid.',
      },
      {
        id: 'epi-lor-syringe',
        plateId: 'epidural-device',
        label: 'Curved Needle & Smooth Feel-Test Syringe',
        shortTag: 'Feel-Test Syringe',
        category: 'device',
        x: 64,
        y: 19,
        labelX: 74,
        labelY: 16,
        labelAlign: 'right',
        zoom: 1.85,
        description:
          'Ultra-smooth syringe that lets the anaesthetist detect the exact millimetre the needle enters the epidural space.',
        clinicalPearl:
          'Before starting medicine, the team always confirms no blood or clear spinal fluid draws back through the tube.',
      },
      {
        id: 'epi-catheter-hub',
        plateId: 'epidural-device',
        label: 'Safety-Yellow Germ Filter (0.2 µm)',
        shortTag: 'Yellow Germ Filter',
        category: 'safety',
        x: 39,
        y: 82,
        labelX: 26,
        labelY: 84,
        labelAlign: 'left',
        zoom: 1.95,
        description:
          'Flat yellow antimicrobial filter keeping bacteria out of the spinal line — colour-coded bright yellow across hospitals worldwide.',
        clinicalPearl:
          'YELLOW = EPIDURAL ONLY! Staff trace the yellow line from pump straight to the back every single shift so epidural medicine is never given into a vein.',
      },
      {
        id: 'epi-yellow-clamp',
        plateId: 'epidural-device',
        label: 'Special Non-IV Connector & Blood-Thinner Safety Check',
        shortTag: 'Yellow Non-IV Lock',
        category: 'safety',
        x: 60,
        y: 82,
        labelX: 74,
        labelY: 84,
        labelAlign: 'right',
        zoom: 1.95,
        description:
          'Dedicated ISO yellow NRFit fitting engineered so regular IV syringes cannot plug in by mistake.',
        clinicalPearl:
          'CRITICAL REMOVAL RULE: Staff MUST check blood-thinner timing (e.g., Clexane/heparin/blood-thinning tablets) BEFORE removing the back tube to prevent spinal bruising!',
      },
    ],
    operationSteps: [
      {
        id: 'epi-step-1',
        stepNumber: 1,
        title: 'Placed Safely Below Where the Spinal Cord Ends',
        summary:
          'In adults, the solid spinal cord finishes higher up at L1–L2. A lumbar epidural is placed lower down at L3–L5, passing through the firm golden back ligament.',
        physiology:
          'This lower space holds mobile floating nerve roots rather than solid spinal cord, giving an extra margin of safety during setup.',
        plateId: 'epidural-anatomy',
        focusX: 56,
        focusY: 48,
        zoom: 1.85,
        highlightLandmarkIds: ['epi-ligaments', 'epi-tuohy'],
        stateCallout: {
          title: 'Adult Spinal Cord Ends at L1–L2',
          detail: 'Lower-back placement (L3–L5) enters through the firm golden ligament safely below the cord.',
          tone: 'info',
        },
      },
      {
        id: 'epi-step-2',
        stepNumber: 2,
        title: 'Stopping Safely OUTSIDE the Spinal Fluid Sac',
        summary:
          'The instant the curved tip exits the golden ligament, syringe resistance drops suddenly — stopping safely outside the pearly white fluid sac.',
        physiology:
          'Leaving the fluid sac untouched keeps pain medicine bathing the outer nerve roots gently without causing a sudden high spinal block.',
        plateId: 'epidural-anatomy',
        focusX: 51,
        focusY: 52,
        zoom: 2.0,
        highlightLandmarkIds: ['epi-space', 'epi-dura'],
        stateCallout: {
          title: 'Epidural = Outside Sac · Spinal = Inside Fluid',
          detail: 'The pearly white fluid sac stays completely intact during a standard epidural.',
          tone: 'warning',
        },
      },
      {
        id: 'epi-step-3',
        stepNumber: 3,
        title: 'Soft Yellow Tube Stays In & Regular Leg Checks',
        summary:
          'The metal needle comes straight back out, leaving only the hair-thin yellow tube taped smoothly up the back while nurses check BP, cold feel, and leg movement.',
        physiology:
          'Small pain fibres numb first; checking leg lifting (Bromage score) makes sure the numbing stays comfortable and immediately flags any unusual nerve pressure.',
        plateId: 'epidural-anatomy',
        focusX: 52,
        focusY: 36,
        zoom: 1.85,
        highlightLandmarkIds: ['epi-catheter-spine', 'epi-space'],
        stateCallout: {
          title: 'Why Nurses Keep Testing Leg Strength!',
          detail: 'Sudden severe back pain + unexpected inability to lift legs = STOP drip & get urgent MRI (rule out spinal bruise/infection).',
          tone: 'danger',
        },
      },
      {
        id: 'epi-step-4',
        stepNumber: 4,
        title: 'Yellow-Only Safety Line & Blood-Thinner Check Before Removal',
        summary:
          'Bright yellow tubing prevents IV mix-ups, and staff always check exact blood-thinner timing before gently sliding the tube out when pain settles.',
        physiology:
          'Waiting the safe hold window after blood thinners (e.g., ≥12 hr after low-dose or ≥24 hr after full-dose LMWH — per hospital policy) prevents bleeding inside the tight spinal canal.',
        plateId: 'epidural-device',
        focusX: 50,
        focusY: 70,
        zoom: 1.45,
        highlightLandmarkIds: ['epi-catheter-hub', 'epi-yellow-clamp', 'epi-lor-syringe'],
        stateCallout: {
          title: 'Trace Yellow Line & Check Blood Thinners Pre-Removal',
          detail: 'Always confirm the tiny coloured tip marker comes out intact when removed.',
          tone: 'success',
        },
      },
    ],
    scenarios: [
      {
        id: 'epi-sc-lor',
        label: 'Golden Ligament Feel',
        plateId: 'epidural-anatomy',
        focusX: 56,
        focusY: 50,
        zoom: 2.0,
        highlightLandmarkIds: ['epi-ligaments', 'epi-tuohy'],
        callout: {
          title: 'Loss-of-Resistance Plane',
          detail: 'Curved tip exits the firm golden ligament and halts immediately inside the dark-red epidural cushion space.',
          tone: 'info',
        },
      },
      {
        id: 'epi-sc-dura',
        label: 'Outside vs. Inside Sac',
        plateId: 'epidural-anatomy',
        focusX: 50,
        focusY: 50,
        zoom: 2.05,
        highlightLandmarkIds: ['epi-space', 'epi-dura'],
        callout: {
          title: 'Spinal Fluid Sac Stays Intact',
          detail: 'Epidural medicine bathes nerves OUTSIDE the white sac; spinal blocks go inside the pale-blue fluid.',
          tone: 'warning',
        },
      },
      {
        id: 'epi-sc-yellow',
        label: 'Yellow Line & Blood Thinners',
        plateId: 'epidural-device',
        focusX: 50,
        focusY: 78,
        zoom: 1.75,
        highlightLandmarkIds: ['epi-catheter-hub', 'epi-yellow-clamp'],
        isHazard: true,
        callout: {
          title: 'YELLOW = EPIDURAL ONLY · Check Blood Thinners First!',
          detail: 'Never connect to an IV line, and always check LMWH/blood-thinner hold times before removal.',
          tone: 'danger',
        },
      },
    ],
    routineChecksTitle: 'Routine Bedside Checks',
    routineChecks: [
      {
        title: 'Leg Strength Check (Bromage Score)',
        detail: 'Regularly test straight-leg lift, knee bend, and ankle movement (every 1–4 hours). Unexpected dense leg heaviness is an urgent warning sign.',
      },
      {
        title: 'Cold / Ice Numbness Height',
        detail: 'Touch ice gently up both sides of the tummy/chest to confirm the numbed zone stays safely below upper chest level (T4).',
      },
      {
        title: 'Blood Pressure & Bladder Check',
        detail: 'Check BP/heart rate (numbing can mildly relax blood vessels) and monitor passing urine, as numbness can hide a full bladder.',
      },
      {
        title: 'Back Site, Tip Check & Blood Thinners',
        detail: 'Check the back dressing for redness or tenderness, ALWAYS verify blood-thinner hold times before removing the tube, and confirm the coloured tip comes out intact.',
      },
    ],
    goldenRules: [
      'YELLOW LINE = EPIDURAL ONLY! Always trace the yellow tubing from locked pump straight to the back — never mix with IV drips.',
      'Check blood-thinner timing BEFORE both placing AND removing an epidural tube (e.g., wait ≥12 hr after low-dose or ≥24 hr after full-dose LMWH — follow ANZCA/local rules).',
      'New severe back pain + suddenly heavy/weak legs + bladder/bowel trouble = URGENT MRI to rule out a spinal bruise (haematoma) or infection!',
      'Always check and record that the tiny coloured tip comes out intact on removal.',
      'Keep a working IV drip cannula in place while an epidural runs in case blood pressure dips.',
    ],
    redFlags: [
      {
        title: 'Spinal Canal Bruise or Infection (Epidural Haematoma / Abscess)',
        presentation: 'New severe back pain, worsening leg weakness that does NOT improve after pausing the drip, numbness, or bladder/bowel loss (plus fever/redness if infected).',
        immediateAction: 'STOP the epidural drip immediately and call anaesthetics/neurosurgery urgently for an emergency spine MRI. Do NOT pull the tube before checking blood-clotting status!',
      },
      {
        title: 'Too-High Numbing Spread (High / Total Spinal)',
        presentation: 'Numbness or tingling climbing rapidly into hands/arms, weak voice or trouble catching breath, very low BP, slow pulse, or sudden drowsiness.',
        immediateAction: 'STOP the drip immediately, call emergency response/anaesthetics, support breathing with 100% oxygen, and give IV fluids/blood-pressure support.',
      },
      {
        title: 'Medicine Entering a Blood Vessel (LAST)',
        presentation: 'Metallic taste, numb lips/tongue, ringing ears, confusion or sudden seizures, progressing to serious heart rhythm trouble.',
        immediateAction: 'STOP the drip immediately, call emergency code, give 100% oxygen, treat seizures, and give 20% IV Lipid Emulsion (Intralipid) per ANZCA emergency protocol!',
      },
    ],
    quiz: [
      {
        id: 'epi-q1',
        scenario: 'A post-surgery patient with a lumbar epidural develops sudden severe mid-back pain and can no longer lift either leg (whereas 2 hours ago they easily bent their knees). What is your FIRST action?',
        options: [
          'Give an extra epidural top-up for the back pain',
          'Reassure them heavy legs are normal and re-check in 4 hours',
          'STOP the epidural drip immediately and call anaesthetics/surgery urgently to rule out a spinal haematoma',
          'Pull out the epidural tube straight away before telling anyone',
        ],
        correctIndex: 2,
        rationale:
          'Sudden severe back pain plus worsening leg weakness is a red flag for pressure on the spinal cord. Stop the drip and get urgent MRI review — never pull the tube before checking blood-thinner status!',
        relatedLandmarkId: 'epi-space',
      },
      {
        id: 'epi-q2',
        scenario: 'What is the main anatomical difference between an Epidural and a Spinal block?',
        options: [
          'An epidural sits OUTSIDE the spinal fluid sac (dura mater); a spinal goes directly INTO the spinal fluid',
          'An epidural goes inside the spinal cord itself; a spinal goes into muscle',
          'An epidural only uses yellow water; a spinal uses antibiotics',
          'There is no anatomical difference',
        ],
        correctIndex: 0,
        rationale:
          'An epidural stays safely outside the tough spinal fluid sac so a soft tube can run continuously; a spinal punctures into spinal fluid for a fast single-shot block.',
        relatedLandmarkId: 'epi-dura',
      },
      {
        id: 'epi-q3',
        scenario: 'Before removing a lower-back epidural tube on day 3 after surgery, what crucial medication check MUST you perform?',
        options: [
          'When they last took paracetamol',
          'Exact timing of all blood thinners (LMWH/Clexane, heparin, DOAC tablets) plus blood-clotting results',
          'Whether they ate breakfast',
          'Whether they took a reflux tablet 1 hour earlier',
        ],
        correctIndex: 1,
        rationale:
          'Removing an epidural tube carries nearly the same risk of spinal canal bleeding as inserting it — safe blood-thinner hold windows must always be confirmed first.',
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
