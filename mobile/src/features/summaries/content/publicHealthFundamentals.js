// AUTO-COPIED from my-react-app/src/components/summaries/content/publicHealthFundamentals.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// Public Health Fundamentals — public health (SPHLE) section of the summaries catalog.
// After editing, run `node scripts/buildSummaryMirror.mjs` (my-react-app/) and `npm run sync:summaries` (mobile/).
// Inline questions are copied from the SQB bank.
const publicHealthFundamentals = {
    id: "ph-fundamentals",
    specialty: "public health fundamentals",
    title: "Public Health Fundamentals",
    title_en: "SPHLE Review — 3 Topics",
    icon: "shield-check",
    accent: "#34d399",
    intro: "Public health fundamentals for the SPHLE: Definitions, History and Key Figures · Core Functions, Essential Services and Interventions · Global Health, Determinants and Health Indices.",
    subtopics: [
        {
            id: "ph-fun-history",
            title: "01 — Definitions, History and Key Figures",
            title_en: "Winslow · sanitary era · germ theory",
            why: "Names, dates and definitions are the quickest marks in the whole section.",
            summaryHtml: `
<h4 class="deck-topic">Definition</h4>
<p><b>Public health</b> (after Winslow and Acheson): the science and art of preventing disease, prolonging life and promoting health through the organised efforts of society. Its patient is the <b>population</b>.</p>
<ul>
<li>Goals: prevent disease and injury, prolong life, improve quality of life, reduce health disparities</li>
<li><b>Preventive medicine</b>: prevention for individuals and groups. <b>Social medicine</b>: how social position shapes health. <b>Community medicine or community health</b>: services delivered to and with a defined community, starting with a community diagnosis</li>
<li>Its ethical tension: individual freedom against the common good. Its values include <b>social justice</b> and equity</li>
</ul>
<h4 class="deck-topic">People to remember</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Person</th><th>Known for</th></tr></thead>
<tbody>
<tr><td>Hippocrates</td><td>Early link between environment and health</td></tr>
<tr><td>Bernardino Ramazzini</td><td>Father of occupational medicine</td></tr>
<tr><td>James Lind</td><td>Controlled trial of citrus for scurvy</td></tr>
<tr><td>Edward Jenner</td><td>Smallpox vaccination (1796)</td></tr>
<tr><td>Ignaz Semmelweis</td><td>Handwashing against puerperal fever</td></tr>
<tr><td><b>John Snow</b></td><td>Cholera and the Broad Street pump (1854); father of epidemiology</td></tr>
<tr><td>Louis Pasteur</td><td>Germ theory, pasteurisation, vaccines</td></tr>
<tr><td>Joseph Lister</td><td>Antiseptic surgery</td></tr>
<tr><td>Robert Koch</td><td>Postulates; anthrax, tuberculosis, cholera organisms</td></tr>
<tr><td>Alexander Fleming</td><td>Penicillin</td></tr>
<tr><td>Rachel Carson</td><td>Silent Spring: environmental harm of pesticides</td></tr>
</tbody></table></div>
<p><b>Koch's postulates</b>: the organism is found in every case; it can be grown in pure culture; the culture causes the same disease in a healthy host; the same organism is recovered again.</p>
<ul>
<li>Before germ theory, the <b>miasma theory</b> blamed bad air. England led the 19th-century sanitary movement (Public Health Act 1848)</li>
<li>In the early 20th century infections were the main killers. Longer life then shifted the burden to chronic disease (the <b>epidemiological transition</b>)</li>
<li>Urbanisation brings crowding, pollution, inactivity and obesity</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Public health focuses on populations, not individual patients.</li>
<li>Snow: epidemiology. Lister: antisepsis. Pasteur: germ theory. Jenner: vaccination.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Refers to all organized measures (whether public or private) to prevent disease, promote health, and prolong life among the population as a whole. Its activities aim to provide conditions in which people can be healthy and focus on entire populations, not on individual patients or diseases?",
                    "options": [
                        "Health education",
                        "Health promotion",
                        "Public Health",
                        "Environment health"
                    ],
                    "answer": 2,
                    "explanation": "Organised measures to prevent disease and prolong life in whole populations define public health.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Who is often referred to as the \"father of epidemiology\"?",
                    "options": [
                        "Louis Pasteur",
                        "Sir Alexander Fleming",
                        "John Snow",
                        "Edward Jenner"
                    ],
                    "answer": 2,
                    "explanation": "John Snow's cholera investigation made him the father of epidemiology.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which scientist proposed that microorganisms cause disease, forming the basis of modern microbiology?",
                    "options": [
                        "Edward Jenner",
                        "Louis Pasteur",
                        "Robert Koch",
                        "John Snow"
                    ],
                    "answer": 1,
                    "explanation": "Louis Pasteur established the germ theory of disease; Koch later formalized it with his postulates.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Who is known as the \"father of antisepsis\" for pioneering antiseptic surgical techniques?",
                    "options": [
                        "Louis Pasteur",
                        "Ignaz Semmelweis",
                        "Joseph Lister",
                        "John Snow"
                    ],
                    "answer": 2,
                    "explanation": "Joseph Lister introduced antiseptic surgery.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-fun-functions",
            title: "02 — Core Functions, Essential Services and Interventions",
            title_en: "Assessment · policy · assurance · Saudi bodies",
            why: "The three core functions and the Saudi bodies that carry them out appear directly in questions.",
            summaryHtml: `
<h4 class="deck-topic">Three core functions</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Function</th><th>Essential services under it</th></tr></thead>
<tbody>
<tr><td><b>Assessment</b></td><td>Monitor population health; investigate and address hazards and outbreaks</td></tr>
<tr><td><b>Policy development</b></td><td>Inform and educate; mobilise communities and partners; create policies and plans; use laws and regulations</td></tr>
<tr><td><b>Assurance</b></td><td>Secure equitable access; keep a skilled workforce; evaluate and improve; maintain the organisation</td></tr>
</tbody></table></div>
<p>Research and innovation support all ten services.</p>
<h4 class="deck-topic">Levels of intervention</h4>
<ul>
<li><b>Systems</b>: change laws, policies and organisations (a smoke-free law). Lasting and wide</li>
<li><b>Community</b>: change norms and behaviour of groups (social marketing campaign)</li>
<li><b>Individual and family</b>: change knowledge, attitudes and skills (breastfeeding counselling)</li>
</ul>
<p>Methods include surveillance, investigation, outreach, screening, case finding, referral, case management, health teaching, counselling, coalition building, advocacy, social marketing and policy enforcement.</p>
<h4 class="deck-topic">Saudi Arabia</h4>
<ul>
<li>A Public Health Department was set up in Makkah in <b>1925</b>; the Ministry of Health followed by royal decree in the early 1950s</li>
<li><b>Primary health care</b> was adopted after the 1978 Alma-Ata Declaration</li>
<li><b>Public Health Authority (Weqaya)</b>: protects and promotes health, prevents and monitors communicable and noncommunicable disease and injury, and prepares for health emergencies; it also supports research, registries and health awareness</li>
</ul>
<h4 class="deck-topic">Useful terms</h4>
<ul>
<li><b>Public health informatics</b>: information and computer science applied to public health practice, research and learning. <b>Health informatics</b>: the same idea across health care as a whole</li>
<li><b>Efficacy</b>: works under ideal conditions. <b>Effectiveness</b>: works in routine conditions. <b>Efficiency</b>: results for the resources used</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Core functions: assessment, policy development, assurance.</li>
<li>Public health works mainly at primary prevention.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which of the following is a core function of public health?",
                    "options": [
                        "Management",
                        "Government",
                        "Intervention",
                        "Assurance"
                    ],
                    "answer": 3,
                    "explanation": "The three core functions of public health are assessment, policy development and assurance; management, government and intervention are not among them.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which of the following best defines the systematic application of information and computer science and technology to public health practice, research, and learning?",
                    "options": [
                        "Health Informatics",
                        "Epidemiology",
                        "Public Health Informatics",
                        "Health system"
                    ],
                    "answer": 2,
                    "explanation": "Public health informatics applies information science and technology to public health practice.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "When was the first Office of Public Health established in Saudi Arabia?",
                    "options": [
                        "1915",
                        "1925",
                        "1935",
                        "1950"
                    ],
                    "answer": 1,
                    "explanation": "The first public health office in Saudi Arabia is dated to 1925.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which level of prevention does public health primarily focus on?",
                    "options": [
                        "Tertiary prevention — rehabilitation and disability limitation",
                        "Quaternary prevention — protection from over-medicalization",
                        "Primary prevention — preventing disease before it occurs",
                        "Secondary prevention — early detection and treatment"
                    ],
                    "answer": 2,
                    "explanation": "Public health works mainly at the population level to stop disease before it starts, which is primary prevention.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-fun-global",
            title: "03 — Global Health, Determinants and Health Indices",
            title_en: "Globalisation · determinants · DALY, Gini, HDI",
            why: "Why health differs between places, and the numbers used to compare them.",
            summaryHtml: `
<h4 class="deck-topic">Global and international health</h4>
<ul>
<li><b>Global health</b>: problems that cross borders and need joint action (climate change, pandemics, tobacco control, polio eradication)</li>
<li><b>International health</b>: older term, centred on the health of other, mainly low-income, countries</li>
<li>Three broad burdens: communicable, maternal, neonatal and nutritional conditions; noncommunicable diseases (the largest; heart disease and stroke lead deaths); injuries</li>
<li><b>Globalisation</b> speeds the spread of infections through travel and trade, and also of unhealthy products and habits; it can also spread knowledge and technology</li>
<li><b>Precautionary principle</b>: lack of full scientific certainty is no reason to delay cost-effective action against serious harm</li>
<li>WHO headquarters: Geneva</li>
</ul>
<h4 class="deck-topic">Determinants of health</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Group</th><th>Examples</th></tr></thead>
<tbody>
<tr><td>Biological</td><td>Age, sex, genes (not modifiable)</td></tr>
<tr><td>Behavioural and lifestyle</td><td>Smoking, diet, activity, sleep</td></tr>
<tr><td>Environmental</td><td>Air, water, housing, sanitation</td></tr>
<tr><td>Social and economic</td><td>Income, education, work, social support</td></tr>
<tr><td>Cultural and political</td><td>Beliefs, customs, distribution of power and resources</td></tr>
<tr><td>Health services</td><td>Access and quality of care</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Indices</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Index</th><th>What it measures</th></tr></thead>
<tbody>
<tr><td><b>PQLI</b></td><td>Infant mortality, life expectancy at age one, literacy</td></tr>
<tr><td><b>HDI</b> (0 to 1)</td><td>Life expectancy at birth, years of schooling (mean and expected), income per person</td></tr>
<tr><td><b>DALY</b></td><td>Years of life lost plus years lived with disability (burden)</td></tr>
<tr><td><b>QALY</b></td><td>Years of life weighted by their quality (benefit)</td></tr>
<tr><td><b>Sullivan's index</b></td><td>Life expectancy free of disability</td></tr>
<tr><td><b>Gini</b> (0 to 1)</td><td>Income inequality; 0 is full equality. Drawn from the <b>Lorenz curve</b></td></tr>
</tbody></table></div>
<p><b>Demographic transition</b>: stage 1 high births and deaths; stage 2 deaths fall while births stay high (fast growth); stage 3 births fall; stage 4 both low (ageing population). Falling fertility with rising life expectancy narrows the base of the population pyramid and widens the top.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>A higher Gini value means more inequality.</li>
<li>One DALY is one lost year of healthy life.</li>
<li>Avoidable and unfair differences in health are inequities.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "What does the acronym DALY stand for?",
                    "options": [
                        "Disability-Adjusted Life Years",
                        "Disease Assessment and Longitudinal Yield",
                        "Decades of Accumulated Life Years",
                        "Daily Assessment of Life Years"
                    ],
                    "answer": 0,
                    "explanation": "DALY means Disability-Adjusted Life Years.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "With what does the Gini index primarily deal?",
                    "options": [
                        "Life Expectancy",
                        "Income Distribution Inequality",
                        "Income Equality",
                        "Poverty Gap Analysis"
                    ],
                    "answer": 1,
                    "explanation": "The Gini index measures inequality in income distribution.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which country has the most skewed income distribution, as indicated by the following Gini index values: USA (0.43), UK (0.30), and SA (0.10)?",
                    "options": [
                        "The UK has the highest level of income inequality compared to these other developed countries",
                        "Saudi Arabia has the highest level of income inequality compared to these other developed countries",
                        "The USA has a higher level of income inequality compared to these other developed countries",
                        "All three countries have similar levels of income inequality"
                    ],
                    "answer": 2,
                    "explanation": "A higher Gini index means more income inequality, and 0.43 is the highest of the three.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Sullivan's index is:",
                    "options": [
                        "Expectation of life free of disability",
                        "Expectation of life at birth",
                        "Expectation of life at 1 year of age",
                        "Average life expectancy"
                    ],
                    "answer": 0,
                    "explanation": "Sullivan's index is life expectancy free of disability.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A woman living far from health centres has suffered almost every form of hardship, and her risk of dying young was high from childhood. Which principle should guide the public health response to her situation?",
                    "options": [
                        "Social justice",
                        "Cost containment",
                        "Individual responsibility",
                        "Market efficiency"
                    ],
                    "answer": 0,
                    "explanation": "Public health is grounded in social justice — fair distribution of health resources and reducing structural inequities in health.",
                    "source": "SPHLE bank"
                }
            ],
        },
    ],
};

export default publicHealthFundamentals;
