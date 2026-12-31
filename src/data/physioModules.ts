import { ClinicalModule } from '../types';

export const PHYSIO_MODULES: ClinicalModule[] = [
  {
    id: 'achilles-tendinosis',
    discipline: 'physio',
    badgeText: 'Physio Preview',
    shortName: 'Achilles Tendinosis',
    fullName: 'Achilles Tendinosis (Overworked Achilles Tendon)',
    subtitle: 'Why the tendon gets sore & thickened, and how slow strengthening heals it',
    anatomicalRegion: 'Back of Ankle · 2–6 cm Above the Heel Bone',
    whatIsIt:
      'Achilles tendinosis is a common overuse injury to the thick cord connecting your calf muscles to your heel bone. Even though many people call it "tendinitis", it is usually NOT short-term swelling — instead, the tiny rope-like fibres inside the tendon have been asked to take more load than they were ready for, becoming slightly frayed, thickened, and sensitive. Because it is a load problem, gentle progressive strengthening — not complete rest — is what teaches the tendon to rebuild.',
    plates: [
      {
        id: 'achilles-anatomy',
        label: '1. Back-of-Ankle Anatomy Diagram',
        shortLabel: '1. Anatomy',
        imageSrc: './media/physio/achilles-anatomy.jpg',
        alt: 'Achilles tendon and calf anatomy diagram',
        caption:
          'Side cutaway of the lower leg showing how the calf muscles taper into the Achilles tendon, the low blood-flow zone 2–6 cm above the heel, the heel cushion fat pad, the fluid sac (bursa), and where the tendon anchors into the heel bone.',
      },
      {
        id: 'achilles-pathology',
        label: '2. Healthy vs. Overworked Tendon Diagram',
        shortLabel: '2. Pathology',
        imageSrc: './media/physio/achilles-pathology.jpg',
        alt: 'Healthy tendon versus Achilles tendinosis comparison diagram',
        caption:
          'Healthy tendon (left) with neat, straight rope-like fibres versus Achilles tendinosis (right) with a thickened sore bulge, tangled fibres, and extra tiny blood vessels.',
      },
      {
        id: 'achilles-rehab',
        label: '3. Straight-Knee vs. Bent-Knee Rehab Loading',
        shortLabel: '3. Rehab Loading',
        imageSrc: './media/physio/achilles-rehab.jpg',
        alt: 'Straight-knee versus bent-knee Achilles heel raise rehab diagram',
        caption:
          'Two key strengthening positions: straight-knee heel raises target the upper calf (left), while bending the knee ~35° targets the deep lower calf muscle (right) that absorbs most running impact.',
      },
    ],
    quickSpecs: [
      { label: 'Where It Hurts Most', value: 'Middle of tendon, 2–6 cm above the heel' },
      { label: 'What Is Happening', value: 'Worn, thickened fibres (not simple swelling)' },
      { label: 'Classic Pattern', value: 'Stiff first steps in the morning · Warms up then aches later' },
      { label: 'Best Treatment', value: 'Slow progressive calf strengthening (avoid total rest)' },
    ],
    indicationsTitle: 'What Usually Triggers It?',
    indications: [
      'A sudden jump in activity — running further, adding hills or speed work, or returning quickly after a break',
      'Weak or easily fatigued calf muscles (especially the deep calf muscle that takes most running load)',
      'Stiff ankles or suddenly changing shoes (for example, switching abruptly to flat/zero-drop shoes)',
      'Natural tendon changes with age (most common over 35), extra body weight, diabetes, or menopause',
      'Certain medicines that can temporarily weaken tendons — especially fluoroquinolone antibiotics (like ciprofloxacin) or steroid injections',
    ],
    componentsTitle: 'Main Parts of the Achilles Region',
    components: [
      {
        name: 'Upper & Deep Calf Muscles (Gastrocnemius & Soleus)',
        role: 'Your upper calf muscle works hardest when the knee is straight; your deeper calf muscle (soleus) works hardest with a bent knee and handles ~60–70% of running force.',
      },
      {
        name: 'Low Blood-Flow Zone (2–6 cm Above Heel)',
        role: 'This middle section gets the least blood supply and twists slightly like a braided rope — making it the most common spot for overuse thickening and tears.',
      },
      {
        name: 'Outer Sliding Sleeve (Paratenon)',
        role: 'A thin, sensitive wrapper around the tendon that feeds it blood and lets it glide smoothly under the skin.',
      },
      {
        name: 'Heel Cushion Fat Pad & Fluid Sac (Bursa)',
        role: 'A soft triangular fat cushion and tiny fluid sac sit right in front of the lower tendon so it does not rub harshly against the back of the heel bone.',
      },
    ],
    landmarks: [
      {
        id: 'ach-triceps',
        plateId: 'achilles-anatomy',
        label: 'Upper & Deep Calf Muscles (Triceps Surae)',
        shortTag: 'Calf Muscles',
        category: 'anatomy',
        x: 47,
        y: 18,
        labelX: 66,
        labelY: 16,
        labelAlign: 'right',
        zoom: 1.85,
        description:
          'Your upper calf (gastrocnemius) and deep calf (soleus) join together to form the Achilles tendon — the strongest tendon in your body, handling up to 6–8× your body weight when running.',
        clinicalPearl:
          'Strong calves protect the tendon: train BOTH straight-knee raises (upper calf) and bent-knee raises (deep calf).',
      },
      {
        id: 'ach-watershed',
        plateId: 'achilles-anatomy',
        label: 'Low Blood-Flow Zone (2–6 cm Above Heel)',
        shortTag: 'Low Blood-Flow Zone',
        category: 'safety',
        x: 43.5,
        y: 49,
        labelX: 29,
        labelY: 42,
        labelAlign: 'left',
        zoom: 2.05,
        description:
          'Located 2–6 cm above the heel bone, this narrow "watershed" stretch receives the least blood flow and takes the highest twisting stress — which is why overuse soreness and thickening appear here most often.',
        clinicalPearl:
          'Simple physio check (Arc Sign): if you gently pinch the sore bump and move your foot up and down, the bump moves WITH the tendon.',
      },
      {
        id: 'ach-kager',
        plateId: 'achilles-anatomy',
        label: 'Heel Cushion Fat Pad (Kager’s Fat Pad)',
        shortTag: 'Heel Fat Pad',
        category: 'anatomy',
        x: 47.5,
        y: 61,
        labelX: 66,
        labelY: 54,
        labelAlign: 'right',
        zoom: 2.1,
        description:
          'A soft yellow triangle of protective fat tucked right in front of the Achilles tendon. It acts as a shock absorber and carries tiny blood vessels to nourish the front of the tendon.',
        clinicalPearl:
          'When a tendon stays sore for months, extra sensitive nerve endings and tiny blood vessels often grow into it from this fat pad.',
      },
      {
        id: 'ach-bursa',
        plateId: 'achilles-anatomy',
        label: 'Protective Fluid Sac (Retrocalcaneal Bursa)',
        shortTag: 'Fluid Cushion Sac',
        category: 'anatomy',
        x: 46.5,
        y: 72.5,
        labelX: 66,
        labelY: 72,
        labelAlign: 'right',
        zoom: 2.15,
        description:
          'A small built-in water cushion sitting between the tendon and the top back edge of the heel bone so the tendon can slide smoothly every time your ankle bends upward.',
        clinicalPearl:
          'Pinching pain deep right above the heel bone when pulling your toes up can mean this fluid sac is irritated alongside the lower tendon.',
      },
      {
        id: 'ach-bursa-enthesis',
        plateId: 'achilles-anatomy',
        label: 'Heel Bone Attachment (Calcaneal Insertion)',
        shortTag: 'Heel Attachment',
        category: 'safety',
        x: 43,
        y: 83,
        labelX: 29,
        labelY: 82,
        labelAlign: 'left',
        zoom: 2.1,
        description:
          'The anchor point where the Achilles tendon blends firmly into the back of your heel bone (calcaneus).',
        clinicalPearl:
          'IMPORTANT DIFFERENCE: If your pain is right ON the heel bone (<2 cm up), avoid deep heel drops off a step — stretching past flat squeezes the attachment against the bone. Do heel raises on flat ground instead!',
      },
      {
        id: 'ach-healthy-collagen',
        plateId: 'achilles-pathology',
        label: 'Healthy Straight Tendon Fibres (Type-I Collagen)',
        shortTag: 'Healthy Straight Fibres',
        category: 'anatomy',
        x: 15,
        y: 42,
        labelX: 26,
        labelY: 18,
        labelAlign: 'left',
        zoom: 1.9,
        description:
          'Under a microscope, healthy Achilles tendon looks like a tightly packed bundle of smooth, straight rope fibres running neatly side by side.',
        clinicalPearl:
          'Straight, tight fibres work like a spring — storing energy cleanly when your foot lands and springing you forward as you push off.',
      },
      {
        id: 'ach-healthy-macro',
        plateId: 'achilles-pathology',
        label: 'Smooth, Slim Healthy Tendon Shape',
        shortTag: 'Smooth Healthy Tendon',
        category: 'anatomy',
        x: 33.5,
        y: 52,
        labelX: 26,
        labelY: 87,
        labelAlign: 'left',
        zoom: 1.85,
        description:
          'A healthy tendon has a clean, smooth hourglass shape from behind with no tender lump or focal swelling.',
        clinicalPearl:
          'Compare both ankles in a mirror from behind — a thickened tender bump on one side is a classic sign of tendinosis.',
      },
      {
        id: 'ach-degen-nodule',
        plateId: 'achilles-pathology',
        label: 'Thickened Sore Bulge (Fusiform Tendinosis)',
        shortTag: 'Thickened Sore Bulge',
        category: 'safety',
        x: 66,
        y: 51,
        labelX: 74,
        labelY: 87,
        labelAlign: 'right',
        zoom: 2.0,
        description:
          'The tendon swells into a noticeable spindle-shaped bump as it tries (and struggles) to repair repeated overload. Extra tiny blood vessels and sensitive nerve fibres often grow into the sore spot.',
        clinicalPearl:
          'Good news ("treat the doughnut, not the hole"): even if a small patch stays thickened on ultrasound, strengthening the healthy fibres around it lets people get back to full pain-free sport!',
      },
      {
        id: 'ach-degen-micro',
        plateId: 'achilles-pathology',
        label: 'Tangled, Worn Fibres & Swollen Matrix',
        shortTag: 'Tangled Worn Fibres',
        category: 'safety',
        x: 84,
        y: 42,
        labelX: 74,
        labelY: 18,
        labelAlign: 'right',
        zoom: 1.95,
        description:
          'Close up, overworked fibres turn wavy and separated, holding extra fluid with plump overworked repair cells — NOT classic short-term inflammatory swelling.',
        clinicalPearl:
          'This is why complete rest and anti-inflammatory pills rarely cure it long-term: the tendon needs steady, gradual strength work to remodel.',
      },
      {
        id: 'ach-gastroc-load',
        plateId: 'achilles-rehab',
        label: 'Straight-Knee Raises (Upper Calf Focus)',
        shortTag: 'Straight Knee',
        category: 'device',
        x: 30,
        y: 44,
        labelX: 34,
        labelY: 22,
        labelAlign: 'right',
        zoom: 1.85,
        description:
          'Keeping your knee straight while slowly lifting and lowering your heel puts strong, healing tension through the upper calf muscle (gastrocnemius) and Achilles tendon.',
        clinicalPearl:
          'Go slow and smooth (about 3 seconds up, 3 seconds down) and gradually add weight (such as a backpack) as it gets easier.',
      },
      {
        id: 'ach-eccentric-drop',
        plateId: 'achilles-rehab',
        label: 'Full-Range Step Lowering (Mid-Tendon Only)',
        shortTag: 'Slow Step Drop',
        category: 'anatomy',
        x: 30.5,
        y: 67,
        labelX: 21,
        labelY: 54,
        labelAlign: 'left',
        zoom: 1.95,
        description:
          'When soreness sits in the middle of the tendon (2–6 cm above the heel), slowly lowering the heel slightly past the step edge gently builds strength across the full ankle range.',
        clinicalPearl:
          'Never bounce quickly at the bottom — smooth, controlled lowering is what helps tendon fibres toughen up.',
      },
      {
        id: 'ach-soleus-load',
        plateId: 'achilles-rehab',
        label: 'Bent-Knee Raises (~35° Deep Calf Focus)',
        shortTag: 'Bent Knee (Deep)',
        category: 'device',
        x: 76,
        y: 49,
        labelX: 67,
        labelY: 42,
        labelAlign: 'left',
        zoom: 1.85,
        description:
          'Bending your knee slightly (~30–40°) takes the upper calf partially out of play so your deep lower calf muscle (soleus) has to do the heavy lifting.',
        clinicalPearl:
          'Pain rule of thumb (Silbernagel guide): mild discomfort up to 3–4 out of 10 during exercise is safe, as long as morning stiffness settles back to normal within 24 hours.',
      },
      {
        id: 'ach-flat-range',
        plateId: 'achilles-rehab',
        label: 'Flat / Level Heel Stop (Heel-Attachment Safe)',
        shortTag: 'Flat-Level Range',
        category: 'safety',
        x: 79.5,
        y: 66,
        labelX: 67,
        labelY: 64,
        labelAlign: 'left',
        zoom: 1.95,
        description:
          'Stopping the heel level with the step (or doing raises flat on the floor) builds strong tension without pinching the lower tendon against the heel bone.',
        clinicalPearl:
          'Essential if your tendon is very irritable or sore right at the heel bone (<2 cm up) — build strength flat first!',
      },
    ],
    operationSteps: [
      {
        id: 'ach-step-1',
        stepNumber: 1,
        title: 'Why the Middle Stretch Gets Overloaded (2–6 cm Zone)',
        summary:
          'The upper and deep calf muscles funnel huge walking and running forces into one narrow stretch 2–6 cm above the heel where blood flow is naturally lowest.',
        physiology:
          'Every running stride puts 6–8× your body weight through this cord. When training jumps up faster than the tendon can adapt, tiny wear-and-tear spots build up faster than your body repairs them.',
        plateId: 'achilles-anatomy',
        focusX: 46,
        focusY: 48,
        zoom: 1.65,
        highlightLandmarkIds: ['ach-watershed', 'ach-triceps'],
        stateCallout: {
          title: 'Middle vs. Heel Bone Matters!',
          detail: 'Soreness 2–6 cm up = mid-tendon. Soreness right ON the heel bone = heel attachment (avoid deep heel drops!).',
          tone: 'info',
        },
      },
      {
        id: 'ach-step-2',
        stepNumber: 2,
        title: 'Why Total Rest & Ice Alone Rarely Fix It',
        summary:
          'Inside the thickened bump, rope-like tendon fibres have become wavy and disorganised — not simply swollen from a short-term sprain.',
        physiology:
          'Complete rest makes the tendon feel calmer briefly, but actually weakens the remaining healthy fibres so pain flares straight back once you walk or run again. Steroid injections also carry a risk of weakening the tendon.',
        plateId: 'achilles-pathology',
        focusX: 66,
        focusY: 50,
        zoom: 1.55,
        highlightLandmarkIds: ['ach-degen-nodule', 'ach-degen-micro'],
        stateCallout: {
          title: 'Tendons Adapt to Smart Load',
          detail: 'Gentle, steady strengthening signals tendon cells to lay down tougher fibres and calm sensitivity over 12+ weeks.',
          tone: 'warning',
        },
      },
      {
        id: 'ach-step-3',
        stepNumber: 3,
        title: 'Recognising Classic Symptoms vs. a True Tear',
        summary:
          'Classic tendinosis builds gradually: stiff first steps getting out of bed that "warm up" after 5–10 minutes of moving, then ache later or the next morning.',
        physiology:
          'A physio checks exact tenderness location, single-leg heel raise strength, and — if pain started with a sudden "pop" — ALWAYS performs a calf-squeeze check (Thompson test) to rule out a snapped tendon.',
        plateId: 'achilles-anatomy',
        focusX: 45,
        focusY: 66,
        zoom: 1.75,
        highlightLandmarkIds: ['ach-watershed', 'ach-bursa-enthesis'],
        stateCallout: {
          title: 'Morning Stiffness = Your Daily Dashboard',
          detail: 'If first-step morning stiffness stays steady or improves day to day, your exercise dose is right on track.',
          tone: 'info',
        },
      },
      {
        id: 'ach-step-4',
        stepNumber: 4,
        title: '4-Stage Rehab: Calm It → Strengthen → Spring → Run',
        summary:
          'Step 1: Cut back painful sprinting/hills & start gentle calf holds. Step 2: Slow heavy straight-knee & bent-knee heel raises. Step 3: Light hopping. Step 4: Gradual return to running.',
        physiology:
          'Slow loaded exercises send a mechanical signal to tendon cells to stiffen and strengthen while building the calf muscles that absorb shock. Expect steady improvement over 3–6 months.',
        plateId: 'achilles-rehab',
        focusX: 50,
        focusY: 52,
        zoom: 1.15,
        highlightLandmarkIds: ['ach-gastroc-load', 'ach-soleus-load'],
        stateCallout: {
          title: 'The 24-Hour Pain Rule',
          detail: 'Mild discomfort (up to 3–4/10) during calf exercises is OK if soreness settles back to normal by the next morning.',
          tone: 'success',
        },
      },
    ],
    scenarios: [
      {
        id: 'ach-sc-watershed',
        label: 'Low Blood-Flow Zone',
        plateId: 'achilles-anatomy',
        focusX: 45,
        focusY: 50,
        zoom: 1.85,
        highlightLandmarkIds: ['ach-watershed', 'ach-kager'],
        callout: {
          title: '2–6 cm Low Blood-Flow Spot',
          detail: 'Narrowest part of the tendon with the least blood supply — the classic site for a tender, thickened bump.',
          tone: 'info',
        },
      },
      {
        id: 'ach-sc-pathology',
        label: 'Healthy vs. Sore Fibres',
        plateId: 'achilles-pathology',
        focusX: 50,
        focusY: 50,
        zoom: 1.05,
        highlightLandmarkIds: ['ach-healthy-collagen', 'ach-degen-nodule'],
        callout: {
          title: 'Worn Fibres — Not Simple Swelling',
          detail: 'Straight rope-like fibres (left) turn wavy and thickened (right). Controlled strengthening rebuilds capacity far better than total rest.',
          tone: 'warning',
        },
      },
      {
        id: 'ach-sc-rehab',
        label: 'Upper vs. Deep Calf',
        plateId: 'achilles-rehab',
        focusX: 50,
        focusY: 52,
        zoom: 1.05,
        highlightLandmarkIds: ['ach-gastroc-load', 'ach-soleus-load'],
        callout: {
          title: 'Train Both Knee Positions!',
          detail: 'Straight knee strengthens the upper calf; ~35° bent knee strengthens the deep calf. Stay flat on the floor if pain is right on the heel bone.',
          tone: 'success',
        },
      },
      {
        id: 'ach-sc-rupture',
        label: 'Tear Red Flag',
        plateId: 'achilles-anatomy',
        focusX: 44,
        focusY: 52,
        zoom: 2.05,
        highlightLandmarkIds: ['ach-watershed'],
        isHazard: true,
        callout: {
          title: 'RED FLAG: Sudden "Pop" or Feeling Kicked in the Calf!',
          detail: 'A sudden snap, visible dent in the tendon, or inability to push off points to a complete tear (positive calf-squeeze test) → do NOT stretch or walk on it; seek urgent medical care!',
          tone: 'danger',
        },
      },
    ],
    routineChecksTitle: 'How Progress Is Tracked Week by Week',
    routineChecks: [
      {
        title: 'Next-Morning First-Step Stiffness',
        detail: 'Check how stiff your ankle feels on your very first steps out of bed. If morning stiffness spikes the day after exercise, dial the load back slightly.',
      },
      {
        title: 'Exact Sore Spot Check (Mid-Tendon vs. Heel Bone)',
        detail: 'Confirm whether soreness sits 2–6 cm up the cord or directly on the heel bone — heel-bone pain needs flat-ground raises without hanging the heel off a step.',
      },
      {
        title: 'Single-Leg Heel Raise Strength & VISA-A Score',
        detail: 'Compare how many slow, full-height single-leg heel raises you can perform on each side and re-check a short symptom score (VISA-A) every 4 weeks.',
      },
      {
        title: 'Activity & Footwear Check',
        detail: 'Temporarily reduce springy/bouncy activities (sprinting, hills, jumping) and consider a slightly cushioned shoe or small heel lift early on while building calf strength.',
      },
    ],
    goldenRules: [
      'Tendons dislike BOTH sudden big spikes in running AND complete rest — dial back bouncy/painful activities while keeping steady calf strengthening going.',
      'NEVER drop your heel deeply off a step if your pain is right on the heel bone (<2 cm up) — do your heel raises on flat ground to avoid pinching the attachment.',
      'Always strengthen BOTH with a straight knee (upper calf) and a bent knee (deep calf).',
      'Use the 24-hour pain rule: up to 3–4/10 mild ache during rehab is okay as long as it settles back to baseline by the next morning.',
      'Avoid steroid injections directly around the Achilles tendon — they can weaken tendon tissue and raise the chance of a tear.',
    ],
    redFlags: [
      {
        title: 'Possible Complete Achilles Tear (Rupture)',
        presentation: 'Sudden loud "pop" or feeling like someone kicked the back of your ankle, sudden weakness pushing off, a noticeable dip/gap in the cord, and foot fails to point downward when the calf is squeezed (positive Thompson test).',
        immediateAction: 'Do NOT stretch, massage, or walk on it! Keep the foot pointed gently downward in a protective boot/splint, use crutches, and go to Emergency / urgent orthopaedic assessment.',
      },
      {
        title: 'Antibiotic-Linked Tendon Pain (Fluoroquinolones)',
        presentation: 'Sudden severe pain or swelling in one or both Achilles tendons during or within weeks of taking antibiotics such as ciprofloxacin or moxifloxacin.',
        immediateAction: 'Stop strenuous activity immediately and call your prescribing doctor promptly — these antibiotics can temporarily increase the risk of sudden tendon rupture.',
      },
      {
        title: 'Whole-Body Inflammatory Pain or Calf Clot (DVT)',
        presentation: 'Both heels stiff for >60 minutes every morning (especially with psoriasis, inflammatory back pain, or bowel inflammation) — OR a hot, red, noticeably swollen calf.',
        immediateAction: 'A hot, swollen, tender calf needs urgent medical assessment to rule out a blood clot (DVT); persistent bilateral inflammatory stiffness should be reviewed by your GP or rheumatologist.',
      },
    ],
    quiz: [
      {
        id: 'ach-q1',
        scenario: 'A 42-year-old runner has had gradual soreness 4 cm above the heel for 4 months — stiff on first steps out of bed, loosening up after 10 minutes of jogging, then aching later. What is actually happening inside the tendon?',
        options: [
          'A short-term bacterial infection of the ankle joint',
          'Overuse wear where straight tendon fibres become thickened, wavy, and sensitive (tendinosis) rather than simple acute inflammation',
          'A complete snap of the heel bone',
          'Nerve damage in the calf muscle',
        ],
        correctIndex: 1,
        rationale:
          'Long-lasting mid-Achilles soreness is driven by load-related fibre wear and thickening (tendinosis), which is why gradual strengthening beats rest and anti-inflammatory pills.',
        relatedLandmarkId: 'ach-degen-nodule',
      },
      {
        id: 'ach-q2',
        scenario: 'Why does a good Achilles rehab programme include BOTH straight-knee AND bent-knee (~35°) heel raises?',
        options: [
          'Bent-knee raises stretch the hamstrings while straight-knee raises work the shin',
          'Straight-knee raises target the upper calf (gastrocnemius), while bent-knee raises target the deep calf (soleus) that takes most running load',
          'Bent-knee raises let the Achilles tendon completely rest',
          'Only straight-knee raises strengthen the tendon',
        ],
        correctIndex: 1,
        rationale:
          'Bending the knee ~30–40° relaxes the upper calf so the deep soleus muscle — which absorbs ~60–70% of running propulsion load — gets properly strengthened.',
        relatedLandmarkId: 'ach-soleus-load',
      },
      {
        id: 'ach-q3',
        scenario: 'Someone’s Achilles pain is right ON the back of the heel bone (<2 cm up) instead of the middle of the cord. How should their heel raises be adjusted?',
        options: [
          'Drop the heel as far below a step as possible to stretch it hard',
          'Do slow heel raises on FLAT GROUND (stopping level, not dropping below a step) so the tendon isn’t pinched against the heel bone',
          'Rest completely in bed for 6 weeks and get a steroid injection',
          'Start sprinting uphill every morning',
        ],
        correctIndex: 1,
        rationale:
          'Deep downward stretching squeezes the lower tendon and fluid sac hard against the heel bone. Performing slow raises on flat ground builds strength without painful pinching.',
        relatedLandmarkId: 'ach-bursa-enthesis',
      },
      {
        id: 'ach-q4',
        scenario: 'A tennis player felt a sudden loud "pop" like being kicked in the back of the ankle 2 hours ago and cannot push off. When the clinician gently squeezes their calf, the foot does NOT point downward. What should happen next?',
        options: [
          'Start eccentric heel drops off a step right away',
          'Treat it as a suspected complete Achilles tear (positive Thompson test) — stop loading, protect the ankle pointed down, and get urgent medical/orthopaedic care',
          'Massage deeply over the dent to realign fibres',
          'Try a light jog tomorrow to warm it up',
        ],
        correctIndex: 1,
        rationale:
          'A sudden "pop" plus no foot movement on a calf squeeze strongly suggests a full Achilles rupture. Never stretch or load it — immobilise safely and seek urgent care.',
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
