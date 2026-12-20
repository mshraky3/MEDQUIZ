// AUTO-COPIED from my-react-app/src/components/summaries/content/publicHealthManagement.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// Health Policy & Management — public health (SPHLE) section of the summaries catalog.
// After editing, run `node scripts/buildSummaryMirror.mjs` (my-react-app/) and `npm run sync:summaries` (mobile/).
// Inline questions are copied from the SQB bank.
const publicHealthManagement = {
    id: "ph-management",
    specialty: "health policy and management",
    title: "Health Policy & Management",
    title_en: "SPHLE Review — 4 Topics",
    icon: "clipboard",
    accent: "#f472b6",
    intro: "Health policy and management for the SPHLE: Health Systems · Economics and Insurance · Quality and Patient Safety · Policy, Planning and Evaluation.",
    subtopics: [
        {
            id: "ph-hpm-system",
            title: "01 — Health Systems and the Saudi System",
            title_en: "Six building blocks · Saudi bodies",
            why: "The six building blocks and who does what in Saudi Arabia are asked in many forms.",
            summaryHtml: `
<p>A <b>health system</b> is all the organisations, people and actions whose main purpose is to promote, restore or maintain health. Its parts work together, so change one and others move.</p>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>WHO building block</th><th>Think of</th></tr></thead>
<tbody>
<tr><td><b>Service delivery</b></td><td>Quality, access, safety, coverage</td></tr>
<tr><td><b>Health workforce</b></td><td>Numbers, skills, distribution</td></tr>
<tr><td><b>Health information</b></td><td>Surveillance, records, statistics</td></tr>
<tr><td><b>Medical products, vaccines and technologies</b></td><td>Procurement, supply, quality</td></tr>
<tr><td><b>Financing</b></td><td>Raising, pooling and purchasing; protection from catastrophic cost</td></tr>
<tr><td><b>Leadership and governance</b></td><td>Policy, regulation, oversight, accountability</td></tr>
</tbody></table></div>
<p>The system's goals are better health, responsiveness, financial protection and efficiency. <b>Universal health coverage</b>: everyone gets the quality services they need without financial hardship.</p>
<ul>
<li>Levels of care: primary (first contact, prevention, continuity), secondary (specialist and general hospital), tertiary (highly specialised)</li>
<li>Duplicated services with no coordination mean <b>fragmentation</b></li>
</ul>
<h4 class="deck-topic">Saudi Arabia</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Body</th><th>Role</th></tr></thead>
<tbody>
<tr><td>Ministry of Health</td><td>Main provider and policy lead</td></tr>
<tr><td>Other government sectors (military, university) and private sector</td><td>Also provide care</td></tr>
<tr><td><b>CBAHI</b></td><td>National accreditation of health-care facilities</td></tr>
<tr><td><b>SFDA</b></td><td>Food, drugs and medical devices</td></tr>
<tr><td>Saudi Commission for Health Specialties</td><td>Licensing and professional training</td></tr>
<tr><td>Public Health Authority</td><td>Prevention, surveillance, preparedness</td></tr>
<tr><td>Ministry of Environment, Water and Agriculture</td><td>Environment and water sources</td></tr>
</tbody></table></div>
<p>The <b>Health Sector Transformation Program</b> under Vision 2030 reorganises delivery into health clusters and moves towards prevention and value-based care.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>A question about policy or oversight points to leadership and governance.</li>
<li>Accreditation: CBAHI. Unsafe medicines: SFDA.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "In the World Health Organization health system framework, which of the following is NOT one of the six building blocks?",
                    "options": [
                        "Community empowerment through social media campaigns",
                        "Health financing",
                        "Service delivery",
                        "Leadership and governance"
                    ],
                    "answer": 0,
                    "explanation": "The six WHO building blocks are service delivery, health workforce, information, medicines, financing, and leadership and governance. Social media campaigns are not one of them.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A public health specialist leading a booster vaccine campaign for malaria is approached by a supervisor with the question: 'Does this booster vaccine campaign for malaria have an impact on policies?' Which of the six WHO health system building blocks does this scenario primarily belong to?",
                    "options": [
                        "Service delivery",
                        "Medical product",
                        "Health workforce",
                        "Leadership and governance"
                    ],
                    "answer": 3,
                    "explanation": "The scenario involves policy considerations and oversight by a supervisor, which falls under the leadership and governance building block of the health system.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A hospital wants to ensure that it meets national healthcare quality and patient safety standards. Which organization is responsible for accrediting healthcare facilities in Saudi Arabia?",
                    "options": [
                        "Ministry of Health",
                        "Saudi Food and Drug Authority (SFDA)",
                        "Saudi Central Board for Accreditation of Healthcare Institutions (CBAHI)",
                        "World Health Organization"
                    ],
                    "answer": 2,
                    "explanation": "CBAHI is the official national accrediting body for healthcare facilities in the Kingdom of Saudi Arabia.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "The health surveillance system in Saudi Arabia is known as:",
                    "options": [
                        "Public Health Monitoring Network",
                        "Health Surveillance Authority",
                        "Health Information System",
                        "Health Electronic surveillance network"
                    ],
                    "answer": 3,
                    "explanation": "Saudi Arabia runs disease surveillance through the Health Electronic Surveillance Network (HESN).",
                    "source": "SPHLE bank"
                },
                {
                    "q": "In one city, three hospitals each operate a complete cancer service, including a surgical oncology unit, a chemotherapy unit, and a specialist clinic. Services are duplicated in parallel and patients are referred among the institutions without any coordination mechanism. Which health system problem does this scenario illustrate?",
                    "options": [
                        "Fragmentation of specialized services",
                        "Lack of universal coverage",
                        "Inadequate infrastructure investment",
                        "Absence of health insurance"
                    ],
                    "answer": 0,
                    "explanation": "When specialty care is split across several parallel providers that do not coordinate, patients face disjointed pathways and duplicated services; this is fragmentation of service delivery.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-hpm-economics",
            title: "02 — Health Economics and Insurance",
            title_en: "Scarcity · demand · economic evaluation · insurance terms",
            why: "Knowing which evaluation fits which outcome, and four insurance words, covers most items.",
            summaryHtml: `
<ul>
<li>Economics starts from <b>scarcity</b>: wants exceed resources (labour, capital, land)</li>
<li><b>Opportunity cost</b>: the value of the best alternative given up. <b>Marginal</b> analysis: the effect of one more unit</li>
<li><b>Microeconomics</b>: individuals, firms, markets. <b>Macroeconomics</b>: the whole economy. <b>GDP</b>: value of goods and services produced within a country in a year</li>
<li><b>Demand curve</b>: price rises, quantity demanded falls. <b>Supply</b> rises with price. Price on the vertical axis, quantity on the horizontal</li>
<li><b>Normal good</b>: demand rises with income. <b>Inferior good</b>: falls. <b>Elastic</b> demand changes more than proportionately with price; <b>inelastic</b> less</li>
<li>Higher <b>tobacco taxes</b> are among the most effective ways to cut smoking</li>
<li><b>Technical efficiency</b>: most output from given inputs. <b>Allocative efficiency</b>: resources go where they add most value</li>
</ul>
<h4 class="deck-topic">Economic evaluation</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Method</th><th>Outcomes measured as</th></tr></thead>
<tbody>
<tr><td><b>Cost-minimisation</b></td><td>Assumed equal; compare costs only</td></tr>
<tr><td><b>Cost-effectiveness</b></td><td>Natural units (life-years, cases prevented)</td></tr>
<tr><td><b>Cost-utility</b></td><td>QALYs or DALYs (length and quality)</td></tr>
<tr><td><b>Cost-benefit</b></td><td>Money on both sides</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Insurance</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Term</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><b>Premium</b></td><td>Regular payment to keep cover</td></tr>
<tr><td><b>Deductible</b></td><td>Amount you pay yourself before the insurer starts paying</td></tr>
<tr><td><b>Copayment</b></td><td>Fixed fee per visit or item</td></tr>
<tr><td><b>Coinsurance</b></td><td>Your percentage of the bill</td></tr>
</tbody></table></div>
<p><b>Equality</b> gives everyone the same; <b>equity</b> gives according to need. Lower-income groups often use less care than they need.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>QALY: cost-utility. Money benefits: cost-benefit. Life-years: cost-effectiveness.</li>
<li>The premium keeps the policy; the deductible is paid when care is used.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "A healthcare planner is comparing two treatments for a chronic condition. Treatment A costs more but results in a larger improvement in patient quality of life (0.2 QALY gain per patient). Treatment B is less expensive but provides a smaller improvement (0.1 QALY gain per patient). Which economic evaluation approach should the planner use to determine the better value for money?",
                    "options": [
                        "Cost-Benefit Analysis",
                        "Cost-Effectiveness Analysis",
                        "Cost-Minimization Analysis",
                        "Cost-Utility Analysis"
                    ],
                    "answer": 3,
                    "explanation": "Outcomes in QALYs call for cost-utility analysis.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A city government is considering implementing a new public health program aimed at reducing air pollution. The program is estimated to cost $1 million to implement but is expected to result in various health benefits, such as reduced hospital admissions and fewer cases of respiratory diseases. The total estimated monetary value of these health benefits is $2 million over the next five years. Which economic evaluation approach should the city government use to determine whether the program is economically justified?",
                    "options": [
                        "Cost-Effectiveness Analysis",
                        "Cost-Utility Analysis",
                        "Cost-Benefit Analysis",
                        "Cost-Minimization Analysis"
                    ],
                    "answer": 2,
                    "explanation": "Both costs and benefits are in money, so cost-benefit analysis applies.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which of the following are recognized types of economic evaluation in health care?",
                    "options": [
                        "Clinical audit and peer review only",
                        "Cost-effectiveness analysis, cost-minimization analysis, and cost–benefit analysis",
                        "Sentinel surveillance and screening only",
                        "Randomized trials and cohort studies only"
                    ],
                    "answer": 1,
                    "explanation": "The main economic evaluations are cost-effectiveness, cost-minimisation, cost-utility and cost-benefit analysis.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "An economic analysis in which all costs and benefits are converted into monetary (dollar) values, and results are expressed as dollars of benefit per dollars expended is known as:",
                    "options": [
                        "Cost-Utility Analysis (CUA)",
                        "Cost-Effectiveness Analysis (CEA)",
                        "Cost-Benefit Analysis (CBA)",
                        "Cost-Minimization Analysis (CMA)"
                    ],
                    "answer": 2,
                    "explanation": "Putting both costs and benefits in money is cost-benefit analysis.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Providing exactly the same resources to every individual regardless of need is called:",
                    "options": [
                        "Equity",
                        "Equality",
                        "Disparity",
                        "Privilege"
                    ],
                    "answer": 1,
                    "explanation": "Equality means sameness of distribution; equity means fairness, allocating resources according to need to reach fair outcomes.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-hpm-quality",
            title: "03 — Quality, Patient Safety and Clinical Governance",
            title_en: "Donabedian · PDCA · Six Sigma · safety",
            why: "Improvement tools look alike; a clear one-line meaning for each keeps them apart.",
            summaryHtml: `
<p><b>Quality of care</b>: the degree to which services raise the likelihood of desired outcomes and match current professional knowledge.</p>
<ul>
<li>Six aims: <b>safe, effective, patient-centred, timely, efficient, equitable</b></li>
<li><b>Donabedian</b>: structure, process, outcome</li>
<li>Quality problems: underuse, overuse, misuse</li>
<li>ISO principles: customer focus, leadership, engagement of people, process approach, improvement, evidence-based decisions, relationship management (seven since 2015; older texts list eight)</li>
<li><b>Quality assurance</b> checks that standards are met; <b>quality improvement</b> keeps raising performance</li>
</ul>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Tool</th><th>Use</th></tr></thead>
<tbody>
<tr><td><b>PDCA / PDSA</b></td><td>Plan, do, check, act: test a change in cycles</td></tr>
<tr><td><b>Six Sigma</b> (DMAIC)</td><td>Reduce defects and variation</td></tr>
<tr><td><b>Lean</b></td><td>Remove waste and delay</td></tr>
<tr><td>Fishbone, "5 whys"</td><td>Find root causes</td></tr>
<tr><td>Pareto chart</td><td>Focus on the few causes of most problems</td></tr>
<tr><td>Clinical audit</td><td>Compare practice with a standard, change, re-audit</td></tr>
</tbody></table></div>
<p><b>Clinical governance</b>: the framework by which organisations are accountable for continuously improving quality and safeguarding standards. Its usual pillars: clinical effectiveness (evidence-based practice), audit, risk management, patient involvement, staffing, education and training, information.</p>
<h4 class="deck-topic">Patient safety</h4>
<ul>
<li><b>Adverse event</b>: harm caused by care, not by the illness. <b>Near miss</b>: an error that did not reach or harm the patient. <b>Sentinel event</b>: death or serious harm needing immediate review</li>
<li><b>Root cause</b>: the basic origin of poor performance. Fix systems rather than blame people</li>
<li>Incident reporting, two patient identifiers, surgical site marking and the WHO surgical safety checklist</li>
<li>Improve: set the goal, analyse current practice, change, measure</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Infection reduction programme with repeated checking: PDCA.</li>
<li>Defects and variation: Six Sigma. Waste: Lean.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Clinical governance is best defined as:",
                    "options": [
                        "A marketing strategy to attract private patients",
                        "A systematic approach through which health organizations are accountable for continuously improving the quality of their services and safeguarding high standards of care",
                        "A legal process for licensing new physicians only",
                        "A financial accounting system for hospital revenues"
                    ],
                    "answer": 1,
                    "explanation": "Clinical governance makes health organisations accountable for continually improving quality and protecting standards of care.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A hospital has implemented a program aimed at reducing the length of stay for patients in the Intensive Care Unit (ICU). Why would the hospital create such a program?",
                    "options": [
                        "Efficiency",
                        "To take more patients",
                        "To increase revenue",
                        "To improve patient comfort and experience"
                    ],
                    "answer": 0,
                    "explanation": "Shorter ICU stays use resources more efficiently.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "What is the definition of Six Sigma?",
                    "options": [
                        "A methodology that specifically focuses on reducing defects and variations in processes",
                        "A tool used only for budgeting",
                        "A model of individual health behaviour",
                        "A type of clinical trial"
                    ],
                    "answer": 0,
                    "explanation": "Six Sigma is a method to reduce defects and variation in processes.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A hospital director wants to establish a program to reduce post-surgical infections, and in fact, after the program, infections decreased by 3.2%. What is the best model for such a program?",
                    "options": [
                        "Lean Healthcare",
                        "Six Sigma",
                        "Plan Do Check Act (PDCA)",
                        "SWOT analysis"
                    ],
                    "answer": 2,
                    "explanation": "PDCA is the cycle for testing and sustaining an improvement such as cutting infections.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "The definition of the root cause is:",
                    "options": [
                        "The most recent event before a problem",
                        "The person who reported the error",
                        "Primary and fundamental origins of undesirable performance",
                        "A minor factor with no effect on outcomes"
                    ],
                    "answer": 2,
                    "explanation": "A root cause is the fundamental origin of poor performance.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-hpm-management",
            title: "04 — Health Policy, Planning and Evaluation",
            title_en: "Policy types · management functions · SMART · evaluation",
            why: "Management questions describe a manager's action and ask you to name it.",
            summaryHtml: `
<h4 class="deck-topic">Policy</h4>
<ul>
<li><b>Public policy</b> affects the community, not one person; <b>health policy</b> is a part of it</li>
<li><b>Regulatory</b> policy controls behaviour (smoking ban, licensing, drug approval). <b>Allocative</b> policy gives money or services: <b>distributive</b> (broad benefit) or <b>redistributive</b> (from one group to another)</li>
<li>Tools: law, taxation, regulation, education, organisational change</li>
<li>Cycle: identify the problem, analyse options and stakeholders, formulate, adopt, implement, evaluate</li>
<li><b>Health in All Policies</b>: every sector considers health effects</li>
<li>Policy happens when problem, solution, stakeholders, leadership and resources come together</li>
</ul>
<h4 class="deck-topic">Management</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Function</th><th>Example</th></tr></thead>
<tbody>
<tr><td><b>Planning</b></td><td>Set objectives and actions</td></tr>
<tr><td><b>Organising</b></td><td>Arrange tasks and resources</td></tr>
<tr><td>Staffing</td><td>Recruit and train</td></tr>
<tr><td><b>Leading</b></td><td>Direct and motivate</td></tr>
<tr><td><b>Controlling</b></td><td>Monitor against targets and correct</td></tr>
</tbody></table></div>
<ul>
<li>Planning order: analyse the situation, set priorities, set objectives, choose strategies, implement, evaluate. A plan also needs a <b>budget</b></li>
<li>Priority criteria: size and severity, urgency, vulnerability to intervention, feasibility</li>
<li><b>SMART</b>: specific, measurable, achievable, relevant, time-bound. A <b>mission</b> states purpose, a <b>goal</b> is broad, an <b>objective</b> is measurable</li>
<li><b>SWOT</b>: strengths and weaknesses (internal), opportunities and threats (external)</li>
<li><b>Force field analysis</b>: forces for and against a change. <b>Gantt chart</b>: timeline. <b>Logic model</b>: inputs, activities, outputs, outcomes. <b>KPIs</b>: tracked indicators</li>
</ul>
<h4 class="deck-topic">Evaluation</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Type</th><th>Asks</th></tr></thead>
<tbody>
<tr><td>Formative</td><td>Before or during: how to shape the programme</td></tr>
<tr><td><b>Process</b></td><td>Was it delivered as planned?</td></tr>
<tr><td><b>Impact</b></td><td>Short-term change in knowledge and behaviour</td></tr>
<tr><td><b>Outcome</b></td><td>Longer-term change in health</td></tr>
<tr><td>Summative</td><td>At the end: overall worth</td></tr>
</tbody></table></div>
<p>Exam items sometimes use outcome evaluation simply for "did it achieve its objectives?".</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Monitoring performance: controlling.</li>
<li>Smoking ban: regulatory policy.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which of the following are the recognized criteria for prioritizing health problems?",
                    "options": [
                        "Urgency, vulnerability, significance, feasibility",
                        "Cost, staffing, marketing, revenue",
                        "Geography, climate, culture, tradition",
                        "Age, sex, income, education"
                    ],
                    "answer": 0,
                    "explanation": "The classic prioritization framework uses urgency, vulnerability (amenability to intervention), significance (magnitude/severity), and feasibility.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which concept describes incorporating health considerations into all policy-making across sectors, such as transport, housing, and education?",
                    "options": [
                        "Universal health coverage only",
                        "Health in All Policies (HiAP)",
                        "Private health insurance reform",
                        "Vertical disease control programs"
                    ],
                    "answer": 1,
                    "explanation": "Health in All Policies builds health considerations into decisions in every sector, not only the health sector.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A community health program was evaluated six months after its implementation to determine whether it had achieved its intended results. Which type of evaluation is this?",
                    "options": [
                        "Structural evaluation",
                        "Formative evaluation",
                        "Process evaluation",
                        "Outcome evaluation"
                    ],
                    "answer": 3,
                    "explanation": "Checking whether the programme achieved its intended results is outcome evaluation. Process evaluation checks how it was delivered.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "In strategic planning and business analysis, what does the acronym \"SWOT\" stand for?",
                    "options": [
                        "Strengths, Weaknesses, Opportunities, Threats",
                        "Strategies, Workflows, Objectives, Timelines",
                        "Sustainability, Wealth, Objectives, Trends",
                        "Systematic, Wide-reaching, Operations, Tasks"
                    ],
                    "answer": 0,
                    "explanation": "SWOT is strengths, weaknesses, opportunities and threats.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "In a public health program evaluation, an analyst identifies the driving forces supporting change and the restraining forces opposing change to better understand whether to proceed. Which analytical tool is being used?",
                    "options": [
                        "Force field analysis",
                        "SWOT analysis",
                        "Cost-benefit analysis",
                        "Logic model"
                    ],
                    "answer": 0,
                    "explanation": "Lewin's Force Field Analysis maps driving vs. restraining forces to assess feasibility of change.",
                    "source": "SPHLE bank"
                }
            ],
        },
    ],
};

export default publicHealthManagement;
