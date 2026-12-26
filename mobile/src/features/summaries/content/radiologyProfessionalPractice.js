// AUTO-COPIED from my-react-app/src/components/summaries/content/radiologyProfessionalPractice.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// Professional Practice — radiology technology (SRTLE) section of the summaries catalog.
// After editing, run `node scripts/buildSummaryMirror.mjs` (my-react-app/) and `npm run sync:summaries` (mobile/).
// Inline questions are copied from the SQB bank.
const radiologyProfessionalPractice = {
    id: "rad-practice",
    specialty: "radiology professional practice",
    title: "Professional Practice",
    title_en: "SRTLE Review — 6 Topics",
    icon: "clipboard",
    accent: "#38bdf8",
    intro: "Professional practice for the SRTLE (about 20% of the exam): Vital Signs and Emergencies · Contrast Media Safety · Patient Communication and Identification · Ethics, Law, Research and Department Practice · Moving and Positioning · Infection Control.",
    subtopics: [
        {
            id: "rad-pp-emergencies",
            title: "01 — Vital Signs and Medical Emergencies",
            title_en: "Normal values · CPR · collapse · hospital codes",
            why: "A patient gets worse in your room and you pick the first action. Very frequent.",
            summaryHtml: `
<h4 class="deck-topic">Adult vital signs at rest</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Sign</th><th>Usual value</th></tr></thead>
<tbody>
<tr><td><b>Heart rate</b></td><td>60 to 100 per minute. Above 100: <b>tachycardia</b>. Below 60: bradycardia</td></tr>
<tr><td><b>Respiratory rate</b></td><td>About 12 to 20 per minute</td></tr>
<tr><td><b>Blood pressure</b></td><td>About 120/80 mmHg. Top: <b>systolic</b> (heart contracts). Bottom: <b>diastolic</b> (heart relaxes)</td></tr>
<tr><td><b>Temperature</b></td><td>About 37 °C by mouth; armpit reads lower (about 36.5), rectum higher</td></tr>
<tr><td><b>SpO2</b></td><td>About 95 to 100% (pulse oximeter)</td></tr>
</tbody></table></div>
<p>Tools: <b>sphygmomanometer</b> (blood pressure), <b>ECG</b> (electrical activity of the heart). The <b>apical pulse</b> is heard over the heart with a stethoscope. In a collapsed adult feel the <b>carotid</b> pulse.</p>
<h4 class="deck-topic">Cardiac arrest (adult)</h4>
<div class="sum-algo"><span class="sum-algo-title">Order: C - A - B</span><ol>
<li>Check response; call for help and the emergency code; get the AED or crash cart</li>
<li>Check breathing and pulse together, no longer than 10 seconds</li>
<li><b>Compressions</b>: 100 to 120 per minute, 5 to 6 cm deep, full recoil</li>
<li><b>Airway</b>: head tilt-chin lift (<b>jaw thrust</b> if neck injury is possible)</li>
<li><b>Breathing</b>: 30 compressions to 2 breaths</li>
<li>Use the <b>AED / defibrillator</b> as soon as it arrives</li>
</ol></div>
<p><b>ABC</b> is still the order for assessing a patient who is not in cardiac arrest.</p>
<h4 class="deck-topic">Other events</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Event</th><th>First action</th></tr></thead>
<tbody>
<tr><td>Any collapse during an exam</td><td>Stop, protect the patient, call for help</td></tr>
<tr><td>Fainting or dizziness</td><td>Lay the patient flat (supine) and check vital signs; never leave them</td></tr>
<tr><td>Vomiting, risk of aspiration</td><td><b>Lateral recovery position</b></td></tr>
<tr><td>Choking, conscious adult, cannot speak or cough</td><td><b>5 back blows, then 5 abdominal thrusts</b> (Heimlich), repeat (AHA 2025). Unresponsive: start CPR</td></tr>
<tr><td>Seizure</td><td>Protect from injury, do not restrain, nothing in the mouth, time it; recovery position after</td></tr>
<tr><td>Low blood sugar, awake (below 70 mg/dL)</td><td>Fast sugar such as sweet juice, then recheck. Not awake: nothing by mouth</td></tr>
<tr><td>Bleeding</td><td><b>Direct pressure</b>, call for help. Nosebleed = <b>epistaxis</b></td></tr>
<tr><td>Shortness of breath</td><td>Assess airway, breathing, circulation; sit upright</td></tr>
<tr><td>Tension pneumothorax</td><td>Immediate needle decompression by the medical team</td></tr>
<tr><td>Emergency inside MRI</td><td>Stop, <b>take the patient out of the magnet room</b>, then resuscitate. No crash cart or ordinary equipment goes in</td></tr>
</tbody></table></div>
<p><b>Shock</b>: blood or fluid loss is <b>hypovolaemic</b>; pump failure cardiogenic; allergy anaphylactic; spinal cord injury neurogenic; infection septic.</p>
<h4 class="deck-topic">Hospital codes</h4>
<ul>
<li><b>Blue</b>: cardiac or respiratory arrest. <b>Red</b>: fire. <b>Pink</b>: infant or child abduction. <b>White</b>: in many hospitals, a violent person. <b>Clear</b>: the emergency is over</li>
<li>Colours differ between hospitals; learn your own list</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Adult CPR now starts with compressions: CAB.</li>
<li>More than 100 beats per minute is tachycardia.</li>
<li>In MRI, get the patient out of the magnet room first.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "A patient develops cardiac arrest in the department. What should be done first?",
                    "options": [
                        "Call family members",
                        "Begin BLS (CAB sequence) and activate Code Blue",
                        "Complete the examination",
                        "Obtain consent"
                    ],
                    "answer": 1,
                    "explanation": "Cardiac arrest needs immediate basic life support (compressions, airway, breathing) and the Code Blue team.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which manoeuvre is used to open the airway of an unconscious patient with no cervical trauma?",
                    "options": [
                        "Head tilt-chin lift",
                        "Jaw thrust",
                        "Recovery position",
                        "Chin tuck"
                    ],
                    "answer": 0,
                    "explanation": "Head tilt-chin lift opens the airway. With possible neck trauma use the jaw thrust instead.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the normal resting heart rate of an adult (beats per minute)?",
                    "options": [
                        "50-60",
                        "60-100",
                        "100-110",
                        "120-140"
                    ],
                    "answer": 1,
                    "explanation": "A normal resting adult heart rate is 60 to 100 beats per minute.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A diabetic patient feels dizzy and has a blood glucose of 45 mg/dL. What should be done?",
                    "options": [
                        "Give insulin",
                        "Give sweetened juice",
                        "Continue the scan",
                        "Restrict fluids"
                    ],
                    "answer": 1,
                    "explanation": "45 mg/dL is low blood sugar; a conscious patient who can swallow is given fast-acting sugar.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the immediate action for a conscious adult who is choking and cannot speak or cough?",
                    "options": [
                        "Perform the Heimlich manoeuvre",
                        "Start CPR",
                        "Give water",
                        "Wait for help"
                    ],
                    "answer": 0,
                    "explanation": "Severe choking needs immediate action. Current AHA guidance alternates 5 back blows with 5 abdominal thrusts (Heimlich).",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-pp-contrast",
            title: "02 — Contrast Media Safety",
            title_en: "Types · screening · reactions · extravasation",
            why: "Screening before injection and what to do when something goes wrong. Very frequent.",
            summaryHtml: `
<h4 class="deck-topic">Types</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Group</th><th>Examples and points</th></tr></thead>
<tbody>
<tr><td><b>Negative</b></td><td>Air, carbon dioxide: darker on the image</td></tr>
<tr><td><b>Positive</b></td><td>Barium, iodine: brighter on X-ray and CT</td></tr>
<tr><td><b>Barium sulfate</b></td><td>GI tract only. <b>Not if perforation is suspected</b>. Drink fluids after, to clear it and avoid constipation</td></tr>
<tr><td><b>Iodinated, intravascular</b></td><td>Iohexol (Omnipaque) and others. <b>Non-ionic</b> agents do not split into ions; low- or iso-osmolar ones are safer than high-osmolar</td></tr>
<tr><td><b>Gadolinium</b></td><td>MRI. Usual dose <b>0.1 mmol/kg</b> = <b>0.2 mL/kg</b> of a 0.5 mmol/mL agent. Some agents differ, so check the label</td></tr>
</tbody></table></div>
<p>A good injectable agent has <b>low viscosity and high water solubility</b>. Warming iodinated contrast to body temperature lowers viscosity. Expired contrast is discarded and reported.</p>
<h4 class="deck-topic">Before injecting</h4>
<ul>
<li>Confirm the patient, then drug, dose and rate</li>
<li><b>History of allergy</b> and of a previous contrast reaction; asthma</li>
<li><b>Kidney function</b>: serum creatinine and <b>eGFR</b>. A low eGFR means renal insufficiency</li>
<li>Pregnancy or breastfeeding, and consent, as the department protocol requires</li>
<li>After the exam, encourage fluids unless the patient is fluid restricted</li>
<li>Before a CT-guided biopsy check clotting: <b>INR 1.5 or less</b> is the commonly used limit</li>
</ul>
<h4 class="deck-topic">Metformin</h4>
<ul>
<li>IV iodinated contrast, <b>eGFR 30 or more and no acute kidney injury</b>: ACR says no need to stop it</li>
<li>eGFR below 30 or acute kidney injury: stop, hold about <b>48 hours</b> and recheck the kidneys. Some local rules are stricter</li>
<li>Gadolinium at a normal dose: usually no need to stop</li>
</ul>
<h4 class="deck-topic">Acute reactions (ACR grading)</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Grade</th><th>Signs</th></tr></thead>
<tbody>
<tr><td><b>Mild</b></td><td>A few hives, itching, limited skin swelling. Warmth and nausea are mild physiological effects</td></tr>
<tr><td><b>Moderate</b></td><td>Widespread hives or redness with stable vital signs, face swelling <b>without</b> difficulty breathing, wheeze without low oxygen</td></tr>
<tr><td><b>Severe</b></td><td>Swelling <b>with</b> difficulty breathing, stridor, low blood pressure, anaphylactic shock</td></tr>
</tbody></table></div>
<p>Stop the injection and call for help. <b>Anaphylaxis</b>: low blood pressure with a fast pulse; intramuscular adrenaline is the key drug. <b>Vasovagal</b>: low blood pressure with a <b>slow</b> pulse; lay flat, raise the legs.</p>
<h4 class="deck-topic">Extravasation (contrast leaks outside the vein)</h4>
<div class="sum-algo"><span class="sum-algo-title">Steps</span><ol>
<li>Stop the injection</li>
<li>Elevate the limb above the heart</li>
<li>Apply a compress (cold or warm, per protocol); do not massage or squeeze</li>
<li>Inform the radiologist and document</li>
<li>Surgical review if pain or swelling increases, skin blisters, or sensation or circulation changes</li>
</ol></div>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>First check before contrast: allergy history. Key lab: eGFR.</li>
<li>Suspected perforation: no barium.</li>
<li>Gadolinium: 0.1 mmol/kg.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which test is important before giving CT intravenous contrast?",
                    "options": [
                        "Complete blood count",
                        "Glomerular filtration rate (eGFR)",
                        "Liver enzymes",
                        "Serum electrolytes"
                    ],
                    "answer": 1,
                    "explanation": "eGFR shows how well the kidneys can clear the contrast.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A patient taking metformin is scheduled for MRI with gadolinium contrast. What is the correct advice?",
                    "options": [
                        "Stop metformin for 48 hours",
                        "Stop metformin for 24 hours",
                        "Stop metformin permanently",
                        "Metformin does not usually need to be stopped"
                    ],
                    "answer": 3,
                    "explanation": "A standard dose of gadolinium does not usually require stopping metformin.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the usual dose of gadolinium MRI contrast (0.5 mmol/mL agent) by volume?",
                    "options": [
                        "2 mL/kg",
                        "0.02 mL/kg",
                        "0.2 mL/kg",
                        "5 mL/kg"
                    ],
                    "answer": 2,
                    "explanation": "0.1 mmol/kg of a 0.5 mmol/mL agent is 0.2 mL/kg.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Immediate warm flushing and nausea after contrast injection indicate:",
                    "options": [
                        "A mild reaction",
                        "A moderate reaction",
                        "A severe reaction",
                        "A delayed reaction"
                    ],
                    "answer": 0,
                    "explanation": "Brief warmth and nausea settle on their own and are graded mild.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Contrast media classified according to atomic number are divided into:",
                    "options": [
                        "Magnetic and non-magnetic agents",
                        "Ionised and non-ionised agents",
                        "Positive and negative contrast agents",
                        "CT and MRI contrast agents"
                    ],
                    "answer": 2,
                    "explanation": "Positive agents attenuate more than tissue and look bright; negative agents such as air look dark.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which properties are ideal for an injectable contrast medium?",
                    "options": [
                        "High viscosity and low solubility",
                        "A gas-based medium",
                        "Low viscosity and high water solubility",
                        "High density only"
                    ],
                    "answer": 2,
                    "explanation": "A thin, water-soluble agent injects easily and mixes with blood.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-pp-communication",
            title: "03 — Patient Communication, Identification and Care",
            title_en: "Two identifiers · explaining · special patients",
            why: "Identify the right patient, then explain and reassure. Frequent.",
            summaryHtml: `
<h4 class="deck-topic">Identification and the request</h4>
<ul>
<li>Use <b>two identifiers</b>, usually full name and date of birth (or medical record number). Never the room or bed number</li>
<li>Ask the patient to <b>say</b> the name and date of birth; if they cannot speak, check the wristband</li>
<li>Unknown patient: the temporary ID number on the wristband and request</li>
<li>Wrong side, symptoms that do not match, or an extra region wanted: <b>confirm with the referring doctor</b> before exposing</li>
</ul>
<h4 class="deck-topic">Good communication</h4>
<ul>
<li>Introduce yourself, use <b>plain language</b>, explain the steps and how long they take</li>
<li>Explaining first lowers anxiety and movement and means fewer repeats. Poor communication is a major cause of <b>repeat images</b></li>
<li><b>Empathy</b>: understanding how the patient feels. Listen actively and stay calm</li>
<li>Stable patient asks for a drink: check the orders (intake and output, fasting) and ask the nurse</li>
</ul>
<h4 class="deck-topic">Special situations</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Patient</th><th>Approach</th></tr></thead>
<tbody>
<tr><td>Claustrophobic</td><td>Explain and reassure first; offer breaks; sedation only if ordered</td></tr>
<tr><td>Angry</td><td>Listen, stay calm, show empathy</td></tr>
<tr><td>Deaf or hard of hearing</td><td>Get attention, face them, speak normally; use writing or an interpreter</td></tr>
<tr><td>Tracheostomy</td><td>Yes-or-no questions, gestures, writing</td></tr>
<tr><td>Child</td><td>Simple words, gain trust; restraint is not the first choice</td></tr>
<tr><td>Refuses or wants to stop</td><td>Stop, find the reason, explain what is lost, respect the decision</td></tr>
<tr><td>Cannot wait or double booked</td><td>Apologise and reschedule by priority</td></tr>
</tbody></table></div>
<p>Priority in trauma and emergencies goes to <b>life-threatening</b> problems (for example an acute abdomen) before limb injuries.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>First thing when you call a patient: name and date of birth.</li>
<li>Any doubt about side or region: confirm before you expose.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "A patient is called in for an examination. What is the first thing to check?",
                    "options": [
                        "Previous history",
                        "Vital signs",
                        "Patient name and date of birth",
                        "Allergy status"
                    ],
                    "answer": 2,
                    "explanation": "Identity is confirmed with two identifiers before anything else is done.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A patient cannot speak and no relatives are present. How is identity verified?",
                    "options": [
                        "Name and date of birth on the wristband",
                        "Name on the bed only",
                        "Name on the wristband only",
                        "Asking another patient"
                    ],
                    "answer": 0,
                    "explanation": "The wristband carries both identifiers when the patient cannot say them.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "The request is for the right side, but the patient complains of pain on the left. What should you do?",
                    "options": [
                        "Ignore the patient",
                        "Proceed with the requested side anyway",
                        "Verify with the patient and check the request",
                        "Examine both sides without an order"
                    ],
                    "answer": 2,
                    "explanation": "A mismatch between the request and the complaint must be checked before any exposure.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the best approach when dealing with an angry patient?",
                    "options": [
                        "Ignore the patient",
                        "Argue with the patient",
                        "Listen actively, remain calm and show empathy",
                        "Ask security to remove the patient immediately"
                    ],
                    "answer": 2,
                    "explanation": "Calm active listening and empathy reduce anger.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "The primary cause of repeat radiographs, among the following, is:",
                    "options": [
                        "Excessive kVp",
                        "Poor communication between radiographer and patient",
                        "Wrong film selection",
                        "Increased FFD"
                    ],
                    "answer": 1,
                    "explanation": "A patient who does not understand the instructions moves, breathes or positions wrongly, so the image is repeated.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-pp-ethics",
            title: "04 — Ethics, Law, Research and Department Practice",
            title_en: "Consent · torts · study designs · PACS failure",
            why: "Name the principle, the legal wrong or the study design. Frequent.",
            summaryHtml: `
<h4 class="deck-topic">Ethics and consent</h4>
<ul>
<li>Four principles: <b>autonomy</b> (patient decides, including refusal), <b>beneficence</b> (do good), <b>non-maleficence</b> (do no harm), <b>justice</b> (fairness)</li>
<li><b>Informed consent</b> covers the procedure, benefits, risks and alternatives. It can be <b>withdrawn at any time</b></li>
<li><b>Confidentiality</b>: share information only with those involved in care. A request to see records goes through the doctor or medical records department. This applies to relatives too</li>
</ul>
<h4 class="deck-topic">Legal terms</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Term</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><b>Tort</b></td><td>A civil wrong that causes harm; compensation may be claimed</td></tr>
<tr><td><b>Assault</b></td><td>Threatening or causing fear of harmful touching</td></tr>
<tr><td><b>Battery</b></td><td>Touching or imaging without consent</td></tr>
<tr><td><b>False imprisonment</b></td><td>Unjustified restraint against the patient's will</td></tr>
<tr><td><b>Invasion of privacy</b></td><td>Exposing the patient or disclosing information without permission</td></tr>
<tr><td><b>Libel / slander</b></td><td>Written / spoken defamation</td></tr>
<tr><td><b>Negligence</b></td><td>Duty, breach of duty, causation, harm</td></tr>
<tr><td><b>Malpractice</b></td><td>Professional negligence</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Research</h4>
<p>Define the question, review the literature, get <b>ethics committee (IRB) approval before collecting data</b>, and remove names. Paper order: Introduction (with the research gap), Methods, Results, Discussion.</p>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Design</th><th>Key feature</th></tr></thead>
<tbody>
<tr><td><b>Cross-sectional</b></td><td>One point in time</td></tr>
<tr><td><b>Case-control</b></td><td>Starts from the outcome and looks back; <b>recall bias</b></td></tr>
<tr><td><b>Cohort</b></td><td>Follows groups by exposure over time</td></tr>
<tr><td><b>Experimental (RCT)</b></td><td>The researcher gives an intervention, with random allocation</td></tr>
<tr><td><b>Systematic review</b></td><td>Structured, reproducible search of studies</td></tr>
</tbody></table></div>
<ul>
<li><b>Quantitative</b> data are numbers (age, dose); <b>qualitative</b> data are categories (gender, blood group)</li>
<li><b>Independent t-test</b>: means of two separate groups. <b>Paired</b>: same subjects twice. <b>ANOVA</b>: three or more groups. <b>Chi-square</b>: categories</li>
</ul>
<h4 class="deck-topic">Running the department</h4>
<ul>
<li><b>PACS down</b>: follow the downtime plan (backup, manual log, film printer) and keep urgent cases moving</li>
<li><b>Risk management</b>: identify, assess and control risks. Report incidents and mistakes honestly; never hide them</li>
<li><b>Patient feedback</b> and <b>regulations</b> improve safety and quality</li>
<li>Unfamiliar machine: accept, but get orientation first. Trainee or colleague error: correct it directly and privately; escalate if it continues or harms</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Right to refuse: autonomy.</li>
<li>Research with patient data: ethics approval first.</li>
<li>Case-control: recall bias.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "A patient's right to refuse treatment is called:",
                    "options": [
                        "Autonomy",
                        "Privacy",
                        "Confidentiality",
                        "Dignity"
                    ],
                    "answer": 0,
                    "explanation": "Autonomy is the patient's right to make decisions about their own care, including refusal.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A patient signed consent for an interventional radiology procedure but now wants to withdraw it. What should be done?",
                    "options": [
                        "Proceed because consent was already signed",
                        "Respect the decision and stop the procedure process",
                        "Ask the family to override the decision",
                        "Continue if the physician agrees"
                    ],
                    "answer": 1,
                    "explanation": "Consent can be withdrawn at any time, even after signing.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which term encompasses professional negligence?",
                    "options": [
                        "Malpractice",
                        "Malposition",
                        "Malfunction",
                        "Malfeasance"
                    ],
                    "answer": 0,
                    "explanation": "Malpractice is negligence by a professional in carrying out professional duties.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is a main limitation of a case-control study?",
                    "options": [
                        "It is very expensive",
                        "It is prospective only",
                        "It involves no sampling",
                        "Recall bias"
                    ],
                    "answer": 3,
                    "explanation": "Cases and controls report past exposure from memory, and they may remember it differently.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which type of literature review follows a structured and reproducible methodology?",
                    "options": [
                        "Narrative review",
                        "Editorial review",
                        "Literature summary",
                        "Systematic review"
                    ],
                    "answer": 3,
                    "explanation": "A systematic review follows a set, repeatable method to find and appraise studies.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "If PACS fails, what should you do?",
                    "options": [
                        "Cancel all examinations",
                        "Switch to the backup or manual system and continue urgent cases",
                        "Shut down the department",
                        "Wait until the system fixes itself"
                    ],
                    "answer": 1,
                    "explanation": "Care continues through the backup or manual workflow, starting with urgent patients.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-pp-moving",
            title: "05 — Moving, Transfers and Positioning",
            title_en: "Body mechanics · wheelchair · stretcher · lines",
            why: "Which side to stand on, how to place the wheelchair, how to protect your back.",
            summaryHtml: `
<h4 class="deck-topic">Body mechanics</h4>
<ul>
<li>Wide base of support, <b>bend the knees, keep the back straight</b>, no twisting</li>
<li>Keep the load <b>close to your body</b>; push, pull or roll rather than lift; get help</li>
<li>The body's centre of gravity is at about the level of the <b>sacrum</b></li>
<li>The commonest handling injury is to <b>muscles</b>, especially of the back</li>
</ul>
<h4 class="deck-topic">Transfers</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Situation</th><th>Do this</th></tr></thead>
<tbody>
<tr><td>Wheelchair to table</td><td>Chair at about <b>45 degrees</b>, <b>brakes locked</b>, footrests up, patient's <b>strong side</b> towards the table</td></tr>
<tr><td>Walking with a weak leg</td><td>Stand on the <b>weak side</b> and support there (gait belt)</td></tr>
<tr><td>Cannot stand</td><td>Slider board, or a two- or three-person lift</td></tr>
<tr><td>Collapsed or cannot sit</td><td><b>Stretcher</b></td></tr>
<tr><td>Foot injury</td><td>Wheelchair</td></tr>
<tr><td>Infant</td><td>Crib or incubator, not carried in arms</td></tr>
<tr><td>Sitting up after spinal injury or surgery</td><td>First turn onto the <b>side</b> (lateral), then sit up</td></tr>
<tr><td>After <b>posterior hip replacement</b></td><td>Risk of <b>dislocation</b>: no bending past 90 degrees, no crossing the legs, no inward rotation</td></tr>
</tbody></table></div>
<p>Let a patient sit for a moment before standing (<b>orthostatic hypotension</b>). Never let the patient hang on your neck.</p>
<h4 class="deck-topic">Positions and attached lines</h4>
<ul>
<li><b>Fowler</b>: head raised. <b>Trendelenburg</b>: head lower than feet. <b>Recumbent</b>: lying down</li>
<li>Breathless when flat (for example obesity, because the abdomen pushes up the diaphragm): raise the head</li>
<li>Pad under the knees eases back strain</li>
<li><b>Urinary catheter bag below the bladder</b>; deflate the balloon before removal</li>
<li>Do not pull on ventilator tubing, IV lines or drains</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Transfer towards the strong side; support on the weak side.</li>
<li>Lock the wheels before the patient moves.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "The proper technique of using your body when moving patients is called:",
                    "options": [
                        "Body mechanics",
                        "Radiation safety",
                        "Patient ethics",
                        "Manual handling protocol"
                    ],
                    "answer": 0,
                    "explanation": "Body mechanics means using posture, balance and leverage to move patients safely.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "How should a wheelchair be positioned beside the table for a patient transfer?",
                    "options": [
                        "Parallel to the table",
                        "At a 45-degree angle",
                        "Facing the opposite direction",
                        "Behind the patient at 90 degrees"
                    ],
                    "answer": 1,
                    "explanation": "About 45 degrees gives a short pivot from the chair to the table.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "When assisting a patient with weakness in the left leg, where should the radiographer stand?",
                    "options": [
                        "On the stronger side",
                        "On the weaker side",
                        "Behind the patient only",
                        "On either side"
                    ],
                    "answer": 1,
                    "explanation": "Stand on the weaker side to support the leg most likely to give way.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the main risk when transferring a patient after a posterior hip replacement?",
                    "options": [
                        "Hip dislocation",
                        "Infection",
                        "Spinal fracture",
                        "Radiation injury"
                    ],
                    "answer": 0,
                    "explanation": "Flexion past 90 degrees, adduction and internal rotation can dislocate the new joint.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A patient with a recent spinal injury or surgery is lying down and must be assisted to sit up. You should first turn the patient to the:",
                    "options": [
                        "Supine position",
                        "Prone position",
                        "Lateral recumbent position",
                        "Lithotomy position"
                    ],
                    "answer": 2,
                    "explanation": "Turning onto the side first lets the patient rise without bending or twisting the spine much.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Where should a Foley catheter drainage bag be positioned?",
                    "options": [
                        "Above the bladder",
                        "Below the level of the bladder",
                        "At the same level as the bladder",
                        "On the bed beside the patient"
                    ],
                    "answer": 1,
                    "explanation": "A bag below the bladder lets urine drain by gravity and prevents backflow and infection.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-pp-infection",
            title: "06 — Infection Control",
            title_en: "Hand hygiene · isolation · PPE · sharps",
            why: "Pick the right precaution and mask for the disease. A steady exam topic.",
            summaryHtml: `
<p>Chain of infection: agent, reservoir, way out, <b>transmission</b>, way in, susceptible host. Breaking any link stops spread.</p>
<h4 class="deck-topic">Hands and standard precautions</h4>
<ul>
<li><b>Hand hygiene</b> is the most effective single measure; germs spread mostly on staff hands</li>
<li>Alcohol rub if hands are not visibly soiled; <b>soap and water</b> if soiled, and for <i>C. difficile</i></li>
<li>WHO five moments: before touching the patient, before a clean or aseptic task, after body fluid exposure risk, after touching the patient, after touching their surroundings</li>
<li><b>Standard precautions</b> apply to every patient. Gloves never replace hand hygiene</li>
</ul>
<h4 class="deck-topic">Transmission-based precautions</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Type</th><th>Examples</th><th>Staff protection</th></tr></thead>
<tbody>
<tr><td><b>Contact</b></td><td>MRSA, <i>C. difficile</i></td><td>Gown and gloves</td></tr>
<tr><td><b>Droplet</b></td><td>Influenza, pertussis, meningococcus</td><td>Surgical mask</td></tr>
<tr><td><b>Airborne</b></td><td><b>TB, measles, chickenpox</b> (chickenpox also contact)</td><td><b>N95 or higher respirator</b>, airborne isolation room</td></tr>
</tbody></table></div>
<p>An infectious patient wears a surgical mask during transport; if possible, image them portably or <b>last on the list</b>, then clean the room and equipment.</p>
<h4 class="deck-topic">PPE order</h4>
<p>On: gown, mask, eye protection, gloves. Off: gloves, eye protection, gown, mask, then hand hygiene.</p>
<h4 class="deck-topic">Cleaning levels and sharps</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Item touches</th><th>Needs</th></tr></thead>
<tbody>
<tr><td>Sterile tissue or blood vessels (critical)</td><td><b>Sterilisation</b>: destroys all microorganisms, including spores</td></tr>
<tr><td>Mucous membranes (semi-critical), such as endocavity probes</td><td>High-level disinfection</td></tr>
<tr><td>Intact skin only (non-critical)</td><td>Low-level disinfection</td></tr>
</tbody></table></div>
<ul>
<li>Sharps go into a <b>rigid, puncture-resistant</b> container, closed when three quarters full. Do not recap needles</li>
<li>A contaminated needle is discarded, not used; if one reached a patient or injured staff, <b>report it at once</b></li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>TB, measles, chickenpox: airborne, N95.</li>
<li>Sterilisation kills spores; disinfection does not reliably do so.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which precaution is required when examining a patient with chickenpox?",
                    "options": [
                        "Surgical mask only",
                        "No personal protective equipment",
                        "Respirator mask (airborne precautions)",
                        "Gloves only"
                    ],
                    "answer": 2,
                    "explanation": "Chickenpox spreads through the air, so a respirator is needed, together with contact precautions.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "When should a patient with tuberculosis be scheduled for an imaging examination?",
                    "options": [
                        "As the last patient of the day",
                        "At any random time",
                        "First in the morning",
                        "In the middle of the list"
                    ],
                    "answer": 0,
                    "explanation": "Imaging the patient last limits contact with others and allows the room to air and be cleaned.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which is a required characteristic of a sharps container?",
                    "options": [
                        "Flexible plastic bag",
                        "Open bin",
                        "Paper container",
                        "Puncture-resistant rigid container"
                    ],
                    "answer": 3,
                    "explanation": "A rigid puncture-resistant container stops needles passing through and injuring people.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the most likely cause of infection spreading in a hospital?",
                    "options": [
                        "Misuse of gloves by staff only",
                        "Equipment malfunction only",
                        "Microorganisms passing between staff, patients and visitors",
                        "Radiation exposure"
                    ],
                    "answer": 2,
                    "explanation": "Most spread in hospital is microorganisms moving between people, often on hands.",
                    "source": "SRTLE bank"
                }
            ],
        },
    ],
};

export default radiologyProfessionalPractice;
