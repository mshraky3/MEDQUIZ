// AUTO-COPIED from my-react-app/src/components/summaries/content/publicHealthEpidemiology.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// Epidemiology — public health (SPHLE) section of the summaries catalog.
// After editing, run `node scripts/buildSummaryMirror.mjs` (my-react-app/) and `npm run sync:summaries` (mobile/).
// Inline questions are copied from the SQB bank.
const publicHealthEpidemiology = {
    id: "ph-epidemiology",
    specialty: "epidemiology",
    title: "Epidemiology",
    title_en: "SPHLE Review — 6 Topics",
    icon: "trending-up",
    accent: "#f97316",
    intro: "Epidemiology for the SPHLE: Disease Frequency · Association and Risk · Study Designs and Bias · Screening and Prevention · Surveillance and Outbreaks · Evidence and Research Ethics.",
    subtopics: [
        {
            id: "ph-epi-frequency",
            title: "01 — Core Concepts and Measures of Frequency",
            title_en: "Triad · chain · incidence, prevalence, mortality",
            why: "The biggest section of the paper starts here: the right numerator over the right denominator.",
            summaryHtml: `
<p><b>Epidemiology</b>: the study of the distribution and determinants of health events in specified populations, and its use to control health problems. Describe by <b>time, place and person</b>.</p>
<figure class="deck-fig"><div class="deck-fig-title"><span class="deck-tag tag-fig">Diagram</span> Epidemiological triad and vector</div>
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangle of host, agent and environment with a vector at its centre">
<rect width="680" height="300" rx="12" fill="#ffffff"/>
<path d="M340 56 L150 236 L530 236 Z" fill="none" stroke="#475569" stroke-width="2.5"/>
<g fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"><rect x="255" y="20" width="170" height="60" rx="10"/><rect x="64" y="210" width="170" height="60" rx="10"/><rect x="446" y="210" width="170" height="60" rx="10"/></g>
<rect x="262" y="138" width="156" height="56" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
<g fill="#0f172a" text-anchor="middle" font-weight="700" font-size="16"><text x="340" y="46">Host</text><text x="149" y="236">Agent</text><text x="531" y="236">Environment</text><text x="340" y="163">Vector</text></g>
<g fill="#334155" text-anchor="middle" font-size="12"><text x="340" y="68">immunity, age, behaviour</text><text x="149" y="258">microbe or chemical</text><text x="531" y="258">water, crowding, climate</text><text x="340" y="183">mosquito, tick, sandfly</text></g>
</svg>
<figcaption>Vaccination protects the host, antibiotics hit the agent, sanitation changes the environment.</figcaption></figure>
<p><b>Chain of infection</b>: agent, reservoir, portal of exit, mode of transmission, portal of entry, susceptible host. Breaking any link stops spread.</p>
<ul>
<li>Transmission: <b>vertical</b> (mother to child) or <b>horizontal</b>; direct (touch, sex, droplets) or indirect (air, food and water, fomites, vectors)</li>
<li>Vector: <b>mechanical</b> (only carries) or <b>biological</b> (agent develops or multiplies inside)</li>
<li><b>Incubation period</b>: infection to symptoms. <b>Latent period</b>: infection to infectiousness. <b>Generation time</b>: infection to peak infectivity</li>
</ul>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Measure</th><th>Calculation</th></tr></thead>
<tbody>
<tr><td><b>Incidence</b></td><td>New cases / population at risk, over a period</td></tr>
<tr><td><b>Prevalence</b></td><td>All existing cases / total population (point or period)</td></tr>
<tr><td>Attack rate</td><td>New cases in an outbreak / exposed people</td></tr>
<tr><td><b>Secondary attack rate</b></td><td>New cases among contacts / <b>susceptible</b> contacts</td></tr>
<tr><td><b>Case fatality</b></td><td>Deaths from a disease / cases of that disease</td></tr>
<tr><td>Cause-specific mortality</td><td>Deaths from a cause / mid-year population</td></tr>
<tr><td><b>Infant mortality</b></td><td>Deaths under 1 year / live births × 1000</td></tr>
<tr><td>Maternal mortality ratio</td><td>Maternal deaths / live births × 100,000</td></tr>
</tbody></table></div>
<ul>
<li>A <b>ratio</b> compares two separate quantities; in a <b>proportion</b> the numerator is part of the denominator; a <b>rate</b> includes time</li>
<li>Prevalence ≈ incidence × duration</li>
<li>Crude rates mislead when age structures differ; use <b>age-adjusted</b> rates</li>
</ul>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Pattern</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>Sporadic</td><td>Occasional, scattered cases</td></tr>
<tr><td><b>Endemic</b></td><td>Constant, expected level in an area</td></tr>
<tr><td><b>Epidemic</b></td><td>Clearly above the expected level</td></tr>
<tr><td><b>Pandemic</b></td><td>Epidemic across countries and continents</td></tr>
</tbody></table></div>
<p>Animal counterparts are enzootic and epizootic; a <b>zoonosis</b> passes from vertebrate animals to humans.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Remove immune people and primary cases before computing a secondary attack rate.</li>
<li>Case fatality measures severity.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "On January 1, 2023, there were 100 existing cases of a disease in a population of 1,000. During the year, 25 new cases were diagnosed and 10 patients died. What is the period prevalence from January 1 until the end of the year?",
                    "options": [
                        "10%",
                        "12.5%",
                        "15.5%",
                        "2.5%"
                    ],
                    "answer": 1,
                    "explanation": "Period prevalence = (all cases during the period) / population = (100 existing + 25 new) / 1,000 = 125/1,000 = 12.5%.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "What is the numerator of prevalence?",
                    "options": [
                        "All existing cases (old + new) at the specified time",
                        "New cases only",
                        "Total deaths",
                        "Newly diagnosed cases within one year"
                    ],
                    "answer": 0,
                    "explanation": "Prevalence counts all existing cases (old + new) present in the population at a specified time; incidence counts only new cases.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "There were 25 deaths from a particular disease during a specific month, and there were a total of 500 confirmed cases of the disease during the same month. calculate the CFR:",
                    "options": [
                        "5%",
                        "10%",
                        "7%",
                        "12%"
                    ],
                    "answer": 0,
                    "explanation": "Case fatality = 25 / 500 = 5%.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "7 persons who returned from a cruise were infected with COVID-19. Subsequently, 9 persons from the housing complex became infected as a result of contact with these individuals. The total number of people in the housing complex is 30. What is the Secondary Attack Rate (SAR)?",
                    "options": [
                        "7.00%",
                        "23.33%",
                        "30.00%",
                        "39.13%"
                    ],
                    "answer": 3,
                    "explanation": "Susceptible contacts = 30 - 7 = 23; secondary attack rate = 9 / 23 = 39.13%.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "To calculate the Infant Mortality Rate (IMR) for a given year, the numerator is the number of deaths of infants under one year of age in that year. What denominator is needed?",
                    "options": [
                        "Total number of births (including stillbirths)",
                        "Total number of deaths",
                        "Total mid-year population",
                        "Number of live births in the same year"
                    ],
                    "answer": 3,
                    "explanation": "IMR = (deaths of infants < 1 year during the year / number of live births during the same year) × 1000. Live births — not total births or the general population — form the correct denominator because only live-born infants are at risk of infant death.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "The number of reported malaria cases in a region has remained stable, predictable, and confined to the same districts for many years, at the level normally expected for that population. How should this pattern of disease occurrence be described?",
                    "options": [
                        "Epidemic",
                        "Pandemic",
                        "Outbreak",
                        "Endemic"
                    ],
                    "answer": 3,
                    "explanation": "Endemic means the constant presence and usual prevalence of a disease within a geographic area or population at the level expected. When cases rise clearly above this baseline but remain within one defined area, the event is an epidemic; spread across continents makes it a pandemic.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-epi-association",
            title: "02 — Measures of Association and Impact",
            title_en: "2×2 table · RR · OR · attributable risk · NNT",
            why: "One 2×2 table gives every calculation this section asks for.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th></th><th>Disease</th><th>No disease</th></tr></thead>
<tbody>
<tr><td><b>Exposed</b></td><td>a</td><td>b</td></tr>
<tr><td><b>Not exposed</b></td><td>c</td><td>d</td></tr>
</tbody></table></div>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Measure</th><th>Formula</th><th>Used in</th></tr></thead>
<tbody>
<tr><td><b>Relative risk</b></td><td>[a/(a+b)] ÷ [c/(c+d)]</td><td>Cohort and trials</td></tr>
<tr><td><b>Odds ratio</b></td><td>(a × d) ÷ (b × c)</td><td>Case-control</td></tr>
<tr><td>Prevalence ratio</td><td>Prevalence exposed ÷ unexposed</td><td>Cross-sectional</td></tr>
<tr><td><b>Attributable risk</b></td><td>Risk exposed − risk unexposed</td><td>Excess due to exposure</td></tr>
<tr><td>Attributable risk %</td><td>(Ie − Iu) ÷ Ie × 100</td><td>Share among the exposed</td></tr>
<tr><td>Population attributable risk</td><td>Risk in population − risk unexposed</td><td>Policy priority</td></tr>
<tr><td><b>ARR</b></td><td>Control event rate − treatment event rate</td><td>Trials</td></tr>
<tr><td>RRR</td><td>ARR ÷ control event rate</td><td>Trials</td></tr>
<tr><td><b>NNT</b></td><td>1 ÷ ARR</td><td>Patients to treat for one benefit</td></tr>
</tbody></table></div>
<p><b>Reading RR or OR</b>: 1 means no association, above 1 a risk factor, below 1 protective. An RR of 0.91 means 9% lower risk. Check the confidence interval: if it crosses 1, the finding is not significant.</p>
<ul>
<li>The odds ratio approximates the relative risk when the disease is <b>rare</b></li>
<li><b>Bradford Hill</b> clues to causation: temporality (the only essential one), strength, dose-response, consistency, plausibility, specificity, coherence, experiment, analogy</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>RR = 0.55: protective. ARR 4%: NNT 25.</li>
<li>Case-control cannot give incidence, so it uses the odds ratio.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "If the risk of an outcome in the exposed group is 7%, and the risk in the unexposed group is 3%, what is the relative risk (RR)?",
                    "options": [
                        "1.00",
                        "2.00",
                        "2.33",
                        "3.00"
                    ],
                    "answer": 2,
                    "explanation": "Relative Risk is calculated by dividing the risk in the exposed group by the risk in the unexposed group, resulting in 7% divided by 3% which equals 2.33.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "If RR is equal to 0.55, what is it considered?",
                    "options": [
                        "Null",
                        "Positive",
                        "Negative (protective)",
                        "No Associates"
                    ],
                    "answer": 2,
                    "explanation": "A relative risk below 1 is a negative (protective) association.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Number Needed to be Exposed/Treated (NNT): If the ARR for a condition is %4 (0.04), what is the corresponding NNT?",
                    "options": [
                        "10",
                        "15",
                        "20",
                        "25"
                    ],
                    "answer": 3,
                    "explanation": "NNT = 1 / ARR = 1 / 0.04 = 25.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "In the same dietary fat and prostate cancer cohort (risk 10 percent in the high-fat group and 5 percent in the low-fat group), what is the attributable risk percent among the exposed group?",
                    "options": [
                        "25 percent",
                        "33 percent",
                        "50 percent",
                        "75 percent"
                    ],
                    "answer": 2,
                    "explanation": "AR percent among exposed = (risk exposed - risk unexposed) / risk exposed x 100 = (10 - 5) / 10 x 100 = 50 percent.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "An observational study followed 130 diabetic patients for 5 years for acute coronary syndrome. Among 70 patients with high baseline plasma fibrinogen, 40 developed the event; among 60 patients with normal fibrinogen, 20 developed it. What is the relative risk?",
                    "options": [
                        "0.58",
                        "1.71",
                        "2.00",
                        "2.86"
                    ],
                    "answer": 1,
                    "explanation": "Risk high fibrinogen = 40/70 = 57.1 percent; risk normal = 20/60 = 33.3 percent. RR = 0.571 / 0.333 = 1.71.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-epi-designs",
            title: "03 — Study Designs, Bias and Confounding",
            title_en: "Observational · experimental · errors",
            why: "Recognising a design from a short story is the most common epidemiology task.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Design</th><th>How to recognise it</th><th>Strength and limit</th></tr></thead>
<tbody>
<tr><td>Case report, case series</td><td>One or a few unusual patients, no comparison</td><td>Raises hypotheses</td></tr>
<tr><td><b>Ecological</b></td><td>Groups, not individuals, are compared</td><td>Cheap; ecological fallacy</td></tr>
<tr><td><b>Cross-sectional</b></td><td>Exposure and outcome at one time (survey)</td><td>Prevalence; no time order</td></tr>
<tr><td><b>Case-control</b></td><td>Starts from disease, looks back for exposure</td><td>Rare diseases; recall bias</td></tr>
<tr><td><b>Cohort</b></td><td>Starts from exposure, follows for outcome</td><td>Incidence, RR, natural history; long and costly. A retrospective cohort uses past records</td></tr>
<tr><td><b>Randomised controlled trial</b></td><td>Researcher assigns the intervention at random</td><td>Best for cause and effect; cost and ethics</td></tr>
<tr><td>Quasi-experimental</td><td>Intervention without random allocation</td><td>Practical; more bias</td></tr>
<tr><td>Crossover</td><td>Each participant gets both treatments in turn</td><td>Own control; needs washout</td></tr>
<tr><td>Community trial</td><td>Whole communities are allocated</td><td>Population interventions</td></tr>
</tbody></table></div>
<p><b>Trials</b> test treatment, prevention, early detection or diagnosis. Randomisation removes selection bias and balances confounders; blinding reduces measurement bias. A participant who develops health problems is looked after first and reported.</p>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Error</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><b>Selection bias</b></td><td>Groups entered or stayed in a way that distorts the comparison (hospital patients only, losses to follow-up)</td></tr>
<tr><td><b>Recall bias</b></td><td>Cases remember past exposure differently</td></tr>
<tr><td>Observer or interviewer bias</td><td>The assessor's expectations shape the data</td></tr>
<tr><td>Social desirability bias</td><td>People report what sounds good</td></tr>
<tr><td><b>Confounding</b></td><td>A third factor linked to both exposure and outcome (smoking behind coffee and lung cancer)</td></tr>
<tr><td>Hawthorne effect</td><td>Behaviour changes because people know they are watched</td></tr>
<tr><td>Lead-time and length-time</td><td>Screening appears to lengthen survival</td></tr>
</tbody></table></div>
<p><b>Control confounding</b> by randomisation, restriction or matching at design, and stratification or regression at analysis. Survival studies use the log-rank test and Cox model.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Rare disease: case-control. Rare exposure: cohort. Comparing two drugs: RCT.</li>
<li>"I do not remember" points to recall bias.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "A community assesses a random sample of its residents by telephone questionnaire. Obesity is strongly associated with diagnosed diabetes. This study design is best described as which one of the following:",
                    "options": [
                        "Case-control",
                        "Cohort",
                        "Cross-sectional",
                        "Experimental"
                    ],
                    "answer": 2,
                    "explanation": "A one-time survey of a random sample measuring exposure and disease together is cross-sectional.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A study that investigates the characteristics of a certain community as a whole, using the group rather than the individual as the unit of observation, is known as:",
                    "options": [
                        "Ecological (correlational) study",
                        "Case-control study",
                        "Cohort study",
                        "Cross-sectional study"
                    ],
                    "answer": 0,
                    "explanation": "In an ecological study, the unit of analysis is the group/community (e.g., correlating average exposures with disease rates across communities). Case-control, cohort, and cross-sectional designs all collect data at the individual level.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which study design measures exposure and disease at the same point in time, so that a temporal cause–effect relationship cannot be determined?",
                    "options": [
                        "Case–control study",
                        "Cross-sectional study",
                        "Prospective cohort study",
                        "Randomized controlled trial"
                    ],
                    "answer": 1,
                    "explanation": "A cross-sectional study measures exposure and outcome at one time, so it cannot show which came first.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Researchers want to compare medicine X vs. medicine Y in preventing strokes in patients at high risk for strokes. The best study to make this determination is:",
                    "options": [
                        "A randomized controlled trial.",
                        "A prospective cohort study",
                        "A case control study",
                        "An intervention case series"
                    ],
                    "answer": 0,
                    "explanation": "Comparing two medicines for a preventive effect is best done with a randomized controlled trial.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "People who drink coffee tend to smoke more, and for this reason, coffee drinkers have a higher risk of lung cancer. This is an example of:",
                    "options": [
                        "Lead time bias",
                        "Selection bias",
                        "Confounding",
                        "Effect modification"
                    ],
                    "answer": 2,
                    "explanation": "Smoking is linked to both coffee and lung cancer, so it confounds the association.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which type of study is more susceptible to occurrences where individuals fail to recall information, such as when inquired about exposure to a risk factor? They might respond with \"I don't remember\" or deny it, the underlying reason being their lack of recollection.",
                    "options": [
                        "Cross-sectional study",
                        "Case-control study",
                        "Prospective cohort study",
                        "Retrospective cohort study"
                    ],
                    "answer": 1,
                    "explanation": "Case-control studies rely on remembering past exposure, so they are most prone to recall bias.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-epi-screening",
            title: "04 — Screening Tests and Levels of Prevention",
            title_en: "Sensitivity · predictive values · prevention",
            why: "Sensitivity, predictive value and prevention level questions are dependable marks.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th></th><th>Disease</th><th>No disease</th></tr></thead>
<tbody>
<tr><td><b>Test positive</b></td><td>a (true positive)</td><td>b (false positive)</td></tr>
<tr><td><b>Test negative</b></td><td>c (false negative)</td><td>d (true negative)</td></tr>
</tbody></table></div>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Measure</th><th>Formula</th><th>Question</th></tr></thead>
<tbody>
<tr><td><b>Sensitivity</b></td><td>a / (a+c)</td><td>Of the diseased, how many test positive?</td></tr>
<tr><td><b>Specificity</b></td><td>d / (b+d)</td><td>Of the healthy, how many test negative?</td></tr>
<tr><td><b>PPV</b></td><td>a / (a+b)</td><td>Positive result: is it true?</td></tr>
<tr><td>NPV</td><td>d / (c+d)</td><td>Negative result: is it true?</td></tr>
</tbody></table></div>
<ul>
<li>A very sensitive test rules disease <b>out</b>; a very specific test rules it <b>in</b></li>
<li>Sensitivity and specificity belong to the test; predictive values change with <b>prevalence</b> (low prevalence, low PPV)</li>
<li>A screening programme needs an important disease, a latent stage, an acceptable test, effective treatment and reasonable cost. Screening is not diagnosis: positives need confirmation</li>
</ul>
<h4 class="deck-topic">Levels of prevention</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Level</th><th>Aim</th><th>Examples</th></tr></thead>
<tbody>
<tr><td><b>Primordial</b></td><td>Stop risk factors from appearing</td><td>Walkable city design, food policy</td></tr>
<tr><td><b>Primary</b></td><td>Stop disease from starting</td><td>Vaccination, condom use, stopping smoking</td></tr>
<tr><td><b>Secondary</b></td><td>Find and treat early</td><td>Mammogram, blood pressure screening, antenatal detection</td></tr>
<tr><td><b>Tertiary</b></td><td>Limit complications and disability</td><td>Rehabilitation, preventing diabetic retinopathy</td></tr>
<tr><td>Quaternary</td><td>Protect from unnecessary medicine</td><td>Avoiding overtreatment</td></tr>
</tbody></table></div>
<p>Primary prevention is <b>active</b> when the person must do something (exercise) and <b>passive</b> when not (fluoridated water).</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Infected but test negative: false negative.</li>
<li>Screening is secondary prevention.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "A patient is given a new screening test for tuberculosis. Although the patient is infected, the test indicates that the patient is well. This test result is known as?",
                    "options": [
                        "True Positive",
                        "True Negative",
                        "False Positive",
                        "False Negative"
                    ],
                    "answer": 3,
                    "explanation": "An infected person with a negative test is a false negative.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "In a screening program applied to a population with a very low prevalence of disease, a positive screening result is most likely associated with:",
                    "options": [
                        "A number needed to treat of one",
                        "A high positive predictive value (PPV)",
                        "A negative predictive value of zero",
                        "A low positive predictive value (PPV)"
                    ],
                    "answer": 3,
                    "explanation": "When prevalence is very low, many positive results are false positives, so the positive predictive value is low.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A new blood test to detect prostate cancer by measuring prostate-specific antigen (PSA) was given to 1,000 male members of a large HMO. Although 50 of the men actually had prostate cancer, the test was positive in only 15; the other 35 patients with prostate cancer had negative tests. Of the 950 men without prostate cancer, the test was positive in 200 men and negative in 750. The specificity of this test is approximately?",
                    "options": [
                        "15%",
                        "30%",
                        "48%",
                        "79%"
                    ],
                    "answer": 3,
                    "explanation": "Specificity = 750 / 950 = 79%.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "In a thyroid cancer screening clinic, a patient is found to have a nodule that could be malignant; the patient and the physician then await definitive diagnostic confirmation. Screening and early diagnosis of this type represent which level of prevention?",
                    "options": [
                        "Primordial prevention",
                        "Primary prevention",
                        "Secondary prevention",
                        "Tertiary prevention"
                    ],
                    "answer": 2,
                    "explanation": "Secondary prevention is the early detection and prompt treatment of disease before symptoms appear or progress — exactly what screening for a thyroid nodule accomplishes. Primary prevention acts before disease onset (e.g., vaccination); primordial prevention prevents emergence of risk factors; tertiary prevention limits disability after established disease.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Establishing a specialized clinic for diabetic patients aimed at reducing complications such as retinopathy and nephropathy represents which level of prevention?",
                    "options": [
                        "Primordial prevention",
                        "Primary prevention",
                        "Secondary prevention",
                        "Tertiary prevention"
                    ],
                    "answer": 3,
                    "explanation": "Interventions that limit disability and complications in people with established disease constitute tertiary prevention.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Designing a city so that walkability, clean air, and healthy food environments are built in before risk factors emerge in the population represents which level of prevention?",
                    "options": [
                        "Primordial prevention",
                        "Primary prevention",
                        "Secondary prevention",
                        "Tertiary prevention"
                    ],
                    "answer": 0,
                    "explanation": "Primordial prevention prevents the emergence and establishment of risk factors themselves in the population.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-epi-surveillance",
            title: "05 — Surveillance and Outbreak Investigation",
            title_en: "Types · steps · epidemic curves",
            why: "Surveillance types and the order of outbreak steps are asked directly.",
            summaryHtml: `
<p><b>Surveillance</b>: the ongoing, systematic collection, analysis, interpretation and <b>dissemination</b> of health data for action.</p>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Type</th><th>Who moves</th></tr></thead>
<tbody>
<tr><td><b>Passive</b></td><td>Providers and labs send routine reports (notifiable diseases, death certificates)</td></tr>
<tr><td><b>Active</b></td><td>Health staff go and search for cases</td></tr>
<tr><td><b>Sentinel</b></td><td>Selected sites collect detailed data</td></tr>
<tr><td>Syndromic</td><td>Symptom patterns are watched before diagnoses are confirmed</td></tr>
</tbody></table></div>
<ul>
<li>Uses: size the problem, detect epidemics, set priorities, evaluate control, plan</li>
<li>A case definition states person, place, time and criteria (suspected, probable, confirmed)</li>
<li>Saudi Arabia reports through <b>HESN</b>, the Health Electronic Surveillance Network</li>
</ul>
<h4 class="deck-topic">Outbreak investigation</h4>
<div class="sum-algo"><span class="sum-algo-title">Steps</span><ol>
<li>Confirm that an outbreak exists (compare with the expected number)</li>
<li>Verify the diagnosis</li>
<li>Define a case and find cases</li>
<li>Describe by time, place and person; form a hypothesis</li>
<li>Test the hypothesis with an analytic study</li>
<li>Add environmental and laboratory studies</li>
<li>Draw conclusions</li>
<li>Apply control measures (as early as possible, do not wait)</li>
<li>Communicate the findings</li>
<li>Follow up</li>
</ol></div>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Epidemic curve</th><th>Shape</th></tr></thead>
<tbody>
<tr><td><b>Point source</b></td><td>One sharp rise and fall within one incubation period (a single meal)</td></tr>
<tr><td>Continuous common source</td><td>Plateau lasting while the source remains</td></tr>
<tr><td><b>Propagated</b></td><td>Successive, rising peaks about one incubation period apart (person to person)</td></tr>
</tbody></table></div>
<p>A <b>spot map</b> shows where cases are. Report new or unusual clusters to the public health authority; international emergencies go to <b>WHO</b> under the International Health Regulations.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>First step: confirm the outbreak.</li>
<li>Routine notification is passive; visiting facilities to collect cases is active.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Local health workers collect data on disease cases directly and actively from clinics and hospitals. What type of surveillance is this?",
                    "options": [
                        "Passive surveillance",
                        "Active surveillance",
                        "Sentinel surveillance",
                        "Syndromic surveillance"
                    ],
                    "answer": 1,
                    "explanation": "Active surveillance means health staff proactively search for cases (record review, calls, visits) rather than waiting for routine reports.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which type of surveillance involves deliberately selecting three specific sites or reporting places and collecting detailed data from them?",
                    "options": [
                        "Sentinel surveillance",
                        "Passive surveillance",
                        "Retrospective surveillance",
                        "Syndromic surveillance"
                    ],
                    "answer": 0,
                    "explanation": "Sentinel surveillance collects detailed data from a few pre-selected reporting sites.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Notifiable diseases reported by physicians and laboratories to health authorities are a form of:",
                    "options": [
                        "Passive surveillance",
                        "Active surveillance",
                        "Sentinel screening",
                        "Syndromic prediction"
                    ],
                    "answer": 0,
                    "explanation": "Mandatory reporting initiated by providers and laboratories, without the authority searching for cases, is passive surveillance.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "The use of data from the “tick-box” on the death certificates to track work-related mortality trends is an example of which kind of surveillance system?",
                    "options": [
                        "Active surveillance",
                        "Passive surveillance",
                        "Retrospective cohort surveillance",
                        "Cross-sectional survey surveillance"
                    ],
                    "answer": 1,
                    "explanation": "Death certificates are routinely filed data that are not sought out specifically, so this is passive surveillance.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A community experiences a sudden and unexpected increase in cases of a specific disease. This is best described as:",
                    "options": [
                        "Epidemic",
                        "Endemic",
                        "Pandemic",
                        "Sporadic"
                    ],
                    "answer": 0,
                    "explanation": "An epidemic = occurrence in excess of normal expectancy in a defined community/region.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-epi-evidence",
            title: "06 — Evidence-Based Public Health and Research Ethics",
            title_en: "PICO · reviews · misconduct",
            why: "Framing a question, ranking evidence and research ethics close the section.",
            summaryHtml: `
<p><b>Evidence-based public health</b> combines the best research evidence with practitioner expertise and community preferences.</p>
<div class="sum-algo"><span class="sum-algo-title">Process</span><ol>
<li>Ask a clear question</li>
<li>Search the literature</li>
<li>Appraise and select the evidence</li>
<li>Develop programme or policy options</li>
<li>Plan implementation</li>
<li>Evaluate</li>
</ol></div>
<p><b>PICO(T)</b>: Population, Intervention (or exposure), Comparison, Outcome, Time.</p>
<p><b>Evidence, strongest first</b>: systematic reviews and meta-analyses, randomised trials, cohort, case-control, cross-sectional, case series and reports, expert opinion.</p>
<ul>
<li><b>Narrative review</b>: broad, no fixed method. <b>Systematic review</b>: explicit, repeatable search of all eligible studies. <b>Meta-analysis</b>: pools results into one estimate with its CI</li>
<li><b>Forest plot</b>: each line is a study's CI; a line crossing 1 (for ratios) is not significant; the diamond is the pooled result</li>
<li>Paper order: abstract (summary), introduction, methods, results, discussion, conclusion</li>
</ul>
<h4 class="deck-topic">Integrity and ethics</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Misconduct</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><b>Fabrication</b></td><td>Inventing data</td></tr>
<tr><td><b>Falsification</b></td><td>Changing or hiding data or results</td></tr>
<tr><td><b>Plagiarism</b></td><td>Using others' work without credit</td></tr>
</tbody></table></div>
<ul>
<li>Principles: <b>autonomy</b> (informed consent), <b>beneficence</b>, <b>non-maleficence</b>, <b>justice</b>; also veracity and confidentiality</li>
<li>Ethics committee (IRB) approval comes before data collection</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Hiding abnormal values is falsification; adding invented ones is fabrication.</li>
<li>A meta-analysis reports a pooled estimate with a confidence interval.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "In the PICO framework, what does \"P\" stand for?",
                    "options": [
                        "Population",
                        "Procedure",
                        "Prescription",
                        "Prognosis"
                    ],
                    "answer": 0,
                    "explanation": "In PICO, P is the population or patient.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "What is the primary source of evidence in a systematic review?",
                    "options": [
                        "Expert opinion",
                        "A single controlled trial",
                        "A systematically identified collection of all relevant primary studies",
                        "Personal clinical experience"
                    ],
                    "answer": 2,
                    "explanation": "A systematic review uses explicit, reproducible methods to identify, appraise, and synthesize ALL eligible primary studies addressing a focused question. This comprehensive evidence base — not opinion or a single trial — minimizes bias and sits near the top of the evidence hierarchy.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "In a meta-analysis that statistically pools the results of 50 previous studies of a treatment effect, what is the primary summary outcome measure reported?",
                    "options": [
                        "Odds ratio",
                        "P-value",
                        "Confidence interval",
                        "Pooled effect estimate with its confidence interval (e.g., pooled relative risk)"
                    ],
                    "answer": 3,
                    "explanation": "Meta-analysis produces a single pooled (weighted) effect estimate — commonly a pooled relative risk or odds ratio — together with its 95% confidence interval, which expresses the precision of the pooled result. An isolated p-value or a measure from one study does not represent the pooled evidence.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "In a meta-analysis forest plot, the following odds ratios with their 95% confidence intervals were reported: Smith et al. 1991, 1.3 (0.5 to 2.6); Jones et al. 1993, 2.1 (1.0 to 3.4); Smith et al. 1999, 1.8 (0.9 to 3.2); Ng et al. 2004, 2.3 (1.9 to 2.7). Which of these individual studies shows a statistically significant result?",
                    "options": [
                        "Smith et al. 1991",
                        "Jones et al. 1993",
                        "Smith et al. 1999",
                        "Ng et al. 2004"
                    ],
                    "answer": 3,
                    "explanation": "A study is statistically significant when its 95% CI for the odds ratio does not cross 1.0. Only Ng et al. 2004 (1.9–2.7) fully excludes 1.0.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Researchers notice that participants change their behaviour because they know they are being monitored. What is this called?",
                    "options": [
                        "Hawthorne effect",
                        "Halo effect",
                        "Healthy worker effect",
                        "Placebo effect"
                    ],
                    "answer": 0,
                    "explanation": "Behaviour changing because people know they are observed is the Hawthorne effect.",
                    "source": "SPHLE bank"
                }
            ],
        },
    ],
};

export default publicHealthEpidemiology;
