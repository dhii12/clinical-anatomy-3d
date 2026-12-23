import { DeviceModule } from '../types';

export const DEVICE_MODULES: DeviceModule[] = [
  {
    id: 'icc',
    shortName: 'ICC (Chest Tube)',
    fullName: 'Intercostal Catheter & Underwater Seal Drain',
    subtitle: 'Pleural space decompression & drainage',
    anatomicalRegion: 'Thorax · 5th Intercostal Space',
    defaultCameraPos: [5.4, 1.65, 7.8],
    defaultCameraTarget: [1.1, -0.15, 0.1],
    whatIsIt:
      'An Intercostal Catheter (ICC), or chest tube, is a sterile flexible tube inserted through the chest wall between two ribs into the pleural space. Connected to a one-way Underwater Seal Drain (UWSD), it evacuates abnormal air, blood, or fluid so negative intrapleural pressure is restored and the collapsed lung can re-expand.',
    quickSpecs: [
      { label: 'Insertion Zone', value: 'Safe Triangle (4th–5th ICS, mid-axillary)' },
      { label: 'Rib Entry Rule', value: 'Directly ABOVE the lower rib' },
      { label: 'Common Sizes', value: '12–16 Fr (air) · 24–32 Fr (blood/pus)' },
      { label: 'Drain Position', value: 'Always below chest level' },
    ],
    indications: [
      'Pneumothorax (spontaneous, traumatic, tension after needle decompression, or iatrogenic)',
      'Hemothorax or hemopneumothorax (blood in the pleural cavity)',
      'Large or symptomatic pleural effusion / malignant effusion',
      'Empyema or complicated parapneumonic effusion (infected pleural fluid)',
      'Post-cardiothoracic surgery mediastinal/pleural drainage',
    ],
    components: [
      {
        name: 'Fenestrated Pleural Tube',
        role: 'Clear radiopaque-striped catheter with side drainage eyelets; ALL side holes must remain inside the pleural space.',
      },
      {
        name: 'Collection Chamber',
        role: 'First chamber of the UWSD; collects and measures pleural fluid or blood volume hourly.',
      },
      {
        name: 'Water-Seal Chamber (2 cm H2O)',
        role: 'Acts as a one-way valve: air escapes out as bubbles during expiration/cough, while the water column prevents room air from being sucked back into the chest on inspiration.',
      },
      {
        name: 'Suction Control Chamber',
        role: 'Optional regulated negative pressure (typically -15 to -20 cmH2O) to accelerate evacuation when gravity alone is insufficient.',
      },
    ],
    landmarks: [
      {
        id: 'icc-safe-triangle',
        label: 'Safe Triangle',
        shortTag: 'Entry',
        category: 'safety',
        position: [1.55, 0.25, 0.45],
        cameraPos: [4.2, 1.3, 3.6],
        cameraTarget: [1.0, 0.2, 0.2],
        description:
          'Bounded anteriorly by pectoralis major, posteriorly by latissimus dorsi, inferiorly by the 5th intercostal space (nipple/inframammary line), and superiorly by the base of the axilla. Minimizes risk to major muscles, breast tissue, and subdiaphragmatic organs.',
        clinicalPearl: 'Inserting too low (below 5th–6th ICS) risks puncturing the diaphragm, liver (right), or spleen (left).',
      },
      {
        id: 'icc-nv-bundle',
        label: 'Neurovascular Bundle',
        shortTag: 'VAN',
        category: 'safety',
        position: [1.18, 0.56, 1.08],
        cameraPos: [3.2, 1.2, 3.2],
        cameraTarget: [1.1, 0.55, 0.5],
        description:
          'The intercostal Vein, Artery, and Nerve (VAN) run snugly in the costal groove along the INFERIOR margin of each rib.',
        clinicalPearl: 'Always advance instruments directly OVER the superior border of the lower rib ("go over the rib, never under") to avoid arterial hemorrhage.',
      },
      {
        id: 'icc-pleural-space',
        label: 'Pleural Space & Collapsed Lung',
        shortTag: 'Pleura',
        category: 'anatomy',
        position: [0.18, 0.78, 0.18],
        cameraPos: [2.2, 1.8, 4.6],
        cameraTarget: [0.2, 0.35, 0.0],
        description:
          'Normally a potential space between parietal and visceral pleura holding negative pressure (-3 to -8 cmH2O). Air (pneumothorax) or fluid breaks that vacuum, causing the elastic lung to recoil and collapse.',
        clinicalPearl: 'Tip direction: traditionally directed apically for air and basally for fluid, though any unobstructed intrapleural position drains effectively.',
      },
      {
        id: 'icc-sentinel-eye',
        label: 'Drainage Eyelets & Radiopaque Line',
        shortTag: 'Tip',
        category: 'device',
        position: [0.65, 1.05, -0.05],
        cameraPos: [2.5, 2.0, 3.8],
        cameraTarget: [0.6, 0.9, 0.0],
        description:
          'Multiple side fenestrations maximize drainage. The radiopaque stripe breaks at the most proximal ("sentinel") hole so a chest X-ray immediately reveals if a hole has slipped out into subcutaneous tissue.',
        clinicalPearl: 'A dislodged sentinel hole outside the pleura causes surgical emphysema (subcutaneous crepitus) and persistent air leak.',
      },
      {
        id: 'icc-uwsd',
        label: 'Underwater Seal Drain (UWSD)',
        shortTag: 'UWSD',
        category: 'device',
        position: [3.15, -1.25, 0.2],
        cameraPos: [4.8, -0.6, 4.2],
        cameraTarget: [3.0, -1.25, 0.1],
        description:
          'Three-chamber closed drainage unit kept upright below chest level. Watch two vital signs here: tidaling (swinging) proves tube patency with breathing; intermittent bubbling shows air leaving the pleural space.',
        clinicalPearl: 'Sudden cessation of tidaling means either the lung has fully re-expanded OR the tube is kinked/blocked — always assess the patient first!',
      },
    ],
    operationSteps: [
      {
        id: 'icc-step-1',
        stepNumber: 1,
        title: 'Identify Safe Triangle & Enter Above Rib',
        summary: 'Locate the 4th–5th intercostal space in the mid-axillary line and dissect directly over the superior edge of the rib below.',
        physiology:
          'Staying superior to the rib protects the intercostal vein, artery, and nerve tucked under the upper rib margin. Blunt finger sweep confirms entry into the pleural cavity and checks for lung adhesions.',
        cameraPos: [4.2, 1.3, 3.6],
        cameraTarget: [1.0, 0.25, 0.2],
        highlightLandmarkIds: ['icc-safe-triangle', 'icc-nv-bundle'],
        simOverrides: { cutaway: 0.35, iccSafeTriangle: true, iccClamped: false, iccBreathing: true },
      },
      {
        id: 'icc-step-2',
        stepNumber: 2,
        title: 'Evacuate Pleural Air or Fluid',
        summary: 'Tube fenestrations sit inside the pleural space, draining air (pneumothorax) or fluid/blood (effusion/hemothorax) toward the UWSD.',
        physiology:
          'During expiration or coughing, intrapleural pressure becomes positive relative to the drain, pushing trapped air or fluid down the tube into the collection and water-seal chambers.',
        cameraPos: [3.5, 1.5, 5.4],
        cameraTarget: [0.8, 0.2, 0],
        highlightLandmarkIds: ['icc-pleural-space', 'icc-sentinel-eye'],
        simOverrides: { cutaway: 0.65, iccPathology: 'pneumothorax', iccClamped: false, iccBreathing: true },
      },
      {
        id: 'icc-step-3',
        stepNumber: 3,
        title: 'Observe Tidaling & Water-Seal Bubbling',
        summary: 'The 2 cm water seal works as a one-way valve: air bubbles out, while the water column rises and falls ("swings") with each breath.',
        physiology:
          'In spontaneous breathing, negative inspiratory pressure pulls the water column UP; expiration lets it fall. (In positive-pressure ventilated patients, this pattern reverses.) Constant vigorous bubbling may signal a large bronchopleural air leak or loose connection.',
        cameraPos: [5.0, -0.5, 4.3],
        cameraTarget: [2.8, -1.1, 0.1],
        highlightLandmarkIds: ['icc-uwsd'],
        simOverrides: { cutaway: 0.55, iccBreathing: true, iccClamped: false },
      },
      {
        id: 'icc-step-4',
        stepNumber: 4,
        title: 'Why You Never Clamp a Bubbling Chest Drain',
        summary: 'Clamping an active drain traps escaping air inside the pleural cavity, rapidly converting a simple pneumothorax into a life-threatening tension pneumothorax.',
        physiology:
          'Watch the pleural pressure surge and the lung compress when the clamp engages: trapped air pushes the mediastinum across, kinking the vena cavae and collapsing cardiac output.',
        cameraPos: [4.4, 1.6, 5.8],
        cameraTarget: [0.5, 0.2, 0],
        highlightLandmarkIds: ['icc-pleural-space', 'icc-uwsd'],
        simOverrides: { cutaway: 0.72, iccPathology: 'pneumothorax', iccClamped: true, iccBreathing: true },
      },
    ],
    routineChecks: [
      {
        title: 'Respiratory & Pain Assessment',
        detail: 'Check SpO2, respiratory rate, work of breathing, bilateral breath sounds, and provide regular analgesia so the patient can deep-breathe and cough.',
      },
      {
        title: 'Swing (Tidaling) & Bubbling',
        detail: 'Document whether the water-seal column oscillates with respiration (patency) and whether bubbling is absent, intermittent on cough, or continuous.',
      },
      {
        title: 'Drainage Volume & Color',
        detail: 'Mark and record hourly output on the collection chamber. Escalate immediately if blood loss exceeds >200 mL/hr for 2+ hours (or >1500 mL immediately).',
      },
      {
        title: 'Insertion Site, Length & Tubing',
        detail: 'Verify external cm marking at the skin, intact occlusive dressing, no dependent loops/kinks, and palpate surrounding skin for subcutaneous emphysema (rice-krispies crackle).',
      },
    ],
    goldenRules: [
      'Always keep the drainage bottle upright and BELOW chest level to prevent fluid siphoning back into the pleural cavity.',
      'NEVER routinely clamp a chest drain — especially during patient transport or when bubbling is present.',
      'Go ABOVE the rib during insertion to avoid the neurovascular bundle on the rib underside.',
      'Keep bedside emergency equipment ready: sterile occlusive dressing (3-sided tape if dislodged) and guarded clamps (briefly used only under senior directive when changing a broken bottle).',
      'Never drain more than 1–1.5 L of pleural effusion rapidly at once — rapid drainage risks re-expansion pulmonary edema.',
    ],
    redFlags: [
      {
        title: 'Suspected Tension Pneumothorax (Blocked/Clamped Tube)',
        presentation: 'Sudden severe dyspnea, hypoxia, tachycardia, hypotension, absent breath sounds on affected side, tracheal deviation (late), loss of tidaling.',
        immediateAction: 'Immediately UNCLAMP and inspect tubing for kinks/occlusion. Call emergency response / senior clinician and administer high-flow oxygen.',
      },
      {
        title: 'Accidental Tube Dislodgement',
        presentation: 'Tube pulled completely out with open chest wound or visible side holes outside skin.',
        immediateAction: 'Immediately seal the wound with a sterile occlusive dressing taped on 3 sides (flutter valve) during expiration, give O2, call senior team. Never push a dislodged tube back in.',
      },
      {
        title: 'Massive Hemothorax Output',
        presentation: '>1500 mL immediate bloody drainage or >200 mL/hr for 2–4 consecutive hours with hemodynamic instability.',
        immediateAction: 'Urgent surgical / cardiothoracic review, activate massive transfusion / resuscitation protocol, monitor vitals continuously.',
      },
    ],
    quiz: [
      {
        id: 'icc-q1',
        scenario: 'During insertion of an ICC in the 5th intercostal space, where should the clinician pass the instrument relative to the ribs?',
        options: [
          'Directly beneath the inferior edge of the 5th rib',
          'Directly over the superior edge of the 6th rib',
          'Through the exact center of the intercostal muscle belly',
          'Posteriorly alongside the vertebral transverse process',
        ],
        correctIndex: 1,
        rationale:
          'The intercostal vein, artery, and nerve (VAN) run in the costal groove along the inferior border of each rib. Entering directly ABOVE the lower rib avoids injuring these vessels.',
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
        relatedLandmarkId: 'icc-uwsd',
      },
      {
        id: 'icc-q3',
        scenario: 'On your morning check, the water column in a chest drain that was swinging yesterday has completely stopped tidaling, and the patient looks mildly more tachypneic. What is your FIRST priority?',
        options: [
          'Assume the lung has re-expanded and prepare for tube removal',
          'Assess the patient (vitals, SpO2, breath sounds) and inspect the tubing for kinks, dependent loops, or clots',
          'Milk and strip the tubing aggressively with rollers',
          'Turn wall suction up to maximum (-60 cmH2O)',
        ],
        correctIndex: 1,
        rationale:
          'Loss of tidaling means either full lung re-expansion OR tube obstruction/kinking. Because the patient is tachypneic, assess the patient immediately and check the tubing for kinks or obstruction before assuming resolution.',
        relatedLandmarkId: 'icc-pleural-space',
      },
    ],
  },
  {
    id: 'tracheostomy',
    shortName: 'Tracheostomy',
    fullName: 'Tracheostomy Tube & Anterior Neck Airway',
    subtitle: 'Surgical bypass of the upper airway',
    anatomicalRegion: 'Anterior Neck · Tracheal Rings 2–4',
    defaultCameraPos: [4.7, 1.0, 6.3],
    defaultCameraTarget: [0.15, 0.2, 0.15],
    whatIsIt:
      'A tracheostomy is an artificial opening (stoma) created through the anterior neck directly into the trachea, typically between the 2nd and 4th cartilaginous tracheal rings. A curved tracheostomy tube maintains airway patency, permits mechanical ventilation, enables tracheal suctioning, and bypasses upper airway obstruction.',
    quickSpecs: [
      { label: 'Anatomical Site', value: 'Anterior trachea (rings 2–4, below cricoid)' },
      { label: 'Target Cuff Pressure', value: '20–30 cmH2O (avoid mucosal ischemia)' },
      { label: 'Key Inner Part', value: 'Removable inner cannula (quick unplug)' },
      { label: 'Humidification', value: 'Mandatory (bypasses nose/mouth)' },
    ],
    indications: [
      'Prolonged mechanical ventilation (reduces laryngeal trauma, sedation need, and dead space)',
      'Upper airway obstruction (tumor, bilateral vocal cord palsy, severe angioedema, trauma)',
      'Airway protection and secretion clearance in neurological injury or bulbar palsy',
      'Facilitating ventilator weaning in ICU patients',
    ],
    components: [
      {
        name: 'Outer Cannula & Neck Flange',
        role: 'Main curved shaft holding the tracheal stoma open; anchored to the neck via soft ties/velcro (2-finger snugness).',
      },
      {
        name: 'Removable Inner Cannula',
        role: 'Locks inside the outer cannula. Can be removed rapidly at the bedside to clear thick mucus plugs without losing the stoma.',
      },
      {
        name: 'Inflatable Cuff & Pilot Balloon',
        role: 'Low-pressure, high-volume cuff seals the trachea for positive-pressure ventilation and reduces gross aspiration. Pilot balloon reflects cuff tension.',
      },
      {
        name: 'Obturator (Bedside Only)',
        role: 'Smooth rounded guide inserted inside the outer cannula ONLY during tube insertion, then immediately removed so the patient can breathe!',
      },
    ],
    landmarks: [
      {
        id: 'trach-larynx',
        label: 'Thyroid & Cricoid Cartilage',
        shortTag: 'Larynx',
        category: 'anatomy',
        position: [0.0, 1.85, 0.55],
        cameraPos: [3.1, 2.2, 3.8],
        cameraTarget: [0.0, 1.7, 0.2],
        description:
          'The thyroid cartilage (Adam’s apple) houses the vocal cords. Immediately below it sits the cricoid cartilage — the only complete 360° cartilaginous ring in the airway.',
        clinicalPearl: 'A tracheostomy is placed BELOW the cricoid cartilage (rings 2–4), whereas an emergency cricothyroidotomy goes through the membrane between thyroid and cricoid.',
      },
      {
        id: 'trach-rings',
        label: 'Tracheal Rings (2nd–4th) & Stoma',
        shortTag: 'Stoma',
        category: 'anatomy',
        position: [0.0, 0.45, 0.72],
        cameraPos: [3.0, 0.9, 3.6],
        cameraTarget: [0.0, 0.4, 0.3],
        description:
          'C-shaped hyaline cartilage rings keep the trachea open anteriorly, while the posterior wall (trachealis muscle) borders the esophagus directly behind.',
        clinicalPearl: 'A fresh surgical tracheostomy tract takes ~7–10 days to mature. Early accidental decannulation risks creating a false passage into neck tissues!',
      },
      {
        id: 'trach-cuff',
        label: 'Tracheal Cuff & Pilot Balloon',
        shortTag: 'Cuff',
        category: 'safety',
        position: [0.0, -0.58, 0.12],
        cameraPos: [3.2, -0.2, 3.4],
        cameraTarget: [0.0, -0.5, 0.1],
        description:
          'When inflated (20–30 cmH2O), the cuff seals against the tracheal mucosa so all ventilated air goes to the lungs. When deflated, air can pass around the tube up through the vocal cords for speech.',
        clinicalPearl: 'NEVER place a speaking valve (e.g., Passy-Muir) or cap a tracheostomy tube while the cuff is inflated — the patient will be unable to exhale and will suffocate!',
      },
      {
        id: 'trach-inner',
        label: 'Removable Inner Cannula',
        shortTag: 'Inner',
        category: 'device',
        position: [0.0, 0.52, 1.48],
        cameraPos: [2.8, 1.0, 3.7],
        cameraTarget: [0.0, 0.45, 0.9],
        description:
          'A thin liner locked into the 15 mm hub of the outer cannula. Because dry bypassed air thickens secretions, mucus crusts preferentially build inside the inner cannula.',
        clinicalPearl: 'In sudden respiratory distress with a tracheostomy, removing the inner cannula is one of the fastest ways to clear a lethal mucus plug.',
      },
      {
        id: 'trach-esophagus',
        label: 'Posterior Esophagus & Trachealis',
        shortTag: 'Esoph.',
        category: 'safety',
        position: [0.0, -0.25, -0.78],
        cameraPos: [-3.4, 0.4, -2.9],
        cameraTarget: [0.0, -0.1, -0.3],
        description:
          'The esophagus lies directly posterior to the soft muscular wall of the trachea. Over-inflating the cuff (>30 cmH2O) compresses tracheal mucosal capillaries, risking necrosis, tracheal stenosis, or tracheoesophageal fistula.',
        clinicalPearl: 'Check cuff pressure with a manometer every shift — finger palpation of the pilot balloon is inaccurate.',
      },
    ],
    operationSteps: [
      {
        id: 'trach-step-1',
        stepNumber: 1,
        title: 'Direct Airway Access Below the Vocal Cords',
        summary: 'The outer cannula curves through the anterior neck stoma between tracheal rings 2–4, sitting coaxially inside the trachea.',
        physiology:
          'Bypassing the nose, pharynx, and larynx reduces anatomical dead space and lowers work of breathing, but eliminates natural warming, filtering, and humidification — requiring heated humidification or an HME filter.',
        cameraPos: [3.8, 1.3, 4.9],
        cameraTarget: [0.0, 0.2, 0.1],
        highlightLandmarkIds: ['trach-larynx', 'trach-rings'],
        simOverrides: { cutaway: 0.55, trachCuffInflated: true, trachInnerCannulaOut: false, trachAirflow: true },
      },
      {
        id: 'trach-step-2',
        stepNumber: 2,
        title: 'Cuff Inflated — Sealed Ventilation Circuit',
        summary: 'With the cuff inflated to 20–30 cmH2O, airflow travels exclusively through the tracheostomy lumen into the lungs.',
        physiology:
          'The circumferential seal enables positive-pressure ventilation without leak and limits upper-airway secretions entering the lower tract, while keeping pressure below capillary perfusion pressure (~30 cmH2O) to prevent mucosal necrosis.',
        cameraPos: [3.3, -0.1, 3.8],
        cameraTarget: [0.0, -0.35, 0.1],
        highlightLandmarkIds: ['trach-cuff', 'trach-esophagus'],
        simOverrides: { cutaway: 0.72, trachCuffInflated: true, trachInnerCannulaOut: false, trachAirflow: true },
      },
      {
        id: 'trach-step-3',
        stepNumber: 3,
        title: 'Cuff Deflated — Phonation & Weaning',
        summary: 'Deflating the cuff allows exhaled air to escape upward around the outer cannula and vibrate the vocal cords.',
        physiology:
          'A one-way speaking valve opens on inspiration through the tube and closes on expiration, directing air upward through the larynx so the patient can speak and cough effectively. Always confirm cuff deflation first!',
        cameraPos: [3.5, 1.1, 4.4],
        cameraTarget: [0.0, 0.5, 0.1],
        highlightLandmarkIds: ['trach-larynx', 'trach-cuff'],
        simOverrides: { cutaway: 0.65, trachCuffInflated: false, trachInnerCannulaOut: false, trachAirflow: true },
      },
      {
        id: 'trach-step-4',
        stepNumber: 4,
        title: 'Inner Cannula Removal for Airway Clearance',
        summary: 'Unlock and slide out the inner cannula along its curve to clean or replace it while the outer cannula protects the stoma.',
        physiology:
          'Routine inner cannula cleaning (every 4–8 hours or PRN) prevents dried secretions from narrowing the tube radius — by Poiseuille’s law, halving radius increases airway resistance 16-fold!',
        cameraPos: [3.1, 1.0, 4.1],
        cameraTarget: [0.0, 0.45, 0.6],
        highlightLandmarkIds: ['trach-inner', 'trach-rings'],
        simOverrides: { cutaway: 0.45, trachCuffInflated: true, trachInnerCannulaOut: true, trachAirflow: false },
      },
    ],
    routineChecks: [
      {
        title: 'Mandatory Bedside Emergency Kit',
        detail: 'Confirm at every shift start: spare tracheostomy tube (SAME size + ONE size smaller), obturator, tracheal dilators, 10 mL syringe, suction catheter, resuscitation bag, and bedhead sign (cuffed vs uncuffed, upper airway patent vs laryngectomy).',
      },
      {
        title: 'Cuff Pressure & Humidification',
        detail: 'Measure cuff pressure via manometer (target 20–30 cmH2O). Ensure continuous humidification (heated humidifier or HME) to prevent life-threatening mucus crusting.',
      },
      {
        title: 'Inner Cannula & Stoma Care',
        detail: 'Inspect and clean/swap the inner cannula regularly; check peristomal skin for pressure breakdown or infection; verify ties allow 1–2 fingers comfortably beneath them.',
      },
      {
        title: 'Distinguish Tracheostomy vs. Laryngectomy',
        detail: 'Check the bedhead sign! A tracheostomy patient usually still has a patent mouth/nose to trachea pathway; a laryngectomy patient is a NECK-ONLY breather — oral intubation is impossible!',
      },
    ],
    goldenRules: [
      'NEVER place a speaking valve or cap on a tracheostomy tube while the cuff is inflated — fatal complete airway obstruction!',
      'Always verify the bedside emergency box (same-size tube, one-size-smaller tube, tracheal dilators, suction) at the start of every shift.',
      'Check if the patient has a patent upper airway (tracheostomy) vs. neck-only airway (laryngectomy) before an emergency happens.',
      'In acute airway distress: Call for help → Apply O2 to BOTH face & stoma → Remove inner cannula → Pass suction catheter to test patency → Deflate cuff if obstructed.',
      'Never force a dislodged tube blindly back into a fresh (<7 day) stoma — false passage into the mediastinum can be fatal.',
    ],
    redFlags: [
      {
        title: 'Blocked / Plugged Tracheostomy Tube',
        presentation: 'Sudden hypoxia, stridor/absent breath sounds, high ventilator peak pressures, inability to pass suction catheter, agitation.',
        immediateAction: 'Call airway emergency team, apply high-flow O2 to stoma + face, REMOVE inner cannula immediately, attempt suction. If still blocked, deflate cuff (allows air around tube) and prepare for emergency tube removal.',
      },
      {
        title: 'Accidental Decannulation (Dislodged Tube)',
        presentation: 'Tube visibly displaced out of stoma, audible air leak, subcutaneous emphysema, hypoxia.',
        immediateAction: 'Call emergency help. Apply O2 to both nose/mouth and stoma. If stoma is mature (>7–10 days) and trained, gently reinsert spare/smaller tube with obturator; if fresh (<7 days), support upper airway with bag-mask/oral intubation rather than forcing blindly into the neck.',
      },
      {
        title: 'Sentinel Bleed / Tracheoinnominate Fistula',
        presentation: 'Pulsatile bright red bleeding around or through the stoma (often 1–3 weeks post-op) or visible tube pulsation.',
        immediateAction: 'Immediate surgical emergency! Over-inflate the cuff temporarily to tamponade bleeding against the anterior tracheal wall while summoning ENT/cardiothoracic surgeons immediately.',
      },
    ],
    quiz: [
      {
        id: 'trach-q1',
        scenario: 'A nurse prepares to attach a one-way speaking valve (Passy-Muir valve) to a patient’s cuffed tracheostomy tube. What MUST be done immediately beforehand?',
        options: [
          'Inflate the cuff to 35 cmH2O to prevent air leaks during speech',
          'Completely deflate the tracheostomy cuff and confirm airflow around the tube',
          'Remove the outer cannula and insert the obturator',
          'Turn off all humidification for 2 hours',
        ],
        correctIndex: 1,
        rationale:
          'A one-way speaking valve closes on expiration so air must escape upward around the tube and through the vocal cords. If the cuff remains inflated, the patient cannot exhale at all — causing immediate asphyxiation.',
        relatedLandmarkId: 'trach-cuff',
      },
      {
        id: 'trach-q2',
        scenario: 'Your tracheostomy patient suddenly becomes distressed, SpO2 drops to 82%, and you cannot advance a suction catheter past the tube hub. What is the quickest immediate bedside maneuver while calling for help?',
        options: [
          'Increase cuff inflation pressure to 40 cmH2O',
          'Remove the removable inner cannula to check for and clear a mucus plug',
          'Instill 20 mL of sterile water into the trachea',
          'Tape over the stoma and ventilate only by mouth',
        ],
        correctIndex: 1,
        rationale:
          'Thick mucus plugs typically accumulate inside the removable inner cannula. Removing it immediately restores the lumen diameter while maintaining the stoma via the outer cannula.',
        relatedLandmarkId: 'trach-inner',
      },
      {
        id: 'trach-q3',
        scenario: 'Why is tracheostomy cuff pressure maintained strictly between 20 and 30 cmH2O?',
        options: [
          'Pressures above 30 cmH2O exceed tracheal mucosal capillary perfusion pressure, causing ischemia, necrosis, or fistula',
          'Pressures below 20 cmH2O cause the outer cannula to melt',
          'High cuff pressure makes the patient speak too loudly',
          'It is only required during the first 24 hours after surgery',
        ],
        correctIndex: 0,
        rationale:
          'Over-inflation (>30 cmH2O) compresses capillaries in the tracheal mucosa against the rigid cartilage rings and posterior esophagus, risking necrosis, tracheal stenosis, or tracheoesophageal fistula. Under-inflation (<20 cmH2O) increases microaspiration and ventilator leak.',
        relatedLandmarkId: 'trach-esophagus',
      },
    ],
  },
  {
    id: 'ng-tube',
    shortName: 'NG Tube',
    fullName: 'Nasogastric Tube & Upper GI Tract',
    subtitle: 'Nasal-to-gastric access for feeding or decompression',
    anatomicalRegion: 'Nasopharynx · Esophagus · Stomach',
    defaultCameraPos: [5.2, 0.85, 7.6],
    defaultCameraTarget: [0.22, 0.3, 0.15],
    whatIsIt:
      'A Nasogastric (NG) tube is a flexible tube passed through one nostril, posteriorly along the nasal floor into the nasopharynx, down the esophagus (behind the trachea), across the lower esophageal sphincter, and into the stomach. Depending on diameter and design, it delivers nutrition/medications or decompresses trapped gastric fluid and gas.',
    quickSpecs: [
      { label: 'Length Estimate', value: 'NEX: Nose → Ear → Xiphisternum' },
      { label: '1st-Line Check', value: 'Gastric aspirate pH ≤ 5.5 (never whoosh!)' },
      { label: 'Fine-Bore (Feed)', value: '8–12 Fr polyurethane (soft, comfort)' },
      { label: 'Wide-Bore (Drain)', value: '14–18 Fr Salem Sump (dual-lumen)' },
    ],
    indications: [
      'Enteral nutrition and medication administration in patients with unsafe swallow (stroke, ICU, head & neck cancer)',
      'Gastric decompression in small bowel obstruction (SBO), paralytic ileus, or persistent vomiting',
      'Stomach emptying prior to emergency intubation or surgery in high aspiration risk',
      'Upper GI tract lavage or charcoal administration (selected toxicology cases)',
    ],
    components: [
      {
        name: 'Single-Lumen Fine-Bore Tube (Feeding)',
        role: 'Soft 8–12 Fr tube often placed with an internal guidewire (removed immediately after confirmation). Designed for comfortable multi-week feeding.',
      },
      {
        name: 'Dual-Lumen Salem Sump (Decompression)',
        role: 'Stiffer 14–18 Fr tube with a main suction lumen PLUS a blue secondary air-vent ("pigtail") that equalizes pressure so suction doesn’t suck gastric mucosa into the eyelets.',
      },
      {
        name: 'Centimeter Depth Markings',
        role: 'Printed along the shaft to document exact external length at the nostril and instantly detect migration before every feed.',
      },
      {
        name: 'ENFit Connector & Radiopaque Tip',
        role: 'Purple ENFit enteral-only connector prevents lethal accidental IV connection; radiopaque stripe confirms sub-diaphragmatic gastric position on X-ray.',
      },
    ],
    landmarks: [
      {
        id: 'ng-nasal-floor',
        label: 'Nasal Floor & Inferior Meatus',
        shortTag: 'Naris',
        category: 'anatomy',
        position: [0.58, 2.35, 0.85],
        cameraPos: [3.2, 2.6, 3.3],
        cameraTarget: [0.2, 2.2, 0.4],
        description:
          'Advance the lubricated tube STRAIGHT BACK horizontally along the floor of the nose (inferior meatus) — never upward toward the cribriform plate!',
        clinicalPearl: 'Contraindicated in suspected base-of-skull / severe midface trauma because the tube can pass upward through a fractured cribriform plate into the brain! Use an orogastric (OG) tube instead.',
      },
      {
        id: 'ng-epiglottis',
        label: 'Oropharynx, Epiglottis & Airway Fork',
        shortTag: 'Fork',
        category: 'safety',
        position: [0.0, 1.38, 0.15],
        cameraPos: [3.3, 1.6, 3.2],
        cameraTarget: [0.0, 1.35, 0.1],
        description:
          'Critical anatomical crossroads: the TRACHEA lies anteriorly and the ESOPHAGUS lies posteriorly. Flexing the patient’s chin to chest and sipping water closes the epiglottis over the glottis, steering the tube posteriorly into the esophagus.',
        clinicalPearl: 'Persistent coughing, choking, voice loss, or SpO2 drop signals likely tracheal misplacement — STOP and withdraw immediately.',
      },
      {
        id: 'ng-esophagus',
        label: 'Esophagus & Lower Esophageal Sphincter',
        shortTag: 'Esoph.',
        category: 'anatomy',
        position: [0.0, 0.05, -0.25],
        cameraPos: [3.6, 0.3, 3.8],
        cameraTarget: [0.0, 0.0, -0.15],
        description:
          'Muscular tube running posterior to the trachea and heart, traversing the diaphragm at T10 through the Lower Esophageal Sphincter (LES) into the stomach.',
        clinicalPearl: 'Leaving the NG tip above the LES (in the lower esophagus) causes severe reflux and aspiration pneumonia.',
      },
      {
        id: 'ng-stomach',
        label: 'Stomach Fundus, Body & Gastric Acid Pool',
        shortTag: 'Stomach',
        category: 'device',
        position: [0.42, -1.55, 0.18],
        cameraPos: [3.4, -1.2, 4.2],
        cameraTarget: [0.35, -1.5, 0.1],
        description:
          'Target destination below the diaphragm. Gastric fluid normally tests acidic (pH 1–5.5), confirming the tip rests safely inside the stomach.',
        clinicalPearl: 'Verify position BEFORE every feed or medication: check nostril cm mark + aspirate pH ≤ 5.5 (note: PPIs can raise pH > 5.5, requiring chest X-ray confirmation).',
      },
      {
        id: 'ng-sump-vent',
        label: 'ENFit Hub / Blue Sump Air Vent',
        shortTag: 'Hub',
        category: 'device',
        position: [1.38, 2.22, 1.25],
        cameraPos: [3.4, 2.5, 3.8],
        cameraTarget: [1.1, 2.1, 1.0],
        description:
          'Secured smoothly to the nose/cheek without pressing on the alar rim (prevents nasal pressure ulcer). On a Salem Sump, keep the blue air-vent pigtail open and pinned above stomach level.',
        clinicalPearl: 'NEVER clamp or plug the blue air vent of a Salem Sump — it prevents continuous suction from ulcerating the gastric mucosa.',
      },
    ],
    operationSteps: [
      {
        id: 'ng-step-1',
        stepNumber: 1,
        title: 'Measure NEX & Advance Along the Nasal Floor',
        summary: 'Measure Nose → Earlobe → Xiphisternum (NEX) to estimate depth, then insert horizontally along the inferior nasal floor.',
        physiology:
          'Aiming straight back toward the occiput follows the natural inferior meatus. Never direct upward toward the skull base (cribriform plate), and always screen for basal skull fracture first.',
        cameraPos: [3.5, 2.5, 3.6],
        cameraTarget: [0.25, 2.2, 0.45],
        highlightLandmarkIds: ['ng-nasal-floor', 'ng-sump-vent'],
        simOverrides: { cutaway: 0.45, ngTracePath: true, ngShowPhCheck: false },
      },
      {
        id: 'ng-step-2',
        stepNumber: 2,
        title: 'Navigate the Epiglottis Into the Posterior Esophagus',
        summary: 'Chin-tuck flexion and swallowing close the glottis and guide the tube behind the anterior trachea into the esophagus.',
        physiology:
          'Because the trachea lies immediately anterior to the esophagus, a misplaced NG tube can slip into the right main bronchus without dramatic symptoms in sedated or obtunded patients — making formal position confirmation mandatory.',
        cameraPos: [3.5, 1.4, 3.6],
        cameraTarget: [0.0, 1.25, 0.05],
        highlightLandmarkIds: ['ng-epiglottis', 'ng-esophagus'],
        simOverrides: { cutaway: 0.72, ngTracePath: true, ngShowPhCheck: false },
      },
      {
        id: 'ng-step-3',
        stepNumber: 3,
        title: 'Confirm Gastric Placement (pH ≤ 5.5 or CXR)',
        summary: 'Never feed or flush until gastric placement is proven via aspirate pH ≤ 5.5 (1st line) or a formal 4-point chest X-ray review.',
        physiology:
          'On CXR, trace the radiopaque line: (1) follows midline down chest, (2) bisects the carina (not branching into a bronchus), (3) crosses the diaphragm in the midline, (4) terminates in the left upper quadrant below the diaphragm. NEVER use the outdated air-insufflation "whoosh test"!',
        cameraPos: [3.7, -1.0, 4.5],
        cameraTarget: [0.35, -1.4, 0.1],
        highlightLandmarkIds: ['ng-stomach'],
        simOverrides: { cutaway: 0.6, ngMode: 'feeding', ngShowPhCheck: true, ngTracePath: true },
      },
      {
        id: 'ng-step-4',
        stepNumber: 4,
        title: 'Feeding vs. Salem Sump Decompression Mode',
        summary: 'Fine-bore tubes deliver continuous enteral nutrition downward; wide-bore Salem Sump tubes evacuate gastric fluid/air upward via a vented dual lumen.',
        physiology:
          'Toggle between Feeding and Decompression in the viewport: in decompression mode, atmospheric air enters the blue vent lumen to prevent negative suction from pulling the stomach wall against the drainage holes.',
        cameraPos: [4.6, 0.9, 5.6],
        cameraTarget: [0.2, 0.0, 0.1],
        highlightLandmarkIds: ['ng-sump-vent', 'ng-stomach'],
        simOverrides: { cutaway: 0.55, ngMode: 'decompression', ngShowPhCheck: true, ngTracePath: true },
      },
    ],
    routineChecks: [
      {
        title: 'Position Verification Before EVERY Use',
        detail: 'Check external cm marking at the nostril AND test gastric aspirate pH (≤ 5.5) prior to every bolus feed, medication dose, or at least once per shift during continuous feeds.',
      },
      {
        title: 'Head of Bed Elevated 30°–45°',
        detail: 'Maintain semi-recumbent positioning during feeds and for 30–60 minutes after boluses to minimize gastroesophageal reflux and aspiration pneumonia.',
      },
      {
        title: 'Nasal Pressure Injury Prevention',
        detail: 'Inspect the nasal ala daily; secure the tube freely without pulling upward or laterally against the nostril cartilage.',
      },
      {
        title: 'Water Flushes & Medication Compatibility',
        detail: 'Flush with 15–30 mL water before and after medications (one drug at a time) to prevent fine-bore tube occlusion; check pharmacy guidance before crushing modified-release tablets.',
      },
    ],
    goldenRules: [
      'NEVER rely on the "whoosh test" (injecting air while listening over the stomach) — bronchial placement transmits identical sounds and has caused fatal feeding into the lungs!',
      '1st-line confirmation is gastric aspirate pH ≤ 5.5; if unable to aspirate or pH > 5.5 (e.g., on PPIs), obtain a chest X-ray with documented 4-point safety review.',
      'NEVER insert a nasogastric tube in suspected base-of-skull fracture or severe midfacial trauma — intracranial insertion is a catastrophic complication.',
      'Always document and re-check the external length (cm mark) at the nostril — a tube pulled out by 8 cm may now sit in the esophagus.',
      'Never flush or feed down the blue air-vent pigtail of a Salem Sump tube.',
    ],
    redFlags: [
      {
        title: 'Suspected Pulmonary / Bronchial Misplacement',
        presentation: 'Sudden coughing, desaturation, respiratory distress during insertion OR feed/medication given into an unconfirmed tube; CXR shows tube curving away from midline into a bronchus.',
        immediateAction: 'DO NOT instill anything (not even a water flush). Withdraw the tube immediately, administer oxygen, monitor respiratory status, and escalate to medical team.',
      },
      {
        title: 'Tube Migration / Aspirate pH > 5.5',
        presentation: 'External cm mark has changed by >2 cm, vomiting/retching episode, or aspirate pH is 6.0+.',
        immediateAction: 'HOLD all feeds and medications immediately. Do NOT "test flush". Re-check after 30–60 min or arrange chest X-ray confirmation per hospital policy.',
      },
      {
        title: 'Severe Epistaxis or Suspected Skull-Base Injury',
        presentation: 'Heavy nasal bleeding, raccoon eyes, Battle’s sign, CSF rhinorrhea, or high resistance during nasal passage.',
        immediateAction: 'Stop insertion immediately. Never force against resistance. Apply gentle external nasal pressure if epistaxis occurs and seek senior medical/ENT review.',
      },
    ],
    quiz: [
      {
        id: 'ng-q1',
        scenario: 'You have just inserted a fine-bore NG tube for enteral feeding. Which method is the recommended FIRST-LINE bedside confirmation of gastric placement?',
        options: [
          'Inject 30 mL of air rapidly and auscultate for a bubbling "whoosh" over the epigastrium',
          'Submerge the proximal hub in a cup of water and look for air bubbles',
          'Aspirate fluid and test with CE-marked pH indicator strips targeting pH ≤ 5.5',
          'Flush 50 mL of water and see if the patient coughs',
        ],
        correctIndex: 2,
        rationale:
          'Gastric aspirate pH ≤ 5.5 is the safest validated 1st-line bedside check (with CXR as 2nd-line if no aspirate or pH > 5.5). Auscultation ("whoosh test") and water-bubbling tests are dangerously unreliable and banned by patient-safety agencies.',
        relatedLandmarkId: 'ng-stomach',
      },
      {
        id: 'ng-q2',
        scenario: 'A trauma patient arrives with periorbital bruising ("raccoon eyes"), hemotympanum, and facial fractures requiring gastric decompression. What is the safest route?',
        options: [
          'Insert a lubricated nasogastric tube gently into the wider nostril',
          'Avoid the nasal route completely and insert an Orogastric (OG) tube via the mouth',
          'Angle the NG tube sharply upward to clear the septum',
          'Use a rigid metal stylet to guide the NG tube through the nose',
        ],
        correctIndex: 1,
        rationale:
          'Signs of basal skull fracture contraindicate nasal tube insertion due to the risk of passing through a fractured cribriform plate into the cranial vault. An orogastric (OG) tube avoids the nasal roof.',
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
          'The blue pigtail is an atmospheric air vent that continuously breaks excessive vacuum against the stomach wall, preventing mucosal trauma/bleeding and tube clogging. Keep it open and elevated above stomach level.',
        relatedLandmarkId: 'ng-sump-vent',
      },
    ],
  },
  {
    id: 'pigtail',
    shortName: 'Pigtail Catheter',
    fullName: 'Pigtail Locking-Loop Drainage Catheter',
    subtitle: 'Small-bore Seldinger cavity & effusion drain',
    anatomicalRegion: 'Pleural, Peritoneal, Abscess or Renal Cavity',
    defaultCameraPos: [3.4, 1.15, 7.1],
    defaultCameraTarget: [0.85, -0.25, 0.0],
    whatIsIt:
      'A pigtail catheter is a small-bore (typically 8–14 Fr), flexible percutaneous drain whose distal tip curls into a tight circular "pigtail" loop once inside a fluid cavity (such as a pleural effusion, intra-abdominal abscess, ascites, or kidney nephrostomy). An internal locking suture string holds the coil closed so the catheter cannot accidentally slip out.',
    quickSpecs: [
      { label: 'Typical Diameter', value: '8–14 Fr (small-bore, less painful)' },
      { label: 'Placement Method', value: 'Seldinger technique (needle → wire → tube)' },
      { label: 'Retention System', value: 'Internal locking suture string + curled loop' },
      { label: 'Removal Rule', value: 'MUST unlock/cut string BEFORE pulling!' },
    ],
    indications: [
      'Uncomplicated pleural effusions or small/moderate non-traumatic pneumothorax',
      'Image-guided (ultrasound/CT) drainage of intra-abdominal, hepatic, or pelvic abscesses',
      'Percutaneous nephrostomy (relieving obstructed renal collecting system)',
      'Pericardiocentesis (pericardial effusion drainage) or refractory ascites',
    ],
    components: [
      {
        name: 'Curled Distal Pigtail Loop',
        role: 'Coils inside the fluid cavity to anchor the drain gently without sharp trauma to adjacent organs (lung, bowel, liver).',
      },
      {
        name: 'Inner-Curve Drainage Side Holes',
        role: 'Fenestrations sit along the INSIDE rim of the loop so surrounding tissue walls cannot collapse onto and seal the openings.',
      },
      {
        name: 'Internal Locking String & Hub Lock',
        role: 'A fine suture runs from the tip through the lumen to a lever/cap at the hub. Pulling and locking it cinches the tip into a secure circle.',
      },
      {
        name: '3-Way Stopcock & Drainage Bag',
        role: 'Allows switching between continuous gravity drainage, closed position, and sterile saline flushing to maintain patency.',
      },
    ],
    landmarks: [
      {
        id: 'pig-cavity',
        label: 'Target Fluid Cavity (Effusion / Abscess)',
        shortTag: 'Cavity',
        category: 'anatomy',
        position: [-1.45, 0.52, 0.0],
        cameraPos: [2.2, 1.2, 4.4],
        cameraTarget: [-0.8, 0.0, 0.0],
        description:
          'Localized fluid collection (shown here as an encapsulated pleural/abdominal fluid cavity beneath the skin, fat, and muscle wall). Image guidance (ultrasound or CT) ensures safe percutaneous entry.',
        clinicalPearl: 'Small-bore pigtails work brilliantly for thin fluid or air, but thick blood clots or viscous pus can easily occlude them — requiring regular flushes or a larger-bore drain.',
      },
      {
        id: 'pig-loop',
        label: 'Locked Pigtail Coil & Inner Fenestrations',
        shortTag: 'Coil',
        category: 'device',
        position: [-1.05, -0.58, 0.1],
        cameraPos: [0.8, 0.7, 3.3],
        cameraTarget: [-1.0, -0.2, 0.0],
        description:
          'When deployed, the flexible tip forms a soft 360° curl. Drainage holes face inward inside the loop so collapsing abscess or lung walls do not plug the ports.',
        clinicalPearl: 'Test the "Locking String" toggle in the 3D scene to see the coil straighten vs. lock — imagine pulling a locked loop through skin and muscle!',
      },
      {
        id: 'pig-string',
        label: 'Internal Locking Suture String',
        shortTag: 'String',
        category: 'safety',
        position: [0.55, 0.15, 0.12],
        cameraPos: [2.3, 1.0, 3.1],
        cameraTarget: [0.4, 0.1, 0.0],
        description:
          'A thin tensioned thread traverses the catheter from the tip back to the external locking hub. While locked, the loop resists accidental pull-out.',
        clinicalPearl: 'CRITICAL SAFETY RULE: Always release the locking latch (or cut the shaft below the hub to free the string) BEFORE removing a pigtail catheter. Pulling a locked pigtail tears internal organs and the tract!',
      },
      {
        id: 'pig-skin-entry',
        label: 'Skin Entry, Securing Suture & Dressing',
        shortTag: 'Entry',
        category: 'anatomy',
        position: [0.88, 0.25, 0.0],
        cameraPos: [2.9, 1.1, 3.2],
        cameraTarget: [0.85, 0.2, 0.0],
        description:
          'Because pigtails are small-bore (8–14 Fr), the entry tract is tiny and far less painful than large surgical drains, but external tubing kinks easily at the skin exit.',
        clinicalPearl: 'Use a suture-free adhesive stabilization device or tension-free U-loop taping so the soft shaft never bends sharply at the skin.',
      },
      {
        id: 'pig-stopcock',
        label: '3-Way Stopcock & Hub Lock',
        shortTag: '3-Way',
        category: 'device',
        position: [2.25, 0.0, 0.0],
        cameraPos: [3.8, 0.9, 3.0],
        cameraTarget: [2.1, 0.0, 0.0],
        description:
          'The OFF arrow on a 3-way tap points to whichever port is CLOSED. During normal drainage, OFF points to the side flush port so fluid flows freely straight from patient to bag.',
        clinicalPearl: 'Double-check tap orientation after every flush! Leaving the tap turned OFF to the patient silently stops all drainage.',
      },
    ],
    operationSteps: [
      {
        id: 'pig-step-1',
        stepNumber: 1,
        title: 'Seldinger Insertion Straightened Over Guidewire',
        summary: 'During insertion, a stiff inner trocar/cannula holds the pigtail straight as it tracks smoothly over a guidewire into the cavity.',
        physiology:
          'Using ultrasound/CT guidance, a needle enters the collection, a J-tip guidewire is threaded in, the tract is dilated, and the straightened pigtail slides gently over the wire with minimal tissue trauma.',
        cameraPos: [3.7, 1.3, 4.9],
        cameraTarget: [0.0, 0.0, 0.0],
        highlightLandmarkIds: ['pig-cavity', 'pig-skin-entry'],
        simOverrides: { cutaway: 0.65, pigtailLocked: false, pigtailTapOpen: false },
      },
      {
        id: 'pig-step-2',
        stepNumber: 2,
        title: 'Pull & Lock the Internal Suture Loop',
        summary: 'Once the guidewire is withdrawn, pulling the internal string curls the tip into a protective circle and locks it at the hub.',
        physiology:
          'The coiled loop gently cushions nearby structures (like lung parenchyma or bowel) while anchoring the drain inside the cavity. Notice how the drainage eyelets sit safely on the inner curve.',
        cameraPos: [1.4, 0.9, 3.8],
        cameraTarget: [-0.85, -0.15, 0.0],
        highlightLandmarkIds: ['pig-loop', 'pig-string'],
        simOverrides: { cutaway: 0.72, pigtailLocked: true, pigtailTapOpen: false },
      },
      {
        id: 'pig-step-3',
        stepNumber: 3,
        title: 'Continuous Gravity Drainage & 3-Way Tap Patency',
        summary: 'Open the 3-way stopcock toward the collection bag (OFF facing flush port) to allow steady fluid evacuation.',
        physiology:
          'Because small-bore lumens have higher resistance to thick fluid (Poiseuille’s law), scheduled sterile normal saline flushes (e.g., 5–10 mL per medical order for abscess drains — NEVER inject air into pleural drains!) prevent fibrinous occlusion.',
        cameraPos: [4.2, 1.3, 4.9],
        cameraTarget: [0.4, 0.0, 0.0],
        highlightLandmarkIds: ['pig-stopcock', 'pig-cavity'],
        simOverrides: { cutaway: 0.55, pigtailLocked: true, pigtailTapOpen: true },
      },
      {
        id: 'pig-step-4',
        stepNumber: 4,
        title: 'Safe Removal — ALWAYS Unlock Before Pulling!',
        summary: 'Release the locking latch (or cut the shaft to sever the internal string) so the coil uncurls straight before gentle withdrawal.',
        physiology:
          'If you pull without releasing the internal suture, the rigid locked loop acts like a grappling hook inside the cavity, causing severe pain, tissue tearing, or internal bleeding. Toggle Unlock in the controls to observe the string slacken and the tip straighten!',
        cameraPos: [2.4, 1.1, 4.2],
        cameraTarget: [-0.3, -0.1, 0.0],
        highlightLandmarkIds: ['pig-string', 'pig-loop'],
        simOverrides: { cutaway: 0.68, pigtailLocked: false, pigtailTapOpen: false },
      },
    ],
    routineChecks: [
      {
        title: 'Verify 3-Way Tap Orientation',
        detail: 'Check at every round that the OFF arm points to the capped flush port (not toward the patient or bag), and keep the collection bag below cavity level.',
      },
      {
        title: 'Output Trend, Color & Clarity',
        detail: 'Track 24-hour output volume and appearance (serous, purulent, bilious, bloody). Sudden drop to zero often signals kinking/blockage rather than empty cavity.',
      },
      {
        title: 'Patency & Ordered Flushes',
        detail: 'Inspect for kinks at the skin dressing. Perform aseptic saline flushes strictly per physician order (usually for abscess/nephrostomy drains; pleural drains require strict airtight technique).',
      },
      {
        title: 'Dressing & Pericatheter Leakage',
        detail: 'Check for erythema, purulence, or fluid leaking around the skin site — pericatheter leakage is a classic clue that the lumen is blocked!',
      },
    ],
    goldenRules: [
      'NEVER pull out a pigtail catheter without first unlocking the hub latch (or cutting the catheter shaft to release the internal locking string)!',
      'Always check the 3-way stopcock — the lever labeled OFF points to the CLOSED port.',
      'For pleural pigtails, connect to an Underwater Seal Drain (or Heimlich valve), NOT an open drainage bag — and never introduce room air during flushing!',
      'Pericatheter fluid leaking onto the dressing usually means the narrow catheter lumen is kinked or clogged inside.',
      'If removing a pleural pigtail, withdraw during expiration/Valsalva and apply an immediate airtight occlusive dressing, just like an ICC.',
    ],
    redFlags: [
      {
        title: 'Resistance & Severe Pain During Removal',
        presentation: 'Strong tug resistance or sharp internal pain when attempting to withdraw a pigtail drain.',
        immediateAction: 'STOP pulling immediately! Confirm the locking string is fully released/cut. Never tug forcefully against a locked loop — contact interventional radiology or the senior surgical team.',
      },
      {
        title: 'Fresh Frank Blood or Hemodynamic Drop',
        presentation: 'Sudden bright red blood filling the tubing/bag accompanied by tachycardia, hypotension, or worsening flank/abdominal/chest pain.',
        immediateAction: 'Escalate immediately to senior doctor/IR, check vitals and hemoglobin, keep IV access patent, and avoid removing the catheter (it may be tamponading the tract).',
      },
      {
        title: 'Abrupt Cessation of Output + Fever/Sepsis',
        presentation: 'Abscess or nephrostomy drain output abruptly drops to zero, leaking around skin, with new rigors, fever, or flank/abdominal tenderness.',
        immediateAction: 'Check tubing for kinks and verify 3-way tap is open. Escalate promptly for ordered gentle flush, imaging, or urgent IR replacement to prevent urosepsis/septic shock.',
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
          'The internal suture thread locks the distal tip into a firm circle. Failing to release or cut the locking string pulls a locked coil through organs and tissues, risking hemorrhage and tissue laceration.',
        relatedLandmarkId: 'pig-string',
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
          'On a 3-way tap, the tab marked OFF closes that specific channel. Pointing OFF to the capped side port opens a direct path from the patient cavity to the collection bag.',
        relatedLandmarkId: 'pig-stopcock',
      },
      {
        id: 'pig-q3',
        scenario: 'A patient with an intra-abdominal abscess pigtail develops fluid soaking the dressing around the skin entry while bag output drops to 0 mL over 6 hours. What is the most likely cause?',
        options: [
          'The abscess has completely resolved and healed',
          'The small-bore catheter lumen is kinked or occluded with thick debris, forcing fluid around the outside of the tract',
          'The internal locking loop has dissolved',
          'The patient drank too much water',
        ],
        correctIndex: 1,
        rationale:
          'Small-bore pigtails easily clog with thick pus or fibrin. When the lumen blocks, pressurized fluid tracks around the outside of the catheter onto the dressing. Check for kinks/closed tap and contact the team regarding an ordered saline flush.',
        relatedLandmarkId: 'pig-cavity',
      },
    ],
  },
  {
    id: 'epidural',
    shortName: 'Epidural Catheter',
    fullName: 'Lumbar Epidural Analgesia & Spinal Anatomy',
    subtitle: 'Extradural nerve-root regional analgesia',
    anatomicalRegion: 'Lumbar Spine (L3–L4 / L4–L5) · Epidural Space',
    defaultCameraPos: [4.0, 1.15, 7.2],
    defaultCameraTarget: [0.55, 0.05, 0.0],
    whatIsIt:
      'An epidural catheter is a very fine, flexible, yellow-coded tube threaded into the epidural space — a narrow potential space OUTSIDE the dura mater surrounding the spinal dural sac. A continuous infusion of local anesthetic (often combined with a low-dose opioid) bathes the exiting spinal nerve roots to deliver targeted segmental pain relief without general anesthesia.',
    quickSpecs: [
      { label: 'Target Plane', value: 'Epidural space (OUTSIDE dura mater)' },
      { label: 'Line Color Code', value: 'YELLOW (ISO 80369-6 NRFit — NEVER IV!)' },
      { label: 'Needle Technique', value: 'Tuohy needle · Loss of Resistance' },
      { label: 'Core Monitoring', value: 'BP, sensory level (ice), Bromage motor score' },
    ],
    indications: [
      'Labor and delivery analgesia (gold-standard pain relief preserving alertness)',
      'Major thoracic, abdominal, pelvic, or lower-limb surgical analgesia (reduces systemic opioid need and improves coughing/mobilization)',
      'Pain management in multiple rib fractures (prevents splinting and pneumonia)',
      'Targeted chronic radicular pain interventions (epidural steroid injection)',
    ],
    components: [
      {
        name: 'Tuohy Needle (Insertion Only)',
        role: '16–18G hollow needle with a blunt curved Huber tip designed to push aside (not slice) the dura mater and steer the catheter upward into the epidural space.',
      },
      {
        name: 'Epidural Catheter (ISO Yellow Line)',
        role: 'Fine graduated catheter threaded 3–5 cm cephalad into the epidural space. Distinctively labeled YELLOW with dedicated NRFit connectors to prevent fatal IV mix-ups.',
      },
      {
        name: 'Bacterial Flat Filter (0.2 µm)',
        role: 'Inline antimicrobial filter connected outside the skin to prevent bacterial contamination of the central neuraxial space.',
      },
      {
        name: 'Dedicated Yellow Infusion Pump (PCEA)',
        role: 'Locked epidural pump delivering continuous background infusion + patient-controlled boluses of dilute local anesthetic ± opioid.',
      },
    ],
    landmarks: [
      {
        id: 'epi-ligaments',
        label: 'Ligamentum Flavum (Loss-of-Resistance Zone)',
        shortTag: 'Lig. Flav.',
        category: 'anatomy',
        position: [0.95, 0.05, 0.0],
        cameraPos: [3.2, 0.9, 3.6],
        cameraTarget: [0.7, 0.05, 0.0],
        description:
          'Advancing posteriorly to anteriorly, the Tuohy needle passes through: Skin → Subcutaneous fat → Supraspinous ligament → Interspinous ligament → dense elastic Ligamentum Flavum.',
        clinicalPearl: 'Ligamentum flavum gives firm gritty resistance on the syringe plunger; the instant the tip exits its front surface into the epidural space, the plunger yields suddenly ("Loss of Resistance").',
      },
      {
        id: 'epi-space',
        label: 'Epidural Space (Fat, Veins & Yellow Catheter)',
        shortTag: 'Epidural',
        category: 'device',
        position: [0.42, 0.25, 0.0],
        cameraPos: [2.7, 1.1, 3.3],
        cameraTarget: [0.35, 0.2, 0.0],
        description:
          'Potential space between the ligamentum flavum and the dura mater containing epidural fat, lymphatics, and the valveless Batson’s venous plexus. The yellow catheter rests here — NEVER inside the CSF!',
        clinicalPearl: 'Epidural vs. Spinal: Epidural goes OUTSIDE the dura (larger volume, slower onset 15–20 min, continuous catheter); Spinal punctures the dura INTO the CSF (tiny volume, rapid dense block).',
      },
      {
        id: 'epi-dura',
        label: 'Dura Mater & Subarachnoid Space (CSF)',
        shortTag: 'Dura/CSF',
        category: 'safety',
        position: [-0.08, 0.0, 0.0],
        cameraPos: [2.4, 0.9, 3.4],
        cameraTarget: [-0.1, 0.0, 0.0],
        description:
          'Tough fibrous outer meningeal sleeve enclosing the arachnoid mater and clear cerebrospinal fluid (CSF). Accidental puncture causes CSF leak → classic positional Post-Dural Puncture Headache (worse upright, better lying flat).',
        clinicalPearl: 'If local anesthetic in an epidural dose is accidentally injected into the CSF, it causes a catastrophic "High / Total Spinal" (apnea, severe hypotension, loss of consciousness).',
      },
      {
        id: 'epi-cord',
        label: 'Spinal Cord (Ends L1/L2) & Cauda Equina',
        shortTag: 'Nerves',
        category: 'anatomy',
        position: [-0.15, 1.25, 0.0],
        cameraPos: [3.2, 1.6, 4.2],
        cameraTarget: [-0.1, 0.9, 0.0],
        description:
          'In adults, the solid spinal cord terminates at the conus medullaris around L1–L2. Below this level, mobile cauda equina nerve roots float in CSF, making L3–L4 / L4–L5 safest for lumbar neuraxial access.',
        clinicalPearl: 'Local anesthetic diffuses across dural cuffs to block exiting spinal nerve roots (pain fibers first, then sympathetic & motor fibers depending on concentration).',
      },
      {
        id: 'epi-catheter-hub',
        label: 'Yellow NRFit Line & Filter',
        shortTag: 'Yellow Line',
        category: 'safety',
        position: [2.25, 0.25, 0.0],
        cameraPos: [4.0, 1.0, 3.6],
        cameraTarget: [1.8, 0.2, 0.0],
        description:
          'Universally color-coded YELLOW with dedicated non-Luer NRFit connectors and clear "EPIDURAL ONLY" labels.',
        clinicalPearl: 'Wrong-route drug errors (injecting IV drugs epidurally or epidural bupivacaine intravenously → cardiac arrest!) are preventable Never Events. Trace the line from pump to back every single time!',
      },
    ],
    operationSteps: [
      {
        id: 'epi-step-1',
        stepNumber: 1,
        title: 'Layered Lumbar Spine Anatomy',
        summary: 'Understand the exact layers from posterior to anterior: skin → supraspinous & interspinous ligaments → ligamentum flavum → epidural space → dura mater → CSF & cauda equina.',
        physiology:
          'In adults, the spinal cord ends at L1/L2. Placing a lumbar epidural at L3–L4 or L4–L5 keeps the needle safely below the conus medullaris while targeting lower-thoracic/lumbar/sacral dermatomes.',
        cameraPos: [4.8, 1.5, 5.2],
        cameraTarget: [0.0, 0.2, 0.0],
        highlightLandmarkIds: ['epi-cord', 'epi-dura'],
        simOverrides: { cutaway: 0.6, epiduralPhase: 0, epiduralBoneCutaway: true },
      },
      {
        id: 'epi-step-2',
        stepNumber: 2,
        title: 'Tuohy Needle Engages Ligamentum Flavum',
        summary: 'A curved-tip Tuohy needle advances midline between two spinous processes until firm resistance is felt in the ligamentum flavum.',
        physiology:
          'A low-friction syringe filled with saline (or air) is attached. While the needle tip sits inside the dense ligamentum flavum, gentle pressure on the plunger meets solid resistance.',
        cameraPos: [3.8, 0.9, 3.9],
        cameraTarget: [0.8, 0.05, 0.0],
        highlightLandmarkIds: ['epi-ligaments'],
        simOverrides: { cutaway: 0.55, epiduralPhase: 1, epiduralBoneCutaway: true },
      },
      {
        id: 'epi-step-3',
        stepNumber: 3,
        title: 'Loss of Resistance — Entering the Epidural Space',
        summary: 'Millimeter-by-millimeter advance exits the ligamentum flavum into the epidural space: the syringe plunger suddenly gives way, stopping BEFORE the dura mater.',
        physiology:
          'The curved Huber tip gently deflects the tough dura mater away rather than puncturing it. Zero CSF flow confirms extradural placement (aspirating CSF would indicate an inadvertent dural puncture).',
        cameraPos: [3.1, 0.85, 3.5],
        cameraTarget: [0.35, 0.1, 0.0],
        highlightLandmarkIds: ['epi-space', 'epi-dura'],
        simOverrides: { cutaway: 0.65, epiduralPhase: 2, epiduralBoneCutaway: true },
      },
      {
        id: 'epi-step-4',
        stepNumber: 4,
        title: 'Thread Yellow Catheter & Bathe Spinal Nerve Roots',
        summary: 'The Tuohy needle is removed over the fine yellow catheter, and dilute local anesthetic diffuses across exiting spinal nerve roots.',
        physiology:
          'Local anesthetics block voltage-gated Na+ channels on sensory pain fibers (A-delta and C fibers) first, providing targeted segmental analgesia. Sympathetic blockade causes vasodilation (monitor BP!) and higher doses can cause motor weakness (check Bromage score!).',
        cameraPos: [4.2, 1.3, 4.8],
        cameraTarget: [0.2, 0.2, 0.0],
        highlightLandmarkIds: ['epi-space', 'epi-catheter-hub', 'epi-cord'],
        simOverrides: { cutaway: 0.65, epiduralPhase: 3, epiduralBoneCutaway: true },
      },
    ],
    routineChecks: [
      {
        title: 'Motor Block Assessment (Bromage Scale)',
        detail: 'Check ability to lift straight legs, bend knees, and move ankles regularly (e.g., every 1–4 hrs). Progressive dense leg weakness is a major warning sign of excessive block or epidural hematoma!',
      },
      {
        title: 'Sensory Block Height (Cold / Ice Test)',
        detail: 'Map upper and lower dermatomal levels bilaterally using cold spray or ice. Rising sensory level above T4 risks bradycardia, hypotension, and respiratory compromise.',
      },
      {
        title: 'Hemodynamics & Bladder Assessment',
        detail: 'Monitor blood pressure and heart rate closely (sympathetic blockade causes vasodilation → hypotension). Monitor urinary output closely as sacral parasympathetic block frequently causes silent urinary retention.',
      },
      {
        title: 'Anticoagulation Timing & Site Check',
        detail: 'Inspect the back insertion site for redness/pus/tenderness and confirm catheter depth mark. NEVER remove an epidural catheter without verifying anticoagulant hold windows (e.g., LMWH/heparin/DOAC timing) to prevent spinal hematoma!',
      },
    ],
    goldenRules: [
      'YELLOW LINE = EPIDURAL ONLY! Always trace the line physically from infusion pump to the patient’s back; never administer IV drugs through it or epidural drugs IV.',
      'Check anticoagulant timing BEFORE both insertion AND removal of an epidural catheter (e.g., wait ≥12 hr after prophylactic LMWH or ≥24 hr after therapeutic LMWH — verify local protocol).',
      'New severe back pain + worsening leg weakness (increasing Bromage score) + bowel/bladder dysfunction = EMERGENCY MRI to rule out Epidural Hematoma or Abscess (decompress within 8 hours to save walking!).',
      'Always document catheter tip integrity (intact blue/black tip marker) upon removal.',
      'Have functional IV access in place at all times while an epidural is running in case of sudden hypotension or Local Anesthetic Systemic Toxicity (LAST).',
    ],
    redFlags: [
      {
        title: 'Epidural Hematoma or Abscess (Spinal Cord Compression)',
        presentation: 'New severe localized back pain, progressive lower-limb weakness (worsening Bromage score even after pausing infusion), numbness, or bowel/bladder incontinence (fever/erythema in abscess).',
        immediateAction: 'STOP epidural infusion immediately and escalate as a neurosurgical/anesthetic emergency for urgent MRI spine. Surgical decompression within hours is critical to prevent permanent paraplegia.',
      },
      {
        title: 'High / Total Spinal Block',
        presentation: 'Rapidly ascending numbness/weakness into hands/arms, difficulty breathing/speaking, severe hypotension, bradycardia, or loss of consciousness (often after a bolus).',
        immediateAction: 'STOP epidural infusion immediately, call emergency response/anesthesia, support airway/ventilation with 100% O2, elevate legs/give IV fluids & vasopressors per protocol.',
      },
      {
        title: 'Local Anesthetic Systemic Toxicity (LAST)',
        presentation: 'Catheter migration into an epidural vein → metallic taste, perioral numbness, tinnitus, agitation, seizures, progressing to ventricular arrhythmias / cardiac arrest.',
        immediateAction: 'STOP infusion immediately, call emergency code, secure airway & 100% O2, suppress seizures (benzodiazepine), and administer 20% Intravenous Lipid Emulsion (Intralipid) per LAST protocol!',
      },
    ],
    quiz: [
      {
        id: 'epi-q1',
        scenario: 'A post-op patient with a lumbar epidural running for 24 hours develops new severe mid-back pain and is suddenly unable to lift either leg off the bed (Bromage grade 3), whereas 2 hours ago they could easily bend their knees. What is your FIRST action?',
        options: [
          'Give an extra epidural bolus for the severe back pain',
          'Reassure the patient that heavy legs are normal and reassess in 4 hours',
          'STOP the epidural infusion immediately and urgently escalate to the anesthetic/surgical team to rule out epidural hematoma',
          'Immediately pull out the epidural catheter yourself before calling anyone',
        ],
        correctIndex: 2,
        rationale:
          'New severe back pain with abrupt worsening motor block is a classic red flag for epidural hematoma compressing the spinal cord. Stop the infusion and summon urgent anesthetic/neurosurgical evaluation for emergency MRI — do NOT blindly pull the catheter before checking coagulation status!',
        relatedLandmarkId: 'epi-space',
      },
      {
        id: 'epi-q2',
        scenario: 'What is the fundamental anatomical difference between an Epidural block and a Spinal (subarachnoid) block?',
        options: [
          'An epidural catheter sits OUTSIDE the dura mater in the epidural space; a spinal needle pierces the dura mater into the CSF',
          'An epidural goes inside the spinal cord itself; a spinal goes into muscle',
          'An epidural uses yellow saline only; a spinal uses antibiotics',
          'There is no anatomical difference — only the patient’s position differs',
        ],
        correctIndex: 0,
        rationale:
          'Epidural analgesia targets the potential extradural space outside the dura mater (larger volumes, continuous catheter possible, slower onset). A spinal block intentionally punctures the dura mater to inject a small volume directly into cerebrospinal fluid.',
        relatedLandmarkId: 'epi-dura',
      },
      {
        id: 'epi-q3',
        scenario: 'Before removing a patient’s lumbar epidural catheter on post-op day 3, what essential medication chart check MUST you perform?',
        options: [
          'Check when the patient last received paracetamol',
          'Verify the timing of all anticoagulants (e.g., prophylactic or therapeutic LMWH, heparin, DOACs) and platelet/coag status',
          'Ensure the patient has eaten breakfast',
          'Confirm a proton pump inhibitor was given 1 hour earlier',
        ],
        correctIndex: 1,
        rationale:
          'Catheter removal carries almost the same risk of epidural venous bleeding and catastrophic spinal hematoma as insertion! Strict anticoagulant hold intervals must be verified before pulling the catheter and before restarting the next dose.',
        relatedLandmarkId: 'epi-catheter-hub',
      },
    ],
  },
];
