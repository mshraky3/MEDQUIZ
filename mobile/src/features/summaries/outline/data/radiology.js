// AUTO-COPIED from my-react-app/src/components/summaries/outline/data/radiology.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// Made by scripts/buildOutline.mjs. Do not edit here.
export default [
 {
  "id": "rad-practice",
  "title": "Professional Practice",
  "icon": "clipboard",
  "goal": "Vital signs, contrast safety, consent and identity, moving the patient and infection control.",
  "steps": [
   {
    "id": "rad-pp-emergencies",
    "title": "Vital Signs and Medical Emergencies",
    "covers": "Normal values · CPR · collapse · hospital codes",
    "why": "A patient gets worse in your room and you pick the first action. Very frequent.",
    "min": 6,
    "qs": 5
   },
   {
    "id": "rad-pp-contrast",
    "title": "Contrast Media Safety",
    "covers": "Types · screening · reactions · extravasation",
    "why": "Screening before injection and what to do when something goes wrong. Very frequent.",
    "min": 7,
    "qs": 6
   },
   {
    "id": "rad-pp-communication",
    "title": "Patient Communication, Identification and Care",
    "covers": "Two identifiers · explaining · special patients",
    "why": "Identify the right patient, then explain and reassure. Frequent.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-pp-ethics",
    "title": "Ethics, Law, Research and Department Practice",
    "covers": "Consent · torts · study designs · PACS failure",
    "why": "Name the principle, the legal wrong or the study design. Frequent.",
    "min": 6,
    "qs": 6
   },
   {
    "id": "rad-pp-moving",
    "title": "Moving, Transfers and Positioning",
    "covers": "Body mechanics · wheelchair · stretcher · lines",
    "why": "Which side to stand on, how to place the wheelchair, how to protect your back.",
    "min": 6,
    "qs": 6
   },
   {
    "id": "rad-pp-infection",
    "title": "Infection Control",
    "covers": "Hand hygiene · isolation · PPE · sharps",
    "why": "Pick the right precaution and mask for the disease. A steady exam topic.",
    "min": 5,
    "qs": 4
   }
  ]
 },
 {
  "id": "rad-safety",
  "title": "Health and Safety",
  "icon": "shield-check",
  "goal": "Shielding, dose limits, pregnancy, MRI safety and what radiation does to tissue.",
  "steps": [
   {
    "id": "rad-safety-protection",
    "title": "Protection Principles and Shielding",
    "covers": "ALARA · time, distance, shielding · barriers · aprons",
    "why": "The most asked safety topic: how staff keep their own dose low. Very frequent.",
    "min": 7,
    "qs": 8
   },
   {
    "id": "rad-safety-mri",
    "title": "MRI Safety",
    "covers": "Four zones · screening · projectiles · RF heating · quench",
    "why": "Zones, implants, burns and quench come up again and again.",
    "min": 6,
    "qs": 6
   },
   {
    "id": "rad-safety-pregnancy",
    "title": "Pregnancy and Radiation",
    "covers": "Screening · 10-day rule · fetal risk · pregnant staff",
    "why": "What to ask a patient, when the fetus is most at risk, and what a pregnant worker does.",
    "min": 6,
    "qs": 6
   },
   {
    "id": "rad-safety-patient-dose",
    "title": "Reducing Patient Dose",
    "covers": "kVp and mAs · SID · collimation · projections · gonad shields",
    "why": "Choose the setting, position or tool that gives the patient the lowest dose.",
    "min": 6,
    "qs": 6
   },
   {
    "id": "rad-safety-limits",
    "title": "Dose Limits and Units",
    "covers": "Saudi NRRC · ICRP · NCRP · Gy, Sv, Bq",
    "why": "Pure numbers and units: easy marks if memorised.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-safety-effects",
    "title": "Biological Effects of Radiation",
    "covers": "Deterministic vs stochastic · radiosensitivity · acute syndrome",
    "why": "Sort an effect into its type, or pick the most or least sensitive tissue.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-safety-monitoring",
    "title": "Dosimeters, Controlled Areas and Roles",
    "covers": "TLD · OSL · film · pocket · ring · RSO · warning signs",
    "why": "Match the device to the job, and know who is responsible.",
    "min": 4,
    "qs": 4
   },
   {
    "id": "rad-safety-nuclear",
    "title": "Nuclear Medicine Safety",
    "covers": "Handling · spills · patient advice · I-131",
    "why": "Spills, advice after a scan or therapy, and ways to cut staff dose.",
    "min": 3,
    "qs": 3
   },
   {
    "id": "rad-safety-workplace",
    "title": "Fire, Emergencies and Workplace Safety",
    "covers": "RACE · PASS · colour codes · electricity · lifting",
    "why": "General hospital safety: the first action, the code colour, the safe posture.",
    "min": 5,
    "qs": 6
   }
  ]
 },
 {
  "id": "rad-equipment",
  "title": "Operation of Equipment",
  "icon": "monitor",
  "goal": "Exposure factors, image quality, artifacts and quality control across the modalities.",
  "steps": [
   {
    "id": "rad-eq-ct-scanning",
    "title": "CT Scanning, CT Numbers and Windowing",
    "covers": "HU · window width and level · pitch · matrix",
    "why": "CT is one of the biggest parts of the bank: CT numbers, brain window, pitch and what changes resolution or noise.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-eq-ct-recon",
    "title": "CT Reconstruction and Artifacts",
    "covers": "MIP · MinIP · volume and surface rendering · artifacts",
    "why": "Match the 3D technique to the structure, and name the artifact and its fix.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-eq-mri",
    "title": "MRI: Signal, Sequences, Hardware and Artifacts",
    "covers": "T1 · T2 · gradients · coils · SNR",
    "why": "Know which part does what, how to change weighting, SNR and time, and how to fix each artifact.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-eq-exposure",
    "title": "Exposure Factors and Image Quality",
    "covers": "mAs · kVp · AEC · sharpness · magnification",
    "why": "What mAs and kVp each control, and how to fix blur, noise, magnification and repeats.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-eq-tube",
    "title": "X-ray Tube, Interactions, Filters and Grids",
    "covers": "anode · Compton · photoelectric · grid · collimator",
    "why": "Short recall questions on what each part does and which interaction gives contrast or scatter.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-eq-qc-digital",
    "title": "Quality Control, Digital Imaging and PACS",
    "covers": "QA · QC tests · PACS · DICOM · CR and film",
    "why": "QA against QC, which tool tests what, and what to do when something fails.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-eq-ultrasound",
    "title": "Ultrasound Equipment and Artifacts",
    "covers": "transducer · frequency · gain and TGC · Doppler",
    "why": "Frequency, gain and Doppler settings: the question gives a bad image and asks what to change.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-eq-nuclear",
    "title": "Nuclear Medicine: Radionuclides and Gamma Camera",
    "covers": "half-life · Tc-99m · generator · collimators",
    "why": "Half-life calculations, how Tc-99m is made, and the parts of the gamma camera.",
    "min": 5,
    "qs": 5
   }
  ]
 },
 {
  "id": "rad-protocols",
  "title": "Imaging Protocol Management",
  "icon": "target",
  "goal": "Positioning, sequences, contrast timing and which examination answers the question.",
  "steps": [
   {
    "id": "rad-pro-ct",
    "title": "CT Protocols and IV Contrast",
    "covers": "Phases · injection · preparation · reconstruction",
    "why": "Know which phase answers which question, and the small practical steps around the injection. Very frequent.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-pro-mri",
    "title": "MRI Protocols and Sequences",
    "covers": "Sequences · planes · special MR examinations",
    "why": "Match the sequence, plane or MR study to the disease in the question.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-pro-nm",
    "title": "Nuclear Medicine Protocols",
    "covers": "Radiopharmaceuticals · preparation · therapy",
    "why": "Very frequent: name the tracer for the organ, or the preparation that keeps the scan diagnostic.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-pro-us",
    "title": "Ultrasound Protocols",
    "covers": "Preparation · typical appearances · Doppler",
    "why": "Two question types: the patient preparation, or the appearance that gives the diagnosis.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-pro-contrast",
    "title": "Contrast and Fluoroscopy Studies",
    "covers": "Barium · water-soluble · HSG · urinary studies",
    "why": "Choose the safe contrast, the position and the preparation.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-pro-choice",
    "title": "Choosing and Scheduling the Examination",
    "covers": "First-line modality · order of tests · DXA · mammography",
    "why": "A short clinical story, and you pick the examination.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-pro-chest",
    "title": "Chest and Abdomen Radiography",
    "covers": "Breathing · decubitus · mobile chest",
    "why": "Decubitus sides and the reason behind each chest positioning step.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-pro-skull-spine",
    "title": "Skull, Sinuses and Spine",
    "covers": "Waters · Caldwell · Towne · SMV · spine views",
    "why": "Name the projection from what it shows.",
    "min": 5,
    "qs": 5
   },
   {
    "id": "rad-pro-lower",
    "title": "Pelvis and Lower Limb",
    "covers": "Hip · knee · ankle · foot",
    "why": "Centring points, leg rotation and how to image the injured patient safely.",
    "min": 4,
    "qs": 5
   },
   {
    "id": "rad-pro-upper",
    "title": "Upper Limb and Fractures",
    "covers": "Hand · wrist · elbow · shoulder · fracture terms",
    "why": "Positioning details and the names of common fractures.",
    "min": 5,
    "qs": 5
   }
  ]
 }
];
