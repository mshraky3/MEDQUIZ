// AUTO-COPIED from my-react-app/src/i18n/copy/examNewTracks.js. Do not edit here:
// change the website's file, then run `npm run sync:copy` in mobile/.
/**
 * /exams/sphle and /exams/srtle — single-page guides for the public health and
 * radiologic technology exams. Merged into examStandalone.js.
 *
 * Fact rule: every number and rule here is transcribed from the two SCFHS
 * "Examination Content Guideline" files linked below, read on 2026-12-21. The
 * SPHLE file says nothing about eligibility, attempts, results timing, fees or
 * negative marking, so its page says nothing about them either. No sitting
 * dates: /exams/dates holds the Commission's table.
 *
 * Same block shapes as the other exam pages. Exam names are never translated.
 * `cta` is the start-free button (GuideArticle.jsx and guideArticleHtml).
 */

const SPHLE_PDF = 'https://scfhs.org.sa/sites/default/files/2026-03/SPHLE%20applicant%20guide%202026%20%28003%29_0.pdf';
const SRTLE_PDF = 'https://scfhs.org.sa/sites/default/files/2026-07/SRTLE%20Applicant%20Guide_0.pdf';

/** Same shape as SOURCES in examGuides.js. */
export const NEW_TRACK_SOURCES = {
    sphle: {
        url: SPHLE_PDF,
        retrievedAr: '21 ديسمبر 2026',
        retrievedEn: '21 December 2026',
        nameAr: 'دليل محتوى اختبار الرخصة السعودية للصحة العامة (SPHLE Examination Content Guideline)',
        nameEn: 'Saudi Public Health Licensure Examination (SPHLE) Examination Content Guideline',
    },
    srtle: {
        url: SRTLE_PDF,
        retrievedAr: '21 ديسمبر 2026',
        retrievedEn: '21 December 2026',
        nameAr: 'دليل محتوى اختبار الرخصة السعودية لتقنية الأشعة (SRTLE Examination Content Guideline)',
        nameEn: 'Saudi Radiologic Technologist Licensure Examination (SRTLE) Examination Content Guideline',
    },
};

