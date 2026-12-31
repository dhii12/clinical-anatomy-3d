import { ClinicalModule } from '../types';

export const PHYSIO_MODULES: ClinicalModule[] = [
  {
    id: 'achilles-tendinosis',
    discipline: 'physio',
    badgeText: 'Physio Preview',
    shortName: 'Achilles Tendinosis',
    fullName: 'Achilles Tendinosis (Mid-Portion Tendinopathy)',
    subtitle: 'Degenerative collagen overload, watershed anatomy & progressive tendon loading',
    anatomicalRegion: 'Posterior Ankle · 2–6 cm Proximal to Calcaneus',
    whatIsIt:
      'Achilles tendinosis (clinically grouped under Achilles tendinopathy) is a load-related, failed-healing degeneration of the Achilles tendon rather than classic acute inflammation ("tendinitis"). Repeated tensile overload exceeding the tendon’s recovery capacity disrupts parallel Type-I collagen bundles, increases hydrophilic ground substance, triggers neovascular ingrowth, and produces a characteristic fusiform thickening 2–6 cm above the heel bone.',
    plates: [
      {
        id: 'achilles-anatomy',
        label: 'Anatomical Cutaway & Watershed Zone',
        shortLabel: '1. Anatomy',
        imageSrc: './media/physio/achilles-anatomy.jpg',
        alt: 'Photorealistic sagittal-posterior anatomical cutaway of the lower leg showing the gastrocnemius, soleus, Achilles tendon mid-portion watershed zone, Kager fat pad, retrocalcaneal bursa, and calcaneal insertion.',
        caption:
          'Sagittal-posterior lower-leg anatomy illustrating the triceps surae, hypovascular 2–6 cm watershed zone, Kager’s fat pad, retrocalcaneal bursa, and calcaneal enthesis.',
      },
      {
        id: 'achilles-pathology',
        label: 'Healthy Tendon vs. Tendinosis Pathology',
        shortLabel: '2. Pathology',
        imageSrc: './media/physio/achilles-pathology.jpg',
        alt: 'Split photorealistic medical comparison showing a sleek healthy Achilles tendon with tightly aligned parallel Type-I collagen fibrils on the left versus fusiform tendinosis thickening with neovascularity and disorganised collagen on the right.',
        caption:
          'Side-by-side macro & histological comparison: healthy parallel Type-I collagen (left) versus degenerative tendinosis with fusiform thickening, disorganised matrix, plump tenocytes, and neovessels (right).',
      },
      {
        id: 'achilles-rehab',
        label: 'Progressive Rehab: Straight-Knee vs. Bent-Knee Loading',
        shortLabel: '3. Rehab Loading',
        imageSrc: './media/physio/achilles-rehab.jpg',
        alt: 'Dual clinical physiotherapy demonstration comparing straight-knee eccentric heel drop targeting gastrocnemius (left) with bent-knee heel loading targeting deep soleus (right).',
        caption:
          'Targeted triceps surae loading: straight-knee heel raises/drops bias the biarticular gastrocnemius (left), while ~30–40° knee flexion shifts mechanical load onto the deep soleus (right).',
      },
    ],
    quickSpecs: [
      { label: 'Classic Site', value: 'Mid-portion: 2–6 cm proximal to calcaneus' },
      { label: 'Core Pathology', value: 'Collagen disorganisation (NOT acute inflammation)' },
      { label: 'Key Clinical Signs', value: 'Morning stiffness · Warm-up effect · Arc Sign' },
      { label: '1st-Line Treatment', value: 'Progressive loading (HSR / Eccentric — never full rest)' },
    ],
    indicationsTitle: 'Common Drivers & Risk Factors',
    indications: [
      'Sudden training load spikes (rapid jump in running mileage, speed work, hills, or return after time off)',
      'Reduced calf plantarflexor strength or endurance (especially deep soleus capacity)',
      'Stiff ankle dorsiflexion or abrupt footwear changes (e.g., sudden switch to zero-drop shoes or carbon plates)',
      'Systemic & metabolic modifiers: age > 35, elevated BMI, diabetes, dyslipidaemia, or menopause-related tendon changes',
      'Medication-associated risk: fluoroquinolone antibiotics (e.g., ciprofloxacin) and systemic/local corticosteroids',
    ],
    componentsTitle: 'Key Anatomical & Pathological Structures',
    components: [
      {
        name: 'Triceps Surae (Gastrocnemius & Soleus)',
        role: 'Gastrocnemius crosses both knee and ankle (strongest with knee straight); deep soleus crosses only the ankle and absorbs ~60–70% of vertical running propulsion forces.',
      },
      {
        name: 'Mid-Portion Watershed Zone (2–6 cm)',
        role: 'Area of lowest intrinsic blood supply and highest torsional fibre twist (~90° spiral rotation) — making it the prime location for mid-portion tendinosis and rupture.',
      },
      {
        name: 'Paratenon (No True Synovial Sheath)',
        role: 'Thin, richly innervated, vascular connective tissue envelope surrounding the tendon that provides extrinsic nutrition and glides smoothly unless scarred.',
      },
      {
        name: 'Kager’s Fat Pad & Retrocalcaneal Bursa',
        role: 'Deep shock-absorbing fat triangle and fluid bursa cushioning the distal tendon against the posterosuperior calcaneus — critical in differentiating insertional pain & bursitis.',
      },
    ],
    landmarks: [
      {
        id: 'ach-triceps',
        plateId: 'achilles-anatomy',
        label: 'Gastrocnemius & Soleus (Triceps Surae)',
        shortTag: 'Calf',
        category: 'anatomy',
        x: 49,
        y: 14,
        zoom: 1.85,
        description:
          'The superficial two-headed gastrocnemius merges with the deeper, broad soleus to form the Achilles aponeurosis — the largest and strongest tendon in the human body, withstanding loads up to 6–8× body weight during running.',
        clinicalPearl:
          'Always test AND train both muscles: straight-knee raises stress gastrocnemius, while bent-knee (~35°) raises isolate the deeper soleus.',
      },
      {
        id: 'ach-watershed',
        plateId: 'achilles-anatomy',
        label: 'Hypovascular Watershed Zone (2–6 cm)',
        shortTag: 'Watershed',
        category: 'safety',
        x: 44,
        y: 50,
        zoom: 2.05,
        description:
          'Located 2–6 cm proximal to the calcaneal insertion, where blood supply from the musculotendinous junction and calcaneal bone reaches its lowest overlap and tendon fibres spiral ~90°.',
        clinicalPearl:
          'Positive Arc Sign: pinch the tender mid-portion nodule — if the nodule glides up and down as the patient plantarflexes/dorsiflexes, the pathology is intrinsic to the tendon (not the paratenon).',
      },
      {
        id: 'ach-kager',
        plateId: 'achilles-anatomy',
        label: 'Kager’s Fat Pad',
        shortTag: 'Fat Pad',
        category: 'anatomy',
        x: 48,
        y: 61,
        zoom: 2.1,
        description:
          'Triangular adipose cushion anterior to the Achilles tendon that lubricates the subtendinous region, distributes pressure inside the retrocalcaneal bursa, and houses vessels feeding the anterior tendon surface.',
        clinicalPearl:
          'In chronic tendinopathy, blood vessels and accompanying nociceptive nerve fibres commonly sprout into the ventral Achilles from Kager’s fat pad.',
      },
      {
        id: 'ach-bursa-enthesis',
        plateId: 'achilles-anatomy',
        label: 'Retrocalcaneal Bursa & Calcaneal Enthesis',
        shortTag: 'Insertion',
        category: 'safety',
        x: 44,
        y: 79,
        zoom: 2.1,
        description:
          'Distal fibrocartilaginous tendon insertion onto the posterior calcaneus, cushioned deeply by the retrocalcaneal bursa.',
        clinicalPearl:
          'CRITICAL REHAB DISTINCTION: Pain directly at the heel bone (<2 cm) is INSERTIONAL tendinopathy — deep dorsiflexion compresses the tendon against the calcaneus, so perform heel raises on FLAT GROUND (not off a step edge)!',
      },
      {
        id: 'ach-healthy-collagen',
        plateId: 'achilles-pathology',
        label: 'Healthy Parallel Type-I Collagen Matrix',
        shortTag: 'Healthy',
        category: 'anatomy',
        x: 15,
        y: 50,
        zoom: 1.9,
        description:
          'Healthy Achilles tissue features tightly packed, parallel Type-I collagen bundles aligned along the tensile axis with sparse, flat, spindle-shaped tenocytes and minimal ground substance.',
        clinicalPearl:
          'Healthy tendon behaves like a stiff elastic spring — storing and returning mechanical energy cleanly during running and jumping.',
      },
      {
        id: 'ach-degen-nodule',
        plateId: 'achilles-pathology',
        label: 'Fusiform Tendinosis & Neovascularisation',
        shortTag: 'Tendinosis',
        category: 'safety',
        x: 66,
        y: 51,
        zoom: 2.0,
        description:
          'Visible focal spindle-shaped thickening of the mid-portion tendon. Internally, failed healing produces fragmented Type-III collagen, water-binding proteoglycans (swelling), plump reactive tenocytes, and ingrowth of fine neovessels with accompanying nerve endings.',
        clinicalPearl:
          'Cook & Purdam Continuum: Reactive tendinopathy can reverse with load management; even in degenerative tendinosis, the healthy "doughnut" of surrounding aligned fibres adapts strongly to progressive heavy loading ("treat the doughnut, not the hole").',
      },
      {
        id: 'ach-gastroc-load',
        plateId: 'achilles-rehab',
        label: 'Straight-Knee Loading (Gastrocnemius Bias)',
        shortTag: 'Gastroc',
        category: 'device',
        x: 30,
        y: 44,
        zoom: 1.85,
        description:
          'Performing slow, controlled heel raises or Alfredson eccentric drops with the knee fully extended places peak mechanical tension across the biarticular gastrocnemius and Achilles tendon.',
        clinicalPearl:
          'Move slowly (e.g., 3 seconds up, 3 seconds down) with added load (backpack or seated/standing calf machine) as capacity improves — Heavy Slow Resistance (HSR) equals or beats eccentric-only protocols for patient satisfaction.',
      },
      {
        id: 'ach-soleus-load',
        plateId: 'achilles-rehab',
        label: 'Bent-Knee Loading (Soleus Bias & Controlled Range)',
        shortTag: 'Soleus',
        category: 'device',
        x: 76,
        y: 52,
        zoom: 1.85,
        description:
          'Flexing the knee ~30–40° puts the gastrocnemius into active insufficiency so the deep soleus carries the load. Stopping near neutral/step level avoids aggressive end-range compression when the tendon is irritable or insertional.',
        clinicalPearl:
          'Follow the Silbernagel Pain-Monitoring Model: mild discomfort up to 3–4/10 during exercise is safe provided pain and morning stiffness settle back to baseline within 24 hours.',
      },
    ],
    operationSteps: [
      {
        id: 'ach-step-1',
        stepNumber: 1,
        title: 'Anatomical Vulnerability in the 2–6 cm Watershed Zone',
        summary:
          'The gastrocnemius and soleus fuse into a spiralling tendon whose mid-portion (2–6 cm above the calcaneus) has the poorest blood flow and highest shear stress.',
        physiology:
          'During running, Achilles tensile load hits 6–8× body weight. If sudden volume or speed spikes outpace tenocyte repair capacity, micro-damage accumulates right in this watershed zone.',
        plateId: 'achilles-anatomy',
        focusX: 46,
        focusY: 48,
        zoom: 1.75,
        highlightLandmarkIds: ['ach-watershed', 'ach-triceps'],
        stateCallout: {
          title: 'Watershed Zone (2–6 cm above heel)',
          detail: 'Confirm mid-portion vs. insertional location early — it dictates whether heel drops below neutral are safe.',
          tone: 'info',
        },
      },
      {
        id: 'ach-step-2',
        stepNumber: 2,
        title: 'Tendinosis vs. "Tendinitis" — Why Rest & Anti-Inflammatories Fail',
        summary:
          'Histology reveals disorganised collagen, swollen proteoglycan matrix, plump tenocytes, and neovessels — NOT a classic acute inflammatory neutrophil infiltrate.',
        physiology:
          'Complete rest rapidly deconditions the remaining healthy collagen ("stress shielding"), so pain returns the moment the person runs again. Corticosteroid injections may briefly mask pain but weaken collagen and increase rupture risk.',
        plateId: 'achilles-pathology',
        focusX: 68,
        focusY: 50,
        zoom: 1.7,
        highlightLandmarkIds: ['ach-degen-nodule', 'ach-healthy-collagen'],
        stateCallout: {
          title: 'Treat the Healthy Doughnut, Not the Degenerative Hole',
          detail: 'Tendon structure rarely looks "normal" on ultrasound quickly, yet function and pain recover remarkably through progressive loading.',
          tone: 'warning',
        },
      },
      {
        id: 'ach-step-3',
        stepNumber: 3,
        title: 'Clinical Examination & Ruling Out Rupture',
        summary:
          'Confirm mid-portion tendinopathy with localised pinch tenderness, Arc Sign, Royal London Hospital Test, and single-leg heel raise endurance — ALWAYS screen with a Thompson test if onset was acute.',
        physiology:
          'Classic history: sharp morning stiffness on first steps out of bed that "warms up" during activity, then aches later or the following morning. Royal London test: tenderness palpated in neutral diminishes noticeably on maximum ankle dorsiflexion.',
        plateId: 'achilles-anatomy',
        focusX: 45,
        focusY: 66,
        zoom: 1.85,
        highlightLandmarkIds: ['ach-watershed', 'ach-bursa-enthesis'],
        stateCallout: {
          title: 'Bedside Differentiation Check',
          detail: 'Mid-portion (2–6 cm): positive Arc Sign. Insertional (<2 cm): tender directly on calcaneal tuberosity ± retrocalcaneal bursitis.',
          tone: 'info',
        },
      },
      {
        id: 'ach-step-4',
        stepNumber: 4,
        title: 'Progressive 4-Stage Loading (Gastrocnemius + Soleus)',
        summary:
          'Rehabilitate systematically: (1) Load management & isometrics → (2) Heavy Slow Resistance / Eccentric (straight + bent knee) → (3) Energy-storage plyometrics → (4) Graded return to running.',
        physiology:
          'Mechanical tension drives mechanotransduction — signalling tenocytes to synthesise stiffer, better-aligned collagen and increasing calf-muscle force capacity. Progress over 12+ weeks using the 24-hour pain-monitoring rule.',
        plateId: 'achilles-rehab',
        focusX: 52,
        focusY: 54,
        zoom: 1.25,
        highlightLandmarkIds: ['ach-gastroc-load', 'ach-soleus-load'],
        stateCallout: {
          title: 'Silbernagel Pain-Monitoring Guide',
          detail: 'Pain ≤ 3–4/10 during loading is acceptable if next-morning stiffness stays stable and settles within 24 hours.',
          tone: 'success',
        },
      },
    ],
    scenarios: [
      {
        id: 'ach-sc-watershed',
        label: 'Watershed Zone',
        plateId: 'achilles-anatomy',
        focusX: 45,
        focusY: 50,
        zoom: 1.95,
        highlightLandmarkIds: ['ach-watershed', 'ach-kager'],
        callout: {
          title: 'Mid-Portion Watershed (2–6 cm)',
          detail: 'Lowest vascular overlap + ~90° fibre twist. Palpate for focal fusiform thickening and test the Arc Sign.',
          tone: 'info',
        },
      },
      {
        id: 'ach-sc-pathology',
        label: 'Healthy vs. Tendinosis',
        plateId: 'achilles-pathology',
        focusX: 50,
        focusY: 50,
        zoom: 1.15,
        highlightLandmarkIds: ['ach-healthy-collagen', 'ach-degen-nodule'],
        callout: {
          title: 'Degenerative Continuum (Not "Tendinitis")',
          detail: 'Parallel Type-I collagen breaks into wavy matrix with neovessels. Progressive tensile load — not total rest — restores capacity.',
          tone: 'warning',
        },
      },
      {
        id: 'ach-sc-rehab',
        label: 'Gastroc vs. Soleus Rehab',
        plateId: 'achilles-rehab',
        focusX: 50,
        focusY: 52,
        zoom: 1.2,
        highlightLandmarkIds: ['ach-gastroc-load', 'ach-soleus-load'],
        callout: {
          title: 'Train Both Straight-Knee & Bent-Knee',
          detail: 'Left: straight knee biases gastrocnemius. Right: ~35° bent knee biases deep soleus. Use flat-ground range if insertional!',
          tone: 'success',
        },
      },
      {
        id: 'ach-sc-rupture',
        label: 'Rupture Red Flag',
        plateId: 'achilles-anatomy',
        focusX: 44,
        focusY: 52,
        zoom: 2.15,
        highlightLandmarkIds: ['ach-watershed'],
        isHazard: true,
        callout: {
          title: 'RED FLAG: Rule Out Complete Achilles Rupture!',
          detail: 'Sudden "pop" / feeling kicked in the calf + palpable gap + POSITIVE Thompson calf-squeeze test (no plantarflexion) → immediate orthopaedic / ED referral!',
          tone: 'danger',
        },
      },
    ],
    routineChecksTitle: 'Physiotherapy Assessment & Rehab Monitoring',
    routineChecks: [
      {
        title: '24-Hour Morning Stiffness Tracker',
        detail: 'Track morning first-step stiffness duration (minutes) and 0–10 pain score daily. Rising next-day stiffness is the single clearest signal that yesterday’s loading dose was too high.',
      },
      {
        title: 'Mid-Portion vs. Insertional Palpation & Special Tests',
        detail: 'Localise tenderness (2–6 cm = mid-portion vs. <2 cm on bone = insertional). Confirm Arc Sign and Royal London Hospital Test; screen bilateral Achilles if morning stiffness lasts >60 minutes.',
      },
      {
        title: 'Single-Leg Heel Raise Capacity & VISA-A Score',
        detail: 'Benchmark side-to-side single-leg heel raise reps (height-controlled) and track functional progress every 4 weeks using the validated VISA-A questionnaire (0–100).',
      },
      {
        title: 'Kinetic Chain & Training Load Audit',
        detail: 'Review weekly running volume, speed/hill sessions, footwear heel-to-toe drop, ankle dorsiflexion (knee-to-wall test), and hip/soleus endurance before clearing return to plyometrics.',
      },
    ],
    goldenRules: [
      'Tendons hate BOTH sudden overload spikes AND complete rest — modify aggravating energy-storage loads (sprinting/hills) while maintaining progressive heavy calf loading.',
      'NEVER prescribe deep heel drops below step level for INSERTIONAL Achilles tendinopathy (<2 cm at heel bone) — end-range dorsiflexion compresses the enthesis against the calcaneus.',
      'Always train BOTH straight-knee (gastrocnemius) and bent-knee (soleus) calf strength — soleus carries the majority of running load.',
      'Use the Silbernagel Pain-Monitoring Model: ≤ 3–4/10 discomfort during rehab is acceptable as long as symptoms return to baseline within 24 hours.',
      'Avoid local corticosteroid injections into or around the Achilles tendon — high risk of collagen weakening and spontaneous rupture.',
    ],
    redFlags: [
      {
        title: 'Acute Complete Achilles Tendon Rupture',
        presentation: 'Sudden audible "pop" or sensation of being kicked/shot in the back of the ankle, acute weakness pushing off, palpable defect in the tendon, and POSITIVE Thompson (Simmonds) calf-squeeze test (foot fails to plantarflex).',
        immediateAction: 'Do NOT stretch or load the tendon! Immobilise ankle in plantarflexion/equinus (boot with heel wedges or equinus slab), non-weight-bearing on crutches, and refer urgently to ED / orthopaedics.',
      },
      {
        title: 'Fluoroquinolone-Associated Tendinopathy',
        presentation: 'Rapid-onset severe bilateral or unilateral Achilles pain/swelling during or within weeks of taking fluoroquinolone antibiotics (e.g., ciprofloxacin, moxifloxacin), especially in older adults or concurrent steroid users.',
        immediateAction: 'Cease high-load activity immediately and contact the prescribing doctor urgently to review antibiotic choice — high risk of sudden tendon rupture.',
      },
      {
        title: 'Inflammatory Spondyloarthropathy / Systemic Masquerader',
        presentation: 'Bilateral Achilles/enthesis pain with prolonged morning stiffness (>60 min), night pain, family or personal history of psoriasis, uveitis, inflammatory back pain, or IBD — OR hot unilateral swollen calf (DVT risk).',
        immediateAction: 'Screen for DVT (Wells criteria / urgent medical review if calf hot/swollen/erythematous) or refer to GP / rheumatologist for inflammatory bloods and systemic management.',
      },
    ],
    quiz: [
      {
        id: 'ach-q1',
        scenario: 'A 42-year-old runner presents with a 4-month history of gradual posterior ankle pain 4 cm above the heel, worst on first steps out of bed and easing after 10 minutes of jogging. Which pathological process best explains their condition?',
        options: [
          'Acute neutrophil-driven bacterial inflammation of the synovial tendon sheath',
          'Degenerative failed-healing tendinosis with disorganised collagen, swollen ground substance, and neovascular ingrowth',
          'Complete avulsion fracture of the superior calcaneal tuberosity',
          'Autoimmune destruction of the gastrocnemius neuromuscular junction',
        ],
        correctIndex: 1,
        rationale:
          'Chronic mid-portion Achilles pain 2–6 cm above the calcaneus is driven by degenerative tendinosis (collagen disorganisation, mucoid swelling, neovessels) rather than classic acute inflammation — and the Achilles has a paratenon rather than a true synovial sheath.',
        relatedLandmarkId: 'ach-degen-nodule',
      },
      {
        id: 'ach-q2',
        scenario: 'Why should a rehabilitation programme for mid-portion Achilles tendinosis include BOTH straight-knee AND bent-knee (~35°) loaded calf raises?',
        options: [
          'Bent-knee raises stretch the hamstrings while straight-knee raises isolate the tibialis anterior',
          'Straight-knee raises bias the biarticular gastrocnemius, while bent-knee raises place gastrocnemius in active insufficiency to load the deep soleus',
          'Bent-knee raises completely unload the Achilles tendon so it can rest',
          'Only straight-knee raises stimulate collagen remodelling in the watershed zone',
        ],
        correctIndex: 1,
        rationale:
          'Gastrocnemius crosses both the knee and ankle; flexing the knee ~30–40° reduces gastrocnemius contribution so the deep soleus (which absorbs ~60–70% of running vertical propulsion load) is effectively strengthened.',
        relatedLandmarkId: 'ach-soleus-load',
      },
      {
        id: 'ach-q3',
        scenario: 'A patient has pain localised right at the bony calcaneal insertion (<2 cm above the heel bottom) rather than the mid-portion. How should you modify their Alfredson/HSR heel raise exercise?',
        options: [
          'Drop the heel as deeply as possible off a high step to aggressively stretch the insertion',
          'Perform loaded heel raises on FLAT GROUND (avoiding deep dorsiflexion below neutral) to prevent compressive impingement against the calcaneus',
          'Prescribe 6 weeks of strict bed rest and a corticosteroid injection directly into the tendon',
          'Ask them to sprint uphill daily to stimulate blood flow',
        ],
        correctIndex: 1,
        rationale:
          'Insertional Achilles tendinopathy involves compressive overload of the distal tendon and retrocalcaneal bursa against the posterosuperior calcaneus during deep dorsiflexion. Flat-ground progressive loading avoids painful compression while still building tensile capacity.',
        relatedLandmarkId: 'ach-bursa-enthesis',
      },
      {
        id: 'ach-q4',
        scenario: 'A recreational tennis player felt a sudden loud "pop" like being kicked in the back of the ankle 2 hours ago and cannot push off. On prone examination, squeezing the calf produces NO plantarflexion of the foot. What is your immediate priority?',
        options: [
          'Start gentle eccentric heel drops off a step immediately',
          'Treat as a positive Thompson test indicating suspected complete Achilles rupture — immobilise in equinus and refer urgently for ED/orthopaedic management',
          'Apply deep friction massage over the gap to realign collagen fibres',
          'Advise them to jog lightly tomorrow to see if it warms up',
        ],
        correctIndex: 1,
        rationale:
          'A positive Thompson (Simmonds) calf-squeeze test (absent passive plantarflexion) combined with a sudden "pop" strongly indicates complete Achilles rupture. Never load or stretch it — immobilise in plantarflexion and refer urgently.',
        relatedLandmarkId: 'ach-watershed',
      },
    ],
    sources: [
      'JOSPT Clinical Practice Guideline — Achilles Pain, Stiffness & Muscle Power Deficits (Midportion Achilles Tendinopathy Update, 2024)',
      'Cook JL & Purdam CR — Tendon Pathology Continuum Model (British Journal of Sports Medicine)',
      'Silbernagel KG et al. — Pain-Monitoring Model & Progressive Tendon Loading (AJSM / BJSM)',
      'Beyer R et al. — Heavy Slow Resistance vs. Eccentric Training in Chronic Midportion Achilles Tendinopathy (AJSM)',
    ],
  },
];
