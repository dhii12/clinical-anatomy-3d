# Clinical Anatomy 3D

An interactive 3D clinical anatomy trainer explaining what an ICC (chest tube), tracheostomy, nasogastric (NG) tube, pigtail catheter, and lumbar epidural catheter are, how each operates physiologically, and what key bedside checks and safety red flags early healthcare professionals should keep in mind.

[**View the live app**](https://dhii12.github.io/clinical-anatomy-3d/) · [**View the source**](https://github.com/dhii12/clinical-anatomy-3d)

![Clinical Anatomy 3D preview](assets/preview.png)

## What it covers

- **ICC (Intercostal Catheter / Chest Tube):** Right thoracic rib cage with subcostal Vein-Artery-Nerve (VAN) bundles along the inferior rib border, toggleable Safe Triangle landmark (entering *above* the lower rib), pneumothorax vs. pleural effusion drainage modes, animated respiratory tidaling and bubbling in a 3-chamber Underwater Seal Drain (UWSD), and a tube-clamping hazard simulation.
- **Tracheostomy Tube:** Thyroid and cricoid cartilage, vocal cords, C-shaped tracheal rings to the carina, posterior esophagus, curved outer cannula with neck flange, inflated vs. deflated cuff with pilot balloon tension and vocal-cord airflow bypass, and an animated removable inner cannula clearance demo.
- **NG Tube (Nasogastric Tube):** Sagittal nasal floor (with cribriform plate warning), epiglottis separating the anterior trachea from the posterior esophagus, diaphragm dome, J-shaped stomach with `pH ≤ 5.5` gastric confirmation zone, fine-bore feeding vs. dual-lumen Salem Sump decompression mode, and insertion path tracing.
- **Pigtail Catheter:** Layered skin/adipose/muscle cutaway into an encapsulated fluid cavity, dynamically morphing distal loop with inner-curve drainage fenestrations, visible internal locking suture string toggling between locked and unlocked (safe removal) states, and a rotating 3-way stopcock controlling gravity drainage.
- **Epidural Catheter:** L1–L5 lumbar spine cutaway showing vertebral bodies, lamina cutaway, ligamentum flavum, epidural fat and venous plexus, dura mater, CSF, conus medullaris (L1/L2), and cauda equina, paired with a 4-stage sequence from Tuohy needle Loss of Resistance to an ISO yellow epidural catheter with local anesthetic diffusion.
- **Guided learning & assessment:** Clickable 3D-projected landmark pins with camera fly-to, live tissue cutaway opacity slider, step-by-step operating walkthroughs synced to the 3D simulation, bedside monitoring checklists, emergency red-flag cards, 15 scenario-based MCQs, and a side-by-side 5-device quick comparison matrix.

## How it is made

The app is built with **React 19**, **TypeScript**, **Three.js**, and **Tailwind CSS v4**, bundled with **Vite**. Every anatomical scene is constructed procedurally in Three.js under `src/scene/builders/` using swept `CatmullRomCurve3` tubing, procedural canvas micro-bump and radiopaque catheter textures, and a lightweight studio PMREM lighting rig so no external 3D asset downloads are required.

Clinical content, landmark coordinates, camera viewpoints, guided steps, and scenario quizzes live in a single typed module (`src/data/devices.ts`). Screen-projected HTML landmark pins update via direct DOM transforms inside the `requestAnimationFrame` loop to stay smooth on HiDPI displays (`devicePixelRatio` capped at 2×). Selecting a device updates the `?device=` URL parameter for direct module links.

## Run locally

Requires **Node.js 20+** and **npm 10+**.

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite (default `http://localhost:5173/`).

To run a production type-check and static build:

```bash
npm run build
npm run preview
```

### Runtime & network notes

- All 3D geometry, textures, clinical content, and quizzes run client-side with no backend or API keys.
- `index.html` loads `Inter` and `JetBrains Mono` from Google Fonts with local system sans-serif and monospace fallbacks if offline.

## Project structure

```text
clinical-anatomy-3d/
├── .github/workflows/deploy.yml   # GitHub Actions workflow for GitHub Pages
├── assets/preview.png             # README preview captured from the running app
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── App.tsx                    # Workspace layout, URL sync, quiz progress
    ├── types.ts                   # Shared clinical and 3D simulation types
    ├── data/devices.ts            # Anatomy, steps, safety rules, and 15 MCQs
    ├── components/
    │   ├── AnatomyViewport.tsx    # Three.js renderer, OrbitControls, 3D pins
    │   ├── SimulationBar.tsx      # Device-specific physiological controls
    │   ├── ClinicalPanel.tsx      # Anatomy, How It Works, Key Points, Quiz tabs
    │   └── QuickCompareModal.tsx  # Side-by-side 5-device reference table
    └── scene/
        ├── materials.ts           # Procedural textures and studio PMREM lighting
        └── builders/              # Dedicated 3D scene builders for each device
```

## Educational notice & licensing

This project is an educational visual reference for healthcare students and early-career clinicians and does not replace formal clinical supervision or local hospital policies and procedures. No open-source reuse license has been added to this repository; all rights remain with the repository owner unless a license file is explicitly added.
