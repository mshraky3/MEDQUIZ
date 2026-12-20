// AUTO-COPIED from my-react-app/src/components/summaries/content/publicHealthBehavioral.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// Social & Behavioral Health — public health (SPHLE) section of the summaries catalog.
// After editing, run `node scripts/buildSummaryMirror.mjs` (my-react-app/) and `npm run sync:summaries` (mobile/).
// Inline questions are copied from the SQB bank.
const publicHealthBehavioral = {
    id: "ph-behavioral",
    specialty: "social and behavioral health",
    title: "Social & Behavioral Health",
    title_en: "SPHLE Review — 4 Topics",
    icon: "message-circle",
    accent: "#eab308",
    intro: "Social and behavioral health for the SPHLE: Behaviour Change Models · Health Communication · Health Promotion, Literacy and Equity · Needs Assessment and Programme Planning.",
    subtopics: [
        {
            id: "ph-sbs-models",
            title: "01 — Behaviour Change Theories and Models",
            title_en: "HBM · stages of change · TPB · SCT · ecological",
            why: "A short story about one person, and you name the model or the stage. Very frequent.",
            summaryHtml: `
<p>A <b>theory</b> explains or predicts behaviour and guides what an intervention should change.</p>
<h4 class="deck-topic">Health Belief Model</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Construct</th><th>The person thinks</th></tr></thead>
<tbody>
<tr><td><b>Perceived susceptibility</b></td><td>"It could happen to me"</td></tr>
<tr><td><b>Perceived severity</b></td><td>"It would be serious"</td></tr>
<tr><td><b>Perceived benefits</b></td><td>"Acting would help"</td></tr>
<tr><td><b>Perceived barriers</b></td><td>"It costs or is hard"</td></tr>
<tr><td><b>Cues to action</b></td><td>A reminder, message or event triggers action</td></tr>
<tr><td><b>Self-efficacy</b></td><td>"I can do it"</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Stages of change (Transtheoretical Model)</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Stage</th><th>Smoker example</th><th>Help that fits</th></tr></thead>
<tbody>
<tr><td><b>Precontemplation</b></td><td>Sees no need to quit</td><td>Raise awareness</td></tr>
<tr><td><b>Contemplation</b></td><td>Weighs pros and cons</td><td>Tip the balance</td></tr>
<tr><td><b>Preparation</b></td><td>Plans within a month, buys nicotine gum</td><td>Make a plan, set a date</td></tr>
<tr><td><b>Action</b></td><td>Stopped less than 6 months ago</td><td>Support, rewards</td></tr>
<tr><td><b>Maintenance</b></td><td>Stopped 6 months or more</td><td>Prevent relapse</td></tr>
<tr><td>Termination</td><td>No temptation left</td><td>None needed</td></tr>
</tbody></table></div>
<p><b>Relapse</b> (return to the old habit) can happen; the person re-enters the cycle.</p>
<h4 class="deck-topic">Other models</h4>
<ul>
<li><b>Theory of Reasoned Action</b>: intention drives behaviour, shaped by <b>attitude</b> and <b>subjective norms</b>. <b>Planned Behaviour</b> adds <b>perceived behavioural control</b></li>
<li><b>Social Cognitive Theory</b> (Bandura): person, behaviour and environment affect each other (<b>reciprocal determinism</b>); <b>observational learning</b> from role models, reinforcement, expectations, self-efficacy, self-control</li>
<li><b>Social Ecological Model</b>: individual, interpersonal, organisational, community, policy</li>
<li><b>Diffusion of innovations</b>: innovators, early adopters, early majority, late majority, laggards</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>"Not me" is low susceptibility; "not so bad" is low severity.</li>
<li>Intention: TRA or TPB. Learning by watching: SCT. Levels of influence: ecological.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which one of the following is a component of the Health Belief Model (HBM)?",
                    "options": [
                        "Perceived severity",
                        "Relative advantage",
                        "Reinforcement management",
                        "Compatibility"
                    ],
                    "answer": 0,
                    "explanation": "Core HBM constructs: perceived susceptibility, perceived severity, perceived benefits, perceived barriers, cues to action, and self-efficacy.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Women know that breast cancer is a serious disease, but they do not believe they are personally at risk. Which construct of the Health Belief Model does this represent?",
                    "options": [
                        "Perceived severity",
                        "Perceived susceptibility",
                        "Perceived benefits",
                        "Perceived barriers"
                    ],
                    "answer": 1,
                    "explanation": "Perceived susceptibility is the individual’s belief about their own risk of developing the condition — the missing element in this scenario.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A smoking clinic and the doctor advised her to stop smoking. She thought about it and think of pros and cons after this she go shopping to pay a nicotine gum. This is the stage of TTM",
                    "options": [
                        "Contemplation",
                        "Preparation",
                        "Action",
                        "Maintenance"
                    ],
                    "answer": 1,
                    "explanation": "Weighing pros and cons and buying the gum before using it is preparation.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Which model of health behavior proposes that the actual change in a behavior is correlated to the intention to change the behavior?",
                    "options": [
                        "Health Belief Model",
                        "Social Cognitive Theory",
                        "Theory of Reasoned Action",
                        "Transtheoretical Model"
                    ],
                    "answer": 2,
                    "explanation": "The Theory of Reasoned Action states that intention is the direct predictor of behaviour.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A community health organization is conducting an educational campaign to raise awareness about the risks of smoking. As part of the campaign, they provide information about the health consequences of smoking, including the increased risk of lung cancer, heart disease, and other serious illnesses. They emphasize the potential severity of these health problems. In the context of the Health Belief Model, which component of the model is the organization addressing by emphasizing the potential severity of smoking-related health problems?",
                    "options": [
                        "Perceived Susceptibility",
                        "Perceived Benefits",
                        "Perceived Barriers",
                        "Perceived Severity"
                    ],
                    "answer": 3,
                    "explanation": "Stressing how serious the outcomes are targets perceived severity.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-sbs-communication",
            title: "02 — Health Communication and Teaching Methods",
            title_en: "Channels · SPIKES · group methods",
            why: "Pick the right channel or teaching method for the audience in the question.",
            summaryHtml: `
<p>Communication runs: <b>sender, message, channel, receiver, feedback</b> (with noise in between). Feedback makes it <b>two-way</b>.</p>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Channel</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Interpersonal (face to face)</td><td>Changing behaviour, sensitive topics</td></tr>
<tr><td>Group</td><td>Shared discussion and support</td></tr>
<tr><td><b>Mass media</b></td><td>Reaching the most people quickly; raises awareness, weak alone for behaviour change</td></tr>
<tr><td>Community health workers and local meetings</td><td>Rural areas with little media access</td></tr>
</tbody></table></div>
<ul>
<li>Print messages: <b>generic</b> (everyone), <b>targeted</b> (a group), <b>tailored</b> (one person)</li>
<li>A sticky message is <b>SUCCESs</b>: simple, unexpected, concrete, credible, emotional, told as stories</li>
<li><b>SPIKES</b> for bad news: setting, perception, invitation, knowledge, emotions and empathy, strategy and summary</li>
<li>A competent adult is told about their own condition; family are told only with consent. Information stays within the care team</li>
</ul>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Method</th><th>Feature</th></tr></thead>
<tbody>
<tr><td>Lecture</td><td>One-way, many learners, knowledge</td></tr>
<tr><td>Group discussion</td><td>Members exchange views; attitudes</td></tr>
<tr><td><b>Focus group</b></td><td>6 to 12 people with a moderator; explores beliefs</td></tr>
<tr><td>Panel discussion</td><td>Experts discuss before an audience</td></tr>
<tr><td>Seminar</td><td>Presentation and discussion around a topic</td></tr>
<tr><td>Brainstorming</td><td>Many ideas first, judged later</td></tr>
<tr><td><b>Demonstration with return demonstration</b></td><td>Practical skills</td></tr>
<tr><td>In-depth interview</td><td>Personal experience in detail</td></tr>
</tbody></table></div>
<p><b>Learning domains</b>: cognitive (knowledge), affective (attitudes), psychomotor (skills).</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Widest reach: mass media. Skill: demonstration. Deep beliefs: focus group or interview.</li>
<li>Questions and answers make communication two-way.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "What is the term for the type of communication on a platform such as Twitter/X, where the public asks questions and receives feedback from the health authority?",
                    "options": [
                        "Broadcasting",
                        "Interpersonal communication",
                        "Two-way (interactive) communication",
                        "One-way mass communication"
                    ],
                    "answer": 2,
                    "explanation": "When messages flow in both directions — the audience asks questions and the sender responds — the process is two-way (interactive) communication. Broadcasting and one-way mass communication involve a single direction of message flow, while interpersonal communication refers to direct person-to-person exchange.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "To reach the largest number of women with HIV-prevention information, which channel of communication is most effective?",
                    "options": [
                        "Mass media (e.g., television and radio)",
                        "Social media (e.g., Twitter/X)",
                        "Pamphlets distributed in clinics",
                        "Word of mouth"
                    ],
                    "answer": 0,
                    "explanation": "Mass media (TV, radio) have the widest population reach and are the channel of choice when the objective is maximum coverage of a large audience with a standardized health message. Clinic pamphlets and word of mouth reach far fewer people; social media reach is broad but more segmented.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A community health team is training volunteers to measure blood pressure correctly and to deliver a health talk. After a brief theoretical explanation, the trainer asks the volunteers how they can best master the practical steps of the procedure. Which teaching method is most effective for this purpose?",
                    "options": [
                        "One-way didactic lecture",
                        "Group debate",
                        "Reading a printed brochure",
                        "Demonstration with return demonstration"
                    ],
                    "answer": 3,
                    "explanation": "Demonstration is the best method for teaching psychomotor (manual) skills: the trainer shows the correct technique step by step, and learners immediately repeat it (return demonstration) to confirm competence. Lectures and brochures convey knowledge but do not build practical skills.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A study aims to understand the impact of migraine on the daily activities and quality of life of affected individuals. Which data collection method is most appropriate for capturing these detailed personal experiences?",
                    "options": [
                        "A controlled experiment",
                        "An in-depth interview",
                        "Review of laboratory registers",
                        "Anthropometric measurement"
                    ],
                    "answer": 1,
                    "explanation": "Quality-of-life impact is subjective and rich in personal detail, so in-depth interviews are the appropriate qualitative data collection method.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "What is the type of communication takes place between two or three people or in small groups such as a family?",
                    "options": [
                        "Face-to-face",
                        "Mass",
                        "Both",
                        "Intrapersonal"
                    ],
                    "answer": 0,
                    "explanation": "Face-to-face (interpersonal) communication happens between a few people or small groups.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-sbs-promotion",
            title: "03 — Health Promotion, Literacy and Equity",
            title_en: "Ottawa Charter · empowerment · social determinants",
            why: "The Ottawa Charter and the difference between education, promotion and empowerment.",
            summaryHtml: `
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Concept</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><b>Health education</b></td><td>Planned learning that builds knowledge, attitudes and skills</td></tr>
<tr><td><b>Health promotion</b></td><td>Enabling people to increase control over and improve their health; adds policy, social and environmental action</td></tr>
<tr><td><b>Empowerment</b></td><td>People and communities gain control over decisions that affect them</td></tr>
<tr><td><b>Health literacy</b></td><td><b>Personal</b>: find, understand and use health information. <b>Organisational</b>: how well organisations make that possible</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Ottawa Charter (1986)</h4>
<ul>
<li>Strategies: <b>advocate, enable, mediate</b></li>
<li>Action areas: <b>build healthy public policy; create supportive environments; strengthen community action; develop personal skills; reorient health services</b></li>
<li>Guiding principles: equity, participation, empowerment</li>
</ul>
<p>Health education has moved from <b>top-down</b> instruction to <b>bottom-up</b> participation. Freire's empowerment cycle: listening, dialogue, action. <b>Social marketing</b> uses product, price, place and promotion to change behaviour.</p>
<h4 class="deck-topic">Equity and society</h4>
<ul>
<li><b>Health disparity</b>: a difference in health between groups. <b>Inequity</b>: one that is avoidable and unfair</li>
<li>Social determinants: income, education, work, housing, food security, access to care</li>
<li><b>Stigma</b>: discrediting labels that stop people disclosing or seeking care (HIV, mental illness)</li>
<li><b>Advocacy</b> needs leadership to build support for change</li>
<li>Behaviour is also changed through the environment: playgrounds, menu calorie labels, healthy options</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Flexible hours at work: supportive environments.</li>
<li>Understanding prescriptions and leaflets: health literacy.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "The process of enabling people to increase control over, and to improve, their health. It moves beyond a focus on individual behaviour towards a wide range of social and environmental interventions?",
                    "options": [
                        "Health education",
                        "Health promotion",
                        "Public Health",
                        "Environment health"
                    ],
                    "answer": 1,
                    "explanation": "This is the WHO definition of health promotion.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A community health educator focuses on improving people's ability to read and understand health materials. What is she promoting?",
                    "options": [
                        "Health literacy",
                        "Cultural literacy",
                        "Functional literacy",
                        "Social literacy"
                    ],
                    "answer": 0,
                    "explanation": "Health literacy is the capacity to obtain, process, and understand basic health information needed to make appropriate health decisions.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Health inequity (health disparity) is best defined as:",
                    "options": [
                        "Any measurable biological difference between males and females",
                        "Unjust, avoidable, and systematic differences in health status between different population groups",
                        "Random variation in disease occurrence between years",
                        "Differences in health caused solely by genetic factors"
                    ],
                    "answer": 1,
                    "explanation": "Health inequity means differences between groups that are systematic, avoidable and unfair.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "What are the three key principles of health promotion that guide efforts to improve public health and wellbeing?",
                    "options": [
                        "Awareness, Treatment, Cure",
                        "Prevention, Early Detection, Intervention",
                        "Equity, Participation, Empowerment",
                        "Diagnosis, Medication, Rehabilitation"
                    ],
                    "answer": 2,
                    "explanation": "Health promotion rests on equity, participation and empowerment.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A company introduces a flexible work schedule to help employees balance work and personal life, promoting overall well-being. This action aligns with which Ottawa Charter principle?",
                    "options": [
                        "Create Supportive Environments",
                        "Build Healthy Public Policy",
                        "Reorient Health Services",
                        "Develop Personal Skills"
                    ],
                    "answer": 0,
                    "explanation": "Changing working conditions to support wellbeing is creating supportive environments.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-sbs-planning",
            title: "04 — Needs Assessment, Impact Assessment and Planning",
            title_en: "HNA · HIA · PRECEDE-PROCEED",
            why: "Know the eight PRECEDE-PROCEED phases and what comes before designing any programme.",
            summaryHtml: `
<h4 class="deck-topic">Health needs assessment</h4>
<ul>
<li>A systematic way to find unmet needs and agree priorities</li>
<li>Approaches: <b>epidemiological</b> (burden and effective interventions), <b>comparative</b> (between populations), <b>corporate</b> (views of stakeholders)</li>
<li>Bradshaw's needs: <b>normative</b> (expert defined), <b>felt</b> (what people say), <b>expressed</b> (demand), <b>comparative</b></li>
<li>Community methods: surveys, interviews, focus groups, citizens' juries, panels, rapid appraisal</li>
</ul>
<h4 class="deck-topic">Health impact assessment</h4>
<p>Judges how a policy or project will affect health before it goes ahead: <b>screening</b> (is it needed?), <b>scoping</b> (how and what), <b>appraisal</b>, <b>recommendations</b>, <b>monitoring</b>.</p>
<h4 class="deck-topic">PRECEDE-PROCEED (8 phases)</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>PRECEDE: diagnose</th><th>PROCEED: act and evaluate</th></tr></thead>
<tbody>
<tr><td>1. Social assessment</td><td>5. Implementation</td></tr>
<tr><td>2. Epidemiological assessment</td><td>6. Process evaluation</td></tr>
<tr><td>3. Educational and ecological assessment</td><td>7. Impact evaluation</td></tr>
<tr><td>4. Administrative and policy assessment</td><td>8. Outcome evaluation</td></tr>
</tbody></table></div>
<p>Phase 3 sorts causes into <b>predisposing</b> (knowledge, beliefs, attitudes), <b>enabling</b> (resources, skills, access) and <b>reinforcing</b> (family, peers, rewards).</p>
<h4 class="deck-topic">Six-step programme planning</h4>
<div class="sum-algo"><span class="sum-algo-title">Steps</span><ol>
<li>Manage the planning process (stakeholders, timeline, resources)</li>
<li>Assess the situation</li>
<li>Set goals, target populations and objectives</li>
<li>Choose strategies and activities</li>
<li>Develop indicators</li>
<li>Review the plan (logic model)</li>
</ol></div>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Start from the community's needs.</li>
<li>PRECEDE-PROCEED: four planning phases, then implementation and three evaluations.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which health planning model uses a framework to provide guidance in planning a health program and a framework to identify strategies for addressing factors associated with outcomes of interest?",
                    "options": [
                        "Comprehensive health education model",
                        "Intervention mapping model",
                        "Health education planning model",
                        "PRECEDE-PROCEED model"
                    ],
                    "answer": 3,
                    "explanation": "PRECEDE-PROCEED guides both planning a programme and choosing strategies for the factors behind an outcome.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "How many steps are involved in the Precede/Proceed Model?",
                    "options": [
                        "6",
                        "7",
                        "9",
                        "8"
                    ],
                    "answer": 3,
                    "explanation": "The model as usually taught has 8 phases.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A lecturer asked the students \"What is the important step in health education for the community?\"",
                    "options": [
                        "Community discussion",
                        "Printing leaflets",
                        "Setting a budget",
                        "Understanding community needs"
                    ],
                    "answer": 3,
                    "explanation": "Health education starts from understanding the community's needs.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "What does \"S\" stand for in the SMART framework for setting goals?",
                    "options": [
                        "Specific",
                        "Strategic",
                        "Significant",
                        "Sensible"
                    ],
                    "answer": 0,
                    "explanation": "In SMART, S stands for specific.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A health educator wants to understand the beliefs, perceptions, and opinions of community members about a new smoking-cessation program before designing the intervention. Which of the following methods is most appropriate for exploring these community views in depth?",
                    "options": [
                        "Cross-sectional survey",
                        "Vital statistics registry review",
                        "Randomized controlled trial",
                        "Focus group discussion"
                    ],
                    "answer": 3,
                    "explanation": "A focus group is a qualitative research method in which a small group (typically 6-12 participants) discusses a topic under a trained moderator. It is used precisely to learn about community ideas, beliefs, and attitudes, which a structured quantitative survey cannot capture in depth.",
                    "source": "SPHLE bank"
                }
            ],
        },
    ],
};

export default publicHealthBehavioral;
