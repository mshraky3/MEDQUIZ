// AUTO-COPIED from my-react-app/src/components/summaries/content/publicHealthEnvironmental.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// Environmental & Occupational Health — public health (SPHLE) section of the summaries catalog.
// After editing, run `node scripts/buildSummaryMirror.mjs` (my-react-app/) and `npm run sync:summaries` (mobile/).
// Inline questions are copied from the SQB bank.
const publicHealthEnvironmental = {
    id: "ph-environmental",
    specialty: "environmental and occupational health",
    title: "Environmental & Occupational Health",
    title_en: "SPHLE Review — 5 Topics",
    icon: "globe",
    accent: "#2dd4bf",
    intro: "Environmental and occupational health for the SPHLE: Air and Climate · Water and Waste · Occupational Hazards and Diseases · Infection Prevention at Work · Disaster Management.",
    subtopics: [
        {
            id: "ph-env-air",
            title: "01 — Environmental Health, Air and Climate",
            title_en: "Pollutants · ozone · acid rain · policy",
            why: "Which gas causes which problem is a favourite one-line question.",
            summaryHtml: `
<p><b>Environmental health</b>: the aspects of health determined by environmental factors, and the practice of assessing and controlling them.</p>
<ul>
<li>Factors: physical (air, water, soil, climate, noise, radiation), chemical, biological (microbes, vectors), social and psychosocial</li>
<li>A healthy environment needs clean air, safe water, safe food, sound settlements and a stable global climate</li>
</ul>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Pollutant</th><th>Note</th></tr></thead>
<tbody>
<tr><td><b>CO</b></td><td>Odourless; binds haemoglobin over 200 times more strongly than oxygen, causing hypoxia</td></tr>
<tr><td><b>CO2</b></td><td>Main product of burning coal and fuel; main greenhouse gas</td></tr>
<tr><td><b>SO2</b></td><td>Smell of a struck match; irritates airways; acid rain</td></tr>
<tr><td><b>NOx</b></td><td>Traffic and power plants; acid rain and smog</td></tr>
<tr><td><b>H2S</b></td><td>Rotten-egg smell; toxic</td></tr>
<tr><td><b>Lead</b></td><td>Harms brain, blood, kidneys, pregnancy</td></tr>
<tr><td><b>PM2.5</b></td><td>Fine particles that reach the alveoli; heart and lung disease</td></tr>
</tbody></table></div>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Problem</th><th>Cause</th><th>Response</th></tr></thead>
<tbody>
<tr><td>Ozone layer depletion</td><td><b>CFCs</b> and halons</td><td>Montreal Protocol</td></tr>
<tr><td>Global warming</td><td>CO2, methane, nitrous oxide</td><td>Cleaner energy, afforestation</td></tr>
<tr><td><b>Acid rain</b></td><td>SO2 and NOx from fuel burning</td><td>Cleaner fuels, scrubbers, fewer emissions</td></tr>
</tbody></table></div>
<p><b>Control of air pollution</b>: containment (enclosure, filtration), replacement (cleaner energy), dilution (green belts), legislation and international monitoring.</p>
<h4 class="deck-topic">Environmental policy principles</h4>
<ul>
<li>Prevention first, clean-up last; the <b>polluter pays</b>; environmental justice; protect children and future generations</li>
<li><b>Health in All Policies</b> applies to housing, food, water and transport decisions</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>CFCs: ozone. SO2 and NOx: acid rain. CO2: warming.</li>
<li>Smoke inhalation with high carboxyhaemoglobin: carbon monoxide.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Those aspects of human health and disease that are determined by factors in the environment. It is also referred to as the theory and practice of accessing and controlling factors in the environment that can potentially affect health?",
                    "options": [
                        "Health education",
                        "Health promotion",
                        "Public Health",
                        "Environmental health"
                    ],
                    "answer": 3,
                    "explanation": "Environmental health deals with the environmental factors that affect human health.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which gas is responsible for the depletion of the ozone layer?",
                    "options": [
                        "Carbon dioxide",
                        "Methane",
                        "Chlorofluorocarbon",
                        "Sulphur dioxide"
                    ],
                    "answer": 2,
                    "explanation": "Chlorofluorocarbons release chlorine in the stratosphere that destroys ozone; CO2 and methane are mainly greenhouse gases.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which substances are responsible for the creation of acid rain?",
                    "options": [
                        "Oxygen and Carbon",
                        "Hydrogen and Nitrogen",
                        "Sulfur Dioxide (SO2) and Nitrogen Oxides (NOx)",
                        "Sodium Chloride (NaCl) and Water (H2O)"
                    ],
                    "answer": 2,
                    "explanation": "Sulfur dioxide and nitrogen oxides form the acids in acid rain.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which gas is associated with a pungent, irritating odor similar to that of a burning match?",
                    "options": [
                        "Sulfur dioxide (SO2)",
                        "Carbon dioxide (CO2)",
                        "Carbon monoxide (CO)",
                        "Methane (CH4)"
                    ],
                    "answer": 0,
                    "explanation": "Burning sulfur produces sulfur dioxide, the sharp smell of a struck match. Carbon monoxide, carbon dioxide and methane are odourless.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A firefighter collapses while working in a closed burning structure. Laboratory analysis shows elevated carboxyhemoglobin levels. Which gas is responsible for this finding, and why is it more acutely dangerous than the carbon dioxide also present in smoke?",
                    "options": [
                        "Carbon monoxide, because it destroys lung tissue directly",
                        "Carbon dioxide, because it is heavier than air and cannot be inhaled",
                        "Carbon dioxide, because it binds hemoglobin permanently",
                        "Carbon monoxide, because it binds hemoglobin with very high affinity and blocks oxygen delivery to tissues"
                    ],
                    "answer": 3,
                    "explanation": "Carbon monoxide (CO) binds hemoglobin about 200-250 times more strongly than oxygen, forming carboxyhemoglobin and shifting the oxygen dissociation curve to the left, which causes severe tissue hypoxia despite a normal partial pressure of oxygen. CO2 causes respiratory acidosis but does not block oxygen transport.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-env-water",
            title: "02 — Water, Waste and Sanitation",
            title_en: "Quality limits · water stress · waste hierarchy",
            why: "Drinking-water limits and waste handling are fixed numbers and rules worth memorising once.",
            summaryHtml: `
<h4 class="deck-topic">Drinking water</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Measure</th><th>Usual limit</th></tr></thead>
<tbody>
<tr><td>pH</td><td><b>6.5 to 8.5</b> (7 is neutral, above 7 alkaline)</td></tr>
<tr><td>Free residual chlorine</td><td>0.2 to 0.5 mg/L at the point of use</td></tr>
<tr><td>Fluoride</td><td>Not above <b>1.5 mg/L</b> (more causes dental, then skeletal, fluorosis)</td></tr>
<tr><td>Total dissolved solids</td><td>Not above about 1000 mg/L</td></tr>
<tr><td>Chloride</td><td>About 250 mg/L (taste)</td></tr>
<tr><td><i>E. coli</i></td><td>None in 100 mL; its presence means recent faecal contamination</td></tr>
<tr><td>BOD of clean water</td><td>About 1 to 2 mg/L; high values mean organic pollution</td></tr>
</tbody></table></div>
<ul>
<li>Treatment: coagulation and sedimentation, filtration, disinfection (chlorine, UV, ozone); boiling at home</li>
<li>A contaminated source: stop its use, supply safe water, then investigate and disinfect</li>
<li>Fluoridation prevents dental caries</li>
</ul>
<p><b>Water per person per year</b>: below 1700 m³ is <b>water stress</b>, below 1000 m³ water scarcity, below 500 m³ absolute scarcity.</p>
<h4 class="deck-topic">Waste</h4>
<ul>
<li>Hierarchy: <b>reduce</b>, reuse, recycle, recover energy, dispose (last)</li>
<li>Uncollected waste breeds flies and rodents and spreads diarrhoeal disease</li>
<li>Health-care waste: <b>segregate at the source</b> where it is produced</li>
</ul>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Health-care waste</th><th>Common handling</th></tr></thead>
<tbody>
<tr><td>Infectious</td><td>Yellow bag; autoclave or incinerate</td></tr>
<tr><td>Sharps</td><td>Puncture-proof box, never recapped</td></tr>
<tr><td>Chemical, pharmaceutical, cytotoxic</td><td>Separate labelled containers; specialised treatment</td></tr>
<tr><td>General</td><td>Black bag; municipal disposal</td></tr>
</tbody></table></div>
<p>Colour codes differ between countries and hospitals, so follow the local policy.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>pH 6.5 to 8.5; fluoride up to 1.5 mg/L; E. coli is the faecal indicator.</li>
<li>Segregation at source is the key step in medical waste.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "The PH value of the drinking water is about _________",
                    "options": [
                        "6.5-8.5",
                        "5.5-6.5",
                        "4.5-5.5",
                        "3.5-4.5"
                    ],
                    "answer": 0,
                    "explanation": "Drinking water is normally kept at pH 6.5 to 8.5.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which finding best confirms recent fecal contamination of a drinking-water supply?",
                    "options": [
                        "A pH value of exactly 7.0",
                        "Detection of Escherichia coli (thermotolerant coliforms) in the water",
                        "A chloride concentration of 25 mg/L",
                        "A slightly elevated water temperature"
                    ],
                    "answer": 1,
                    "explanation": "E. coli (thermotolerant coliforms) is the indicator of recent faecal contamination. pH, chloride and temperature do not show it.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A child living in a community whose drinking water has a naturally high mineral content presents with white patchy opaque discoloration of the tooth enamel. Which exposure is the most likely cause?",
                    "options": [
                        "Excess fluoride (dental fluorosis)",
                        "Iron deficiency",
                        "Vitamin D deficiency",
                        "Lead exposure"
                    ],
                    "answer": 0,
                    "explanation": "Chronic ingestion of fluoride >1.5 mg/L during enamel formation produces characteristic white opaque mottling — dental fluorosis.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A city has an average annual water supply of 1,456 cubic meters per person. Which term best describes this situation?",
                    "options": [
                        "Water scarcity",
                        "Water stress",
                        "Water risk",
                        "Water shortage"
                    ],
                    "answer": 1,
                    "explanation": "The Falkenmark index classifies 1,000-1,700 m3/person/year as water stress; 1,456 m3 falls within that band (scarcity begins below 1,000 m3).",
                    "source": "SPHLE bank"
                },
                {
                    "q": "What is the correct practice for managing medical waste in hospitals?",
                    "options": [
                        "Mix all waste together",
                        "Burn all waste",
                        "Segregation of waste at the source",
                        "Store waste for a week before disposal"
                    ],
                    "answer": 2,
                    "explanation": "WHO guidance requires waste to be segregated at the point of generation into color-coded streams (sharps, infectious, general) to protect staff and cut disposal costs.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-env-occupational",
            title: "03 — Occupational Hazards, Diseases and Control",
            title_en: "Lung dust diseases · metals · noise · heat",
            why: "Match the job to the disease: one of the most predictable question types in the exam.",
            summaryHtml: `
<p><b>Occupational health</b> (ILO and WHO): promoting and maintaining the highest physical, mental and social well-being of workers in all jobs.</p>
<p>Hazard types: physical (noise, heat, vibration, radiation), chemical, biological, ergonomic, psychosocial, mechanical. A <b>hazard</b> can cause harm; <b>risk</b> is the chance that it will.</p>
<h4 class="deck-topic">Dust diseases of the lung</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Disease</th><th>Exposure</th><th>Clue</th></tr></thead>
<tbody>
<tr><td><b>Silicosis</b></td><td>Mining, stone cutting, sandblasting, ceramics</td><td>Upper zones, snow-storm or eggshell pattern; raises TB risk</td></tr>
<tr><td><b>Asbestosis</b></td><td>Insulation, brake linings, shipyards</td><td>Lower zones, pleural plaques; mesothelioma and lung cancer</td></tr>
<tr><td>Coal workers' (anthracosis)</td><td>Coal mining</td><td>Black lung</td></tr>
<tr><td><b>Byssinosis</b></td><td>Raw cotton</td><td>Chest tightness, worst after the weekend</td></tr>
<tr><td>Bagassosis</td><td>Sugarcane residue</td><td>Hypersensitivity pneumonitis</td></tr>
<tr><td>Siderosis</td><td>Iron, welding fumes</td><td>Mild, little fibrosis</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Chemicals</h4>
<ul>
<li><b>Lead</b> (batteries, old paint): colic, anaemia, wrist drop, memory loss; no safe blood level in children</li>
<li><b>Mercury</b>: tremor, irritability; contaminated fish is a risk in pregnancy</li>
<li><b>Arsenic</b>: dark spots and thickening of palms and soles</li>
<li><b>Chromium</b>: skin ulcers, nasal septum damage. <b>Cadmium</b>: kidneys and bone</li>
<li><b>White phosphorus</b>: jaw necrosis. Cement and solvents: contact dermatitis</li>
</ul>
<h4 class="deck-topic">Noise, heat, strain, radiation</h4>
<ul>
<li>Noise-induced loss is <b>sensorineural</b>, first near 4 kHz. Act from about <b>85 dBA</b> over an 8-hour shift. A blast that perforates the eardrum causes a conductive loss</li>
<li><b>Heat cramps</b>: salt loss. <b>Heat exhaustion</b>: water and salt loss, heavy sweating, clear mind. <b>Heat stroke</b>: about 40 °C or more with confusion; cool at once</li>
<li>Carpal tunnel: repetitive wrist work and vibration. Lifting: bend the knees, straight back, load close</li>
<li>Radiation protection: <b>time, distance, shielding</b>. A high whole-body dose depresses the bone marrow</li>
<li>Livestock workers: brucellosis. Health workers: hepatitis B, HIV, TB</li>
</ul>
<h4 class="deck-topic">Control</h4>
<p>Hierarchy, strongest first: <b>elimination, substitution, engineering controls, administrative controls</b> (rotation, shorter exposure), <b>personal protective equipment</b>.</p>
<ul>
<li>Primary prevention: reduce exposure. Secondary: medical and <b>biological monitoring</b> for early effects. Tertiary: treat and rehabilitate</li>
<li>Pioneers: Ramazzini; Alice Hamilton</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Silica: ceramics and stone. Asbestos: brakes and insulation. Cotton: byssinosis.</li>
<li>PPE is the last line of defence.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "A worker working in ceramic industry developed a progressive cough with dyspnoea, but there was no fever.The total lung capacity was reduced. X-ray chest showed snow-storm appearance. Most likely diagnosis is:",
                    "options": [
                        "Anthracosis",
                        "Asbestosis",
                        "Silicosis",
                        "Baggasosis"
                    ],
                    "answer": 2,
                    "explanation": "Ceramic work exposes to silica, and a snow-storm chest X-ray is the classic description of silicosis.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "An occupational worker presented with complaints of exertional dyspnoe He gave a history of being in an industry dealing with spare parts such as gas kits and brakes, he also gave a history of smoking for about five years. His X-ray chest showed a ground glass appearance/honeycombing in the lower two-thirds of the lung fields. The likely condition that he suffers from is:",
                    "options": [
                        "Silicosis",
                        "Anthracosis",
                        "Asbestosis",
                        "Siderosis"
                    ],
                    "answer": 2,
                    "explanation": "Brake linings and gaskets contain asbestos; lower-zone honeycombing fits asbestosis, whereas silicosis mainly affects the upper lobes.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A textile worker has been employed in a cotton processing plant for several years, involved in tasks related to handling raw cotton fibers. He has developed symptoms of Byssinosis, an occupational lung disease. What is one of the key risk factors or reasons for developing Byssinosis in this worker?",
                    "options": [
                        "Exposure to asbestos fibers",
                        "Prolonged exposure to coal dust",
                        "Handling raw cotton fibers",
                        "Smoking cigarettes"
                    ],
                    "answer": 2,
                    "explanation": "Byssinosis is caused by inhaling raw cotton dust.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A photograph shows dark, hyperpigmented spots on the palms of the hands and soles of the feet. What is the likely cause?",
                    "options": [
                        "Lead",
                        "Arsenic",
                        "Mercury",
                        "Cadmium"
                    ],
                    "answer": 1,
                    "explanation": "Palmar and plantar hyperkeratosis with dark spots (arsenicosis) is the hallmark of chronic arsenic poisoning.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A patient undergoes a Rinne test, and the results show that air conduction is louder and longer than bone conduction (AC > BC). What can be concluded about the patient's hearing?",
                    "options": [
                        "Sensorineural hearing loss",
                        "Conductive hearing loss",
                        "Mixed hearing loss",
                        "Normal hearing"
                    ],
                    "answer": 3,
                    "explanation": "Air conduction better than bone conduction is the normal Rinne result (it can also occur in sensorineural loss).",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-env-infection",
            title: "04 — Infection Prevention, PPE and Sharps Injury",
            title_en: "Precautions · hand hygiene · exposure",
            why: "Which protection for which patient, and what to do first after a needlestick.",
            summaryHtml: `
<p><b>Standard precautions</b> apply to every patient: hand hygiene, PPE according to the expected exposure, safe sharps handling, clean equipment and surfaces.</p>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Extra precaution</th><th>Examples</th><th>Protection</th></tr></thead>
<tbody>
<tr><td><b>Contact</b></td><td><i>C. difficile</i>, MRSA, infectious diarrhoea</td><td>Gloves and gown</td></tr>
<tr><td><b>Droplet</b></td><td>Influenza, pertussis, meningococcus</td><td>Surgical mask; eye cover if splashes</td></tr>
<tr><td><b>Airborne</b></td><td>TB, measles, chickenpox</td><td>N95 respirator, negative-pressure room</td></tr>
</tbody></table></div>
<ul>
<li>Splash-prone procedures (wound irrigation): gloves, gown, mask and eye protection</li>
<li>Alcohol hand rub is quick and effective; use <b>soap and water</b> for visibly soiled hands and for <i>C. difficile</i></li>
<li>Gloves do not replace hand hygiene</li>
</ul>
<h4 class="deck-topic">After a needlestick</h4>
<div class="sum-algo"><span class="sum-algo-title">Order of action</span><ol>
<li>Wash the wound with soap under running water; do not squeeze or suck it</li>
<li>Report to occupational (employee) health at once</li>
<li>Assess the source and the injured worker (HBV, HCV, HIV)</li>
<li>Give post-exposure prophylaxis: HIV drugs as early as possible and within 72 hours; hepatitis B vaccine or immunoglobulin by immune status</li>
<li>Follow up. There is no prophylaxis for hepatitis C, only testing and early treatment</li>
</ol></div>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Needlestick: wash first, then report.</li>
<li>Diarrhoea: add a gown to the gloves. TB: N95.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "When you sustain a stick injury, what is the first thing you should do?",
                    "options": [
                        "Tell the supervisor",
                        "Put your hand under running water",
                        "Apply a bandage",
                        "Elevate the injured area"
                    ],
                    "answer": 1,
                    "explanation": "After a needlestick, wash the wound under running water first, then report it.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A nurse is dealing with a patient who has diarrhea and she is already wearing gloves. What additional personal protective equipment (PPE) should the nurse wear in this case of a diarrhea patient?",
                    "options": [
                        "A Mask",
                        "A Gown",
                        "Mask and gown",
                        "Mask and eye protection"
                    ],
                    "answer": 1,
                    "explanation": "When caring for a patient with diarrhea, a gown should be worn in addition to gloves to protect against contact with potentially infectious fecal material.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which of the following solutions is suitable for hand hygiene and disinfection that can be implemented to address the concerns and challenges faced by healthcare practitioners regarding hand cleanliness, considering their difficulty in drying their hands, which leads to neglecting handwashing?",
                    "options": [
                        "Washing hands with water and soap",
                        "Washing hands with water only",
                        "Providing drying equipment and facilities",
                        "Using alcohol-based hand sanitizers"
                    ],
                    "answer": 3,
                    "explanation": "Alcohol-based hand sanitizers are effective against a wide range of microorganisms, are easy to use, and do not require water or drying, which addresses the concern of healthcare practitioners having difficulty drying their hands.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "When a nurse is helping a patient with wound irrigation, what should she wear for Personal Protective Equipment (PPE)?",
                    "options": [
                        "Gloves and a gown",
                        "Gloves and a mask",
                        "Gloves, gown, and a mask",
                        "Gloves, gown, mask, and eye protection"
                    ],
                    "answer": 3,
                    "explanation": "Wound irrigation can splash, so gloves, gown, mask and eye protection are needed.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-env-disaster",
            title: "05 — Disaster Management",
            title_en: "Cycle · risk · public health role",
            why: "Nearly every disaster question asks you to place an action in one phase of the cycle.",
            summaryHtml: `
<p>A <b>disaster</b> is a serious disruption that exceeds the community's ability to cope with its own resources. Types: natural, technological or environmental, pandemic, complex emergencies.</p>
<p><b>Risk = likelihood × consequences</b>. <b>Vulnerability</b> is how prone people or places are to harm.</p>
<figure class="deck-fig"><div class="deck-fig-title"><span class="deck-tag tag-fig">Diagram</span> Disaster management cycle</div>
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cycle of mitigation, preparedness, response and recovery">
<rect width="680" height="330" rx="12" fill="#ffffff"/>
<g fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"><rect x="220" y="18" width="240" height="62" rx="10"/><rect x="434" y="134" width="228" height="62" rx="10"/><rect x="220" y="250" width="240" height="62" rx="10"/><rect x="18" y="134" width="228" height="62" rx="10"/></g>
<g fill="#0f172a" font-size="16" font-weight="700" text-anchor="middle"><text x="340" y="44">Mitigation</text><text x="548" y="160">Preparedness</text><text x="340" y="276">Response</text><text x="132" y="160">Recovery</text></g>
<g fill="#334155" font-size="12.5" text-anchor="middle"><text x="340" y="65">reduce the hazard or its damage</text><text x="548" y="181">plans, drills, stocks, training</text><text x="340" y="297">save lives during and just after</text><text x="132" y="181">restore services and rebuild</text></g>
<g fill="none" stroke="#475569" stroke-width="2.5"><path d="M466 50 Q545 62 548 126"/><path d="M548 204 Q545 270 468 282"/><path d="M212 282 Q135 270 132 204"/><path d="M132 126 Q135 62 212 50"/></g>
<g fill="#475569"><path d="M541 122 L548 134 L555 122 Z"/><path d="M472 275 L460 283 L474 288 Z"/><path d="M139 208 L132 196 L125 208 Z"/><path d="M208 43 L220 49 L209 57 Z"/></g>
</svg>
<figcaption>Before the event: mitigation and preparedness. During and after: response and recovery.</figcaption></figure>
<ul>
<li>Strengthening a weak building before the rains: <b>mitigation</b>. Checking PPE stock: <b>preparedness</b>. Sending ambulances: <b>response</b>. Restoring services: <b>recovery</b></li>
<li>First step of the response: a rapid <b>needs assessment</b></li>
<li>Public health role: identify vulnerable groups, surveillance, safe food and water, vector control, keep services running, risk communication, evaluation</li>
<li>Triage colours: red immediate, yellow delayed, green minor, black expectant or dead</li>
<li>Crowd safety: one-way flow prevents crush injuries</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Plans and training are preparedness; structural fixes are mitigation.</li>
<li>Rebuilding to normal or better is recovery.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "When a public hospital sends an ambulance to rescue those injured from a natural disaster, any type of disaster management cycle?",
                    "options": [
                        "Mitigation",
                        "Preparedness",
                        "Response",
                        "Recovery"
                    ],
                    "answer": 2,
                    "explanation": "Sending ambulances to the injured is part of the response phase.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "In a disaster management scenario, an engineer investigates a structural issue in a building, finding that if it is not fixed, the building may not withstand the rainy season. What type of disaster management does this situation represent?",
                    "options": [
                        "Mitigation",
                        "Preparedness",
                        "Response",
                        "Recovery"
                    ],
                    "answer": 0,
                    "explanation": "Fixing a structural weakness before the hazard arrives is mitigation.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "In the context of disaster management, which specific phase involves activities such as training, preparedness, and developing response plans?",
                    "options": [
                        "Mitigation",
                        "Response",
                        "Recovery",
                        "Preparedness"
                    ],
                    "answer": 3,
                    "explanation": "Training and response plans belong to the preparedness phase.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Following a tsunami, the hospital director sends a request for reinstatement and restoration of medical services to their pre-disaster state. Which phase of the disaster-management cycle is being undertaken?",
                    "options": [
                        "Mitigation",
                        "Preparedness",
                        "Response",
                        "Recovery"
                    ],
                    "answer": 3,
                    "explanation": "Recovery is the phase of restoring services, infrastructure, and community function to normal (or better) after the emergency. Mitigation and preparedness occur before the event; response covers immediate life-saving action during and just after impact. Reinstating medical services is a recovery activity.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Checking PPE stock falls under which type of disaster management cycle?",
                    "options": [
                        "Preparedness",
                        "Response",
                        "Mitigation",
                        "Recovery"
                    ],
                    "answer": 0,
                    "explanation": "Checking PPE stock before an emergency is preparedness.",
                    "source": "SPHLE bank"
                }
            ],
        },
    ],
};

export default publicHealthEnvironmental;