export const NEW_TRACK_PAGES = {
    ar: {
        sphle: {
            kicker: 'SPHLE',
            title: 'اختبار SPHLE للصحة العامة: الشكل ودرجة النجاح والتوزيع',
            metaDescription: 'اختبار الرخصة السعودية للصحة العامة SPHLE: 200 سؤال على جزأين، درجة النجاح 500 من 800، وسبعة أقسام بنسب معلنة حسب دليل الهيئة.',
            intro: 'اختبار الرخصة السعودية للصحة العامة (SPHLE) تضعه الهيئة السعودية للتخصصات الصحية لقياس جاهزية أخصائيي الصحة العامة للممارسة. هذه الصفحة تجمع شكله ودرجة النجاح وتوزيع أقسامه كما وردت في دليل الهيئة.',
            cta: { href: '/signup?track=public_health', label: 'ابدأ مجاناً' },
            sections: [
                {
                    heading: 'شكل الاختبار',
                    blocks: [
                        {
                            ul: [
                                '**200 سؤال** اختيار من متعدد، وقد تُضاف إليها **أسئلة تجريبية (pilot) حتى 10%**.',
                                'جزآن، في كل جزء **100 سؤال (بزيادة أو نقص 10)**، ومدة كل جزء **120 دقيقة**، وبينهما **استراحة مجدولة 30 دقيقة**.',
                                'لكل سؤال أربعة خيارات تختار منها الأفضل.',
                                '**لغة الاختبار الإنجليزية**.',
                                'يحتوي أسئلة استرجاع تقيس المعرفة، وأسئلة سيناريو تقيس التفسير والتحليل واتخاذ القرار والاستدلال وحل المشكلات.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'درجة النجاح',
                    blocks: [
                        { p: 'درجة النجاح **500 على مقياس من 200 إلى 800**، حُدّدت بعد تمرين لتحديد المعيار أجرته الهيئة في الربع الأول من 2023، واعتمدتها لجنة التقييم المركزية. وهي درجة معيارية وليست نسبة مئوية من إجاباتك.' },
                    ],
                },
                {
                    heading: 'توزيع الاختبار: سبعة أقسام',
                    blocks: [
                        {
                            ul: [
                                '**Fundamentals of Public Health: 20%** (أساسيات الصحة العامة)',
                                '**Epidemiology: 20%** (الوبائيات)',
                                '**Environmental and Occupational Health: 15%** (الصحة البيئية والمهنية)',
                                '**Health Policy, Management, and Economics: 15%** (السياسات والإدارة واقتصاديات الصحة)',
                                '**Social and Behavioral Sciences, Health Communication, and Health Promotion: 15%** (العلوم الاجتماعية والسلوكية وتعزيز الصحة)',
                                '**Biostatistics and Data Science: 10%** (الإحصاء الحيوي وعلم البيانات)',
                                '**Foundations of Biological and Life Sciences: 5%** (أسس العلوم الحيوية)',
                            ],
                        },
                        { p: 'ينصّ الدليل على أن النسب قد تتفاوت بمقدار ±5% في كل مستوى. وفيه تفصيل الكفاءات المطلوبة في كل قسم وقائمة مراجع، قالت الهيئة إنها للاستئناس فقط ولا تعني أن الأسئلة مأخوذة منها.' },
                    ],
                },
                {
                    heading: 'التقديم والمواعيد',
                    blocks: [
                        { p: 'دليل SPHLE لا يذكر شروط التقديم ولا عدد المحاولات ولا موعد إعلان النتيجة ولا الرسوم، فارجع فيها إلى موقع الهيئة. مواعيد فترات الاختبار منشورة في [[/exams/dates|صفحة مواعيد اختبارات الهيئة]].' },
                    ],
                },
                {
                    heading: 'تدرّب على SPHLE في SQB',
                    blocks: [
                        {
                            ul: [
                                'أسئلة موزعة على أقسام الاختبار السبعة.',
                                'تجميعات شهرية من أغسطس إلى ديسمبر 2026.',
                                'دروس مراجعة للأقسام السبعة.',
                                'وضع اختبار بتوقيت وتقسيم يطابقان دليل الهيئة.',
                            ],
                        },
                        { p: 'التجميعات المنقولة من ذاكرة المتقدمين قد تحتاج بعض إجاباتها إلى مراجعة.' },
                        { p: '[[/signup?track=public_health|الصحة العامة (SPHLE): ابدأ مجاناً]]' },
                    ],
                },
            ],
        },
        srtle: {
            kicker: 'SRTLE',
            title: 'اختبار SRTLE لتقنية الأشعة: الشكل ودرجة النجاح والتقديم',
            metaDescription: 'اختبار الرخصة السعودية لتقنية الأشعة SRTLE: جزآن من 100 سؤال، درجة النجاح 530 من 800، أربعة أقسام بنسب معلنة، وشروط التقديم والمحاولات.',
            intro: 'اختبار الرخصة السعودية لتقنية الأشعة (SRTLE) تضعه الهيئة السعودية للتخصصات الصحية ويُعقد بالحاسوب. هذه الصفحة تجمع شكله ودرجة النجاح وتوزيع أقسامه وشروط التقديم والمحاولات كما وردت في دليل الهيئة.',
            cta: { href: '/signup?track=radiology', label: 'ابدأ مجاناً' },
            sections: [
                {
                    heading: 'شكل الاختبار',
                    blocks: [
                        {
                            ul: [
                                'اختبار محوسب من **جزأين، في كل جزء 100 سؤال**، ومدة كل جزء **120 دقيقة**، وبينهما **استراحة مجدولة 30 دقيقة**.',
                                'قد يتضمّن **حتى 10% أسئلة تجريبية (pilot)**.',
                                'لكل سؤال أربعة خيارات تختار منها الأفضل.',
                                'يحتوي أسئلة استرجاع تقيس المعرفة، وأسئلة سيناريو تقيس التفسير والتحليل واتخاذ القرار والاستدلال وحل المشكلات.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'درجة النجاح والنتيجة',
                    blocks: [
                        { p: 'درجة النجاح **530 على مقياس من 200 إلى 800**، حُدّدت بعد تمرين لتحديد المعيار شارك فيه أخصائيو أشعة سعوديون، واعتمدتها لجنة التقييم المركزية.' },
                        { p: 'النتيجة ليست فورية: تُعلن خلال **2 إلى 6 أسابيع** من انتهاء فترة الاختبار، ويصلك بيان النتيجة وتقرير أداء يقارنك ببقية المتقدّمين.' },
                    ],
                },
                {
                    heading: 'توزيع الاختبار: أربعة أقسام',
                    blocks: [
                        {
                            ul: [
                                '**Protocol Management: 30%** (إدارة البروتوكولات): تجهيز المريض وتنفيذ بروتوكولات التصوير، والتشريح والأمراض والأدوية المستخدمة.',
                                '**Health and Safety: 25%** (الصحة والسلامة): مكافحة العدوى، وسلامة المريض، والوقاية الإشعاعية.',
                                '**Operation of Equipment: 25%** (تشغيل الأجهزة): أجهزة التصوير، واكتساب الصور، وضمان الجودة، وجودة الصورة.',
                                '**Professional Practice: 20%** (الممارسة المهنية): الأخلاقيات، والتواصل، واتخاذ القرار، واستخدام الموارد، والبحث.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'شروط التقديم وخطواته',
                    blocks: [
                        { p: 'يشترط الدليل إحدى هذه الحالات:' },
                        {
                            ul: [
                                '**درجة دبلوم مشارك (associate degree) أو ما يعادلها** من برنامج علوم صحية معتمد، أو',
                                '**بدء التدريب خلال سنة الامتياز**، أو',
                                '**تبقّي سنة واحدة على التخرّج**.',
                            ],
                        },
                        { p: 'ويمكن لطلاب الجامعات والكليات السعودية دخول SRTLE في السنة الأخيرة من الدراسة. تقدّم عبر **الخدمة الإلكترونية (e-application)**، ثم يصدر لك تصريح جدولة تحجز به موعدك عبر Prometric، وقد لا يتاح الحجز لأكثر من ثلاثة أشهر مقدماً.' },
                        { p: 'مواعيد فترات الاختبار في [[/exams/dates|صفحة مواعيد اختبارات الهيئة]]، وإجراءات المركز في [[/exams/test-day|يوم الاختبار]]. وتتيح الهيئة أيضاً **اختباراً تجريبياً لـ SRTLE** يُطلب من موقعها.' },
                    ],
                },
                {
                    heading: 'المحاولات وإعادة الاختبار',
                    blocks: [
                        {
                            ul: [
                                'حتى **أربع مرات في السنة** إلى أن تحقق درجة النجاح.',
                                'بعد النجاح **محاولتان إضافيتان** لتحسين درجتك.',
                                'لا تدخل الاختبار مرتين في فترة الاختبار نفسها.',
                                'التأخر أكثر من 30 دقيقة، أو الغياب، يُحتسب محاولة ما لم يُقبل عذر موثّق.',
                                'تسري قواعد التصنيف والتسجيل في الهيئة على من لم ينجح خلال سنتين من تاريخ التخرج.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'تدرّب على SRTLE في SQB',
                    blocks: [
                        { p: 'مسار الأشعة جديد وما زال ينمو: أسئلة على أقسام الاختبار الأربعة، وتدريب بحسب القسم، ووضع اختبار بتوقيت وتقسيم يطابقان دليل الهيئة.' },
                        { p: '[[/signup?track=radiology|الأشعة (SRTLE): ابدأ مجاناً]]' },
                    ],
                },
            ],
        },
    },
    en: {
        sphle: {
            kicker: 'SPHLE',
            title: 'SPHLE public health exam: format, pass mark, blueprint',
            metaDescription: 'The Saudi public health licensing exam (SPHLE): 200 questions in two parts, passing score 500 of 800, and seven weighted blueprint sections.',
            intro: 'The Saudi Public Health Licensure Examination (SPHLE) is set by the Saudi Commission for Health Specialties to assess whether public health specialists are ready to practise. This page puts its format, pass mark and blueprint in one place, as stated in the Commission’s guide.',
            cta: { href: '/signup?track=public_health', label: 'Start free' },
            sections: [
                {
                    heading: 'Format',
                    blocks: [
                        {
                            ul: [
                                '**200 multiple-choice questions**, which may include **up to 10% pilot questions** in addition.',
                                'Two parts of **100 questions (±10)**, **120 minutes each**, with a **scheduled 30-minute break** between them.',
                                'Every question has four options and you choose the best one.',
                                '**The exam language is English.**',
                                'It mixes recall questions that test knowledge with scenario questions that test interpretation, analysis, decision-making, reasoning and problem-solving.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'Passing score',
                    blocks: [
                        { p: 'The passing score is **500 on a scale of 200 to 800**. It was set in a standard-setting exercise held by the Commission in the first quarter of 2023 and approved by its Central Assessment Committee. It is a scaled score, not a percentage of your answers.' },
                    ],
                },
                {
                    heading: 'Blueprint: seven sections',
                    blocks: [
                        {
                            ul: [
                                '**Fundamentals of Public Health: 20%**',
                                '**Epidemiology: 20%**',
                                '**Environmental and Occupational Health: 15%**',
                                '**Health Policy, Management, and Economics: 15%**',
                                '**Social and Behavioral Sciences, Health Communication, and Health Promotion: 15%**',
                                '**Biostatistics and Data Science: 10%**',
                                '**Foundations of Biological and Life Sciences: 5%**',
                            ],
                        },
                        { p: 'The guide says the weights may differ by up to ±5% in each level. It also lists the competencies under each section and a set of references, which the Commission calls a study aid only, not the source of the questions.' },
                    ],
                },
                {
                    heading: 'Applying and dates',
                    blocks: [
                        { p: 'The SPHLE guide does not state who may apply, how many attempts you get, when results are announced or the fee, so check those on the Commission’s site. The testing windows are on the [[/exams/dates|SCFHS exam dates]] page.' },
                    ],
                },
                {
                    heading: 'Practise for the SPHLE on SQB',
                    blocks: [
                        {
                            ul: [
                                'Questions across the seven sections of the exam.',
                                'Monthly collections from August to December 2026.',
                                'Study lessons for the seven sections.',
                                'An exam mode whose parts and timing follow the Commission’s guide.',
                            ],
                        },
                        { p: 'Collections compiled from candidates’ memory may have answers that need a second look.' },
                        { p: '[[/signup?track=public_health|Public Health (SPHLE): start free]]' },
                    ],
                },
            ],
        },
        srtle: {
            kicker: 'SRTLE',
            title: 'SRTLE radiologic technology exam: format and pass mark',
            metaDescription: 'The Saudi radiologic technologist licensing exam (SRTLE): two parts of 100 questions, passing score 530 of 800, blueprint, eligibility and attempts.',
            intro: 'The Saudi Radiologic Technologist Licensure Examination (SRTLE) is a computer-based exam set by the Saudi Commission for Health Specialties. This page puts its format, pass mark, blueprint, eligibility and attempts in one place, as stated in the Commission’s guide.',
            cta: { href: '/signup?track=radiology', label: 'Start free' },
            sections: [
                {
                    heading: 'Format',
                    blocks: [
                        {
                            ul: [
                                'Computer-based, in **two parts of 100 questions**, **120 minutes each**, with a **scheduled 30-minute break** between them.',
                                'It may include **up to 10% pilot questions**.',
                                'Every question has four options and you choose the best one.',
                                'It mixes recall questions that test knowledge with scenario questions that test interpretation, analysis, decision-making, reasoning and problem-solving.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'Passing score and results',
                    blocks: [
                        { p: 'The passing score is **530 on a scale of 200 to 800**, set in a standard-setting exercise with a panel of Saudi radiologic technologists and approved by the Central Assessment Committee.' },
                        { p: 'Results are not instant: they are announced **2 to 6 weeks** after the end of a test window, with a statement of results and a report comparing your performance with other test takers.' },
                    ],
                },
                {
                    heading: 'Blueprint: four sections',
                    blocks: [
                        {
                            ul: [
                                '**Protocol Management: 30%**: preparing patients and carrying out imaging protocols, with anatomy, pathology and pharmaceuticals.',
                                '**Health and Safety: 25%**: infection control, patient safety and radiation protection.',
                                '**Operation of Equipment: 25%**: imaging equipment, image acquisition, quality assurance and image quality.',
                                '**Professional Practice: 20%**: ethics, communication, decision-making, use of resources and research.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'Eligibility and how to apply',
                    blocks: [
                        { p: 'The guide requires one of these:' },
                        {
                            ul: [
                                'An **associate degree (or equivalent)** from an accredited health science programme, or',
                                '**Training commenced during the internship year**, or',
                                'Being **one year away from graduation**.',
                            ],
                        },
                        { p: 'Saudi university and college students can sit the SRTLE during their final undergraduate year. You apply through the **e-application**, receive a scheduling permit and book your date through Prometric; booking may not be available more than three months ahead.' },
                        { p: 'The testing windows are on the [[/exams/dates|SCFHS exam dates]] page and the centre procedures on [[/exams/test-day|test day]]. The Commission also offers an **SRTLE practice test** through its website.' },
                    ],
                },
                {
                    heading: 'Attempts and retakes',
                    blocks: [
                        {
                            ul: [
                                'Up to **four times a year** until you reach the passing score.',
                                'After passing, **two further attempts** to improve your score.',
                                'You cannot sit twice in the same testing window.',
                                'Arriving more than 30 minutes late, or not attending, counts as an attempt unless a documented reason is accepted.',
                                'SCFHS classification and registration rules apply to those who have not passed within two years of graduation.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'Practise for the SRTLE on SQB',
                    blocks: [
                        { p: 'The radiology track is new and still growing: questions across the four sections of the exam, practice by section, and an exam mode whose parts and timing follow the Commission’s guide.' },
                        { p: '[[/signup?track=radiology|Radiology (SRTLE): start free]]' },
                    ],
                },
            ],
        },
    },
};
