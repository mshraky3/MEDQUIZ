// AUTO-COPIED from my-react-app/src/components/summaries/content/publicHealthBiological.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// Biological & Life Sciences — public health (SPHLE) section of the summaries catalog.
// After editing, run `node scripts/buildSummaryMirror.mjs` (my-react-app/) and `npm run sync:summaries` (mobile/).
// Inline questions are copied from the SQB bank.
const publicHealthBiological = {
    id: "ph-biological",
    specialty: "biological and life sciences",
    title: "Biological & Life Sciences",
    title_en: "SPHLE Review — 4 Topics",
    icon: "lightbulb",
    accent: "#38bdf8",
    intro: "Biological and life sciences for the SPHLE: Health and the Course of Disease · Infectious Agents and Immunity · Vaccines and Travel Health · Tuberculosis, Parasites, Food Poisoning and Common Thresholds.",
    subtopics: [
        {
            id: "ph-bio-health",
            title: "01 — Health, Wellbeing and the Course of Disease",
            title_en: "Dimensions · natural history · disability",
            why: "The vocabulary every other section is written in: what health means and how a disease unfolds.",
            summaryHtml: `
<h4 class="deck-topic">What health means</h4>
<ul>
<li><b>WHO definition</b>: a state of complete physical, mental and social well-being, not merely the absence of disease or infirmity</li>
<li>The highest attainable standard of health is a basic human right, and governments are responsible for the health of their people</li>
<li><b>Biomedical model</b> looks at pathology only; the <b>biopsychosocial model</b> adds psychological and social causes</li>
<li>Health is a <b>spectrum</b>: positive health, better health, freedom from sickness, unrecognised sickness, mild sickness, severe sickness, death</li>
</ul>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Dimension</th><th>What it covers</th></tr></thead>
<tbody>
<tr><td>Physical</td><td>Body function, fitness, diet, self-care</td></tr>
<tr><td>Mental</td><td>Thinking, memory, reasoning, learning</td></tr>
<tr><td>Emotional</td><td>Coping with and adapting to feelings and stress</td></tr>
<tr><td>Social</td><td>Relationships and roles in a community</td></tr>
<tr><td>Spiritual</td><td>Values, meaning and purpose</td></tr>
<tr><td>Environmental</td><td>Surroundings: air, water, housing, safety</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Disease, illness, sickness</h4>
<ul>
<li><b>Disease</b>: the biological abnormality. <b>Illness</b>: what the person feels and complains of. <b>Sickness</b>: the social role society gives that person</li>
<li>Stages: <b>latent or incubation</b> (no signs), <b>prodromal</b> (vague first symptoms), <b>clinical</b> (specific signs), <b>outcome</b> (recovery, chronicity, disability or death)</li>
<li><b>Acute</b>: sudden and short. <b>Chronic</b>: long-lasting and usually slow. <b>Exacerbation</b>: a flare of a chronic disease. <b>Remission</b>: symptoms decrease. <b>Relapse or recurrence</b>: disease returns</li>
<li>A <b>risk factor</b> comes before the disease and raises its probability. A <b>sequela</b> comes after it</li>
</ul>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Term</th><th>Meaning</th><th>A child who lost both hands</th></tr></thead>
<tbody>
<tr><td><b>Impairment</b></td><td>Loss of a body structure or function</td><td>The missing hands</td></tr>
<tr><td><b>Disability</b></td><td>Restricted ability to perform activities</td><td>Cannot dress or write</td></tr>
<tr><td><b>Handicap</b></td><td>Social disadvantage that limits normal roles</td><td>Cannot attend school</td></tr>
</tbody></table></div>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Health is more than the absence of disease.</li>
<li>Impairment is the loss, disability is the activity limit, handicap is the social disadvantage.</li>
<li>Infection with no symptoms is asymptomatic (subclinical) infection.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "A state of complete physical, mental and social well-being and not merely the absence of disease and infirmity?",
                    "options": [
                        "Health",
                        "Health promotion",
                        "Public Health",
                        "Environment health"
                    ],
                    "answer": 0,
                    "explanation": "This is the WHO definition of health.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "The model of health that integrates biological, psychological, and social dimensions of illness is called the:",
                    "options": [
                        "Biomedical model",
                        "Biopsychosocial model",
                        "Socioeconomic model",
                        "Genomic model"
                    ],
                    "answer": 1,
                    "explanation": "The biopsychosocial model explains health and illness through interacting biological, psychological, and social factors.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "When a child ‘lost’ his hands and unable to do routine works called as?",
                    "options": [
                        "Handicap",
                        "Disability",
                        "Impairment",
                        "Battered baby syndrome"
                    ],
                    "answer": 1,
                    "explanation": "Inability to perform routine activities is disability; loss of a body part is impairment.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A 35-year-old man gradually became obese over several years, subsequently developed type 2 diabetes mellitus, and after an intensive weight-reduction program his diabetes went into remission. In the natural history of his disease, the obesity is best described as:",
                    "options": [
                        "A carrier state",
                        "The specific agent of the disease",
                        "A risk (predisposing) factor that preceded the onset of disease",
                        "A sequela (complication) of the disease"
                    ],
                    "answer": 2,
                    "explanation": "Obesity was present before diabetes and raised the chance of getting it, so it is a risk factor, not a complication.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "If a person is in the early stages of COVID-19 and shows no symptoms, what is this condition referred to as?",
                    "options": [
                        "Symptomatic",
                        "Asymptomatic",
                        "Mild",
                        "Severe"
                    ],
                    "answer": 1,
                    "explanation": "Infection without symptoms is asymptomatic.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-bio-immunity",
            title: "02 — Infectious Agents, Transmission and Immunity",
            title_en: "Agents · carriers · innate and adaptive defence",
            why: "Agent, route and host defence: the three things that decide whether exposure becomes disease.",
            summaryHtml: `
<h4 class="deck-topic">Agents</h4>
<ul>
<li>Living: bacteria, viruses, fungi, protozoa, helminths, prions (protein only)</li>
<li>Non-living: chemical, physical and nutritional agents</li>
<li>Antibiotics act on the <b>agent</b> (bacteria only, not viruses)</li>
</ul>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Property</th><th>Question it answers</th></tr></thead>
<tbody>
<tr><td><b>Infectivity</b></td><td>Can it enter and multiply in a host? (infected / exposed)</td></tr>
<tr><td><b>Pathogenicity</b></td><td>Does infection cause disease? (ill / infected)</td></tr>
<tr><td><b>Virulence</b></td><td>How severe is the disease? (severe or fatal / ill)</td></tr>
<tr><td><b>Immunogenicity</b></td><td>Does it provoke lasting immunity?</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Carriers</h4>
<ul>
<li><b>Incubatory</b>: spreads before symptoms start (measles, mumps)</li>
<li><b>Convalescent</b>: still spreading during recovery (diphtheria, hepatitis A)</li>
<li><b>Healthy</b>: never becomes ill (polio)</li>
<li><b>Chronic</b>: carries for a long time (typhoid, hepatitis B)</li>
</ul>
<h4 class="deck-topic">Immunity</h4>
<ul>
<li><b>Innate</b>: present from birth, non-specific, no memory (skin, mucus, stomach acid, phagocytes, fever)</li>
<li><b>Adaptive</b>: specific with memory; B cells make antibodies (humoral), T cells give cell-mediated immunity</li>
<li>IgM rises first and suggests recent infection; IgG lasts and crosses the placenta; IgA is in breast milk and secretions</li>
</ul>
<div class="deck-block deck-tbl"><table>
<thead><tr><th></th><th>Active (own antibodies, lasting)</th><th>Passive (ready-made, short)</th></tr></thead>
<tbody>
<tr><td><b>Natural</b></td><td>After infection</td><td>Placenta and breast milk</td></tr>
<tr><td><b>Artificial</b></td><td>Vaccination</td><td>Immunoglobulin or antitoxin</td></tr>
</tbody></table></div>
<p><b>Herd immunity</b>: when enough people are immune, chains of transmission break and the non-immune are protected. It applies to diseases that spread from person to person, not to tetanus. A common estimate of the threshold is 1 - 1/R0.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>A mosquito or tick that carries the agent is a vector.</li>
<li>Norovirus: person to person and faecal-oral.</li>
<li>Breastfeeding gives natural passive immunity; vaccination gives artificial active immunity.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which type of immunity is acquired by an infant through natural breastfeeding?",
                    "options": [
                        "Naturally acquired passive immunity",
                        "Naturally acquired active immunity",
                        "Innate (non-specific) immunity",
                        "Artificially acquired immunity"
                    ],
                    "answer": 0,
                    "explanation": "Maternal antibodies — predominantly secretory IgA in breast milk (and IgG transplacentally) — are transferred ready-made to the infant. Because the infant's own immune system does not produce these antibodies, this is passive immunity; because it occurs without medical intervention, it is naturally acquired. It provides short-lived but crucial protection in early life.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "What type of immunity is associated with the skin?",
                    "options": [
                        "Adaptive (specific) immunity",
                        "Innate (non-specific) immunity",
                        "Humoral immunity",
                        "Cell-mediated immunity"
                    ],
                    "answer": 1,
                    "explanation": "The skin is a first-line anatomical and chemical barrier (keratinized epithelium, sebum, acidic pH, normal flora). Barrier defenses are present from birth, act non-specifically against all pathogens, and do not improve with repeated exposure — the defining features of innate immunity. Adaptive, humoral, and cellular immunity are all specific, memory-based responses.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A mosquito bites a patient with an infectious disease and later bites a healthy individual, transmitting the pathogen. The mosquito is acting as a:",
                    "options": [
                        "Vector",
                        "Host",
                        "Agent",
                        "Reservoir"
                    ],
                    "answer": 0,
                    "explanation": "A vector is a living organism (typically an arthropod) that transmits an infectious agent from one host to another.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "What does Antibiotics target?",
                    "options": [
                        "Host",
                        "Agent",
                        "Environment",
                        "Vector"
                    ],
                    "answer": 1,
                    "explanation": "Antibiotics act on the microorganism, the agent.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which routes of transmission apply to norovirus gastroenteritis?",
                    "options": [
                        "Exclusive mosquito-borne transmission",
                        "Blood-borne transmission only",
                        "Genital–urinary transmission only",
                        "Person-to-person spread and the fecal–oral route"
                    ],
                    "answer": 3,
                    "explanation": "Norovirus spreads easily from person to person and by the faecal-oral route through food, water and surfaces.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-bio-vaccines",
            title: "03 — Vaccines and Travel Health",
            title_en: "Vaccine types · special groups · Hajj and Umrah",
            why: "Which vaccine, for whom and how long before travel: short facts that are asked again and again.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Type</th><th>Examples</th></tr></thead>
<tbody>
<tr><td><b>Live attenuated</b></td><td>BCG, MMR, varicella, oral polio (OPV), rotavirus, yellow fever</td></tr>
<tr><td><b>Inactivated</b></td><td>Injectable polio (IPV), hepatitis A, rabies, injected influenza</td></tr>
<tr><td><b>Toxoid</b></td><td>Tetanus, diphtheria</td></tr>
<tr><td><b>Subunit or conjugate</b></td><td>Hepatitis B, HPV, pertussis (acellular), pneumococcal, meningococcal conjugate</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Rules worth knowing</h4>
<ul>
<li>Live vaccines are avoided in <b>pregnancy</b> and marked <b>immunosuppression</b></li>
<li><b>HIV-infected child</b>: do not give OPV (use IPV); BCG is also withheld</li>
<li><b>Birth dose</b>: hepatitis B. For the rest, follow the current Ministry of Health schedule</li>
<li>Pregnancy: inactivated influenza and tetanus-containing vaccine are given</li>
<li>Tetanus in an unvaccinated pregnant woman: two doses at least 4 weeks apart, the second at least 2 weeks before delivery. If there is no time for two, give one now and continue after delivery</li>
<li>Keep the <b>cold chain</b>, usually 2 to 8 °C</li>
<li>Edward Jenner introduced vaccination (smallpox)</li>
</ul>
<h4 class="deck-topic">Hajj and travel</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Vaccine</th><th>Point to remember</th></tr></thead>
<tbody>
<tr><td><b>Meningococcal ACWY</b></td><td>Required for Hajj and Umrah travel; take it at least 10 days before arrival</td></tr>
<tr><td><b>Seasonal influenza</b></td><td>Recommended; protection takes about 2 weeks</td></tr>
<tr><td><b>Yellow fever</b></td><td>For travellers from or to risk countries; certificate valid from 10 days after the dose</td></tr>
<tr><td><b>Polio</b></td><td>Asked from travellers coming from countries with circulating poliovirus</td></tr>
<tr><td>Hepatitis A, typhoid, rabies</td><td>According to destination and exposure</td></tr>
</tbody></table></div>
<p>Entry requirements change each season, so the Ministry of Health notice for the year is the reference. Emporiatrics is travel medicine.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Hajj: meningococcal is the required vaccine, influenza the strongly advised one.</li>
<li>Yellow fever: 10 days before travel.</li>
<li>Toxoids protect against the toxin, not the bacterium itself.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "In an HIV infected child which vaccine should not be given?",
                    "options": [
                        "Typhoid vaccine",
                        "Hepatitis B",
                        "DPT",
                        "OPV"
                    ],
                    "answer": 3,
                    "explanation": "Live oral polio vaccine is not given to HIV-infected children.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which two vaccines are considered the most essential for individuals preparing to undertake the Hajj pilgrimage to Saudi Arabia?",
                    "options": [
                        "Measles and Polio Vaccines",
                        "Meningococcal meningitis and Seasonal Influenza Vaccines",
                        "Tetanus and Hepatitis A Vaccines",
                        "Yellow Fever and meningitis Vaccines"
                    ],
                    "answer": 1,
                    "explanation": "Meningococcal vaccine is required for Hajj and seasonal influenza vaccine is strongly advised because of crowding.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Before traveling to Hajj, how many days in advance should you take the yellow fever vaccine?",
                    "options": [
                        "1 week",
                        "10 days",
                        "2 weeks",
                        "1 month"
                    ],
                    "answer": 1,
                    "explanation": "Yellow fever vaccine becomes valid 10 days after vaccination.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A woman reports for vaccination against tetanus only 25 days before delivery; she has not received the first dose. What will you do?",
                    "options": [
                        "Give anti tetanus immunoglobulin",
                        "Give two doses of tetanus toxoid with 2 weeks interval",
                        "Advise appropriate antibiotic course during delivery",
                        "Give one dose of tetanus toxoid and advice the second dose after delivery"
                    ],
                    "answer": 3,
                    "explanation": "One toxoid dose now and the second after delivery is the best option in the time left; immunoglobulin is for injury exposure.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-bio-conditions",
            title: "04 — Tuberculosis, Parasites, Food Poisoning and Thresholds",
            title_en: "TB testing · life cycles · cut-off values · hearing tests",
            why: "The clinical facts a public health paper still expects: screening tests, incubation times and cut-off values.",
            summaryHtml: `
<h4 class="deck-topic">Tuberculosis</h4>
<ul>
<li>Airborne. Cough for weeks, fever, night sweats, weight loss; upper-lobe changes on X-ray</li>
<li>Screen with the <b>Mantoux (tuberculin skin) test</b>, read at 48 to 72 hours by the induration. IGRA is a blood test not affected by BCG</li>
<li>Positive at <b>5 mm</b> (HIV, immunosuppressed, close contact), <b>10 mm</b> (health workers, high-burden origin, diabetes), <b>15 mm</b> (no risk factors)</li>
<li><b>Latent TB</b>: positive test, no symptoms, normal chest X-ray, not infectious. <b>Active TB</b>: confirmed by sputum smear, molecular test or culture</li>
</ul>
<h4 class="deck-topic">Parasites and zoonoses</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Zoonosis cycle</th><th>Needs</th><th>Examples</th></tr></thead>
<tbody>
<tr><td>Direct zoonosis</td><td>One vertebrate species</td><td>Rabies, brucellosis</td></tr>
<tr><td>Cyclozoonosis</td><td>More than one vertebrate, no invertebrate</td><td>Taeniasis, hydatid disease</td></tr>
<tr><td>Metazoonosis</td><td>An invertebrate as well</td><td>Schistosomiasis (snail), plague (flea), arboviruses</td></tr>
<tr><td>Saprozoonosis</td><td>A non-animal stage (soil, water)</td><td>Larva migrans</td></tr>
</tbody></table></div>
<ul>
<li><i>Schistosoma haematobium</i>: eggs in urine, blood in urine, freshwater snail host</li>
<li>Brucellosis: livestock contact or unpasteurised milk</li>
<li>Malaria: female <i>Anopheles</i>; <i>P. falciparum</i> is the most dangerous; <i>vivax</i> and <i>ovale</i> relapse from liver forms (primaquine, after checking G6PD)</li>
</ul>
<h4 class="deck-topic">Food poisoning by onset</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Organism</th><th>Usual onset</th><th>Typical food or feature</th></tr></thead>
<tbody>
<tr><td><i>S. aureus</i></td><td>1 to 6 h</td><td>Ham, cream pastries, salads; vomiting</td></tr>
<tr><td><i>B. cereus</i> (emetic)</td><td>1 to 6 h</td><td>Reheated rice</td></tr>
<tr><td><i>C. perfringens</i></td><td>8 to 16 h</td><td>Meat and gravy kept warm; diarrhoea</td></tr>
<tr><td><i>Salmonella</i></td><td>6 to 72 h</td><td>Poultry and eggs; fever</td></tr>
<tr><td><i>C. botulinum</i></td><td>12 to 36 h</td><td>Home canned food; descending paralysis</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Cut-offs</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Test</th><th>Prediabetes</th><th>Diabetes</th></tr></thead>
<tbody>
<tr><td>Fasting glucose (mg/dL)</td><td>100 to 125</td><td>126 or more</td></tr>
<tr><td>2-hour OGTT (mg/dL)</td><td>140 to 199</td><td>200 or more</td></tr>
<tr><td>HbA1c</td><td>5.7 to 6.4%</td><td>6.5% or more</td></tr>
<tr><td>Random glucose with symptoms</td><td>Not used</td><td>200 or more</td></tr>
</tbody></table></div>
<p>BMI (kg/m²): under 18.5 underweight, 18.5 to 24.9 normal, 25 to 29.9 overweight, 30 or more obese. Adult protein need is about 0.8 g/kg a day. Night blindness: vitamin A. Rickets: vitamin D. Scurvy: vitamin C. Pellagra: niacin. Goitre: iodine.</p>
<h4 class="deck-topic">Hearing tests</h4>
<ul>
<li><b>Rinne</b>: air louder than bone is normal (also seen in sensorineural loss, with both reduced); bone louder than air means <b>conductive</b> loss</li>
<li><b>Weber</b>: heard better in the affected ear in conductive loss, in the good ear in sensorineural loss</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>A positive skin test with a normal X-ray and no symptoms is latent TB.</li>
<li>Vomiting within a few hours suggests a preformed toxin.</li>
<li>Bone conduction louder than air conduction is conductive loss.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "A 26-year-old nurse underwent routine pre-employment tuberculosis screening. She has no cough, no fever, no weight loss, and her chest X-ray is normal; however, her tuberculin skin test shows 18 mm induration. What is the most likely diagnosis?",
                    "options": [
                        "Active tuberculosis infection",
                        "Latent tuberculosis infection",
                        "Previous BCG vaccination only",
                        "Non-specific allergic reaction"
                    ],
                    "answer": 1,
                    "explanation": "A strongly positive TST with no symptoms, no signs, and a normal chest X-ray defines latent TB infection, not active disease.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "What test is routinely used to screen for TB infection?",
                    "options": [
                        "ELISA",
                        "Mantoux (tuberculin skin) test",
                        "Rapid antibody test",
                        "Serological test"
                    ],
                    "answer": 1,
                    "explanation": "The Mantoux (tuberculin skin) test remains the standard screening tool for TB infection; molecular PCR is reserved for active disease confirmation.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "The presence of oval eggs in the urine of a patient indicates which condition?",
                    "options": [
                        "Hookworm infection",
                        "Giardiasis",
                        "Ascariasis",
                        "Urinary schistosomiasis (Schistosoma haematobium infection)"
                    ],
                    "answer": 3,
                    "explanation": "Schistosoma haematobium eggs are passed in urine. Hookworm, Ascaris and Giardia are found in stool.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "What common food is associated with Staphylococcus aureus bacterial poisoning?",
                    "options": [
                        "Fried rice",
                        "Beef, poultry, legumes, gravies",
                        "Salad, cheese, meats, water",
                        "Ham, poultry, potato/egg salad, mayonnaise, cream pastries"
                    ],
                    "answer": 3,
                    "explanation": "Staphylococcus aureus food poisoning is linked to foods handled and left warm, such as ham, salads, mayonnaise and cream pastries.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "On Rinne's test, air conduction is shorter than bone conduction (BC > AC) in the affected ear. What type of hearing loss does this indicate?",
                    "options": [
                        "Conductive hearing loss",
                        "Sensorineural hearing loss",
                        "Mixed hearing loss",
                        "Functional hearing loss"
                    ],
                    "answer": 0,
                    "explanation": "A negative Rinne test (BC > AC) is the hallmark of conductive hearing loss.",
                    "source": "SPHLE bank"
                }
            ],
        },
    ],
};

export default publicHealthBiological;
