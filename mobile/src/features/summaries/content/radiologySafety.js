// AUTO-COPIED from my-react-app/src/components/summaries/content/radiologySafety.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// Health and Safety (radiation protection included) — radiologic technology (SRTLE) section of the summaries catalog.
// After editing, run `node scripts/buildSummaryMirror.mjs` (my-react-app/) and `npm run sync:summaries` (mobile/).
// Inline questions are copied from the SQB bank.
const radiologySafety = {
    id: "rad-safety",
    specialty: "radiation health and safety",
    title: "Health and Safety",
    title_en: "SRTLE Review — 9 Topics",
    icon: "shield-check",
    accent: "#f97316",
    intro: "Radiation health and safety for the SRTLE: Protection and Shielding · MRI Safety · Pregnancy · Patient Dose · Dose Limits and Units · Biological Effects · Monitoring · Nuclear Medicine · Fire and Workplace Safety.",
    subtopics: [
        {
            id: "rad-safety-protection",
            title: "01 — Protection Principles and Shielding",
            title_en: "ALARA · time, distance, shielding · barriers · aprons",
            why: "The most asked safety topic: how staff keep their own dose low. Very frequent.",
            summaryHtml: `
<p><b>ALARA</b>: As Low As Reasonably Achievable. The three ICRP principles are <b>justification</b> (more benefit than harm), <b>optimisation</b> (ALARA) and <b>dose limits</b> (not applied to patients).</p>
<h4 class="deck-topic">Time, distance, shielding</h4>
<ul>
<li><b>Time</b>: less time near the source means less dose (half the time, half the dose)</li>
<li><b>Distance</b>: the most effective and cheapest measure</li>
<li><b>Shielding</b>: lead barriers, aprons, thyroid shield, leaded glasses</li>
</ul>
<p><b>Inverse square law</b>: intensity changes with 1/distance². I₂ = I₁ × (d₁/d₂)². Double the distance gives one quarter; triple gives one ninth.</p>
<h4 class="deck-topic">Sources of dose to staff</h4>
<p>The <b>primary beam</b> (never stand in it), <b>scatter</b> (mainly from the patient) and <b>tube leakage</b>. Leakage limit: about <b>1 mGy (100 mR) per hour at 1 m</b> (US FDA: 0.88 mGy).</p>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Protection</th><th>Point to remember</th></tr></thead>
<tbody>
<tr><td><b>Primary barrier</b></td><td>Stops the primary beam; lead; at least <b>7 ft (2.1 m)</b> high</td></tr>
<tr><td>Secondary barrier</td><td>Only scatter and leakage; thinner</td></tr>
<tr><td><b>Lead apron</b></td><td>Against scatter, not the primary beam. At least 0.25 mm Pb; <b>0.5 mm</b> usual in fluoroscopy</td></tr>
<tr><td>Thyroid shield, leaded glasses</td><td>Fluoroscopy and interventional work</td></tr>
<tr><td>Lead gloves</td><td>Hands near the beam; never rest them in the primary beam</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Mobile, fluoroscopy and holding patients</h4>
<ul>
<li>Mobile X-ray: wear an apron, warn everyone, stand as far as possible (about 2 m / 6 ft or more), out of the primary beam</li>
<li>Fluoroscopy gives staff the highest dose; keep the tube <b>under the table</b>, use pulsed mode and last image hold</li>
<li>To hold a patient: use immobilisation devices first; then a relative who is <b>not pregnant</b>, with an apron and outside the primary beam. Radiology staff do not hold routinely</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Most effective single measure: increase distance.</li>
<li>Apron = scatter. Primary barrier = 7 ft.</li>
<li>Highest operator dose: fluoroscopy.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "How is the principle of time, distance and shielding applied?",
                    "options": [
                        "Spend more time near the source",
                        "Use shielding only",
                        "Reduce the distance from the source",
                        "Minimize exposure time, increase distance and use shielding"
                    ],
                    "answer": 3,
                    "explanation": "Spend less time near the source, stand farther from it and put shielding between you and it.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "The acronym ALARA stands for:",
                    "options": [
                        "As high as radiation achievable",
                        "Using high mA in technique",
                        "As low as reasonably achievable",
                        "Name of a scientist"
                    ],
                    "answer": 2,
                    "explanation": "ALARA means As Low As Reasonably Achievable.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which material provides the highest level of radiation protection for control room barriers?",
                    "options": [
                        "Lead",
                        "Copper",
                        "Aluminum",
                        "Iron"
                    ],
                    "answer": 0,
                    "explanation": "Lead has a high atomic number and density, so it absorbs diagnostic X-rays very well.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which shielding material is most commonly used in CT facilities?",
                    "options": [
                        "Plastic",
                        "Aluminium",
                        "Lead",
                        "Copper"
                    ],
                    "answer": 2,
                    "explanation": "CT room walls, doors and windows are usually shielded with lead or lead-equivalent material.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which of the following procedures gives the highest radiation dose to the operator?",
                    "options": [
                        "CT abdomen and pelvis",
                        "HRCT",
                        "Fluoroscopy of the small bowel",
                        "Chest X-ray"
                    ],
                    "answer": 2,
                    "explanation": "In fluoroscopy the operator stays close to the patient while the beam is on, so scatter dose is high.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "When should lead protective glasses be worn?",
                    "options": [
                        "During biopsy and aspiration procedures only",
                        "During MRI examinations",
                        "During fluoroscopy and barium studies such as upper GI",
                        "During ultrasound examinations"
                    ],
                    "answer": 2,
                    "explanation": "Fluoroscopy and barium studies put the eyes close to scatter for long periods.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which of the following is a safety mistake during mobile X-ray imaging?",
                    "options": [
                        "Not using proper shielding or barriers",
                        "Wearing a lead apron",
                        "Increasing distance from the source",
                        "Giving a warning before exposure"
                    ],
                    "answer": 0,
                    "explanation": "Working without shielding or barriers during mobile imaging exposes staff and others.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Who should be asked to restrain a child in the X-ray room?",
                    "options": [
                        "A family member who is not pregnant",
                        "A student radiographer",
                        "The oldest radiographer",
                        "A nuclear medicine technologist"
                    ],
                    "answer": 0,
                    "explanation": "A non-pregnant family member can hold the child, wearing an apron. Staff should not be used routinely.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-safety-mri",
            title: "02 — MRI Safety",
            title_en: "Four zones · screening · projectiles · RF heating · quench",
            why: "Zones, implants, burns and quench come up again and again.",
            summaryHtml: `
<p>MRI uses <b>no ionising radiation</b>, but the <b>static magnetic field is always on</b>.</p>
<h4 class="deck-topic">The four zones (ACR)</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Zone</th><th>What it is</th></tr></thead>
<tbody>
<tr><td><b>I</b></td><td>Public areas, free access, no MRI hazard</td></tr>
<tr><td><b>II</b></td><td>Reception, screening, changing</td></tr>
<tr><td><b>III</b></td><td>Restricted: control room; only screened people under MR staff control</td></tr>
<tr><td><b>IV</b></td><td>The magnet (scanner) room</td></tr>
</tbody></table></div>
<p>The <b>5 gauss (0.5 mT) line</b> is the classic exam answer for where unscreened people (for example with pacemakers) must stop. Newer standards (IEC 2022, ACR) use <b>9 gauss (0.9 mT)</b>.</p>
<h4 class="deck-topic">Hazards and what causes them</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Field</th><th>Hazard</th></tr></thead>
<tbody>
<tr><td><b>Static field</b></td><td>Projectiles (ferromagnetic objects fly into the bore), pull and twisting of implants</td></tr>
<tr><td><b>Gradients</b></td><td><b>Peripheral nerve stimulation</b> (twitching) and <b>loud noise</b>: give hearing protection</td></tr>
<tr><td><b>RF</b></td><td><b>Heating and burns</b>, measured as SAR (W/kg). Whole body: 2 W/kg normal mode, 4 W/kg first level</td></tr>
</tbody></table></div>
<p>Prevent burns: no skin-to-skin loops, pad between patient and bore, keep cables straight and off the skin, remove metal.</p>
<h4 class="deck-topic">Screening and implants</h4>
<ul>
<li>Screen everyone, including relatives and staff, before Zone III and IV</li>
<li>Implants are <b>MR safe</b>, <b>MR conditional</b> (safe only under stated conditions) or <b>MR unsafe</b></li>
<li><b>Cardiac pacemaker</b>: classic contraindication. Some are MR conditional, so check the device and ask the cardiologist first</li>
<li>Titanium is generally not ferromagnetic; unknown metal is treated as unsafe</li>
</ul>
<h4 class="deck-topic">Quench and emergencies</h4>
<ul>
<li><b>Quench</b>: the magnet loses superconductivity and the liquid <b>helium</b> boils off. A white cloud in the room means <b>evacuate</b>: risk of low oxygen and cold burns</li>
<li>Quench on purpose only when the magnet field puts life at risk (a person pinned, or firefighters who must enter Zone IV)</li>
<li>Cardiac arrest: bring the patient <b>out of Zone IV</b> first; do not take the crash team’s equipment inside</li>
<li>Fire: only an MR Safe or MR Conditional extinguisher goes near the magnet</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Twitching and noise = gradients. Heating = RF (SAR). Projectile = static field.</li>
<li>Zone III has the control room; Zone IV is the magnet.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which of the following modalities does not use ionising radiation?",
                    "options": [
                        "MRI",
                        "Mammography",
                        "SPECT",
                        "Angiography"
                    ],
                    "answer": 0,
                    "explanation": "MRI uses a magnetic field and radiofrequency waves, not ionising radiation.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which of the following is classically an absolute contraindication to MRI?",
                    "options": [
                        "Sickle cell crisis",
                        "Pregnancy",
                        "Head injury",
                        "Cardiac pacemaker"
                    ],
                    "answer": 3,
                    "explanation": "A pacemaker is the classic contraindication; only specific MR conditional devices may be scanned under set conditions.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A patient with an old pacemaker is scheduled for MRI. What should you do?",
                    "options": [
                        "Proceed immediately",
                        "Check compatibility with the cardiologist and device information",
                        "Remove the pacemaker",
                        "Cancel the examination permanently"
                    ],
                    "answer": 1,
                    "explanation": "The device must be identified and its MR status confirmed with the cardiologist before any decision.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What causes peripheral nerve stimulation during MRI?",
                    "options": [
                        "The RF field",
                        "The static magnetic field",
                        "Contrast agent",
                        "Gradient switching"
                    ],
                    "answer": 3,
                    "explanation": "Rapidly switched gradient fields induce currents that can stimulate peripheral nerves.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A patient without metal implants feels heat during an MRI scan. What is the cause?",
                    "options": [
                        "Gradient field failure",
                        "RF energy deposition (SAR effect)",
                        "Chemical shift",
                        "Patient motion"
                    ],
                    "answer": 1,
                    "explanation": "RF energy is absorbed by the body as heat; it is measured as SAR.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What does a quench in MRI mean?",
                    "options": [
                        "Sudden release of helium gas due to magnet failure",
                        "An increase in signal",
                        "Heating of the RF coil",
                        "A gradient error"
                    ],
                    "answer": 0,
                    "explanation": "In a quench the magnet loses superconductivity and helium boils off suddenly.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-safety-pregnancy",
            title: "03 — Pregnancy and Radiation",
            title_en: "Screening · 10-day rule · fetal risk · pregnant staff",
            why: "What to ask a patient, when the fetus is most at risk, and what a pregnant worker does.",
            summaryHtml: `
<h4 class="deck-topic">Risk by time of pregnancy (after conception)</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Period</th><th>Main effect of a significant dose</th></tr></thead>
<tbody>
<tr><td><b>0 to 2 weeks</b> (before implantation)</td><td><b>All or none</b>: miscarriage, or normal development</td></tr>
<tr><td><b>2 to 8 weeks</b> (organogenesis)</td><td><b>Malformations</b></td></tr>
<tr><td><b>8 to 15 weeks</b></td><td>Most sensitive for <b>intellectual disability</b></td></tr>
<tr><td>Later</td><td>Lower risk of these effects; a small cancer risk remains</td></tr>
</tbody></table></div>
<p>Exam shortcut: the <b>first trimester</b> is the most sensitive. ICRP 84: a fetal dose below <b>100 mGy</b> does not justify ending the pregnancy. Routine diagnostic exams are usually far below this.</p>
<h4 class="deck-topic">Female patients</h4>
<ul>
<li>Always <b>ask about pregnancy</b> before exposing a woman of childbearing age; warning signs in waiting areas</li>
<li><b>10-day rule</b>: book high-dose lower abdomen or pelvis exams in the first 10 days from the <b>onset</b> of menses</li>
<li><b>28-day rule</b>: for low-dose exams, proceed if the period is not overdue</li>
<li>Possible pregnancy and a justified exam: consider ultrasound or MRI; otherwise do it with the lowest dose, tight collimation and fewest views</li>
<li>An exam outside the abdomen (knee, chest) can be done with good collimation; explain and reassure</li>
<li>MRI in pregnancy: only when needed; watch SAR (heating)</li>
</ul>
<h4 class="deck-topic">Pregnant staff</h4>
<ul>
<li><b>Tell the supervisor or RSO</b> early. Pregnancy alone is not a reason to stop working</li>
<li>Wear the apron and a <b>second dosimeter at the waist under it</b></li>
<li>Avoid high-dose duties (fluoroscopy, hot lab, mobile) where possible; clerical work gives the least dose</li>
<li>Fetal limit: see lesson 05</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>First step with a possibly pregnant patient: confirm pregnancy status.</li>
<li>Pregnant radiographer: inform the supervisor, continue with monitoring.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "A patient who may be pregnant arrives for an X-ray. What should you do?",
                    "options": [
                        "Confirm pregnancy status before imaging",
                        "Proceed immediately",
                        "Ignore the concern",
                        "Cancel all examinations permanently"
                    ],
                    "answer": 0,
                    "explanation": "Confirm pregnancy status first; the result decides whether and how to image.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "According to the 10-day rule, the safest time for a female to have radiography of the lower abdomen and pelvis is:",
                    "options": [
                        "The 10 days before the onset of menses",
                        "The first 10 days of each calendar month",
                        "The last 10 days of each calendar month",
                        "The first 10 days after the onset of menses"
                    ],
                    "answer": 3,
                    "explanation": "Ovulation and conception are unlikely in the first 10 days after menses begins.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A pregnant patient needs a justified X-ray examination. What should be done?",
                    "options": [
                        "Cancel all examinations",
                        "Shield where appropriate and reduce the dose",
                        "Take no special action",
                        "Increase the exposure"
                    ],
                    "answer": 1,
                    "explanation": "A justified exam goes ahead with optimisation: lowest dose, collimation and shielding where it does not spoil the image.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "In pregnancy, a high specific absorption rate (SAR) during MRI mainly causes:",
                    "options": [
                        "Tissue heating (thermal effect)",
                        "Genetic mutation only",
                        "Bone fracture",
                        "Radiation poisoning"
                    ],
                    "answer": 0,
                    "explanation": "SAR describes RF energy turned into heat in the body.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A radiographer discovers she is pregnant. What is the most appropriate action?",
                    "options": [
                        "Stop working immediately",
                        "Inform the supervisor and continue work with dosimetry monitoring",
                        "Move to reception immediately",
                        "Refuse all examinations"
                    ],
                    "answer": 1,
                    "explanation": "Declaring the pregnancy lets the department adapt duties and monitor the fetal dose.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which work assignment gives a pregnant technologist the least radiation exposure?",
                    "options": [
                        "CT room",
                        "Fluoroscopy",
                        "Reception or clerical area",
                        "Nuclear medicine hot lab"
                    ],
                    "answer": 2,
                    "explanation": "A clerical area has no radiation source, so dose is lowest.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-safety-patient-dose",
            title: "04 — Reducing Patient Dose",
            title_en: "kVp and mAs · SID · collimation · projections · gonad shields",
            why: "Choose the setting, position or tool that gives the patient the lowest dose.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Change</th><th>Effect</th></tr></thead>
<tbody>
<tr><td><b>Collimation</b></td><td>Smaller field: less patient dose and <b>less scatter produced</b></td></tr>
<tr><td><b>High kVp with low mAs</b></td><td>Lower patient dose (keep enough contrast)</td></tr>
<tr><td><b>Longer SID</b></td><td>Lower skin dose at the same detector exposure</td></tr>
<tr><td>Filtration</td><td>Removes low energy photons that only add skin dose</td></tr>
<tr><td>Faster receptor</td><td>Less exposure needed</td></tr>
<tr><td>Grid</td><td>Improves contrast but <b>raises</b> patient dose</td></tr>
<tr><td>No repeats</td><td>Good positioning, clear breathing instructions, immobilisation</td></tr>
</tbody></table></div>
<p>To compare settings in a question, look first for the <b>lowest mAs</b> (mA × time) and the <b>longest SID</b>. At equal mAs and distance, lower kVp gives less exposure.</p>
<h4 class="deck-topic">Projection matters</h4>
<ul>
<li><b>PA skull</b> protects the lens of the eye</li>
<li><b>PA chest and PA abdomen</b> lower dose to breasts and front organs</li>
<li>Female <b>AP abdomen or pelvis</b> gives a high ovarian dose</li>
</ul>
<h4 class="deck-topic">Gonadal shielding</h4>
<ul>
<li>Types: <b>flat contact</b>, <b>shaped contact</b> (cups the testes), <b>shadow shield</b> (hangs from the collimator, keeps a sterile field)</li>
<li>Classic exam rule: use when the gonads are in or near the beam and it will not hide anatomy; protects testes better than ovaries</li>
<li>Newer guidance (AAPM 2019, NCRP 2021): <b>routine</b> gonadal shielding is no longer recommended. Check whether the question wants the classic rule or current advice</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Lowest dose: low mAs, adequately high kVp, long SID.</li>
<li>Less scatter produced: collimation. A grid only removes scatter after it is made.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which exposure factor combination generally gives the lowest patient radiation dose?",
                    "options": [
                        "High mAs with low kVp",
                        "High mAs with high kVp",
                        "Low mAs with appropriately high kVp",
                        "Low kVp with repeat imaging"
                    ],
                    "answer": 2,
                    "explanation": "Raising kVp lets mAs drop, which lowers the dose for a similar detector exposure.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which set of parameters gives the lowest patient dose?",
                    "options": [
                        "95 kV, 5.5 mAs, 100 cm SID",
                        "95 kV, 10 mAs, 180 cm SID",
                        "75 kV, 16 mAs, 180 cm SID",
                        "95 kV, 5.5 mAs, 180 cm SID"
                    ],
                    "answer": 3,
                    "explanation": "5.5 mAs is the lowest mAs, and the longer 180 cm distance lowers the dose further.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the most effective way to reduce the production of scatter radiation?",
                    "options": [
                        "Collimation",
                        "Filtration",
                        "A grid",
                        "Increasing the mAs"
                    ],
                    "answer": 0,
                    "explanation": "A smaller field means less tissue irradiated, so less scatter is produced.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Collimation is used to:",
                    "options": [
                        "Increase scatter",
                        "Increase exposure time",
                        "Reduce beam size and patient dose",
                        "Increase image noise"
                    ],
                    "answer": 2,
                    "explanation": "Collimation narrows the beam to the area of interest and cuts patient dose.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which of the following examinations gives the largest gonadal dose?",
                    "options": [
                        "Female PA abdomen",
                        "Female AP abdomen",
                        "Male AP abdomen",
                        "Male lateral abdomen"
                    ],
                    "answer": 1,
                    "explanation": "In AP the ovaries lie in the field and nearer the entrance side of the beam.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "To reduce radiation dose to the lens of the eye in a skull examination, we should:",
                    "options": [
                        "Use a lead shield over the eyes",
                        "Ask the patient to close their eyes",
                        "Use PA projections",
                        "Use AP projections"
                    ],
                    "answer": 2,
                    "explanation": "In PA the beam enters the back of the head, so the lenses get only the weaker exit beam.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-safety-limits",
            title: "05 — Dose Limits and Units",
            title_en: "Saudi NRRC · ICRP · NCRP · Gy, Sv, Bq",
            why: "Pure numbers and units: easy marks if memorised.",
            summaryHtml: `
<h4 class="deck-topic">Saudi limits (NRRC-R-01, same basis as ICRP)</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Dose per year</th><th>Worker</th><th>Public</th></tr></thead>
<tbody>
<tr><td><b>Effective dose</b></td><td><b>20 mSv</b> averaged over 5 years (100 in 5), max <b>50</b> in one year</td><td><b>1 mSv</b></td></tr>
<tr><td>Lens of eye</td><td>20 mSv averaged over 5 years, max 50</td><td>15 mSv</td></tr>
<tr><td>Skin</td><td>500 mSv</td><td>50 mSv</td></tr>
<tr><td>Hands and feet</td><td>500 mSv</td><td>not listed</td></tr>
</tbody></table></div>
<ul>
<li><b>Embryo/fetus</b> of a worker who has declared pregnancy: <b>1 mSv</b></li>
<li>Trainees aged 16 to 18: 6 mSv effective, 20 mSv lens, 150 mSv hands or skin</li>
<li>Limits do <b>not</b> apply to the patient's medical exposure or to natural background</li>
</ul>
<h4 class="deck-topic">US values (NCRP 116), if the question names NCRP</h4>
<ul>
<li>Worker: <b>50 mSv</b> per year; lifetime total <b>10 mSv × age</b>; lens 150 mSv (NCRP later advised 50 mGy); skin and hands 500 mSv</li>
<li>Embryo/fetus: <b>0.5 mSv per month</b> once declared (US NRC rule: 5 mSv for the whole pregnancy)</li>
</ul>
<h4 class="deck-topic">Units</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Quantity</th><th>SI unit</th><th>Old unit</th></tr></thead>
<tbody>
<tr><td>Exposure (ionisation in air)</td><td>C/kg</td><td>Roentgen</td></tr>
<tr><td>Absorbed dose, air kerma</td><td><b>Gray (Gy)</b></td><td>rad (1 Gy = 100 rad)</td></tr>
<tr><td>Equivalent and effective dose</td><td><b>Sievert (Sv)</b></td><td>rem (1 Sv = 100 rem)</td></tr>
<tr><td>Activity</td><td><b>Becquerel (Bq)</b></td><td>Curie (1 Ci = 3.7 × 10¹⁰ Bq)</td></tr>
</tbody></table></div>
<p><b>Equivalent dose</b> = absorbed dose × radiation weighting factor (X-rays 1, alpha 20). <b>Effective dose</b> also weights each tissue and estimates <b>stochastic</b> risk. CT reports <b>CTDIvol</b> (mGy) and <b>DLP</b> (mGy·cm).</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Worker 20 mSv, public 1 mSv, fetus 1 mSv.</li>
<li>Gy = absorbed; Sv = equivalent or effective; Bq or Ci = activity.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "What is the annual effective dose limit for occupational radiation workers (radiology staff)?",
                    "options": [
                        "1 mSv/year",
                        "20 mSv/year",
                        "5 mSv/year",
                        "50 mSv/year"
                    ],
                    "answer": 1,
                    "explanation": "20 mSv per year, averaged over five years, is the ICRP and Saudi NRRC occupational limit.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the annual effective dose limit for members of the public?",
                    "options": [
                        "1 mSv",
                        "0.5 mSv",
                        "5 mSv",
                        "20 mSv"
                    ],
                    "answer": 0,
                    "explanation": "The public effective dose limit is 1 mSv per year.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which unit is used to express equivalent or effective radiation dose?",
                    "options": [
                        "Sievert",
                        "Roentgen",
                        "Coulomb/kg",
                        "Gray"
                    ],
                    "answer": 0,
                    "explanation": "Equivalent and effective doses are expressed in sievert.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "The traditional unit used to measure radioactivity is the:",
                    "options": [
                        "Roentgen",
                        "Milliampere",
                        "Gray",
                        "Curie (Ci)"
                    ],
                    "answer": 3,
                    "explanation": "The curie is the traditional unit of activity; the SI unit is the becquerel.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "1 sievert (Sv) equals:",
                    "options": [
                        "10 rem",
                        "50 rem",
                        "100 rem",
                        "1000 rem"
                    ],
                    "answer": 2,
                    "explanation": "1 Sv equals 100 rem.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-safety-effects",
            title: "06 — Biological Effects of Radiation",
            title_en: "Deterministic vs stochastic · radiosensitivity · acute syndrome",
            why: "Sort an effect into its type, or pick the most or least sensitive tissue.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th></th><th>Deterministic (tissue reaction)</th><th>Stochastic</th></tr></thead>
<tbody>
<tr><td>Threshold</td><td><b>Yes</b></td><td><b>No</b> (assumed)</td></tr>
<tr><td>With more dose</td><td>Effect is more <b>severe</b></td><td>Effect is more <b>likely</b></td></tr>
<tr><td>Examples</td><td>Erythema, hair loss, cataract, sterility, radiation sickness</td><td><b>Cancer, leukaemia, genetic effects</b></td></tr>
</tbody></table></div>
<p>The ICRP threshold for cataract is about <b>0.5 Gy</b>.</p>
<h4 class="deck-topic">Radiosensitivity</h4>
<p><b>Law of Bergonié and Tribondeau</b>: cells are more sensitive when they divide often, are immature (undifferentiated) and have many divisions ahead.</p>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Level</th><th>Tissues</th></tr></thead>
<tbody>
<tr><td><b>High</b></td><td>Lymphocytes, <b>bone marrow</b>, testes, intestinal lining</td></tr>
<tr><td>Moderate</td><td><b>Skin</b>, lens, growing bone and cartilage</td></tr>
<tr><td><b>Low</b></td><td>Liver, <b>muscle</b>, brain and <b>nerve</b></td></tr>
</tbody></table></div>
<h4 class="deck-topic">Acute radiation syndrome (whole body, short time)</h4>
<ul>
<li><b>Bone marrow</b> syndrome: above about 0.7 Gy</li>
<li><b>Gastrointestinal</b>: above about 10 Gy (symptoms from about 6 Gy)</li>
<li><b>Cardiovascular and CNS</b>: above about 50 Gy (some symptoms from about 20 Gy)</li>
<li>Stages: prodromal (nausea, vomiting), latent, illness, then recovery or death. Hair loss and infection can appear</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Cancer and genetic mutation = stochastic. Burns, cataract, hair loss = deterministic.</li>
<li>Bone marrow and gonads are very sensitive; nerve and muscle are resistant.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which of the following is a deterministic effect of radiation?",
                    "options": [
                        "Cancer",
                        "Leukemia",
                        "Hair loss",
                        "Genetic mutation"
                    ],
                    "answer": 2,
                    "explanation": "Hair loss appears only above a threshold and worsens with dose.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which of the following is a stochastic effect of radiation?",
                    "options": [
                        "Skin burn",
                        "Cataract",
                        "Hair loss",
                        "Cancer"
                    ],
                    "answer": 3,
                    "explanation": "Cancer has no known threshold; dose changes its probability, not its severity.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which is the most radiosensitive tissue?",
                    "options": [
                        "Bone marrow",
                        "Skin",
                        "Muscle",
                        "Cartilage"
                    ],
                    "answer": 0,
                    "explanation": "Bone marrow has rapidly dividing immature cells.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which of these tissues is the most radiosensitive: brain, skin, muscle or nerve?",
                    "options": [
                        "Brain",
                        "Muscle",
                        "Skin",
                        "Nerve"
                    ],
                    "answer": 2,
                    "explanation": "Skin has dividing basal cells; muscle, nerve and brain cells divide little.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which of the following is a sign of radiation sickness?",
                    "options": [
                        "Fever only",
                        "Headache only",
                        "Hair loss",
                        "Cough"
                    ],
                    "answer": 2,
                    "explanation": "Hair loss is a recognised sign after a high dose, along with nausea and vomiting.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-safety-monitoring",
            title: "07 — Dosimeters, Controlled Areas and Roles",
            title_en: "TLD · OSL · film · pocket · ring · RSO · warning signs",
            why: "Match the device to the job, and know who is responsible.",
            summaryHtml: `
<p>A dosimeter <b>measures</b> dose; it does <b>not protect</b>.</p>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Device</th><th>Remember</th></tr></thead>
<tbody>
<tr><td><b>TLD</b></td><td>Crystal (often lithium fluoride) read by <b>heat</b>; reusable</td></tr>
<tr><td><b>OSL</b></td><td>Aluminium oxide read by <b>light</b>; very sensitive; can be re-read</td></tr>
<tr><td>Film badge</td><td>Permanent record; affected by heat and humidity</td></tr>
<tr><td>Pocket dosimeter</td><td><b>Immediate reading</b>; not a permanent legal record</td></tr>
<tr><td><b>Ring badge</b></td><td>Dose to the <b>hands</b></td></tr>
<tr><td>Geiger-Muller counter</td><td>Finds contamination; not a personal record</td></tr>
<tr><td>Ionisation chamber</td><td>Measures dose rate accurately in an area</td></tr>
</tbody></table></div>
<ul>
<li>Body badge: chest or collar; with an apron, usually at the <b>collar outside it</b></li>
<li>Do not share a badge, leave it in the X-ray room or wear it when you are the patient</li>
</ul>
<h4 class="deck-topic">Areas and signs</h4>
<ul>
<li><b>Controlled area</b>: special protection measures and restricted access (X-ray, CT, fluoroscopy rooms, hot lab)</li>
<li><b>Supervised area</b>: exposure conditions are watched, no special procedures needed</li>
<li>Radiation warning sign (trefoil) at the <b>entrance</b>; light above the door means exposure in progress</li>
</ul>
<h4 class="deck-topic">Who does what</h4>
<p>The <b>Radiation Safety Officer (RSO)</b> runs the protection programme: rules followed, staff trained, doses reviewed, incidents investigated. The <b>medical physicist</b> handles dosimetry and equipment quality. Every technologist follows the rules.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Instant reading: pocket dosimeter. Hands: ring TLD.</li>
<li>Responsible for radiation safety: RSO.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which of the following is a personal radiation dosimeter?",
                    "options": [
                        "TLD",
                        "SID",
                        "kVp",
                        "OID"
                    ],
                    "answer": 0,
                    "explanation": "TLD is a personal dosimeter; SID, OID and kVp are imaging terms.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A radiation worker's hands receive significant exposure. Which device should be worn to measure the hand dose?",
                    "options": [
                        "Whole-body TLD badge",
                        "Lead apron",
                        "Ring dosimeter (extremity badge)",
                        "Thyroid shield"
                    ],
                    "answer": 2,
                    "explanation": "A ring dosimeter sits where the hands actually receive the dose.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Who is responsible for making sure all radiation guidelines are followed and that personnel understand and use radiation safety measures?",
                    "options": [
                        "Radiology Department Manager",
                        "Chief Radiologist",
                        "Chief Technologist",
                        "Radiation Safety Officer"
                    ],
                    "answer": 3,
                    "explanation": "The RSO oversees the radiation protection programme.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "A CT room is classified as which type of radiation area?",
                    "options": [
                        "Public area",
                        "Controlled (restricted) area",
                        "Staff break area",
                        "Storage area"
                    ],
                    "answer": 1,
                    "explanation": "CT rooms need restricted access and protective measures, so they are controlled areas.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-safety-nuclear",
            title: "08 — Nuclear Medicine Safety",
            title_en: "Handling · spills · patient advice · I-131",
            why: "Spills, advice after a scan or therapy, and ways to cut staff dose.",
            summaryHtml: `
<h4 class="deck-topic">Safe handling</h4>
<ul>
<li>Time, distance, shielding: <b>syringe shields, tongs, lead or tungsten containers</b></li>
<li>Gloves and lab coat; wear ring and body dosimeters</li>
<li>No eating, drinking or cosmetics in the hot lab</li>
<li>Survey hands and benches; put radioactive waste in labelled shielded bins</li>
<li><b>Internal</b> dose is the extra risk: inhalation, swallowing, through skin</li>
</ul>
<h4 class="deck-topic">Spill steps</h4>
<div class="sum-algo"><span class="sum-algo-title">Spill</span><ol>
<li>Warn others and restrict the area</li>
<li>Cover with absorbent paper to stop spread</li>
<li>Call the RSO; remove contaminated clothing and wash skin</li>
<li>Clean from the <b>outside towards the centre</b></li>
<li>Survey again until clean, then record</li>
</ol></div>
<h4 class="deck-topic">Patient advice</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Situation</th><th>Advice</th></tr></thead>
<tbody>
<tr><td><b>After FDG PET</b></td><td>Drink fluids, void often, limit close contact with pregnant women and young children for some hours</td></tr>
<tr><td><b>I-131 and breastfeeding</b></td><td>Stop completely for this child</td></tr>
<tr><td>I-131 therapy and pregnancy</td><td>Delay for months (often quoted 6 to 12; follow the department's rule)</td></tr>
<tr><td>Release after therapy</td><td>Only when dose to family and public is within limits, with written instructions</td></tr>
</tbody></table></div>
<p>The bladder is a key <b>critical organ</b> for agents passed in urine, so fluids and voiding lower its dose.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Spill: outside to centre.</li>
<li>After PET: hydrate and void.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "How is radiation dose reduced in nuclear medicine practice?",
                    "options": [
                        "By increasing the administered dose",
                        "By applying ALARA: time, distance and shielding",
                        "By increasing the injection volume",
                        "By repeating scans"
                    ],
                    "answer": 1,
                    "explanation": "ALARA with short time, more distance and shielding lowers dose in nuclear medicine.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What should a patient be encouraged to do after an FDG PET examination?",
                    "options": [
                        "Avoid fluids",
                        "Remain lying down for 24 hours",
                        "Increase fluid intake and void frequently",
                        "Avoid urination"
                    ],
                    "answer": 2,
                    "explanation": "Fluids and frequent voiding clear the tracer and lower bladder dose.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which instruction applies to a patient after an F-18 FDG PET scan?",
                    "options": [
                        "Avoid close contact with pregnant women and young children for a short time",
                        "Avoid eating for 24 hours",
                        "No precautions of any kind are needed",
                        "Stay in hospital overnight"
                    ],
                    "answer": 0,
                    "explanation": "The patient still emits radiation for a few hours, so close contact with sensitive people is limited.",
                    "source": "SRTLE bank"
                }
            ],
        },
        {
            id: "rad-safety-workplace",
            title: "09 — Fire, Emergencies and Workplace Safety",
            title_en: "RACE · PASS · colour codes · electricity · lifting",
            why: "General hospital safety: the first action, the code colour, the safe posture.",
            summaryHtml: `
<h4 class="deck-topic">Fire: RACE then PASS</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>RACE</th><th>PASS (extinguisher)</th></tr></thead>
<tbody>
<tr><td><b>R</b>escue people in danger</td><td><b>P</b>ull the pin</td></tr>
<tr><td><b>A</b>larm</td><td><b>A</b>im at the base of the fire</td></tr>
<tr><td><b>C</b>ontain: close doors and windows</td><td><b>S</b>queeze the handle</td></tr>
<tr><td><b>E</b>xtinguish or evacuate</td><td><b>S</b>weep side to side</td></tr>
</tbody></table></div>
<ul>
<li>Know where the alarm, extinguishers and exits are</li>
<li><b>Electrical</b> fire: cut the power, use CO₂; never water</li>
<li>Keep patients calm and follow the person in charge; do not use lifts</li>
</ul>
<h4 class="deck-topic">Emergency colour codes</h4>
<p>Codes differ between hospitals. Common ones:</p>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Code</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><b>Red</b></td><td>Fire</td></tr>
<tr><td><b>Blue</b></td><td>Cardiac or breathing arrest</td></tr>
<tr><td>Pink</td><td>Infant or child abduction</td></tr>
<tr><td>Orange</td><td>Chemical or hazardous material spill (in many hospitals)</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Other hazards</h4>
<ul>
<li><b>Electrical faults</b> are a main cause of fire in imaging: damaged cable or plug means switch off, tag and report</li>
<li><b>Earthquake</b>: stop the exam and protect the patient</li>
<li><b>Lifting</b>: feet shoulder width apart, bend hips and knees, back straight, load close, do not twist; get help</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>First in a fire: rescue those in immediate danger. Code Red = fire.</li>
<li>Faulty equipment: stop using it and report.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Code Red refers to:",
                    "options": [
                        "Missing patient",
                        "Fire emergency",
                        "Cardiac arrest",
                        "Aggressive patient"
                    ],
                    "answer": 1,
                    "explanation": "Code Red is the usual code for fire.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Which of the following is NOT a responsibility of the radiographer during a fire?",
                    "options": [
                        "Evacuating the immediate area",
                        "Reporting the fire using the proper procedure",
                        "Reassuring patients so that they do not become alarmed",
                        "Assessing the situation and directing the activities of others"
                    ],
                    "answer": 3,
                    "explanation": "Directing other staff is the job of the person in charge of the fire response.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the most likely cause of a fire in an imaging department?",
                    "options": [
                        "Spontaneous combustion",
                        "Open flames",
                        "Cigarette smoking",
                        "Electrical problem"
                    ],
                    "answer": 3,
                    "explanation": "Electrical faults are the usual fire source around imaging equipment.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "During an earthquake in the imaging room, what is the first action?",
                    "options": [
                        "Continue scanning",
                        "Stop the procedure and protect the patient",
                        "Increase the exposure factors",
                        "Leave the equipment running"
                    ],
                    "answer": 1,
                    "explanation": "Stop the procedure and keep the patient safe first.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "What is the correct stance for lifting a heavy object?",
                    "options": [
                        "Feet close together",
                        "Feet crossed",
                        "Feet shoulder-width apart",
                        "One foot far forward with knees straight"
                    ],
                    "answer": 2,
                    "explanation": "A wide stance gives a stable base for lifting.",
                    "source": "SRTLE bank"
                },
                {
                    "q": "Code Orange refers to:",
                    "options": [
                        "Chemical spill or hazardous material incident",
                        "Cardiac arrest",
                        "Routine check",
                        "Imaging delay"
                    ],
                    "answer": 0,
                    "explanation": "In the common colour system Code Orange is a hazardous material incident; check your hospital’s list.",
                    "source": "SRTLE bank"
                }
            ],
        },
    ],
};

export default radiologySafety;
