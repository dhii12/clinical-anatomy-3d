import { ClinicalModule } from '../types';

export const NURSING_MODULES: ClinicalModule[] = [
  {
    id: 'icc',
    discipline: 'nursing',
    shortName: 'ICC (Chest Tube)',
    fullName: 'Intercostal Catheter & Underwater Seal Drain',
    subtitle: 'Pleural space decompression, negative-pressure mechanics & UWSD safety',
    anatomicalRegion: 'Thorax · 4th–5th Intercostal Space',
    whatIsIt:
      'An Intercostal Catheter (ICC), or chest tube, is a sterile flexible tube inserted through the lateral chest wall between two ribs into the pleural space. Connected to a one-way Underwater Seal Drain (UWSD), it evacuates abnormal air, blood, or pleural fluid so negative intrapleural pressure is restored and the collapsed lung can re-expand.',
    plates: [
      {
        id: 'icc-anatomy',
        label: 'Thoracic Cutaway & Safe Triangle Entry',
        shortLabel: '1. Anatomy',
        imageSrc: './media/nursing/icc-anatomy.jpg',
        alt: 'Photorealistic thoracic anatomical cutaway showing the rib cage, intercostal neurovascular bundles, Safe Triangle lateral entry over the lower rib, fenestrated chest tube in the right pleural space, partially collapsed lung, and bedside three-chamber underwater seal drain.',
        caption:
          'Thoracic cutaway demonstrating Safe Triangle entry directly over the lower rib margin to protect the intercostal neurovascular bundle (VAN), fenestrated intrapleural eyelets, and gravity tubing to the UWSD.',
      },
      {
        id: 'icc-uwsd',
        label: 'Three-Chamber UWSD Close-Up & Clamp Safety',
        shortLabel: '2. UWSD Chambers',
        imageSrc: './media/nursing/icc-uwsd.jpg',
        alt: 'Photorealistic clinical studio close-up of a transparent three-chamber underwater seal drain showing the graduated collection chamber, blue bubbling water-seal chamber, suction control chamber, and an unapplied forceps clamp resting beside the tubing.',
        caption:
          'Bedside three-chamber Underwater Seal Drain: graduated fluid collection chamber (left), 2 cmH2O one-way blue water-seal chamber with tidaling/bubbling (centre), and regulated suction chamber (right).',
      },
    ],
    quickSpecs: [
      { label: 'Insertion Zone', value: 'Safe Triangle (4th–5th ICS, mid-axillary)' },
      { label: 'Rib Entry Rule', value: 'Directly ABOVE the lower rib margin' },
      { label: 'Common Sizes', value: '12–16 Fr (air) · 24–32 Fr (blood/empyema)' },
      { label: 'Drain Position', value: 'Always upright & BELOW chest level' },
    ],
    indications: [
      'Pneumothorax (spontaneous, traumatic, tension post-decompression, or iatrogenic)',
      'Haemothorax or haemopneumothorax (blood in the pleural cavity)',
      'Large or symptomatic pleural effusion / malignant effusion',
      'Empyema or complicated parapneumonic effusion (infected pleural fluid)',
      'Post-cardiothoracic surgery pleural or mediastinal drainage',
    ],
    components: [
      {
        name: 'Fenestrated Pleural Tube & Sentinel Eyelet',
        role: 'Clear radiopaque-striped catheter with side drainage holes; the radiopaque line breaks at the most proximal ("sentinel") hole so a chest X-ray immediately detects subcutaneous dislodgement.',
      },
      {
        name: 'Graduated Collection Chamber',
        role: 'First UWSD chamber; collects pleural fluid or blood and enables strict hourly volume marking and colour tracking.',
      },
      {
        name: 'Water-Seal Chamber (2 cmH2O)',
        role: 'One-way mechanical valve: pleural air bubbles out on expiration/cough while the water column blocks room air from re-entering the thorax during inspiration.',
      },
      {
        name: 'Suction Control Chamber',
        role: 'Optional regulated negative pressure (typically -15 to -20 cmH2O) to accelerate evacuation when gravity alone is insufficient.',
      },
    ],
    landmarks: [
      {
        id: 'icc-nv-bundle',
        plateId: 'icc-anatomy',
        label: 'Intercostal Neurovascular Bundle (VAN)',
        shortTag: 'VAN',
        category: 'safety',
        x: 31,
        y: 30,
        zoom: 2.15,
        description:
          'The intercostal Vein, Artery, and Nerve (VAN) sit snugly inside the costal groove along the INFERIOR border of every rib.',
        clinicalPearl:
          'Always pass instruments directly OVER the superior edge of the lower rib ("over the rib, never under") to prevent severe intercostal arterial haemorrhage.',
      },
      {
        id: 'icc-safe-triangle',
        plateId: 'icc-anatomy',
        label: 'Safe Triangle Entry (4th–5th ICS)',
        shortTag: 'Entry',
        category: 'safety',
        x: 29,
        y: 54,
        zoom: 2.0,
        description:
          'Bounded anteriorly by pectoralis major, posteriorly by latissimus dorsi, inferiorly by the 5th intercostal space (nipple/inframammary line), and superiorly by the base of the axilla.',
        clinicalPearl:
          'Inserting below the 5th–6th intercostal space risks puncturing the elevated diaphragm, liver (right), or spleen (left).',
      },
      {
        id: 'icc-pleural-space',
        plateId: 'icc-anatomy',
        label: 'Pleural Space & Partially Collapsed Lung',
        shortTag: 'Pleura',
        category: 'anatomy',
        x: 43,
        y: 36,
        zoom: 1.95,
        description:
          'Normally a potential space between parietal and visceral pleura maintaining -3 to -8 cmH2O negative vacuum. Trapped air or fluid breaks that seal and lets the elastic lung recoil inward.',
        clinicalPearl:
          'Never drain more than 1–1.5 L of chronic pleural effusion rapidly at once — abrupt re-expansion can precipitate re-expansion pulmonary oedema.',
      },
      {
        id: 'icc-sentinel-eye',
        plateId: 'icc-anatomy',
        label: 'Fenestrated Eyelets & Radiopaque Sentinel Line',
        shortTag: 'Tip',
        category: 'device',
        x: 41,
        y: 47,
        zoom: 2.15,
        description:
          'Side drainage openings must ALL sit well inside the pleural cavity. The radiopaque stripe interrupts at the proximal sentinel hole for instant CXR verification.',
        clinicalPearl:
          'If the sentinel eyelet migrates into the chest wall, air leaks into subcutaneous tissues causing palpable "rice-krispies" surgical emphysema.',
      },
      {
        id: 'icc-uwsd',
        plateId: 'icc-anatomy',
        label: 'Bedside Underwater Seal Drain (Gravity Level)',
        shortTag: 'UWSD',
        category: 'device',
        x: 80,
        y: 77,
        zoom: 1.9,
        description:
          'Keep upright and below the patient’s chest at all times so collected pleural fluid never siphons back into the thorax.',
        clinicalPearl:
          'During bed moves or CT transfer, keep tubing free of dependent fluid loops and NEVER place the drain chamber on the patient’s bed or lap.',
      },
      {
        id: 'icc-uwsd-collection',
        plateId: 'icc-uwsd',
        label: 'Graduated Fluid Collection Chamber',
        shortTag: 'Output',
        category: 'device',
        x: 42,
        y: 68,
        zoom: 1.9,
        description:
          'Measures hourly blood or serous drainage volume and colour. Mark the level with time/date tape directly on the graduated scale.',
        clinicalPearl:
          'Escalate urgently for massive haemothorax: >1500 mL immediate bloody output or >200 mL/hr for 2–4 consecutive hours.',
      },
      {
        id: 'icc-uwsd-seal',
        plateId: 'icc-uwsd',
        label: 'Blue Water-Seal Chamber (Swing & Bubbling)',
        shortTag: 'Seal',
        category: 'safety',
        x: 53,
        y: 58,
        zoom: 2.05,
        description:
          'The 2 cm water column acts as a one-way flutter valve. Watch two bedside signs: tidaling ("swing") confirms tube patency with breathing; bubbling shows air actively exiting the pleural cavity.',
        clinicalPearl:
          'Sudden loss of swing means EITHER full lung re-expansion OR a kinked/clotted tube — always assess patient oxygenation and tubing first!',
      },
      {
        id: 'icc-uwsd-suction',
        plateId: 'icc-uwsd',
        label: 'Regulated Suction Control Dial & Chamber',
        shortTag: 'Suction',
        category: 'device',
        x: 63,
        y: 31,
        zoom: 2.0,
        description:
          'Applies controlled negative suction (commonly -15 to -20 cmH2O) only when prescribed by the medical/surgical team; otherwise runs on free underwater gravity drainage.',
        clinicalPearl:
          'On wet-suction systems, gentle steady bubbling is expected; vigorous roaring bubbling just evaporates water faster without increasing suction pressure.',
      },
      {
        id: 'icc-uwsd-clamp',
        plateId: 'icc-uwsd',
        label: 'Unapplied Bedside Clamps (Emergency Only)',
        shortTag: 'No Clamp',
        category: 'safety',
        x: 23,
        y: 86,
        zoom: 2.0,
        description:
          'Guarded chest clamps stay at the bedside UNAPPLIED — reserved solely for momentary use under senior direction (e.g., swapping a cracked UWSD bottle or briefly localising an external circuit leak).',
        clinicalPearl:
          'NEVER routinely clamp a bubbling chest drain — trapped pleural air rapidly creates a fatal tension pneumothorax!',
      },
    ],
    operationSteps: [
      {
        id: 'icc-step-1',
        stepNumber: 1,
        title: 'Safe Triangle Entry Directly Above the Lower Rib',
        summary:
          'Locate the 4th–5th intercostal space in the mid-axillary line and dissect directly over the superior edge of the lower rib.',
        physiology:
          'Entering above the lower rib steers well clear of the intercostal vein, artery, and nerve tucked under the upper rib margin. A blunt finger sweep confirms pleural entry and excludes adhesions.',
        plateId: 'icc-anatomy',
        focusX: 32,
        focusY: 46,
        zoom: 1.95,
        highlightLandmarkIds: ['icc-safe-triangle', 'icc-nv-bundle'],
        stateCallout: {
          title: 'Over the Rib, Never Under',
          detail: 'Intercostal VAN runs in the inferior costal groove — protect the artery by hugging the superior rib edge.',
          tone: 'info',
        },
      },
      {
        id: 'icc-step-2',
        stepNumber: 2,
        title: 'Intrapleural Air & Fluid Evacuation',
        summary:
          'All fenestrated tube eyelets sit inside the pleural cavity, evacuating air (pneumothorax) or fluid/blood (effusion/haemothorax) down to the UWSD.',
        physiology:
          'Positive expiratory and cough pressures push trapped pleural air or fluid through the drainage eyelets, progressively restoring negative intrapleural pressure so the lung re-inflates.',
        plateId: 'icc-anatomy',
        focusX: 40,
        focusY: 41,
        zoom: 1.9,
        highlightLandmarkIds: ['icc-pleural-space', 'icc-sentinel-eye'],
        stateCallout: {
          title: 'Confirm Sentinel Eyelet Inside Pleura',
          detail: 'Check CXR radiopaque break and palpate surrounding chest wall for subcutaneous emphysema.',
          tone: 'info',
        },
      },
      {
        id: 'icc-step-3',
        stepNumber: 3,
        title: 'Read the Three UWSD Chambers (Swing & Bubbling)',
        summary:
          'Track hourly output in Chamber 1, observe respiratory tidaling & air-leak bubbling in the 2 cm blue water seal (Chamber 2), and confirm prescribed suction (Chamber 3).',
        physiology:
          'During spontaneous inspiration, negative intrapleural pressure pulls the blue water column UP and lets it fall on expiration (reverses in positive-pressure ventilation). Intermittent bubbling confirms air leaving the pleural space.',
        plateId: 'icc-uwsd',
        focusX: 52,
        focusY: 56,
        zoom: 1.65,
        highlightLandmarkIds: ['icc-uwsd-collection', 'icc-uwsd-seal', 'icc-uwsd-suction'],
        stateCallout: {
          title: 'Swing = Patent · Bubbling = Air Leak',
          detail: 'Continuous vigorous bubbling warrants checking tubing connections from dressing to drain for a loose seal.',
          tone: 'success',
        },
      },
      {
        id: 'icc-step-4',
        stepNumber: 4,
        title: 'Clamp Hazard — Preventing Tension Pneumothorax',
        summary:
          'Clamping an active bubbling chest drain traps escaping pleural air inside the chest, rapidly triggering tension pneumothorax and obstructive shock.',
        physiology:
          'As intrapleural pressure surges above atmospheric pressure, the lung collapses completely and the mediastinum shifts contralaterally — kinking the venae cavae and crashing cardiac output.',
        plateId: 'icc-uwsd',
        focusX: 36,
        focusY: 70,
        zoom: 1.75,
        highlightLandmarkIds: ['icc-uwsd-clamp', 'icc-uwsd-seal'],
        stateCallout: {
          title: 'HAZARD: Never Routinely Clamp a Bubbling Drain!',
          detail: 'Keep unclamped and upright below chest level during ambulation and imaging transfers.',
          tone: 'danger',
        },
      },
    ],
    scenarios: [
      {
        id: 'icc-sc-triangle',
        label: 'Safe Triangle & VAN',
        plateId: 'icc-anatomy',
        focusX: 32,
        focusY: 46,
        zoom: 2.0,
        highlightLandmarkIds: ['icc-safe-triangle', 'icc-nv-bundle'],
        callout: {
          title: '4th–5th ICS Safe Triangle',
          detail: 'Enter directly ABOVE the lower rib margin to stay clear of the intercostal vein, artery, and nerve.',
          tone: 'info',
        },
      },
      {
        id: 'icc-sc-uwsd',
        label: 'UWSD Chambers',
        plateId: 'icc-uwsd',
        focusX: 52,
        focusY: 54,
        zoom: 1.5,
        highlightLandmarkIds: ['icc-uwsd-collection', 'icc-uwsd-seal', 'icc-uwsd-suction'],
        callout: {
          title: 'Three-Chamber Assessment',
          detail: '1) Mark hourly drainage volume · 2) Assess water-seal swing & bubbling · 3) Confirm gravity vs. prescribed suction.',
          tone: 'success',
        },
      },
      {
        id: 'icc-sc-clamp',
        label: 'Clamp Hazard Demo',
        plateId: 'icc-uwsd',
        focusX: 36,
        focusY: 72,
        zoom: 1.85,
        highlightLandmarkIds: ['icc-uwsd-clamp', 'icc-uwsd-seal'],
        isHazard: true,
        callout: {
          title: 'DANGER: Clamping Active Air Leak → Tension Pneumothorax!',
          detail: 'If patient suddenly desaturates with absent swing, immediately inspect for accidental clamps or dependent tubing kinks.',
          tone: 'danger',
        },
      },
    ],
    routineChecks: [
      {
        title: 'Respiratory Status & Analgesia',
        detail: 'Monitor SpO2, respiratory rate, work of breathing, bilateral breath sounds, and maintain effective analgesia so the patient can take deep breaths and cough.',
      },
      {
        title: 'Swing (Tidaling) & Bubbling Documentation',
        detail: 'Record hourly/shift presence of water-seal oscillation (patency) and bubbling (none, on cough, or continuous).',
      },
      {
        title: 'Hourly Drainage Volume & Character',
        detail: 'Mark fluid meniscus directly on the chamber scale. Escalate immediately if bright blood exceeds >200 mL/hr for 2+ hours (or >1500 mL immediately).',
      },
      {
        title: 'Insertion Site, External Length & Subcutaneous Emphysema',
        detail: 'Confirm intact occlusive dressing, documented cm mark at skin, kink-free tubing without dependent loops, and palpate surrounding skin for crepitus.',
      },
    ],
    goldenRules: [
      'Always keep the UWSD upright and BELOW chest level so fluid never siphons back into the pleural space.',
      'NEVER routinely clamp a chest drain — especially during patient transport or when active bubbling is present.',
      'Insert directly ABOVE the lower rib margin to avoid injuring the intercostal neurovascular bundle (VAN).',
      'Keep bedside emergency supplies ready: sterile occlusive dressing (3-sided tape if dislodged), sterile water, and unapplied guarded clamps.',
      'Limit initial pleural effusion drainage to 1–1.5 L (per local protocol) to avoid re-expansion pulmonary oedema.',
    ],
    redFlags: [
      {
        title: 'Suspected Tension Pneumothorax (Blocked / Clamped Drain)',
        presentation: 'Sudden severe dyspnoea, hypoxia, tachycardia, hypotension, absent ipsilateral breath sounds, loss of tidaling, and late tracheal deviation.',
        immediateAction: 'Immediately UNCLAMP and check tubing for kinks or clots. Call emergency medical response (MET/Code Blue) and apply high-flow oxygen.',
      },
      {
        title: 'Accidental Tube Dislodgement',
        presentation: 'Chest tube pulled out with open thoracic wound or sentinel eyelet visible outside skin.',
        immediateAction: 'Apply a sterile occlusive dressing taped on 3 sides (one-way flutter valve) on expiration, give O2, and summon senior medical team. Never re-advance a dislodged tube.',
      },
      {
        title: 'Massive Haemothorax Output',
        presentation: '>1500 mL immediate frank blood or >200 mL/hr over 2–4 consecutive hours with haemodynamic compromise.',
        immediateAction: 'Urgent surgical / cardiothoracic review, activate massive transfusion / resuscitation pathway, and monitor observations continuously.',
      },
    ],
    quiz: [
      {
        id: 'icc-q1',
        scenario: 'During insertion of an ICC in the 5th intercostal space, where should the clinician pass the instrument relative to the ribs?',
        options: [
          'Directly beneath the inferior edge of the 5th rib',
          'Directly over the superior edge of the 6th rib',
          'Through the exact centre of the intercostal muscle belly',
          'Posteriorly alongside the vertebral transverse process',
        ],
        correctIndex: 1,
        rationale:
          'The intercostal vein, artery, and nerve (VAN) run in the costal groove along the inferior border of each rib. Entering directly ABOVE the lower rib avoids arterial haemorrhage.',
        relatedLandmarkId: 'icc-nv-bundle',
      },
      {
        id: 'icc-q2',
        scenario: 'A patient with a pneumothorax has an ICC that has been intermittently bubbling. They need to go to CT scan. What should you do with the tubing for transport?',
        options: [
          'Double-clamp the chest tube close to the chest wall so air cannot enter',
          'Place the drain bottle on the patient’s abdomen so tubing does not snag',
          'Keep the tube unclamped and maintain the drain upright below chest level',
          'Disconnect the tube from the UWSD and cap it with a sterile bung',
        ],
        correctIndex: 2,
        rationale:
          'Never clamp a bubbling chest tube — trapped pleural air can rapidly cause a fatal tension pneumothorax. Keep the UWSD upright, below chest level, and unclamped during transport.',
        relatedLandmarkId: 'icc-uwsd-clamp',
      },
      {
        id: 'icc-q3',
        scenario: 'On your morning check, the water column in a chest drain that was swinging yesterday has completely stopped tidaling, and the patient looks mildly more tachypnoeic. What is your FIRST priority?',
        options: [
          'Assume the lung has re-expanded and prepare for tube removal',
          'Assess the patient (observations, SpO2, breath sounds) and inspect the tubing for kinks, dependent loops, or clots',
          'Milk and strip the tubing aggressively with rollers',
          'Turn wall suction up to maximum (-60 cmH2O)',
        ],
        correctIndex: 1,
        rationale:
          'Loss of tidaling means either full lung re-expansion OR tube obstruction/kinking. Because the patient is tachypnoeic, assess the patient immediately and check tubing patency first.',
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
    fullName: 'Tracheostomy Tube & Anterior Neck Airway',
    subtitle: 'Surgical upper-airway bypass, cuff pressure safety & emergency clearance',
    anatomicalRegion: 'Anterior Neck · Tracheal Rings 2–4',
    whatIsIt:
      'A tracheostomy is an artificial opening (stoma) created through the anterior neck directly into the trachea, usually between the 2nd and 4th cartilaginous tracheal rings. A curved tracheostomy tube maintains airway patency, supports mechanical ventilation, facilitates secretion suctioning, and bypasses upper airway obstruction.',
    plates: [
      {
        id: 'trach-anatomy',
        label: 'Sagittal Head & Neck Airway Cutaway',
        shortLabel: '1. Airway Anatomy',
        imageSrc: './media/nursing/trach-anatomy.jpg',
        alt: 'Photorealistic sagittal cutaway of the head and neck showing the larynx, vocal cords, anterior trachea with a curved cuffed tracheostomy tube entering below the cricoid cartilage, inflated low-pressure cuff, blue pilot balloon, and posterior oesophagus.',
        caption:
          'Sagittal upper-airway anatomy demonstrating tracheostomy entry below the larynx/cricoid cartilage, inflated low-pressure cuff sealing the tracheal lumen, external blue pilot balloon, and the directly posterior oesophagus.',
      },
      {
        id: 'trach-device',
        label: 'Tracheostomy Components & Bedside Emergency Kit',
        shortLabel: '2. Tube & Kit',
        imageSrc: './media/nursing/trach-device.jpg',
        alt: 'Photorealistic studio layout of a curved cuffed tracheostomy tube with removable inner cannula sliding out, flexible neck flange, inflated translucent cuff, blue pilot balloon, and bedside tray holding an obturator, spare inner cannula, and blue one-way speaking valve.',
        caption:
          'Bedside tracheostomy hardware: outer cannula & neck flange, removable inner cannula (quick mucus-plug clearance), translucent cuff & blue pilot balloon, plus obturator, spare inner cannula, and one-way speaking valve.',
      },
    ],
    quickSpecs: [
      { label: 'Anatomical Site', value: 'Anterior trachea (rings 2–4, below cricoid)' },
      { label: 'Target Cuff Pressure', value: '20–30 cmH2O (prevent mucosal ischaemia)' },
      { label: 'Rapid Unplug Part', value: 'Removable inner cannula (clean 4–8 hrly)' },
      { label: 'Humidification', value: 'Mandatory (nose/mouth warming bypassed)' },
    ],
    indications: [
      'Prolonged mechanical ventilation (reduces laryngeal injury, sedation requirements, and dead space)',
      'Upper airway obstruction (tumour, bilateral vocal cord palsy, severe angioedema, airway trauma)',
      'Airway protection and secretion clearance in severe neurological injury or bulbar palsy',
      'Facilitating ventilator weaning in ICU / high-dependency patients',
    ],
    components: [
      {
        name: 'Outer Cannula & Neck Flange',
        role: 'Primary curved airway maintaining stoma patency, secured via soft neck ties/velcro (1–2 finger fit).',
      },
      {
        name: 'Removable Inner Cannula',
        role: 'Locks inside the outer cannula hub so thick secretions or mucus plugs can be cleared rapidly at the bedside without disturbing the tracheal stoma.',
      },
      {
        name: 'Low-Pressure Cuff & Pilot Balloon',
        role: 'Seals the trachea during positive-pressure ventilation and reduces gross aspiration; cuff pressure must be measured with a manometer (20–30 cmH2O).',
      },
      {
        name: 'Obturator & Speaking Valve',
        role: 'Smooth rounded obturator guides tube insertion ONLY (remove immediately so patient can breathe!). One-way speaking valve redirects exhaled air through vocal cords — ONLY when cuff is completely deflated!',
      },
    ],
    landmarks: [
      {
        id: 'trach-larynx',
        plateId: 'trach-anatomy',
        label: 'Larynx, Vocal Cords & Cricoid Cartilage',
        shortTag: 'Larynx',
        category: 'anatomy',
        x: 48,
        y: 63,
        zoom: 2.1,
        description:
          'Sits superior to the tracheostomy stoma. While the cuff is inflated, exhaled air exits through the neck tube rather than vibrating the vocal cords, so the patient cannot vocalise.',
        clinicalPearl:
          'Tracheostomy sits BELOW the cricoid cartilage (rings 2–4); emergency cricothyroidotomy pierces the cricothyroid membrane above the cricoid.',
      },
      {
        id: 'trach-rings',
        plateId: 'trach-anatomy',
        label: 'Anterior Tracheal Stoma & Flange (Rings 2–4)',
        shortTag: 'Stoma',
        category: 'anatomy',
        x: 40,
        y: 76,
        zoom: 2.1,
        description:
          'C-shaped cartilaginous rings support the anterior trachea while the tube flange rests gently against the anterior neck skin.',
        clinicalPearl:
          'A fresh surgical tracheostomy tract takes 7–10 days to mature. Blindly forcing a dislodged tube into an immature stoma risks creating a fatal false passage!',
      },
      {
        id: 'trach-cuff',
        plateId: 'trach-anatomy',
        label: 'Inflated Low-Pressure Tracheal Cuff',
        shortTag: 'Cuff',
        category: 'safety',
        x: 51,
        y: 86,
        zoom: 2.2,
        description:
          'Maintained strictly at 20–30 cmH2O to seal positive-pressure ventilation without compressing mucosal capillaries.',
        clinicalPearl:
          'NEVER place a speaking valve or decannulation cap while the cuff is inflated — the patient cannot exhale and will rapidly asphyxiate!',
      },
      {
        id: 'trach-esophagus',
        plateId: 'trach-anatomy',
        label: 'Posterior Oesophagus & Trachealis Wall',
        shortTag: 'Oesoph.',
        category: 'safety',
        x: 55.5,
        y: 73,
        zoom: 2.2,
        description:
          'The soft muscular posterior tracheal wall sits directly against the anterior oesophagus.',
        clinicalPearl:
          'Chronic cuff over-inflation (>30 cmH2O) causes mucosal ischaemia, necrosis, tracheal stenosis, or tracheo-oesophageal fistula — verify with a manometer every shift.',
      },
      {
        id: 'trach-pilot',
        plateId: 'trach-anatomy',
        label: 'Blue Pilot Balloon & One-Way Valve',
        shortTag: 'Pilot',
        category: 'device',
        x: 37,
        y: 92,
        zoom: 2.1,
        description:
          'External spring-valve port connected to the internal cuff for manometer pressure measurement and syringe deflation.',
        clinicalPearl:
          'Finger-squeezing the pilot balloon is unreliable; always use a calibrated cuff manometer to confirm 20–30 cmH2O.',
      },
      {
        id: 'trach-inner',
        plateId: 'trach-device',
        label: 'Removable Inner Cannula',
        shortTag: 'Inner',
        category: 'device',
        x: 66,
        y: 24,
        zoom: 1.9,
        description:
          'Slides out smoothly along the tube arc for routine 4–8 hourly cleaning or instant bedside removal if dried secretions occlude the airway.',
        clinicalPearl:
          'In sudden respiratory distress, pulling the inner cannula is one of the fastest ways to clear a lethal mucus plug!',
      },
      {
        id: 'trach-obturator',
        plateId: 'trach-device',
        label: 'Rounded-Tip Obturator (Insertion Guide)',
        shortTag: 'Obturator',
        category: 'safety',
        x: 34,
        y: 75,
        zoom: 1.95,
        description:
          'Smooth rounded introducer kept taped/stored at the bedside for emergency tube reinsertion. Completely occludes the lumen while inside.',
        clinicalPearl:
          'Remove the obturator IMMEDIATELY once the outer cannula enters the trachea — leaving it in blocks all airflow!',
      },
      {
        id: 'trach-valve',
        plateId: 'trach-device',
        label: 'Blue One-Way Speaking Valve (Passy-Muir Style)',
        shortTag: 'Valve',
        category: 'safety',
        x: 75,
        y: 76,
        zoom: 1.95,
        description:
          'Opens on inspiration through the tracheostomy and closes on expiration, channelling exhaled air upward around the tube through the vocal cords for speech and improved cough.',
        clinicalPearl:
          'MANDATORY SAFETY CHECK: Completely deflate the cuff AND confirm upper-airway patency before attaching ANY speaking valve!',
      },
    ],
    operationSteps: [
      {
        id: 'trach-step-1',
        stepNumber: 1,
        title: 'Airway Entry Below Vocal Cords & Humidification',
        summary:
          'The curved cannula bypasses the nose, pharynx, and larynx via tracheal rings 2–4, reducing dead space but removing natural warming and humidification.',
        physiology:
          'Unconditioned dry air rapidly thickens tracheal mucus into solid crusts. Continuous heated humidification or an HME filter is mandatory to prevent catastrophic tube blockage.',
        plateId: 'trach-anatomy',
        focusX: 46,
        focusY: 75,
        zoom: 1.95,
        highlightLandmarkIds: ['trach-larynx', 'trach-rings'],
        stateCallout: {
          title: 'Tracheostomy vs. Laryngectomy Bedhead Check',
          detail: 'Confirm upper airway patency on the bedhead sign — laryngectomy patients are NECK-ONLY breathers!',
          tone: 'info',
        },
      },
      {
        id: 'trach-step-2',
        stepNumber: 2,
        title: 'Inflated Cuff Seal (20–30 cmH2O Manometer Target)',
        summary:
          'An inflated low-pressure cuff seals the trachea for mechanical ventilation while staying below mucosal capillary perfusion pressure (~30 cmH2O).',
        physiology:
          'Over-inflation compresses mucosal vessels against rigid cartilage rings and the posterior oesophagus, risking ischaemia, stenosis, or fistula. Under-inflation (<20 cmH2O) increases micro-aspiration.',
        plateId: 'trach-anatomy',
        focusX: 49,
        focusY: 84,
        zoom: 2.15,
        highlightLandmarkIds: ['trach-cuff', 'trach-esophagus', 'trach-pilot'],
        stateCallout: {
          title: 'Manometer Target: 20–30 cmH2O',
          detail: 'Measure with a cuff manometer every shift — never rely solely on squeezing the blue pilot balloon.',
          tone: 'warning',
        },
      },
      {
        id: 'trach-step-3',
        stepNumber: 3,
        title: 'Cuff Deflation & Speaking Valve Safety',
        summary:
          'Before fitting a one-way speaking valve or cap, completely deflate the cuff so exhaled air can flow freely upward past the outer cannula and vocal cords.',
        physiology:
          'The speaking valve diaphragm opens on inspiration and seals on expiration. If the cuff stays inflated, exhaled air is completely trapped — leading to rapid hyperinflation, hypoxia, and cardiac arrest.',
        plateId: 'trach-device',
        focusX: 66,
        focusY: 64,
        zoom: 1.7,
        highlightLandmarkIds: ['trach-valve'],
        stateCallout: {
          title: 'NEVER Cap or Fit Speaking Valve With Cuff Inflated!',
          detail: 'Always aspirate all cuff air via the pilot balloon and confirm audible leak / airflow through mouth first.',
          tone: 'danger',
        },
      },
      {
        id: 'trach-step-4',
        stepNumber: 4,
        title: 'Rapid Inner Cannula Swap for Airway Distress',
        summary:
          'In sudden hypoxia or inability to pass a suction catheter, unlock and slide out the inner cannula immediately while applying oxygen to both face and stoma.',
        physiology:
          'By Poiseuille’s law, halving lumen radius with dried mucus multiplies airway resistance 16-fold. Swapping the inner cannula instantly restores full airway calibre while keeping the outer cannula safe.',
        plateId: 'trach-device',
        focusX: 56,
        focusY: 36,
        zoom: 1.65,
        highlightLandmarkIds: ['trach-inner', 'trach-obturator'],
        stateCallout: {
          title: 'Emergency Airway Sequence',
          detail: 'Call for help → O2 to face + stoma → Remove inner cannula → Test suction → Deflate cuff if still blocked.',
          tone: 'success',
        },
      },
    ],
    scenarios: [
      {
        id: 'trach-sc-cuff',
        label: 'Inflated Cuff Seal',
        plateId: 'trach-anatomy',
        focusX: 49,
        focusY: 83,
        zoom: 2.15,
        highlightLandmarkIds: ['trach-cuff', 'trach-esophagus', 'trach-pilot'],
        callout: {
          title: 'Sealed Airway (20–30 cmH2O)',
          detail: 'All airflow passes through the neck tube. Watch posterior oesophageal wall compression if pressure exceeds 30 cmH2O.',
          tone: 'info',
        },
      },
      {
        id: 'trach-sc-speech',
        label: 'Speaking Valve Safety',
        plateId: 'trach-device',
        focusX: 70,
        focusY: 66,
        zoom: 1.85,
        highlightLandmarkIds: ['trach-valve'],
        isHazard: true,
        callout: {
          title: 'SAFETY RULE: Deflate Cuff 100% Before Speaking Valve!',
          detail: 'Exhaled air MUST escape upward around the tube through the vocal cords. An inflated cuff blocks exhalation completely.',
          tone: 'danger',
        },
      },
      {
        id: 'trach-sc-inner',
        label: 'Inner Cannula Swap',
        plateId: 'trach-device',
        focusX: 60,
        focusY: 28,
        zoom: 1.85,
        highlightLandmarkIds: ['trach-inner'],
        callout: {
          title: 'Fastest Bedside Mucus-Plug Fix',
          detail: 'Slide out the removable inner cannula along its curve to restore lumen diameter without losing stoma patency.',
          tone: 'success',
        },
      },
    ],
    routineChecks: [
      {
        title: 'Mandatory Bedside Emergency Box',
        detail: 'Verify every shift: spare tracheostomy tube (SAME size + ONE size smaller), obturator, tracheal dilators, 10 mL syringe, suction catheter, resuscitation bag, and clear bedhead sign (tracheostomy vs. laryngectomy).',
      },
      {
        title: 'Cuff Manometry & Continuous Humidification',
        detail: 'Check cuff pressure via manometer (20–30 cmH2O) and verify active heated humidification or HME filter to prevent dry mucus plugging.',
      },
      {
        title: 'Inner Cannula & Peristomal Skin Care',
        detail: 'Clean or swap inner cannula every 4–8 hours (or PRN); assess stoma skin for pressure necrosis and confirm ties allow 1–2 fingers comfortably.',
      },
      {
        title: 'Upper Airway Patency Status',
        detail: 'Confirm whether the patient has a patent upper airway (tracheostomy) or a permanent end-stoma (laryngectomy — oral/nasal oxygenation and intubation are impossible!).',
      },
    ],
    goldenRules: [
      'NEVER attach a speaking valve or cap to a tracheostomy tube while the cuff is inflated — fatal complete expiratory obstruction!',
      'Always check the bedside emergency kit (same-size tube, one-size-smaller tube, tracheal dilators, suction) at every handover.',
      'Know tracheostomy vs. laryngectomy BEFORE an airway crisis occurs.',
      'Acute distress algorithm: Call help → O2 to BOTH face & stoma → Remove inner cannula → Pass suction catheter → Deflate cuff if obstructed.',
      'Never force a dislodged tube blindly into an immature (<7 day) stoma — false passage into mediastinal planes can be lethal.',
    ],
    redFlags: [
      {
        title: 'Blocked / Mucus-Plugged Tracheostomy',
        presentation: 'Sudden hypoxia, stridor or silent chest, high ventilator peak pressures, inability to advance a suction catheter, agitation.',
        immediateAction: 'Call airway emergency team, apply high-flow O2 to stoma + face, REMOVE inner cannula immediately, attempt suction. If still blocked, deflate cuff to allow peri-tubal airflow and prepare for emergency tube removal.',
      },
      {
        title: 'Accidental Decannulation',
        presentation: 'Tube visibly displaced out of stoma, audible air leak, subcutaneous emphysema, desaturation.',
        immediateAction: 'Call emergency help and apply O2 to face + stoma. If stoma is mature (>7–10 days) and trained, reinsert spare/smaller tube with obturator (then pull obturator!); if fresh (<7 days), oxygenate via patent upper airway rather than forcing blindly.',
      },
      {
        title: 'Sentinel Bleed (Tracheo-Innominate Fistula)',
        presentation: 'Pulsatile bright red haemorrhage around/through the stoma (classically 1–3 weeks post-op) or visible tube pulsation.',
        immediateAction: 'Life-threatening surgical emergency! Immediately over-inflate the cuff temporarily to tamponade arterial bleeding against the anterior tracheal wall while summoning ENT / cardiothoracic surgery emergently.',
      },
    ],
    quiz: [
      {
        id: 'trach-q1',
        scenario: 'A nurse prepares to attach a one-way speaking valve (Passy-Muir style) to a patient’s cuffed tracheostomy tube. What MUST be done immediately beforehand?',
        options: [
          'Inflate the cuff to 35 cmH2O to prevent air leaks during speech',
          'Completely deflate the tracheostomy cuff and confirm airflow upward around the tube',
          'Remove the outer cannula and insert the obturator',
          'Turn off all humidification for 2 hours',
        ],
        correctIndex: 1,
        rationale:
          'A one-way speaking valve closes on expiration so exhaled air must escape upward around the tube and through the vocal cords. If the cuff stays inflated, the patient cannot exhale and rapidly asphyxiates.',
        relatedLandmarkId: 'trach-valve',
      },
      {
        id: 'trach-q2',
        scenario: 'Your tracheostomy patient suddenly becomes distressed, SpO2 drops to 82%, and a suction catheter will not advance past the hub. What is the fastest immediate bedside manoeuvre while calling for help?',
        options: [
          'Increase cuff inflation pressure to 40 cmH2O',
          'Remove the removable inner cannula to clear a likely mucus plug',
          'Instill 20 mL of sterile water into the trachea',
          'Tape over the stoma and ventilate only by mouth',
        ],
        correctIndex: 1,
        rationale:
          'Dried secretions and thick plugs accumulate inside the removable inner cannula. Sliding it out immediately restores airway diameter while the outer cannula maintains stoma patency.',
        relatedLandmarkId: 'trach-inner',
      },
      {
        id: 'trach-q3',
        scenario: 'Why is tracheostomy cuff pressure maintained strictly between 20 and 30 cmH2O?',
        options: [
          'Pressures above 30 cmH2O exceed tracheal mucosal capillary perfusion pressure, risking ischaemia, stenosis, or tracheo-oesophageal fistula',
          'Pressures below 20 cmH2O cause the outer cannula to soften',
          'High cuff pressure makes the patient speak too loudly',
          'It is only required during the first 24 hours after surgery',
        ],
        correctIndex: 0,
        rationale:
          'Over-inflation (>30 cmH2O) compresses tracheal capillaries against rigid cartilage rings and the posterior oesophagus, risking necrosis, stenosis, or fistula; under-inflation (<20 cmH2O) raises micro-aspiration risk.',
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
    fullName: 'Nasogastric Tube & Upper GI Tract',
    subtitle: 'Nasal-to-gastric access, pH ≤ 5.5 verification & feeding vs. sump drainage',
    anatomicalRegion: 'Nasopharynx · Oesophagus · Stomach',
    whatIsIt:
      'A Nasogastric (NG) tube is a flexible tube passed horizontally along the floor of one nostril into the nasopharynx, posteriorly past the epiglottis down the oesophagus (behind the trachea and heart), across the lower oesophageal sphincter, and into the stomach — providing either enteral nutrition/medications or gastric decompression.',
    plates: [
      {
        id: 'ng-anatomy',
        label: 'Sagittal Upper-GI Pathway & Airway Fork',
        shortLabel: '1. Pathway Anatomy',
        imageSrc: './media/nursing/ng-anatomy.jpg',
        alt: 'Photorealistic sagittal cutaway of the head, neck, thorax, and upper abdomen showing a nasogastric tube passing along the nasal floor, posteriorly behind the anterior trachea down the pink oesophagus, across the diaphragm into the stomach body filled with amber gastric fluid.',
        caption:
          'Full anatomical path: horizontal nasal floor entry → posterior pharynx behind the anterior white-ringed trachea → oesophagus behind the heart → sub-diaphragmatic gastric body.',
      },
      {
        id: 'ng-device',
        label: 'Fine-Bore Feeding vs. Salem Sump & pH Verification',
        shortLabel: '2. Tubes & pH Check',
        imageSrc: './media/nursing/ng-device.jpg',
        alt: 'Photorealistic flat-lay studio photo comparing a slender fine-bore feeding NG tube with weighted radiopaque tip and purple ENFit hub (top) against a wider dual-lumen Salem Sump tube with blue air-vent pigtail (middle), plus a purple enteral syringe and acidic pH test strip (bottom).',
        caption:
          'Clinical equipment comparison: fine-bore feeding tube with ENFit purple connector (top), dual-lumen Salem Sump decompression tube with blue air vent (middle), enteral syringe & CE-marked pH ≤ 5.5 test strip (bottom).',
      },
    ],
    quickSpecs: [
      { label: 'Length Estimate', value: 'NEX: Nose → Earlobe → Xiphisternum' },
      { label: '1st-Line Check', value: 'Gastric aspirate pH ≤ 5.5 (NEVER whoosh!)' },
      { label: 'Fine-Bore (Feed)', value: '8–12 Fr polyurethane + purple ENFit hub' },
      { label: 'Wide-Bore (Drain)', value: '14–18 Fr Salem Sump (blue air vent)' },
    ],
    indications: [
      'Enteral nutrition and medication delivery when oral swallow is unsafe (stroke, ICU, head & neck surgery)',
      'Gastric decompression in small bowel obstruction (SBO), paralytic ileus, or intractable vomiting',
      'Gastric emptying prior to emergency intubation or surgery in high aspiration risk',
      'Selected acute toxicology lavage / activated charcoal administration',
    ],
    components: [
      {
        name: 'Fine-Bore Feeding Tube (8–12 Fr)',
        role: 'Soft polyurethane tube often inserted with a removable guidewire (withdraw immediately after confirmation). Purple ISO 80369-3 ENFit connector prevents accidental IV misconnection.',
      },
      {
        name: 'Dual-Lumen Salem Sump (14–18 Fr)',
        role: 'Stiffer decompression tube with a main suction channel PLUS a blue atmospheric air-vent ("pigtail") so wall suction does not suck gastric mucosa into the eyelets.',
      },
      {
        name: 'Centimetre Depth Markings & Radiopaque Stripe',
        role: 'External nostril cm mark detects migration before every feed; full radiopaque line enables 4-point chest X-ray verification.',
      },
      {
        name: 'Acidic pH Indicator Strips (≤ 5.5)',
        role: 'Validated 1st-line bedside confirmation that aspirate originates from acidic gastric contents rather than alkaline bronchial secretions.',
      },
    ],
    landmarks: [
      {
        id: 'ng-nasal-floor',
        plateId: 'ng-anatomy',
        label: 'Nasal Floor & Inferior Meatus',
        shortTag: 'Naris',
        category: 'safety',
        x: 42.5,
        y: 27.5,
        zoom: 2.25,
        description:
          'Advance STRAIGHT BACK horizontally along the flat floor of the nose — never angle upward toward the cribriform plate at the skull base.',
        clinicalPearl:
          'Strictly contraindicated in suspected base-of-skull or severe midface fracture (risk of intracranial insertion!) — use an orogastric (OG) tube instead.',
      },
      {
        id: 'ng-epiglottis',
        plateId: 'ng-anatomy',
        label: 'Pharynx & Epiglottis Crossroads',
        shortTag: 'Fork',
        category: 'safety',
        x: 48.5,
        y: 35,
        zoom: 2.2,
        description:
          'Chin-tuck flexion and sips of water close the epiglottis over the larynx, steering the tip posteriorly into the oesophagus rather than the anterior airway.',
        clinicalPearl:
          'Coughing, choking, hoarse voice, or SpO2 drop indicates likely airway entry — STOP and withdraw immediately.',
      },
      {
        id: 'ng-trachea-fork',
        plateId: 'ng-anatomy',
        label: 'Anterior Trachea & Carina (Danger Zone)',
        shortTag: 'Airway',
        category: 'safety',
        x: 49.5,
        y: 53,
        zoom: 2.1,
        description:
          'Lies immediately anterior to the oesophagus. In sedated or obtunded patients, an NG tube can silently enter the right main bronchus with zero coughing!',
        clinicalPearl:
          'On CXR 4-point safety review, confirm the tube stays midline and BISECTS the carina without branching laterally into either bronchus.',
      },
      {
        id: 'ng-esophagus',
        plateId: 'ng-anatomy',
        label: 'Posterior Oesophagus & Diaphragm / LES',
        shortTag: 'Oesoph.',
        category: 'anatomy',
        x: 52,
        y: 66,
        zoom: 2.05,
        description:
          'Muscular food conduit descending directly behind the trachea and heart, piercing the diaphragm at T10 through the Lower Oesophageal Sphincter (LES).',
        clinicalPearl:
          'A tube tip sitting above the LES inside the lower oesophagus causes severe reflux and aspiration pneumonia — always verify external cm mark!',
      },
      {
        id: 'ng-stomach',
        plateId: 'ng-anatomy',
        label: 'Stomach Body & Radiopaque Weighted Tip',
        shortTag: 'Stomach',
        category: 'device',
        x: 50,
        y: 92.5,
        zoom: 2.1,
        description:
          'Sub-diaphragmatic target cavity holding acidic gastric secretions (pH 1–5.5). Confirm tip rests cleanly in the left upper quadrant below the diaphragm on CXR if required.',
        clinicalPearl:
          'Remember: proton pump inhibitors (PPIs) can raise gastric pH > 5.5 — never "test flush" an unconfirmed tube; escalate for formal CXR verification!',
      },
      {
        id: 'ng-fine-bore',
        plateId: 'ng-device',
        label: 'Fine-Bore Feeding Tube & Purple ENFit Hub',
        shortTag: 'Feed Tube',
        category: 'device',
        x: 49,
        y: 25,
        zoom: 1.8,
        description:
          'Soft 8–12 Fr polyurethane tube designed for multi-week enteral feeding and liquid medications; dedicated purple ENFit port prevents lethal enteral-to-IV mix-ups.',
        clinicalPearl:
          'Flush with 15–30 mL water before and after every medication (individually) so fine-bore lumens do not clog.',
      },
      {
        id: 'ng-sump-vent',
        plateId: 'ng-device',
        label: 'Salem Sump Blue Atmospheric Air-Vent ("Pigtail")',
        shortTag: 'Air Vent',
        category: 'safety',
        x: 83,
        y: 50,
        zoom: 1.95,
        description:
          'Secondary open lumen admitting room air to equalise low wall suction so stomach mucosa is not drawn into and ulcerated by the drainage ports.',
        clinicalPearl:
          'Keep the blue pigtail UNCLAMPED and pinned above stomach level — NEVER flush feeds or drugs down the blue air vent!',
      },
      {
        id: 'ng-ph-strip',
        plateId: 'ng-device',
        label: 'Acidic pH Indicator Strip (Target pH ≤ 5.5)',
        shortTag: 'pH ≤ 5.5',
        category: 'safety',
        x: 68,
        y: 81,
        zoom: 1.95,
        description:
          '1st-line validated confirmation before initial use AND prior to every bolus feed or medication dose.',
        clinicalPearl:
          'NEVER use the outdated air-injection "whoosh test" — air injected into a bronchus sounds identical over the epigastrium and has caused fatal lung feeding!',
      },
    ],
    operationSteps: [
      {
        id: 'ng-step-1',
        stepNumber: 1,
        title: 'Measure NEX & Pass Horizontally Along the Nasal Floor',
        summary:
          'Estimate insertion depth (Nose → Earlobe → Xiphisternum) and advance straight back along the flat nasal floor after ruling out skull-base trauma.',
        physiology:
          'Following the inferior meatus avoids turbinate trauma and steers well clear of the superior cribriform plate. In suspected midface or base-of-skull fracture, use the oral (OG) route exclusively.',
        plateId: 'ng-anatomy',
        focusX: 44,
        focusY: 28,
        zoom: 2.15,
        highlightLandmarkIds: ['ng-nasal-floor'],
        stateCallout: {
          title: 'Screen for Skull-Base Trauma First',
          detail: 'Raccoon eyes, Battle’s sign, or CSF rhinorrhoea = ABSOLUTE contraindication to nasal insertion!',
          tone: 'warning',
        },
      },
      {
        id: 'ng-step-2',
        stepNumber: 2,
        title: 'Clear the Anterior Trachea Into Posterior Oesophagus',
        summary:
          'Chin-to-chest flexion and swallowing guide the tip posteriorly behind the white-ringed trachea and heart down the oesophagus.',
        physiology:
          'Silent bronchial misplacement occurs frequently in sedated, delirious, or stroke patients with impaired cough reflexes — which is why clinical observation alone NEVER confirms safe placement.',
        plateId: 'ng-anatomy',
        focusX: 50,
        focusY: 54,
        zoom: 1.95,
        highlightLandmarkIds: ['ng-epiglottis', 'ng-trachea-fork', 'ng-esophagus'],
        stateCallout: {
          title: 'Anterior = Trachea · Posterior = Oesophagus',
          detail: 'Zero coughing does NOT guarantee oesophageal placement — formal confirmation is mandatory.',
          tone: 'info',
        },
      },
      {
        id: 'ng-step-3',
        stepNumber: 3,
        title: 'Confirm Sub-Diaphragmatic Gastric Tip (pH ≤ 5.5 or 4-Point CXR)',
        summary:
          'Aspirate gastric fluid with a purple enteral syringe and verify pH ≤ 5.5 on CE-marked strips; if unobtainable or pH > 5.5, obtain a 4-point CXR review.',
        physiology:
          '4-Point CXR Check: (1) Tube follows midline down thorax, (2) Bisects the carina, (3) Crosses diaphragm centrally, (4) Tip rests cleanly below diaphragm in the left upper quadrant.',
        plateId: 'ng-anatomy',
        focusX: 50,
        focusY: 88,
        zoom: 2.0,
        highlightLandmarkIds: ['ng-stomach'],
        stateCallout: {
          title: 'No pH ≤ 5.5 or CXR = DO NOT FEED OR FLUSH!',
          detail: 'Air "whoosh" auscultation and bubbling-in-water tests are banned safety Never Events.',
          tone: 'danger',
        },
      },
      {
        id: 'ng-step-4',
        stepNumber: 4,
        title: 'Match Tube Design: Fine-Bore ENFit vs. Salem Sump',
        summary:
          'Select soft 8–12 Fr polyurethane ENFit tubes for nutrition/medications, and dual-lumen 14–18 Fr Salem Sump tubes (open blue air vent!) for gastric suction.',
        physiology:
          'Atmospheric airflow entering the blue Salem Sump pigtail continuously breaks vacuum pressure at the stomach wall, preventing mucosal ischaemia, ulceration, and lumen clogging.',
        plateId: 'ng-device',
        focusX: 60,
        focusY: 54,
        zoom: 1.45,
        highlightLandmarkIds: ['ng-fine-bore', 'ng-sump-vent', 'ng-ph-strip'],
        stateCallout: {
          title: 'Keep Salem Sump Blue Vent Open & Elevated',
          detail: 'Never plug or clamp the blue pigtail while low continuous wall suction is running.',
          tone: 'success',
        },
      },
    ],
    scenarios: [
      {
        id: 'ng-sc-fork',
        label: 'Airway vs. Oesophagus',
        plateId: 'ng-anatomy',
        focusX: 49,
        focusY: 46,
        zoom: 2.05,
        highlightLandmarkIds: ['ng-epiglottis', 'ng-trachea-fork', 'ng-esophagus'],
        callout: {
          title: 'High-Risk Bronchial Fork',
          detail: 'Tube must travel POSTERIOR to the white-ringed trachea. Never rely on absence of coughing alone.',
          tone: 'warning',
        },
      },
      {
        id: 'ng-sc-ph',
        label: 'pH ≤ 5.5 Verification',
        plateId: 'ng-device',
        focusX: 54,
        focusY: 79,
        zoom: 1.85,
        highlightLandmarkIds: ['ng-ph-strip'],
        callout: {
          title: '1st-Line Bedside Safety Check',
          detail: 'Aspirate with purple enteral syringe → confirm pH ≤ 5.5 before EVERY feed or drug. Never use the air "whoosh" test!',
          tone: 'success',
        },
      },
      {
        id: 'ng-sc-sump',
        label: 'Salem Sump Blue Vent',
        plateId: 'ng-device',
        focusX: 68,
        focusY: 52,
        zoom: 1.85,
        highlightLandmarkIds: ['ng-sump-vent', 'ng-fine-bore'],
        isHazard: true,
        callout: {
          title: 'Never Clamp or Feed Down the Blue Pigtail',
          detail: 'The blue vent equalises suction against stomach mucosa; clamping it causes gastric wall trauma & occlusion.',
          tone: 'danger',
        },
      },
    ],
    routineChecks: [
      {
        title: 'Pre-Use Position Check (Length + pH ≤ 5.5)',
        detail: 'Verify external nostril cm marking AND test gastric aspirate pH ≤ 5.5 before every bolus feed, medication dose, or at least once per shift during continuous enteral feeding.',
      },
      {
        title: 'Head-of-Bed Elevation (30°–45°)',
        detail: 'Maintain semi-recumbent positioning throughout feeds and for 30–60 minutes afterwards to reduce gastro-oesophageal reflux and aspiration pneumonia.',
      },
      {
        title: 'Nasal Alar Pressure-Injury Inspection',
        detail: 'Inspect the nostril rim daily and tape smoothly without pulling laterally/upward against alar cartilage.',
      },
      {
        title: 'Flushes & Medication Formulation Check',
        detail: 'Flush with 15–30 mL water before/after medications (one drug at a time) and verify with pharmacy before crushing modified-release or enteric-coated tablets.',
      },
    ],
    goldenRules: [
      'NEVER use the "whoosh test" (air insufflation + epigastric auscultation) — bronchial placement sounds identical and causes lethal lung feeding!',
      '1st-line check is gastric aspirate pH ≤ 5.5; if unable to aspirate or pH > 5.5 (e.g., PPI therapy), obtain a documented 4-point chest X-ray review.',
      'NEVER insert a nasogastric tube in suspected base-of-skull or severe midface trauma — intracranial placement is catastrophic.',
      'Document and verify nostril cm length every shift — an 8 cm outward shift can pull the tip back into the oesophagus.',
      'Use dedicated purple ENFit enteral syringes/connectors and never flush or clamp a Salem Sump blue air vent.',
    ],
    redFlags: [
      {
        title: 'Pulmonary / Bronchial Misplacement',
        presentation: 'Coughing, desaturation, dyspnoea during insertion OR CXR demonstrating tube deviating off midline into a main bronchus.',
        immediateAction: 'DO NOT instill feed, medicine, or even a water flush! Withdraw the tube immediately, give oxygen, monitor respiratory status, and escalate to medical team.',
      },
      {
        title: 'Tube Migration or Aspirate pH > 5.5',
        presentation: 'External cm mark shifted >2 cm, retching/vomiting episode, or aspirate pH reads ≥ 6.0.',
        immediateAction: 'HOLD all feeds and medications immediately. Never "test flush". Re-check aspirate after 30–60 minutes or arrange chest X-ray confirmation per local policy.',
      },
      {
        title: 'Severe Epistaxis or Basal Skull-Fracture Signs',
        presentation: 'Heavy nasal bleed, raccoon eyes, Battle’s sign, CSF rhinorrhoea, or solid bony resistance on insertion.',
        immediateAction: 'Abort insertion immediately — never force against resistance. Apply gentle external nasal pressure if bleeding and escalate for medical/ENT review.',
      },
    ],
    quiz: [
      {
        id: 'ng-q1',
        scenario: 'You have just inserted a fine-bore NG tube for enteral feeding. Which method is the recommended FIRST-LINE bedside confirmation of gastric placement?',
        options: [
          'Inject 30 mL of air rapidly and auscultate for a bubbling "whoosh" over the epigastrium',
          'Submerge the proximal hub in a cup of water and watch for air bubbles',
          'Aspirate gastric fluid and test with CE-marked pH strips targeting pH ≤ 5.5',
          'Flush 50 mL of water and see whether the patient coughs',
        ],
        correctIndex: 2,
        rationale:
          'Gastric aspirate pH ≤ 5.5 is the safest validated 1st-line bedside confirmation (with 4-point CXR as 2nd-line if no aspirate or pH > 5.5). Auscultation and water-bubbling tests are dangerously unreliable.',
        relatedLandmarkId: 'ng-ph-strip',
      },
      {
        id: 'ng-q2',
        scenario: 'A trauma patient arrives with periorbital bruising ("raccoon eyes"), haemotympanum, and midfacial fractures requiring gastric decompression. What is the safest route?',
        options: [
          'Insert a lubricated nasogastric tube gently into the wider nostril',
          'Avoid the nasal route completely and insert an Orogastric (OG) tube via the mouth',
          'Angle the NG tube sharply upward to clear the septum',
          'Use a rigid metal stylet to guide the NG tube through the nose',
        ],
        correctIndex: 1,
        rationale:
          'Clinical signs of basal skull fracture strictly contraindicate nasal tube insertion due to the risk of piercing a fractured cribriform plate into the brain. An orogastric (OG) tube avoids the skull base.',
        relatedLandmarkId: 'ng-nasal-floor',
      },
      {
        id: 'ng-q3',
        scenario: 'A patient with small bowel obstruction has a dual-lumen Salem Sump NG tube on low continuous wall suction. What is the purpose of the blue secondary pigtail port?',
        options: [
          'It is used to infuse IV fluids simultaneously',
          'It acts as an atmospheric air vent so suction does not pull stomach mucosa into the drainage holes',
          'It inflates a gastric anchoring balloon',
          'It should be firmly clamped whenever wall suction is turned on',
        ],
        correctIndex: 1,
        rationale:
          'The blue pigtail is an atmospheric air vent that continuously relieves excessive vacuum against the stomach wall, preventing mucosal ulceration and tube occlusion.',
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
    fullName: 'Pigtail Locking-Loop Drainage Catheter',
    subtitle: 'Small-bore Seldinger cavity drainage & locking-string removal safety',
    anatomicalRegion: 'Pleural, Peritoneal, Abscess or Renal Cavity',
    whatIsIt:
      'A pigtail catheter is a small-bore (8–14 Fr), flexible percutaneous drain placed via ultrasound or CT Seldinger technique whose distal tip curls into a tight 360° "pigtail" loop inside a fluid cavity (pleural effusion, intra-abdominal abscess, ascites, or nephrostomy). An internal suture string locks the coil closed so it cannot accidentally slip out.',
    plates: [
      {
        id: 'pigtail-anatomy',
        label: 'Cavity Cutaway, Coiled Loop & 3-Way Tap',
        shortLabel: '1. In-Situ Drain',
        imageSrc: './media/nursing/pigtail-anatomy.jpg',
        alt: 'Photorealistic medical cutaway showing an amber pleural/abscess fluid cavity containing a coiled pigtail catheter with inner-curve side eyelets, clear skin dressing and securing stitch, open blue 3-way stopcock tap, and closed gravity collection bag.',
        caption:
          'In-situ pigtail catheter: curled atraumatic distal loop resting inside an amber fluid collection with inner-curve drainage holes, skin fixation, open 3-way stopcock, and closed drainage bag.',
      },
      {
        id: 'pigtail-mechanism',
        label: 'Locking Mechanism: Locked Coil vs. Unlocked Removal',
        shortLabel: '2. Lock vs. Unlock',
        imageSrc: './media/nursing/pigtail-mechanism.jpg',
        alt: 'Photorealistic clinical side-by-side comparison showing a locked tight pigtail loop with taut internal white suture and locked hub collar on the left, versus an unlocked hub with slack suture and fully straightened atraumatic tip ready for safe withdrawal on the right, with a 3-way stopcock below.',
        caption:
          'Removal safety mechanism: LOCKED loop with taut internal locking suture anchoring the drain in-situ (left) versus UNLOCKED hub collar releasing suture tension so the tip uncurls straight for safe withdrawal (right).',
      },
    ],
    quickSpecs: [
      { label: 'Typical Diameter', value: '8–14 Fr (small-bore, less painful)' },
      { label: 'Insertion Method', value: 'Ultrasound / CT Seldinger (wire-guided)' },
      { label: 'Retention System', value: 'Internal locking suture string + 360° coil' },
      { label: 'Removal Rule', value: 'MUST unlock / cut string BEFORE pulling!' },
    ],
    indications: [
      'Uncomplicated pleural effusions or small/moderate non-traumatic pneumothorax (connected to UWSD/Heimlich)',
      'Ultrasound- or CT-guided drainage of intra-abdominal, hepatic, or pelvic abscesses',
      'Percutaneous nephrostomy (relieving an obstructed renal collecting system)',
      'Pericardiocentesis (pericardial effusion) or refractory malignant ascites',
    ],
    components: [
      {
        name: 'Curled Distal Pigtail Loop',
        role: 'Forms a soft 360° coil inside the fluid cavity to cushion adjacent viscera (lung, bowel, kidney) while resisting accidental pull-out.',
      },
      {
        name: 'Inner-Curve Drainage Eyelets',
        role: 'Side openings sit along the INSIDE rim of the coil so collapsing abscess or lung walls cannot flatten onto and block the ports.',
      },
      {
        name: 'Internal Locking Suture & Hub Collar',
        role: 'Fine internal thread running from tip to hub lock. Releasing the latch (or cutting the shaft) slackens the string so the tip straightens completely before removal.',
      },
      {
        name: '3-Way Stopcock & Collection System',
        role: 'Controls drainage vs. sterile saline flushing. Remember: the arm labelled OFF points to the CLOSED channel!',
      },
    ],
    landmarks: [
      {
        id: 'pig-cavity',
        plateId: 'pigtail-anatomy',
        label: 'Target Fluid Cavity (Effusion / Abscess)',
        shortTag: 'Cavity',
        category: 'anatomy',
        x: 35,
        y: 50,
        zoom: 1.95,
        description:
          'Localised fluid pocket accessed under real-time ultrasound or CT guidance via small-bore Seldinger dilatation.',
        clinicalPearl:
          'Small-bore pigtails excel for thin serous fluid or air, but viscous pus or blood clots clog narrow lumens easily — monitor output trends closely.',
      },
      {
        id: 'pig-loop',
        plateId: 'pigtail-anatomy',
        label: 'Coiled Pigtail Loop & Inner-Curve Eyelets',
        shortTag: 'Coil',
        category: 'device',
        x: 38,
        y: 60,
        zoom: 2.1,
        description:
          'Atraumatic 360° coil with multiple fenestrations tucked along the inner curve so shrinking cavity walls stay clear of the openings.',
        clinicalPearl:
          'Pleural pigtails MUST connect to a one-way Underwater Seal Drain or Heimlich valve — NEVER an open gravity bag!',
      },
      {
        id: 'pig-skin-entry',
        plateId: 'pigtail-anatomy',
        label: 'Skin Entry, Stitch & Clear Stabilisation Dressing',
        shortTag: 'Skin Site',
        category: 'anatomy',
        x: 66,
        y: 38,
        zoom: 2.0,
        description:
          'Tiny percutaneous exit tract that causes far less pain than surgical drains, though the soft shaft kinks easily right at skin level.',
        clinicalPearl:
          'Fluid soaking around the skin dressing ("pericatheter leak") is the classic bedside clue that the internal lumen is kinked or blocked!',
      },
      {
        id: 'pig-stopcock',
        plateId: 'pigtail-anatomy',
        label: '3-Way Stopcock Tap Orientation',
        shortTag: '3-Way',
        category: 'safety',
        x: 75,
        y: 32,
        zoom: 2.1,
        description:
          'The lever labelled OFF closes that specific port. During continuous drainage, OFF points to the capped side flushing port so flow runs straight from patient to bag.',
        clinicalPearl:
          'Double-check tap direction after every flush! Leaving OFF aimed toward the patient silently halts all drainage.',
      },
      {
        id: 'pig-locked',
        plateId: 'pigtail-mechanism',
        label: 'Locked Coil & Taut Internal Suture (In-Situ)',
        shortTag: 'Locked',
        category: 'safety',
        x: 17,
        y: 54,
        zoom: 2.05,
        description:
          'While locked, the taut internal white suture holds the distal loop tightly cinched so routine movement cannot pull the drain out.',
        clinicalPearl:
          'Pulling a locked loop acts like an internal grappling hook — tearing lung, kidney, bowel, or skin tract!',
      },
      {
        id: 'pig-string',
        plateId: 'pigtail-mechanism',
        label: 'Locked Hub Collar (Retention Lock)',
        shortTag: 'Hub Lock',
        category: 'device',
        x: 39,
        y: 38,
        zoom: 2.05,
        description:
          'Mechanical clip, twist-ring, or fold-over latch securing the internal suture string at the catheter hub.',
        clinicalPearl:
          'Know your hospital brand’s unlock mechanism before removal — if in doubt, cutting the catheter shaft below the hub cleanly severs the internal string (confirm local protocol first).',
      },
      {
        id: 'pig-unlocked',
        plateId: 'pigtail-mechanism',
        label: 'Unlocked Hub Latches & Slack Suture',
        shortTag: 'Unlocked',
        category: 'safety',
        x: 79,
        y: 46,
        zoom: 2.0,
        description:
          'Opening the hub lock immediately drops tension on the internal suture string, freeing the distal memory loop.',
        clinicalPearl:
          'If you feel ANY tug resistance during removal, STOP immediately and re-verify the internal suture is completely released!',
      },
      {
        id: 'pig-straight-tip',
        plateId: 'pigtail-mechanism',
        label: 'Straightened Atraumatic Tip (Safe Removal)',
        shortTag: 'Straight',
        category: 'device',
        x: 64,
        y: 61,
        zoom: 2.0,
        description:
          'Once unlocked, the catheter tip uncurls cleanly into a smooth narrow line that glides effortlessly out of the skin tract.',
        clinicalPearl:
          'When removing a pleural pigtail, withdraw during expiration/Valsalva and immediately seal with an airtight occlusive dressing, just like an ICC.',
      },
    ],
    operationSteps: [
      {
        id: 'pig-step-1',
        stepNumber: 1,
        title: 'Seldinger Placement & In-Situ Coiling',
        summary:
          'Guided over a wire under ultrasound/CT while held straight by an inner stiffener, the tip curls into a protective 360° loop once the wire is withdrawn.',
        physiology:
          'Inner-curve fenestrations allow fluid to drain cleanly even as the cavity shrinks around the catheter, while the smooth rounded coil cushions surrounding organs.',
        plateId: 'pigtail-anatomy',
        focusX: 40,
        focusY: 54,
        zoom: 1.9,
        highlightLandmarkIds: ['pig-cavity', 'pig-loop'],
        stateCallout: {
          title: 'Atraumatic 360° Retention Coil',
          detail: 'Small-bore 8–14 Fr lumen dramatically reduces patient discomfort compared with surgical drains.',
          tone: 'info',
        },
      },
      {
        id: 'pig-step-2',
        stepNumber: 2,
        title: '3-Way Tap Patency & Scheduled Saline Flushes',
        summary:
          'Verify the 3-way stopcock OFF arm points toward the capped flush port so gravity drainage runs unobstructed; watch for pericatheter leaking.',
        physiology:
          'Because narrow lumens have higher hydraulic resistance (Poiseuille’s law), ordered aseptic normal-saline flushes (e.g., 5–10 mL for abscess/nephrostomy drains) prevent fibrin occlusion. NEVER inject air into pleural drains!',
        plateId: 'pigtail-anatomy',
        focusX: 72,
        focusY: 36,
        zoom: 1.95,
        highlightLandmarkIds: ['pig-skin-entry', 'pig-stopcock'],
        stateCallout: {
          title: 'OFF Arm Points to the CLOSED Port',
          detail: 'Pericatheter soaking onto the dressing + zero bag output = suspected kinked or blocked lumen!',
          tone: 'warning',
        },
      },
      {
        id: 'pig-step-3',
        stepNumber: 3,
        title: 'Inspect the Internal Locking String Before Removal',
        summary:
          'Recognise how the taut internal suture holds the distal loop tightly cinched while the hub collar is locked.',
        physiology:
          'Without unlocking or severing the suture, the rigid circular coil resists passage through the narrow percutaneous tract — causing intense pain, bleeding, or visceral laceration.',
        plateId: 'pigtail-mechanism',
        focusX: 28,
        focusY: 48,
        zoom: 1.85,
        highlightLandmarkIds: ['pig-locked', 'pig-string'],
        stateCallout: {
          title: 'NEVER Pull a Locked Pigtail Catheter!',
          detail: 'Taut white locking string holds the coil rigid — always unlock first.',
          tone: 'danger',
        },
      },
      {
        id: 'pig-step-4',
        stepNumber: 4,
        title: 'Unlock Hub → Slacken Suture → Straighten Tip',
        summary:
          'Release the hub latch (or cut the shaft cleanly below the hub per protocol) so the suture relaxes and the tip straightens smoothly before gentle withdrawal.',
        physiology:
          'Once tension is zero, the thermoplastic catheter uncurls straight with minimal tract friction. Always inspect the removed tip to confirm intact removal and zero retained fragments.',
        plateId: 'pigtail-mechanism',
        focusX: 72,
        focusY: 54,
        zoom: 1.85,
        highlightLandmarkIds: ['pig-unlocked', 'pig-straight-tip'],
        stateCallout: {
          title: 'Unlocked & Straightened — Safe to Withdraw',
          detail: 'Stop immediately if any unexpected tug resistance occurs and contact Interventional Radiology / senior surgical team.',
          tone: 'success',
        },
      },
    ],
    scenarios: [
      {
        id: 'pig-sc-locked',
        label: 'Locked Coil (In-Situ)',
        plateId: 'pigtail-mechanism',
        focusX: 28,
        focusY: 48,
        zoom: 1.9,
        highlightLandmarkIds: ['pig-locked', 'pig-string'],
        isHazard: true,
        callout: {
          title: 'LOCKED — Do NOT Withdraw!',
          detail: 'The taut internal locking suture holds the distal loop firm. Pulling now risks internal organ laceration.',
          tone: 'danger',
        },
      },
      {
        id: 'pig-sc-unlocked',
        label: 'Unlocked Safe Removal',
        plateId: 'pigtail-mechanism',
        focusX: 72,
        focusY: 54,
        zoom: 1.9,
        highlightLandmarkIds: ['pig-unlocked', 'pig-straight-tip'],
        callout: {
          title: 'UNLOCKED — Tip Straightened',
          detail: 'Hub lock released and internal suture slackened; the catheter now slides out smoothly without snagging tissue.',
          tone: 'success',
        },
      },
      {
        id: 'pig-sc-tap',
        label: '3-Way Tap Check',
        plateId: 'pigtail-anatomy',
        focusX: 72,
        focusY: 36,
        zoom: 2.0,
        highlightLandmarkIds: ['pig-stopcock', 'pig-skin-entry'],
        callout: {
          title: 'Check OFF Arrow & Skin Site',
          detail: 'Ensure OFF points to side flush port (straight flow open to bag) and check dressing for pericatheter leak.',
          tone: 'info',
        },
      },
    ],
    routineChecks: [
      {
        title: '3-Way Stopcock Orientation',
        detail: 'Verify every round that the OFF arm points to the capped flush port and the drainage bag sits below cavity level.',
      },
      {
        title: 'Output Volume, Trend & Appearance',
        detail: 'Document 24-hour drainage totals and character (serous, purulent, bilious, haematic). An abrupt drop to zero suggests kinking/clogging rather than empty cavity.',
      },
      {
        title: 'Ordered Patency Flushes',
        detail: 'Perform strict aseptic normal-saline flushes ONLY when ordered (common for abscess/nephrostomy drains; pleural pigtails require strict airtight technique).',
      },
      {
        title: 'Skin Dressing & Pericatheter Leakage',
        detail: 'Check for erythema, purulence, kinking at the skin exit, or fluid leaking around the catheter onto the dressing.',
      },
    ],
    goldenRules: [
      'NEVER pull out a pigtail catheter without first unlocking the hub latch (or cutting the shaft below the hub to release the internal locking string)!',
      'On a 3-way stopcock, the lever marked OFF always indicates the CLOSED channel.',
      'Pleural pigtails MUST connect to an Underwater Seal Drain or Heimlich valve — never an open bag, and never flush air into the pleura.',
      'Pericatheter leakage onto the dressing is a classic sign of an obstructed or kinked lumen.',
      'Stop pulling immediately if you feel resistance during removal — never force a pigtail out.',
    ],
    redFlags: [
      {
        title: 'Resistance or Sharp Pain During Withdrawal',
        presentation: 'Firm tug resistance or acute internal pain while removing a pigtail drain.',
        immediateAction: 'STOP pulling immediately! Confirm the locking suture is fully released/cut; never tug against a locked coil — escalate to Interventional Radiology or senior surgical team.',
      },
      {
        title: 'Sudden Frank Blood or Haemodynamic Drop',
        presentation: 'Bright red blood filling tubing/bag with tachycardia, hypotension, or escalating chest/flank/abdominal pain.',
        immediateAction: 'Escalate urgently to senior doctor / IR, check observations and haemoglobin, maintain IV access, and leave catheter in-situ (it may be tamponading the tract).',
      },
      {
        title: 'Abrupt Zero Output + Fever / Rigors',
        presentation: 'Abscess or nephrostomy output stops suddenly, fluid leaks around skin, and patient develops fever, rigors, or flank/abdominal tenderness.',
        immediateAction: 'Check for tubing kinks or mispositioned 3-way tap; escalate promptly for ordered flush, imaging, or urgent IR replacement to prevent sepsis / urosepsis.',
      },
    ],
    quiz: [
      {
        id: 'pig-q1',
        scenario: 'You are assisting with removal of an abdominal abscess pigtail catheter. What crucial step MUST occur before withdrawing the catheter?',
        options: [
          'Inflate the retention balloon with 10 mL of saline',
          'Unlock the hub mechanism (or cut the shaft below the hub) to release the internal locking string so the loop uncurls',
          'Apply maximum wall suction while pulling quickly',
          'Twist the catheter 360° clockwise while pulling firmly',
        ],
        correctIndex: 1,
        rationale:
          'The internal suture thread locks the distal loop into a rigid circle. Failing to release or sever the locking string pulls a locked coil through internal organs and tissues, risking laceration and haemorrhage.',
        relatedLandmarkId: 'pig-unlocked',
      },
      {
        id: 'pig-q2',
        scenario: 'On a standard 3-way stopcock attached to a pigtail drain, where should the arm marked "OFF" point during routine continuous drainage to the collection bag?',
        options: [
          'Toward the patient',
          'Toward the drainage bag',
          'Toward the side flushing port (leaving straight flow open between patient and bag)',
          'Midway at a 45° angle',
        ],
        correctIndex: 2,
        rationale:
          'The tab labelled OFF closes that specific channel. Aiming OFF toward the capped side flush port opens straight gravity flow from patient to drainage bag.',
        relatedLandmarkId: 'pig-stopcock',
      },
      {
        id: 'pig-q3',
        scenario: 'A patient with an intra-abdominal abscess pigtail develops fluid soaking the dressing around the skin entry while bag output drops to 0 mL over 6 hours. What is the most likely cause?',
        options: [
          'The abscess has completely healed',
          'The small-bore lumen is kinked or occluded with thick debris, forcing fluid around the outside of the tract',
          'The internal locking loop has dissolved',
          'The patient drank too much water',
        ],
        correctIndex: 1,
        rationale:
          'Narrow 8–14 Fr lumens clog easily with pus or fibrin. Pressurised fluid then tracks around the exterior onto the dressing. Check kinks/3-way tap and escalate for an ordered flush.',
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
    fullName: 'Lumbar Epidural Analgesia & Spinal Anatomy',
    subtitle: 'Extradural nerve-root regional analgesia, Bromage monitoring & NRFit safety',
    anatomicalRegion: 'Lumbar Spine (L3–L4 / L4–L5) · Epidural Space',
    whatIsIt:
      'An epidural catheter is a hair-fine, yellow-coded micro-catheter threaded into the epidural space — a narrow potential space OUTSIDE the dura mater surrounding the spinal dural sac. A continuous infusion of dilute local anaesthetic (often combined with low-dose opioid) bathes exiting spinal nerve roots for targeted segmental pain relief without general anaesthesia.',
    plates: [
      {
        id: 'epidural-anatomy',
        label: 'Lumbar Spine Sagittal Cutaway (L3–L5)',
        shortLabel: '1. Spinal Layers',
        imageSrc: './media/nursing/epidural-anatomy.jpg',
        alt: 'Photorealistic sagittal anatomical cutaway of the lumbar spine (L3–L5) showing vertebrae, posterior spinous ligaments, golden ligamentum flavum, curved-tip Tuohy needle entering the dark-red epidural space without piercing the pearly white dura mater, yellow epidural catheter threading upward, and cauda equina floating in pale-blue CSF.',
        caption:
          'Lumbar sagittal cutaway (L3–L5): Tuohy needle traversing golden ligamentum flavum into the extradural epidural space, threading the yellow catheter upward while the pearly dura mater & CSF remain completely intact.',
      },
      {
        id: 'epidural-device',
        label: 'Yellow NRFit Epidural Kit & Tuohy Hardware',
        shortLabel: '2. Neuraxial Kit',
        imageSrc: './media/nursing/epidural-device.jpg',
        alt: 'Photorealistic studio flat-lay of lumbar epidural equipment: curved-tip Tuohy needle with depth markings, low-friction loss-of-resistance syringe, coiled yellow-striped epidural micro-catheter, bright yellow flat 0.2 micron bacterial filter, and yellow NRFit catheter clamp.',
        caption:
          'Dedicated neuraxial hardware: curved-tip Tuohy needle & low-friction loss-of-resistance syringe (top), graduated yellow epidural catheter (centre), and ISO safety-yellow 0.2 µm bacterial filter & NRFit connector (bottom).',
      },
    ],
    quickSpecs: [
      { label: 'Target Plane', value: 'Epidural space (OUTSIDE dura mater)' },
      { label: 'Line Colour Code', value: 'YELLOW (ISO 80369-6 NRFit — NEVER IV!)' },
      { label: 'Needle Technique', value: 'Curved Tuohy · Loss of Resistance (LOR)' },
      { label: 'Core Monitoring', value: 'BP, ice sensory height, Bromage score, coags' },
    ],
    indications: [
      'Labour and delivery analgesia (gold-standard pain relief preserving alertness)',
      'Major thoracic, abdominal, pelvic, or lower-limb surgical analgesia (supports coughing & early mobilisation)',
      'Severe multiple rib-fracture analgesia (prevents splinting and pneumonia)',
      'Targeted chronic radicular pain procedures (epidural steroid injection)',
    ],
    components: [
      {
        name: 'Curved-Tip Tuohy Needle (Insertion Only)',
        role: '16–18G needle with a blunt curved Huber tip designed to deflect (not slice) the dura mater and aim the yellow catheter cephalad.',
      },
      {
        name: 'Low-Friction Loss-of-Resistance Syringe',
        role: 'Detects firm resistance inside the dense golden ligamentum flavum followed by sudden plunger give-way the instant the tip enters the epidural space.',
      },
      {
        name: 'Yellow Micro-Catheter & 0.2 µm Bacterial Filter',
        role: 'Graduated yellow-coded catheter threaded 3–5 cm into the epidural space, protected externally by a flat antimicrobial filter.',
      },
      {
        name: 'Dedicated Yellow NRFit Pump (PCEA)',
        role: 'Locked neuraxial infusion pump with non-Luer NRFit ports delivering continuous background + patient-controlled analgesia boluses.',
      },
    ],
    landmarks: [
      {
        id: 'epi-ligaments',
        plateId: 'epidural-anatomy',
        label: 'Posterior Ligaments & Golden Ligamentum Flavum',
        shortTag: 'Lig. Flav.',
        category: 'anatomy',
        x: 66,
        y: 46,
        zoom: 2.1,
        description:
          'Posterior-to-anterior tissue layers: Skin → Subcutaneous fat → Supraspinous ligament → Interspinous ligament → dense elastic golden Ligamentum Flavum.',
        clinicalPearl:
          'Ligamentum flavum creates crisp firm plunger resistance; exiting its anterior face produces classic "Loss of Resistance" inside the epidural space.',
      },
      {
        id: 'epi-space',
        plateId: 'epidural-anatomy',
        label: 'Epidural Space (Extradural Fat & Venous Plexus)',
        shortTag: 'Epidural',
        category: 'device',
        x: 52,
        y: 39,
        zoom: 2.2,
        description:
          'Narrow potential space between ligamentum flavum and dura mater containing fat, lymphatics, and valveless Batson’s epidural veins.',
        clinicalPearl:
          'Epidural vs. Spinal: Epidural rests OUTSIDE the dura (larger volume, slower onset 15–20 min, continuous infusion); Spinal punctures INTO CSF (tiny volume, rapid dense block).',
      },
      {
        id: 'epi-tuohy',
        plateId: 'epidural-anatomy',
        label: 'Curved Tuohy Needle Tip (Stopping Before Dura)',
        shortTag: 'Tuohy Tip',
        category: 'safety',
        x: 60,
        y: 61,
        zoom: 2.25,
        description:
          'Curved Huber tip halts immediately upon loss of resistance, directing the flexible catheter cephalad without breaching the dural sleeve.',
        clinicalPearl:
          'Inadvertent dural puncture leaks CSF → classic positional Post-Dural Puncture Headache (worse upright, relieved lying flat).',
      },
      {
        id: 'epi-catheter-spine',
        plateId: 'epidural-anatomy',
        label: 'Yellow Epidural Catheter Bathing Nerve Roots',
        shortTag: 'Catheter',
        category: 'device',
        x: 53,
        y: 23,
        zoom: 2.1,
        description:
          'Fine yellow catheter advances 3–5 cm upward so dilute local anaesthetic diffuses across exiting spinal nerve root sleeves (blocking small A-delta/C pain fibres preferentially).',
        clinicalPearl:
          'Sympathetic nerve blockade causes peripheral vasodilation (watch BP!) and excessive motor spread weakens legs (track Bromage score regularly!).',
      },
      {
        id: 'epi-dura',
        plateId: 'epidural-anatomy',
        label: 'Intact Pearly Dura Mater & CSF / Cauda Equina',
        shortTag: 'Dura / CSF',
        category: 'safety',
        x: 41,
        y: 56,
        zoom: 2.2,
        description:
          'Tough fibrous meningeal sac enclosing clear cerebrospinal fluid and floating cauda equina nerve roots (below the adult spinal cord end at L1/L2).',
        clinicalPearl:
          'Accidentally injecting an epidural volume directly into CSF causes a life-threatening "High / Total Spinal" (apnoea, severe hypotension, loss of consciousness).',
      },
      {
        id: 'epi-lor-syringe',
        plateId: 'epidural-device',
        label: 'Tuohy Needle & Loss-of-Resistance Syringe',
        shortTag: 'LOR Kit',
        category: 'device',
        x: 64,
        y: 19,
        zoom: 1.85,
        description:
          'Ultra-low-friction saline/air syringe paired with the depth-banded Tuohy needle to feel exact ligamentum flavum exit.',
        clinicalPearl:
          'Always verify negative aspiration for both blood (epidural vein → LAST risk) and clear fluid (CSF → dural puncture) before dosing.',
      },
      {
        id: 'epi-catheter-hub',
        plateId: 'epidural-device',
        label: 'Safety-Yellow 0.2 µm Bacterial Filter',
        shortTag: 'Filter',
        category: 'safety',
        x: 39,
        y: 82,
        zoom: 1.95,
        description:
          'Inline flat antimicrobial filter protecting the central neuraxial space from bacterial contamination, distinctly coded safety-yellow.',
        clinicalPearl:
          'YELLOW LINE = EPIDURAL ONLY! Physically trace the line from locked yellow pump to patient’s back before every change — IV bupivacaine causes refractory cardiac arrest!',
      },
      {
        id: 'epi-yellow-clamp',
        plateId: 'epidural-device',
        label: 'Yellow NRFit Connector & Anticoagulation Rule',
        shortTag: 'NRFit',
        category: 'safety',
        x: 60,
        y: 82,
        zoom: 1.95,
        description:
          'Dedicated ISO 80369-6 NRFit neuraxial connector engineered to be physically incompatible with standard IV Luer syringes.',
        clinicalPearl:
          'MANDATORY REMOVAL CHECK: Verify anticoagulation hold windows (LMWH, heparin, DOACs) & INR/platelets BEFORE removing an epidural catheter — removal carries spinal haematoma risk too!',
      },
    ],
    operationSteps: [
      {
        id: 'epi-step-1',
        stepNumber: 1,
        title: 'Lumbar Tissue Layers & Ligamentum Flavum',
        summary:
          'Placed at L3–L4 or L4–L5 (safely below the adult spinal cord ending at L1/L2), the Tuohy needle passes midline through posterior ligaments into the firm golden ligamentum flavum.',
        physiology:
          'Below L1–L2, mobile cauda equina nerve roots float inside CSF. Advancing through the dense ligamentum flavum gives palpable firm plunger resistance on the LOR syringe.',
        plateId: 'epidural-anatomy',
        focusX: 56,
        focusY: 48,
        zoom: 1.95,
        highlightLandmarkIds: ['epi-ligaments', 'epi-tuohy'],
        stateCallout: {
          title: 'Adult Cord Ends at L1–L2',
          detail: 'L3–L5 midline access engages golden ligamentum flavum where firm plunger resistance is felt.',
          tone: 'info',
        },
      },
      {
        id: 'epi-step-2',
        stepNumber: 2,
        title: 'Loss of Resistance — Stopping Outside the Dura Mater',
        summary:
          'Exiting the anterior edge of the ligamentum flavum drops syringe resistance instantaneously; the curved Huber tip stops safely inside the extradural space without piercing the dura.',
        physiology:
          'Zero CSF flow confirms extradural placement. Keeping the pearly dura mater intact prevents post-dural puncture headache and avoids high/total spinal spread.',
        plateId: 'epidural-anatomy',
        focusX: 51,
        focusY: 52,
        zoom: 2.15,
        highlightLandmarkIds: ['epi-space', 'epi-dura'],
        stateCallout: {
          title: 'Extradural Space ≠ Subarachnoid CSF',
          detail: 'Epidural rests OUTSIDE the pearly white dura mater; accidental CSF dosing causes High/Total Spinal.',
          tone: 'warning',
        },
      },
      {
        id: 'epi-step-3',
        stepNumber: 3,
        title: 'Thread Yellow Catheter & Monitor Block (Bromage + Ice)',
        summary:
          'Remove the Tuohy needle over the fine yellow catheter, infuse dilute local anaesthetic ± opioid, and monitor BP, cold sensory height, and Bromage leg strength.',
        physiology:
          'Local anaesthetic blocks voltage-gated Na+ channels on pain fibres first, followed by sympathetic fibres (hypotension + urinary retention) and motor fibres (dense leg weakness = red flag!).',
        plateId: 'epidural-anatomy',
        focusX: 52,
        focusY: 36,
        zoom: 1.95,
        highlightLandmarkIds: ['epi-catheter-spine', 'epi-space'],
        stateCallout: {
          title: 'Bromage Motor Check Saves Walking!',
          detail: 'New severe back pain + worsening leg weakness = STOP infusion & escalate for URGENT MRI (epidural haematoma/abscess).',
          tone: 'danger',
        },
      },
      {
        id: 'epi-step-4',
        stepNumber: 4,
        title: 'Yellow NRFit Line Discipline & Safe Anticoagulant Removal',
        summary:
          'Maintain strict yellow-coded NRFit neuraxial separation, keep IV access patent, and verify anticoagulant hold timing BEFORE catheter removal.',
        physiology:
          'Epidural veins lack valves (Batson’s plexus); pulling a catheter while anticoagulated (e.g., recent LMWH or DOAC) can bleed into the rigid spinal canal and compress the cord permanently within hours.',
        plateId: 'epidural-device',
        focusX: 50,
        focusY: 70,
        zoom: 1.55,
        highlightLandmarkIds: ['epi-catheter-hub', 'epi-yellow-clamp', 'epi-lor-syringe'],
        stateCallout: {
          title: 'Trace Yellow Line Pump-to-Back Every Shift',
          detail: 'Verify anticoagulant timing (e.g., ≥12 hr prophylactic / ≥24 hr therapeutic LMWH — check local policy) + intact tip marker on removal.',
          tone: 'success',
        },
      },
    ],
    scenarios: [
      {
        id: 'epi-sc-lor',
        label: 'Lig. Flavum LOR',
        plateId: 'epidural-anatomy',
        focusX: 56,
        focusY: 50,
        zoom: 2.15,
        highlightLandmarkIds: ['epi-ligaments', 'epi-tuohy'],
        callout: {
          title: 'Loss of Resistance Plane',
          detail: 'Tuohy needle passes golden ligamentum flavum and stops immediately inside the dark-red epidural space.',
          tone: 'info',
        },
      },
      {
        id: 'epi-sc-dura',
        label: 'Epidural vs. Dura/CSF',
        plateId: 'epidural-anatomy',
        focusX: 50,
        focusY: 50,
        zoom: 2.2,
        highlightLandmarkIds: ['epi-space', 'epi-dura'],
        callout: {
          title: 'Dura Mater Remains Intact',
          detail: 'Epidural stays OUTSIDE the white dural sac; spinal intentionally pierces dura into pale-blue CSF.',
          tone: 'warning',
        },
      },
      {
        id: 'epi-sc-yellow',
        label: 'Yellow NRFit & Coags',
        plateId: 'epidural-device',
        focusX: 50,
        focusY: 78,
        zoom: 1.85,
        highlightLandmarkIds: ['epi-catheter-hub', 'epi-yellow-clamp'],
        isHazard: true,
        callout: {
          title: 'YELLOW = NEURAXIAL ONLY · Verify Coags Pre-Removal!',
          detail: 'Never connect IV drugs (fatal LAST arrest!). Confirm LMWH/DOAC hold intervals before pulling catheter.',
          tone: 'danger',
        },
      },
    ],
    routineChecks: [
      {
        title: 'Bromage Motor Block Score',
        detail: 'Check straight-leg raise, knee bend, and ankle movement every 1–4 hours. Progressive dense leg weakness is an urgent red flag for excessive block or epidural haematoma!',
      },
      {
        title: 'Dermatomal Sensory Height (Ice / Cold Spray)',
        detail: 'Map upper and lower cold-sensation levels bilaterally. Sensory block creeping above T4 risks bradycardia, hypotension, and diaphragmatic/respiratory weakness.',
      },
      {
        title: 'Haemodynamics & Bladder Monitoring',
        detail: 'Monitor BP and HR closely (sympathetic blockade causes vasodilation → hypotension) and watch closely for painless urinary retention.',
      },
      {
        title: 'Insertion Site, Tip Integrity & Anticoagulation Timing',
        detail: 'Inspect back site for redness/tenderness/pus, confirm catheter cm mark, NEVER remove without verifying anticoagulant hold windows, and document intact catheter tip marker after removal.',
      },
    ],
    goldenRules: [
      'YELLOW LINE = EPIDURAL ONLY! Physically trace the tubing from pump to patient’s back; never administer IV drugs epidurally or bupivacaine IV.',
      'Check anticoagulant timing BEFORE both insertion AND removal (e.g., wait ≥12 hr after prophylactic LMWH or ≥24 hr after therapeutic LMWH — verify ANZCA / local hospital protocol).',
      'New severe back pain + worsening leg weakness (increasing Bromage score) + bowel/bladder dysfunction = EMERGENCY MRI for epidural haematoma/abscess (decompress within 8 hours!).',
      'Always inspect and document an intact catheter tip (blue/black tip marker) on removal.',
      'Maintain patent IV access at all times while an epidural runs in case of sudden hypotension or Local Anaesthetic Systemic Toxicity (LAST).',
    ],
    redFlags: [
      {
        title: 'Epidural Haematoma or Abscess (Cord Compression)',
        presentation: 'New severe localised back pain, progressive lower-limb weakness (worsening Bromage score even after pausing infusion), numbness, or bowel/bladder incontinence (± fever/site erythema in abscess).',
        immediateAction: 'STOP epidural infusion immediately and escalate as a neurosurgical/anaesthetic emergency for urgent MRI spine. Do NOT blindly pull the catheter before checking coagulation status!',
      },
      {
        title: 'High / Total Spinal Block',
        presentation: 'Rapidly ascending numbness/weakness into hands/arms, dyspnoea, weak voice, severe hypotension, bradycardia, or loss of consciousness (especially post-bolus).',
        immediateAction: 'STOP infusion immediately, call emergency MET/anaesthetics, support airway & ventilation with 100% O2, give IV fluids and vasopressors per protocol.',
      },
      {
        title: 'Local Anaesthetic Systemic Toxicity (LAST)',
        presentation: 'Intravascular catheter migration → metallic taste, perioral numbness, tinnitus, agitation, seizures, progressing rapidly to ventricular arrhythmias / cardiac arrest.',
        immediateAction: 'STOP infusion immediately, call emergency code, secure airway with 100% O2, treat seizures (benzodiazepine), and administer 20% IV Lipid Emulsion (Intralipid) per ANZCA LAST guideline!',
      },
    ],
    quiz: [
      {
        id: 'epi-q1',
        scenario: 'A post-op patient with a lumbar epidural running for 24 hours develops new severe mid-back pain and is suddenly unable to lift either leg (Bromage grade 3), whereas 2 hours ago they easily bent their knees. What is your FIRST action?',
        options: [
          'Give an extra epidural bolus for the severe back pain',
          'Reassure the patient that heavy legs are normal and reassess in 4 hours',
          'STOP the epidural infusion immediately and urgently escalate to anaesthetics/surgery to rule out epidural haematoma',
          'Immediately pull out the epidural catheter yourself before calling anyone',
        ],
        correctIndex: 2,
        rationale:
          'New severe back pain with abrupt worsening motor block is a classic red flag for spinal cord compression from epidural haematoma. Stop the infusion and summon urgent evaluation for MRI — never pull the catheter before checking anticoagulation status!',
        relatedLandmarkId: 'epi-space',
      },
      {
        id: 'epi-q2',
        scenario: 'What is the fundamental anatomical difference between an Epidural block and a Spinal (subarachnoid) block?',
        options: [
          'An epidural catheter sits OUTSIDE the dura mater in the epidural space; a spinal needle pierces the dura mater into CSF',
          'An epidural goes inside the spinal cord itself; a spinal goes into muscle',
          'An epidural uses yellow saline only; a spinal uses antibiotics',
          'There is no anatomical difference — only patient positioning differs',
        ],
        correctIndex: 0,
        rationale:
          'Epidural analgesia targets the extradural space outside the pearly white dura mater (continuous catheter, larger volume, slower onset). A spinal block punctures the dura directly into cerebrospinal fluid.',
        relatedLandmarkId: 'epi-dura',
      },
      {
        id: 'epi-q3',
        scenario: 'Before removing a patient’s lumbar epidural catheter on post-op day 3, what essential medication chart check MUST you perform?',
        options: [
          'Check when the patient last received paracetamol',
          'Verify timing of all anticoagulants (e.g., prophylactic or therapeutic LMWH, heparin, DOACs) plus platelet/coagulation status',
          'Ensure the patient has eaten breakfast',
          'Confirm a proton pump inhibitor was given 1 hour earlier',
        ],
        correctIndex: 1,
        rationale:
          'Catheter removal carries almost the same risk of epidural venous bleeding and catastrophic spinal haematoma as insertion! Strict anticoagulant hold intervals must be verified before removal and before restarting the next dose.',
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
