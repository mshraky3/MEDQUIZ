// AUTO-COPIED from my-react-app/src/components/summaries/content/radiologyProtocols.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// Imaging Protocol Management — radiology (SRTLE) section of the summaries catalog.
// After editing, run `node scripts/buildSummaryMirror.mjs` (my-react-app/) and `npm run sync:summaries` (mobile/).
// Inline questions are copied from the SQB bank.
const radiologyProtocols = {
    id: "rad-protocols",
    specialty: "imaging protocol management",
    title: "Imaging Protocol Management",
    title_en: "SRTLE Review — 10 Topics",
    icon: "target",
    accent: "#0ea5e9",
    intro: "Imaging protocol management for the SRTLE: CT · MRI · Nuclear Medicine · Ultrasound · Contrast Studies · Choosing the Examination · Chest and Abdomen · Skull and Spine · Pelvis and Lower Limb · Upper Limb.",
    subtopics: [
        {
            id: "rad-pro-ct",
            title: "01 — CT Protocols and IV Contrast",
            title_en: "Phases · injection · preparation · reconstruction",
            why: "Know which phase answers which question, and the small practical steps around the injection. Very frequent.",
            summaryHtml: `
<h4 class="deck-topic">Contrast phases</h4>
<p>Times are approximate, counted from the start of the injection. They change with flow rate, scanner and local protocol.</p>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Phase</th><th>Delay</th><th>Used for</th></tr></thead>
<tbody>
<tr><td>Non-contrast</td><td>Before injection</td><td>Acute blood, stones, calcification</td></tr>
<tr><td><b>Arterial</b></td><td>About 20 to 40 s</td><td>Arteries, hypervascular liver lesions</td></tr>
<tr><td><b>Portal venous</b></td><td>About 60 to 90 s</td><td>Routine abdomen, most metastases</td></tr>
<tr><td>Nephrographic</td><td>About 85 to 120 s</td><td>Kidney parenchyma, renal masses</td></tr>
<tr><td><b>Excretory</b></td><td>Several minutes (about 5 to 10)</td><td>Collecting system, urothelial tumours</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Injection and preparation</h4>
<ul>
<li><b>Flow rate = volume ÷ injection time</b>. The scan delay is not part of this sum</li>
<li>A <b>saline flush</b> pushes the whole bolus in and reduces streak artefact from dense contrast in the veins</li>
<li>IV dose is usually based on body weight. Check kidney function and allergy history first</li>
<li>Usual preparation for abdominal CT: nothing to eat for a few hours (follow the local protocol)</li>
<li>Bowel: dilute water-soluble iodinated contrast or water by mouth. CT colonography uses <b>carbon dioxide</b></li>
<li>Do the CT <b>before</b> a barium study, because leftover barium causes streaks</li>
</ul>
<h4 class="deck-topic">Technique</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Need</th><th>Choose</th></tr></thead>
<tbody>
<tr><td>Interstitial lung disease</td><td><b>HRCT</b>, thin slices with a sharp kernel</td></tr>
<tr><td>Subtle fracture</td><td>Multiplanar reformation (MPR)</td></tr>
<tr><td>Vessels</td><td>Maximum intensity projection (MIP)</td></tr>
<tr><td>Smooth reformats and 3D</td><td>Thin, overlapping reconstructions</td></tr>
<tr><td>Restless patient</td><td>Helical scan, high pitch, short rotation</td></tr>
<tr><td>Cervicothoracic junction</td><td>Pull the shoulders down</td></tr>
<tr><td>Neck</td><td>No swallowing or moving during the scan</td></tr>
</tbody></table></div>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Liver metastases: portal venous. Urothelial tumour: excretory.</li>
<li>Very large patients are a real limit for CT (table weight and gantry size).</li>
</ul></div>
`,
            questions: [
                {
                    "q": "100 mL of contrast is injected over 40 seconds with an 80-second scan delay. What is the injector flow rate?",
                    "options": [
                        "1.25 mL/s",
                        "0.8 mL/s",
                        "5 mL/s",
                        "2.5 mL/s"
                    ],
                    "answer": 3,
                    "explanation": "Flow rate equals volume divided by injection time: 100 mL / 40 s = 2.5 mL/s; the scan delay is not used.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Why is a normal saline flush given after contrast injection?",
                    "options": [
                        "To deliver all the contrast and clear the IV line",
                        "To dilute the contrast in the bloodstream",
                        "To prevent an allergic reaction",
                        "To increase the radiation dose"
                    ],
                    "answer": 0,
                    "explanation": "Saline pushes contrast left in the tubing and arm veins into the circulation, giving a tighter bolus.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "In multiphasic liver CT, when is the arterial phase usually acquired after contrast injection?",
                    "options": [
                        "10-15 seconds",
                        "60-70 seconds",
                        "3-5 minutes",
                        "20-35 seconds"
                    ],
                    "answer": 3,
                    "explanation": "The late arterial phase shows hypervascular lesions; 60-70 seconds is the portal venous phase.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the best CT phase for detecting abdominal metastases?",
                    "options": [
                        "Non-contrast phase",
                        "Early arterial phase",
                        "Delayed 15-minute phase",
                        "Portal venous phase"
                    ],
                    "answer": 3,
                    "explanation": "Most metastases are best seen against maximally enhanced liver parenchyma in the portal venous phase.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Urothelial cell carcinoma is best seen in which CT phase?",
                    "options": [
                        "Arterial phase",
                        "Portal venous phase",
                        "Nephrographic phase",
                        "Excretory (delayed) phase"
                    ],
                    "answer": 3,
                    "explanation": "In the excretory phase contrast fills the collecting system, showing urothelial tumours as filling defects.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-pro-mri",
            title: "02 — MRI Protocols and Sequences",
            title_en: "Sequences · planes · special MR examinations",
            why: "Match the sequence, plane or MR study to the disease in the question.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Sequence</th><th>Remember it for</th></tr></thead>
<tbody>
<tr><td>T1 weighted</td><td>Anatomy. Fat bright, fluid dark</td></tr>
<tr><td>T2 weighted</td><td>Pathology. Fluid bright</td></tr>
<tr><td><b>FLAIR</b></td><td>CSF signal removed: <b>multiple sclerosis</b> plaques</td></tr>
<tr><td><b>STIR</b></td><td>Fat signal removed: marrow oedema, optic nerve</td></tr>
<tr><td><b>DWI with ADC map</b></td><td><b>Acute infarct</b>: bright on DWI, dark on ADC</td></tr>
<tr><td>Diffusion tensor</td><td>White matter tracts and nerve fibres</td></tr>
<tr><td>T2* gradient echo or SWI</td><td>Blood products and calcium</td></tr>
<tr><td>Perfusion</td><td>CBV is blood volume, CBF is blood flow</td></tr>
<tr><td>Spectroscopy</td><td>Tissue chemicals (metabolites)</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Special examinations</h4>
<ul>
<li><b>MRCP</b>: bile and pancreatic ducts, no contrast needed</li>
<li><b>MR urography</b>: kidneys, ureters and bladder. <b>MR sialography</b>: salivary ducts</li>
<li><b>MRA</b>: vessels, and it can be done without contrast (time-of-flight)</li>
</ul>
<h4 class="deck-topic">Planes and positioning</h4>
<ul>
<li>Pituitary: thin <b>coronal</b> and sagittal slices</li>
<li>Hearing loss or acoustic neuroma: <b>internal auditory canals</b></li>
<li>Spine: start with sagittal T2, then axial through the abnormal level</li>
<li>Knee: supine, slight flexion. Tethered cord: prone images can be added to the supine study</li>
<li>Arm symptoms from the plexus: <b>brachial plexus</b> study. Leg weakness from the roots: lumbosacral spine</li>
<li>Motion in liver MRI: breath-hold, respiratory triggering or sedation</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Acute stroke: DWI. MS: FLAIR. Marrow: STIR.</li>
<li>Choose the coil that fits closely around the part.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which MRI sequence is best for acute ischaemic stroke?",
                    "options": [
                        "Diffusion-weighted imaging (DWI)",
                        "T1 weighted",
                        "T2* gradient echo",
                        "MR spectroscopy"
                    ],
                    "answer": 0,
                    "explanation": "DWI shows restricted diffusion within minutes, long before changes on conventional sequences.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the best MRI sequence for multiple sclerosis?",
                    "options": [
                        "FLAIR",
                        "Gradient echo",
                        "T1 weighted",
                        "Proton density"
                    ],
                    "answer": 0,
                    "explanation": "FLAIR nulls CSF, making periventricular white matter plaques conspicuous.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the best MRI plane for the pituitary gland?",
                    "options": [
                        "Axial",
                        "Axial oblique",
                        "Coronal",
                        "Thick axial slices of the whole brain"
                    ],
                    "answer": 2,
                    "explanation": "Coronal thin slices show the gland, stalk, optic chiasm and cavernous sinuses together.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which MRI examination is requested for investigating hearing loss?",
                    "options": [
                        "MRI of the pituitary gland",
                        "MRI of the orbits",
                        "MRI of the internal auditory canals",
                        "MRI of the temporomandibular joints"
                    ],
                    "answer": 2,
                    "explanation": "The internal auditory canals contain the vestibulocochlear nerve, where lesions such as vestibular schwannoma arise.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A patient has an obstruction in the common bile duct. Which procedure is used?",
                    "options": [
                        "MR angiography",
                        "MRCP",
                        "MR urography",
                        "MR myelography"
                    ],
                    "answer": 1,
                    "explanation": "MRCP uses heavily T2-weighted images to show the biliary and pancreatic ducts without contrast.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-pro-nm",
            title: "03 — Nuclear Medicine Protocols",
            title_en: "Radiopharmaceuticals · preparation · therapy",
            why: "Very frequent: name the tracer for the organ, or the preparation that keeps the scan diagnostic.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Radiopharmaceutical</th><th>Study</th></tr></thead>
<tbody>
<tr><td><b>Tc-99m MDP</b></td><td>Bone scan</td></tr>
<tr><td><b>Tc-99m pertechnetate</b></td><td>Thyroid (I-123 is also used)</td></tr>
<tr><td><b>Tc-99m iminodiacetic acid</b> (mebrofenin)</td><td>HIDA, hepatobiliary scan</td></tr>
<tr><td>Tc-99m sulfur colloid</td><td>Liver and spleen (reticuloendothelial cells)</td></tr>
<tr><td>Tc-99m labelled red cells</td><td>Liver haemangioma, GI bleeding</td></tr>
<tr><td>Tc-99m MAA</td><td>Lung perfusion</td></tr>
<tr><td>Tc-99m DTPA, MAG3, DMSA</td><td>Kidneys: filtration, drainage, cortex</td></tr>
<tr><td>In-111 DTPA (swallowed)</td><td>Colon transit</td></tr>
<tr><td><b>F-18 FDG</b></td><td>PET</td></tr>
<tr><td>I-131</td><td>Thyroid therapy and uptake</td></tr>
<tr><td><b>Y-90</b></td><td>Therapy, mainly liver tumours</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Preparation and protocol</h4>
<ul>
<li><b>Bone scan</b>: whole body, usually 2 to 4 hours after IV injection; drink plenty and void often</li>
<li><b>HIDA</b>: fast first, commonly 4 to 6 hours. A gallbladder that does not fill points to cystic duct obstruction</li>
<li><b>Thyroid</b>: recent iodinated contrast blocks uptake for weeks, so postpone. Iodine-containing medicines are stopped only as the physician advises</li>
<li><b>Cardiac perfusion</b>: fast before; food or a drink after the tracer helps clear the liver and gallbladder</li>
<li><b>Diuretic renogram</b>: furosemide</li>
<li>Every syringe is measured in a <b>dose calibrator</b> before injection</li>
</ul>
<h4 class="deck-topic">Patterns</h4>
<ul>
<li>Graves disease: diffuse, even, increased thyroid uptake</li>
<li>Hot spot at the injection site: tracer outside the vein</li>
<li>No brain perfusion: supports brain death</li>
<li>Paget disease: whole-body bone scan shows the extent</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Skeletal metastases: whole-body imaging, not spot views.</li>
<li>Antibody carrying a radionuclide: radioimmunotherapy.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which tracer is commonly used for thyroid imaging?",
                    "options": [
                        "Tc-99m red blood cells",
                        "Tc-99m pertechnetate",
                        "Tc-99m MDP",
                        "F-18 FDG"
                    ],
                    "answer": 1,
                    "explanation": "The thyroid traps pertechnetate much as it traps iodide, and it is cheap and readily available.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A patient receives Tc-99m MDP for a bone scan. What should the patient do during the uptake period?",
                    "options": [
                        "Drink plenty of fluids and empty the bladder frequently",
                        "Remain completely motionless",
                        "Avoid drinking water",
                        "Eat a heavy meal"
                    ],
                    "answer": 0,
                    "explanation": "Hydration clears unbound tracer, improving bone-to-background contrast and lowering bladder dose.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which nuclear medicine study is most appropriate for acute cholecystitis and cystic duct obstruction?",
                    "options": [
                        "HIDA (hepatobiliary) scan",
                        "Bone scan",
                        "Thyroid scan",
                        "Renal scan"
                    ],
                    "answer": 0,
                    "explanation": "Non-filling of the gallbladder on a HIDA scan indicates cystic duct obstruction.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A patient booked for a nuclear medicine thyroid scan recently had CT with iodinated contrast. What should be done?",
                    "options": [
                        "Reschedule the thyroid scan",
                        "Proceed as normal",
                        "Increase the tracer dose",
                        "Ignore the history"
                    ],
                    "answer": 0,
                    "explanation": "Iodine from the contrast blocks thyroid tracer uptake for weeks, giving a non-diagnostic scan.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Why is the patient asked to eat after the tracer injection in a cardiac stress study?",
                    "options": [
                        "To improve the glucose level",
                        "To promote hepatobiliary clearance of the tracer",
                        "To reduce nausea",
                        "To increase cardiac uptake"
                    ],
                    "answer": 1,
                    "explanation": "A fatty meal or drink speeds tracer clearance from the liver and gallbladder, reducing activity next to the inferior wall.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-pro-us",
            title: "04 — Ultrasound Protocols",
            title_en: "Preparation · typical appearances · Doppler",
            why: "Two question types: the patient preparation, or the appearance that gives the diagnosis.",
            summaryHtml: `
<h4 class="deck-topic">Preparation</h4>
<ul>
<li><b>Gallbladder and upper abdomen</b>: fast about 6 to 8 hours, so the gallbladder stays full and bowel gas is less</li>
<li>Smoking or eating can contract the gallbladder</li>
<li><b>Kidneys, bladder, transabdominal pelvis and placenta</b>: full bladder</li>
<li>Thyroid: supine with the neck extended</li>
<li>Pancreas hidden by gas: a drink of water can give a window</li>
</ul>
<h4 class="deck-topic">Appearances</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Finding</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>Anechoic sac with a thin wall</td><td>Normal gallbladder</td></tr>
<tr><td><b>Bright focus with posterior shadow</b></td><td>Gallstone</td></tr>
<tr><td>Low-level echoes, no shadow</td><td>Biliary sludge</td></tr>
<tr><td><b>Bright liver, vessels hard to see</b></td><td>Fatty liver</td></tr>
<tr><td>Non-compressible blind loop, over about 6 mm</td><td>Appendicitis</td></tr>
<tr><td><b>Vein that does not compress</b></td><td>Deep vein thrombosis</td></tr>
<tr><td>Absent or reduced testicular flow</td><td>Torsion</td></tr>
<tr><td>Double decidual sac sign</td><td>Early intrauterine pregnancy</td></tr>
<tr><td>Hydronephrosis with thinned parenchyma</td><td>Grade 4</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Technique</h4>
<ul>
<li>A shadow hides the area: <b>move the patient</b> or change the window</li>
<li>Right upper quadrant pain that stops inspiration under pressure: <b>Murphy sign</b></li>
<li>Liver fibrosis staging: ultrasound <b>elastography</b></li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Stone shadows; sludge does not.</li>
<li>Amniocentesis is guided by ultrasound.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "How long should a patient fast before a gallbladder ultrasound?",
                    "options": [
                        "1-2 hours",
                        "12-24 hours",
                        "No fasting is needed",
                        "6-8 hours"
                    ],
                    "answer": 3,
                    "explanation": "Fasting for about 6 to 8 hours lets the gallbladder fill with bile and reduces bowel gas, so stones and wall thickening are easier to see.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "How do gallstones typically appear on ultrasound?",
                    "options": [
                        "Echogenic focus with posterior acoustic shadowing",
                        "Anechoic with enhancement",
                        "Hypoechoic without shadowing",
                        "Isoechoic mass"
                    ],
                    "answer": 0,
                    "explanation": "Stones reflect strongly and block the beam, giving a bright focus with a shadow that moves with position.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the typical ultrasound appearance of fatty liver?",
                    "options": [
                        "Diffusely decreased echogenicity with prominent portal vessels",
                        "Diffusely increased echogenicity with poor visualization of intrahepatic vessels",
                        "A nodular surface with a shrunken right lobe",
                        "A single anechoic lesion with posterior enhancement"
                    ],
                    "answer": 1,
                    "explanation": "Fat increases scattering and attenuation, making the liver bright and obscuring vessels and the diaphragm.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the key ultrasound finding of deep vein thrombosis?",
                    "options": [
                        "A vein that collapses completely on compression",
                        "Pulsatile arterial flow in the vein",
                        "A vein that does not collapse on compression",
                        "Normal augmentation of flow on calf squeeze"
                    ],
                    "answer": 2,
                    "explanation": "Thrombus prevents the venous walls from coapting. A normal vein collapses with probe pressure.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the typical Doppler finding in testicular torsion?",
                    "options": [
                        "Increased blood flow",
                        "Absent or reduced blood flow",
                        "Increased calcification",
                        "Fluid-filled scrotum only"
                    ],
                    "answer": 1,
                    "explanation": "Twisting of the spermatic cord cuts off the blood supply. Increased flow suggests epididymo-orchitis instead.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-pro-contrast",
            title: "05 — Contrast and Fluoroscopy Studies",
            title_en: "Barium · water-soluble · HSG · urinary studies",
            why: "Choose the safe contrast, the position and the preparation.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Study</th><th>Key points</th></tr></thead>
<tbody>
<tr><td>Barium swallow</td><td>Oesophagus</td></tr>
<tr><td>Upper GI (barium meal)</td><td>Fast about 6 to 8 hours; <b>RAO</b> fills the duodenum</td></tr>
<tr><td>Small bowel follow-through</td><td>Fast about 8 hours, often with a laxative</td></tr>
<tr><td><b>Barium enema</b></td><td>Bowel preparation; tip inserted in the <b>Sims</b> position</td></tr>
<tr><td><b>HSG</b></td><td>Lithotomy; after bleeding stops and before ovulation (often quoted as days 7 to 10); water-soluble or oil-based iodinated contrast</td></tr>
<tr><td>IVU</td><td>Non-ionic iodinated contrast into a vein</td></tr>
<tr><td>Voiding cystourethrography</td><td>Bladder filled through a Foley catheter</td></tr>
<tr><td>Myelography</td><td>Water-soluble <b>non-ionic</b> contrast, lumbar puncture about L3-L4</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Safety of the choice</h4>
<ul>
<li>Suspected <b>perforation</b> or fresh bowel surgery: <b>water-soluble</b> contrast, not barium</li>
<li>Gastrografin can injure the lungs if aspirated; with aspiration risk a low-osmolar agent is safer</li>
<li>Double contrast: barium plus gas, usually carbon dioxide or air</li>
<li><b>HSG contraindications</b>: pregnancy, active pelvic infection, active bleeding</li>
<li>Barium enema is avoided in severe acute colitis, toxic megacolon and suspected perforation</li>
<li>Intussusception in a child is an urgent reason for an enema (diagnosis and reduction)</li>
<li>Bowel not prepared: stop and ask the radiologist</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Perforation: never barium. HSG: never in pregnancy.</li>
<li>Order matters: CT first, barium after.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which contrast is suitable for a patient with a sigmoid colon perforation?",
                    "options": [
                        "Water-soluble iodinated contrast",
                        "Barium with normal saline",
                        "Barium with carbon dioxide",
                        "Barium sulfate with air"
                    ],
                    "answer": 0,
                    "explanation": "Water-soluble contrast is absorbed if it leaks. Any barium mixture can cause peritonitis.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which of the following is a contraindication to hysterosalpingography (HSG)?",
                    "options": [
                        "Infertility",
                        "Recurrent miscarriage",
                        "Previous tubal ligation reversal",
                        "Pregnancy"
                    ],
                    "answer": 3,
                    "explanation": "HSG is contraindicated in pregnancy and also in active pelvic infection; the other options are indications.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the standard patient position for inserting the enema tip in a barium enema examination?",
                    "options": [
                        "Prone",
                        "Supine",
                        "Sims position",
                        "Trendelenburg"
                    ],
                    "answer": 2,
                    "explanation": "The left anterior oblique Sims position relaxes the abdominal muscles and follows the rectal curve.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A patient arrives for a barium enema but did not complete the bowel preparation. What should be done?",
                    "options": [
                        "Reschedule or consult the radiologist before proceeding",
                        "Proceed normally",
                        "Double the contrast volume",
                        "Perform a different examination without consultation"
                    ],
                    "answer": 0,
                    "explanation": "Retained stool can mimic or hide lesions, so the radiologist should decide before the examination goes ahead.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A Foley catheter is used in which examination?",
                    "options": [
                        "Barium enema",
                        "Voiding cystourethrography",
                        "ERCP",
                        "Upper gastrointestinal series"
                    ],
                    "answer": 1,
                    "explanation": "A Foley catheter drains or fills the urinary bladder, which is needed to instil contrast for cystourethrography.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-pro-choice",
            title: "06 — Choosing and Scheduling the Examination",
            title_en: "First-line modality · order of tests · DXA · mammography",
            why: "A short clinical story, and you pick the examination.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Question</th><th>Usual first choice</th></tr></thead>
<tbody>
<tr><td><b>Head trauma</b>, acute stroke, suspected haemorrhage</td><td><b>Non-contrast CT</b></td></tr>
<tr><td><b>Pulmonary embolism</b></td><td><b>CT pulmonary angiography</b></td></tr>
<tr><td>Acoustic neuroma</td><td>MRI with contrast</td></tr>
<tr><td>Osteomyelitis, spine infection, joint soft tissue</td><td>MRI</td></tr>
<tr><td>Gallbladder</td><td>Ultrasound</td></tr>
<tr><td>Appendicitis</td><td>Ultrasound first in children and pregnancy; CT is very accurate in adults</td></tr>
<tr><td>Liver abscess</td><td>Contrast-enhanced CT</td></tr>
<tr><td>Congenital heart disease</td><td>Echocardiography</td></tr>
<tr><td>Metal foreign body</td><td>Radiographs</td></tr>
<tr><td>Bone density</td><td>DXA</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Order of examinations</h4>
<ul>
<li>CT before barium studies. Ask when any recent barium study was done</li>
<li>Nuclear medicine thyroid study before iodinated contrast, not after</li>
</ul>
<h4 class="deck-topic">DXA and mammography</h4>
<ul>
<li><b>T-score</b>: compared with young adults. <b>Z-score</b>: compared with people of the same age and sex</li>
<li>WHO: T-score of -2.5 or lower is osteoporosis; between -1.0 and -2.5 is low bone mass</li>
<li>Routine testing without risk factors (ISCD): women from 65, men from 70</li>
<li>Mammography: CC and MLO views; <b>compression</b> spreads tissue and lowers dose and blur</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Protocol optimisation: the image the diagnosis needs with as little harm as possible.</li>
<li>Poor positioning and communication are a common cause of repeats.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "What is the imaging of choice for head trauma with suspected intracranial injury?",
                    "options": [
                        "Skull radiography",
                        "Contrast-enhanced CT of the head",
                        "Non-contrast CT of the head",
                        "Cranial ultrasound"
                    ],
                    "answer": 2,
                    "explanation": "Non-contrast CT quickly shows acute blood and fractures. Contrast could mask hemorrhage.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the best imaging study for suspected pulmonary embolism?",
                    "options": [
                        "Chest radiography",
                        "Non-contrast chest CT",
                        "CT pulmonary angiography",
                        "Barium swallow"
                    ],
                    "answer": 2,
                    "explanation": "CT pulmonary angiography shows the clot directly as a filling defect in the pulmonary arteries. A V/Q scan is the usual alternative when iodinated contrast cannot be given.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A patient needs both an abdominal CT and a barium study. How should they be scheduled?",
                    "options": [
                        "Perform the CT before the barium study",
                        "Perform the barium study first, then CT the same day",
                        "Perform both at the same time",
                        "Perform CT immediately after the barium study"
                    ],
                    "answer": 0,
                    "explanation": "Retained barium causes severe streak artifacts on CT, so CT is done first.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What reference populations do the DXA T-score and Z-score use?",
                    "options": [
                        "T-score: age-matched; Z-score: young adult",
                        "T-score: young adult normal; Z-score: age- and sex-matched",
                        "Both use young adult normals",
                        "Both use age-matched normals"
                    ],
                    "answer": 1,
                    "explanation": "The T-score compares with peak bone mass for diagnosing osteoporosis; the Z-score compares with peers.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "In which imaging modality is physical compression of the tissue essential?",
                    "options": [
                        "Mammography",
                        "CT angiography",
                        "MRI",
                        "PET"
                    ],
                    "answer": 0,
                    "explanation": "Compression spreads breast tissue, reducing thickness, dose, motion and overlap.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-pro-chest",
            title: "07 — Chest and Abdomen Radiography",
            title_en: "Breathing · decubitus · mobile chest",
            why: "Decubitus sides and the reason behind each chest positioning step.",
            summaryHtml: `
<h4 class="deck-topic">Chest</h4>
<ul>
<li>Routine: <b>erect PA</b>, long SID (about 180 cm), <b>full inspiration</b></li>
<li>PA keeps the heart close to the receptor, so it is magnified less</li>
<li><b>Roll the shoulders forward</b> to move the scapulae off the lungs; lower them to keep the clavicles down</li>
<li>Good inspiration shows about 10 posterior ribs above the diaphragm</li>
<li>Mobile AP: beam perpendicular to the sternum, about 8 cm below the jugular notch</li>
<li>Lateral: the heart lies in front, the spine behind</li>
</ul>
<h4 class="deck-topic">Which side down?</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Looking for</th><th>Position</th></tr></thead>
<tbody>
<tr><td>Pleural <b>fluid</b> or haemothorax</td><td>Lateral decubitus, <b>affected side down</b></td></tr>
<tr><td>Pneumothorax (air)</td><td>Lateral decubitus, <b>affected side up</b></td></tr>
<tr><td>Free air in the abdomen</td><td><b>Left lateral decubitus</b> (air collects over the liver)</td></tr>
<tr><td>Air-fluid levels</td><td>Erect, or left lateral decubitus if the patient cannot stand</td></tr>
</tbody></table></div>
<ul>
<li>Decubitus and erect views need a <b>horizontal beam</b></li>
<li>Child who swallowed a coin: cover the oesophagus, chest and abdomen</li>
<li>Marked kyphosis lying supine: support the head and neck</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Fluid: bad side down. Air: bad side up.</li>
<li>ICU ventilated patient: portable AP supine chest.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "In which breathing phase should a routine chest radiograph be taken?",
                    "options": [
                        "Full expiration",
                        "Quiet breathing",
                        "Full inspiration",
                        "Valsalva manoeuvre"
                    ],
                    "answer": 2,
                    "explanation": "Full inspiration lowers the diaphragm and shows the most lung. Expiration is used only for special cases.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Why are the shoulders rotated forward (abducted) for a PA chest radiograph?",
                    "options": [
                        "To increase lung density",
                        "To move the scapulae out of the lung fields",
                        "To magnify the heart",
                        "To reduce patient dose"
                    ],
                    "answer": 1,
                    "explanation": "Rolling the shoulders forward pulls the scapulae laterally so they do not overlie the lungs.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "How is the central ray directed for an AP mobile chest radiograph of an ICU patient?",
                    "options": [
                        "Perpendicular to the sternum, about 8 cm below the jugular notch",
                        "Vertically at the level of the xiphoid process",
                        "15 degrees cephalad at the thyroid cartilage",
                        "Perpendicular at the level of the iliac crests"
                    ],
                    "answer": 0,
                    "explanation": "Centring about 8 cm below the jugular notch, perpendicular to the sternum, covers the lungs and keeps the clavicles off the apices.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which position is preferred to radiograph a patient with a left hemothorax?",
                    "options": [
                        "Right lateral decubitus",
                        "Supine",
                        "Left lateral decubitus",
                        "Prone"
                    ],
                    "answer": 2,
                    "explanation": "Fluid gravitates to the dependent side, so the affected left side is placed down.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "An abdominal radiograph is needed to show air-fluid levels and the patient cannot stand. Which position is preferred?",
                    "options": [
                        "AP supine",
                        "Right lateral decubitus",
                        "Left lateral decubitus",
                        "PA erect"
                    ],
                    "answer": 2,
                    "explanation": "Left lateral decubitus with a horizontal beam shows air-fluid levels, and any free air collects over the liver, clear of the gastric bubble.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-pro-skull-spine",
            title: "08 — Skull, Sinuses and Spine",
            title_en: "Waters · Caldwell · Towne · SMV · spine views",
            why: "Name the projection from what it shows.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Projection</th><th>Shows</th></tr></thead>
<tbody>
<tr><td><b>Waters</b> (parietoacanthial)</td><td>Maxillary sinuses; petrous ridges just <b>below</b> them</td></tr>
<tr><td>Caldwell (PA axial, 15° caudad)</td><td>Frontal and ethmoid sinuses, orbits</td></tr>
<tr><td><b>Towne</b> (AP axial, 30° caudad to the OML)</td><td><b>Occipital bone</b> and foramen magnum</td></tr>
<tr><td><b>Submentovertex</b></td><td><b>Base of skull</b>, sphenoid sinuses</td></tr>
<tr><td>Erect lateral</td><td>Fluid levels in the sinuses</td></tr>
</tbody></table></div>
<p>SMV and other views that need neck extension are not used when a neck injury is possible.</p>
<h4 class="deck-topic">Spine</h4>
<ul>
<li>AP open mouth: C1 and C2</li>
<li>Hangman fracture (C2): best seen on the lateral</li>
<li>Lateral lumbar: <b>sponge under the waist</b> to make the spine parallel to the receptor</li>
<li><b>AP axial L5-S1</b>: cephalad angle, <b>30° male, 35° female</b></li>
<li>Scoliosis: <b>erect PA full spine</b> (less breast dose than AP)</li>
<li>Lumbar puncture: usually between L3 and L4</li>
<li>Surgery: prone for the posterior spine; park bench for the posterior fossa</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Fluid in the sinuses needs an erect patient and a horizontal beam.</li>
<li>Petrous ridges sit at about the level of the top of the ear attachment.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which projection demonstrates the base of the skull?",
                    "options": [
                        "PA Caldwell",
                        "Submentovertex (SMV)",
                        "Lateral skull",
                        "Parietoacanthial (Waters)"
                    ],
                    "answer": 1,
                    "explanation": "The SMV directs the beam through the base, showing its foramina and the sphenoid sinuses.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "The Towne view mainly demonstrates the:",
                    "options": [
                        "Occipital bone",
                        "Maxilla",
                        "Mandible",
                        "Nasal bone"
                    ],
                    "answer": 0,
                    "explanation": "The AP axial Towne projects the facial bones away, showing the occipital bone and foramen magnum.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "On a correctly positioned Waters view, where are the petrous ridges projected?",
                    "options": [
                        "Over the middle of the orbits",
                        "Within the maxillary sinuses",
                        "Above the orbits",
                        "Below the maxillary sinuses"
                    ],
                    "answer": 3,
                    "explanation": "Neck extension throws the petrous ridges just below the maxillary sinus floors, leaving them clear.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What central ray angle is used for the AP axial L5-S1 projection?",
                    "options": [
                        "30 degrees for males and 35 degrees for females, caudad",
                        "15 degrees for males and 20 degrees for females, cephalad",
                        "15 degrees for males and 20 degrees for females, caudad",
                        "30 degrees for males and 35 degrees for females, cephalad"
                    ],
                    "answer": 3,
                    "explanation": "A cephalad angle of 30-35 degrees opens the L5-S1 space, more in females because of the greater curve.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "For a lateral lumbar spine projection, how can the spine be made parallel to the IR?",
                    "options": [
                        "Increase the kVp",
                        "Place a radiolucent sponge under the waist",
                        "Decrease the SID",
                        "Rotate the patient"
                    ],
                    "answer": 1,
                    "explanation": "A sponge supports the sagging lumbar region so the vertebral column lies parallel to the receptor.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-pro-lower",
            title: "09 — Pelvis and Lower Limb",
            title_en: "Hip · knee · ankle · foot",
            why: "Centring points, leg rotation and how to image the injured patient safely.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Projection</th><th>Remember</th></tr></thead>
<tbody>
<tr><td><b>AP pelvis or hip</b></td><td>Rotate legs <b>15 to 20° internally</b>: femoral neck and greater trochanter in profile</td></tr>
<tr><td>Acetabulum</td><td>45° oblique views</td></tr>
<tr><td>SI joint, AP oblique</td><td>The raised side is shown: RPO shows the left joint</td></tr>
<tr><td>Knee for arthritis</td><td><b>Weight-bearing AP</b></td></tr>
<tr><td>AP ankle</td><td>Centre <b>midway between the malleoli</b></td></tr>
<tr><td>AP foot</td><td>Centre at the <b>base of the third metatarsal</b></td></tr>
<tr><td>Calcaneus</td><td>Axial view</td></tr>
<tr><td>Foreign body in the foot</td><td>Add a lateral to locate the depth</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Trauma rules</h4>
<ul>
<li><b>Do not rotate the leg</b> if hip fracture or dislocation is suspected</li>
<li>Suspected patella fracture: <b>AP and horizontal-beam lateral</b>, without bending the knee</li>
<li>Pelvic rotation shows as unequal iliac wings and obturator foramina</li>
</ul>
<p>The female pelvis is wider and shallower than the male pelvis.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Hip without trauma: internal rotation.</li>
<li>Joint space loss: stand the patient.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which radiograph is appropriate for a patient with hip pain?",
                    "options": [
                        "AP pelvis with the legs externally rotated",
                        "PA abdomen",
                        "AP pelvis with the legs internally rotated",
                        "Lateral lumbar spine"
                    ],
                    "answer": 2,
                    "explanation": "Internal rotation of 15-20 degrees shows the femoral neck in profile and allows comparison of both hips.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Where is the central ray directed for a foot radiograph?",
                    "options": [
                        "Head of the first metatarsal",
                        "Distal phalanx of the second toe",
                        "Base of the third metatarsal",
                        "Medial malleolus"
                    ],
                    "answer": 2,
                    "explanation": "The base of the third metatarsal is the centre of the foot, so the whole foot is covered.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Where is the central ray directed for an AP ankle projection?",
                    "options": [
                        "Over the talus head",
                        "Midway between the malleoli",
                        "Over the lateral fibula",
                        "Over the tibial shaft"
                    ],
                    "answer": 1,
                    "explanation": "Centring midway between the malleoli places the ankle joint in the middle of the image.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which projection best shows joint space narrowing in the knee?",
                    "options": [
                        "AP supine",
                        "AP weight-bearing",
                        "Lateral decubitus",
                        "Tangential patella"
                    ],
                    "answer": 1,
                    "explanation": "Standing loads the cartilage, so true joint space loss is shown. Supine views underestimate it.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A 20-year-old car accident patient is referred from the emergency department with a possible patellar fracture. What is the best positioning?",
                    "options": [
                        "AP and horizontal-beam lateral",
                        "AP only",
                        "Tunnel (intercondylar) view",
                        "Skyline (tangential) view"
                    ],
                    "answer": 0,
                    "explanation": "AP and horizontal-beam lateral avoid flexing the knee; flexion for a skyline view could separate fracture fragments.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-pro-upper",
            title: "10 — Upper Limb and Fractures",
            title_en: "Hand · wrist · elbow · shoulder · fracture terms",
            why: "Positioning details and the names of common fractures.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Projection</th><th>Remember</th></tr></thead>
<tbody>
<tr><td>Thumb</td><td>Centre at the first MCP joint; SID about 100 cm</td></tr>
<tr><td>PA hand</td><td>Fingers flat; flexing them raises OID and closes the joints</td></tr>
<tr><td><b>Scaphoid</b></td><td>PA wrist with <b>ulnar deviation</b></td></tr>
<tr><td><b>Lateral elbow</b></td><td>Flexed 90°, thumb up, <b>epicondyles perpendicular</b> to the receptor</td></tr>
<tr><td>AP shoulder</td><td>Centre just below the <b>coracoid process</b></td></tr>
<tr><td><b>Grashey</b> (AP oblique)</td><td>Glenoid in profile, open joint space</td></tr>
<tr><td>Shoulder trauma or dislocation</td><td>AP in the position found; <b>do not rotate</b> the arm</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Fractures</h4>
<ul>
<li><b>Colles</b>: distal radius with dorsal displacement, seen on the <b>lateral</b></li>
<li><b>Bennett</b>: base of the first metacarpal (thumb), into the joint</li>
<li><b>Incomplete</b> fracture: only part of the bone width is broken</li>
<li>Strong suspicion but normal films: treat as a fracture and <b>repeat in 10 to 14 days</b> (or use CT or MRI)</li>
<li>Always take two views at right angles</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Closed joint space on a finger: the beam or the finger is not aligned with the joint.</li>
<li>Never force a painful limb into a position.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "How should the humeral epicondyles be positioned for a mediolateral elbow projection?",
                    "options": [
                        "Parallel to the image receptor",
                        "At 45 degrees to the image receptor",
                        "At 15 degrees to the image receptor",
                        "Perpendicular to the image receptor"
                    ],
                    "answer": 3,
                    "explanation": "In a true lateral the epicondyles are perpendicular to the receptor and therefore superimposed.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which projection best demonstrates the glenoid fossa?",
                    "options": [
                        "AP with external rotation",
                        "Transthoracic lateral",
                        "Inferosuperior clavicle",
                        "Oblique (Grashey)"
                    ],
                    "answer": 3,
                    "explanation": "The AP oblique Grashey view places the glenoid in profile and opens the joint space.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A shoulder dislocation is suspected. What is the best initial radiographic position?",
                    "options": [
                        "AP with internal rotation",
                        "AP with external rotation",
                        "Transthoracic lateral of the proximal humerus",
                        "AP with the arm in neutral (as found) position"
                    ],
                    "answer": 3,
                    "explanation": "With a suspected dislocation the arm is imaged in the position it is found. Forcing rotation can cause pain and injure vessels, nerves or bone.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Where is a Bennett fracture located?",
                    "options": [
                        "Base of the skull",
                        "Cervical spine",
                        "Base of the thumb",
                        "Sole of the foot"
                    ],
                    "answer": 2,
                    "explanation": "A Bennett fracture is an intra-articular fracture-dislocation at the base of the first metacarpal.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which projection best demonstrates the displacement in a Colles fracture?",
                    "options": [
                        "Lateral",
                        "AP",
                        "PA",
                        "Oblique"
                    ],
                    "answer": 0,
                    "explanation": "The lateral shows the typical dorsal displacement and angulation of the distal radius.",
                    "source": "SRTLE bank"
                }
            ],
        },
    ],
};

export default radiologyProtocols;
