// AUTO-COPIED from my-react-app/src/i18n/copy/examStandalone.js. Do not edit here:
// change the website's file, then run `npm run sync:copy` in mobile/.
/**
 * /exams/sdle and /exams/prometric — two single-page guides that sit beside the
 * SMLE and SNLE sections but are not built like them.
 *
 * Why not a third entry in EXAM_KEYS: an exam key brings four sub-pages
 * (blueprint, passing score, eligibility, attempts). For the dental exam one
 * hub page is enough for now, and /exams/prometric is not an exam at all, so
 * both are "standalone" pages with one URL each.
 *
 * Fact rule: every number and rule on the SDLE page is transcribed from the
 * SCFHS "Saudi Dental Licensure Examination (SDLE) Examination Content
 * Guideline" (file under /sites/default/files/2026-03/, the file the SCFHS
 * testing-dates page links as the dental applicant guide), read in full on
 * 2026-12-08. The Prometric page uses that guide plus the SMLE and SNLE guides
 * as already transcribed in examGuides.js. Not in the SDLE guide, so NOT on
 * the page: fees, exam dates (see /exams/dates), a count of questions per
 * domain, and anything about who is legally required to sit the exam.
 *
 * Same block shapes as the other exam pages: `{ p }`, `{ h3 }`, `{ ul }`, with
 * `**bold**` and `[[/path|label]]` inline. Exam names are never translated.
 */

export const STANDALONE_PAGES = ['sdle', 'sphle', 'srtle', 'prometric'];

import { NEW_TRACK_PAGES } from './examNewTracks.js';

export const SDLE_PDF = 'https://scfhs.org.sa/sites/default/files/2026-03/SDLE%20Applicant%20Guide_2026_2.pdf';
const SMLE_PDF = 'https://scfhs.org.sa/sites/default/files/2026-05/Saudi%20Medical%20Licensure%20Examination%20(SMLE)%20Blueprint_2026_0.pdf';
const SNLE_PDF = 'https://scfhs.org.sa/sites/default/files/2025-09/SNLE%20Applicant%20Guide%20.pdf';

/** Same shape as SOURCES in examGuides.js. */
export const SDLE_SOURCE = {
    url: SDLE_PDF,
    retrievedAr: '8 ديسمبر 2026',
    retrievedEn: '8 December 2026',
    nameAr: 'دليل محتوى اختبار الرخصة السعودية لطب الأسنان (SDLE Examination Content Guideline)',
    nameEn: 'Saudi Dental Licensure Examination (SDLE) Examination Content Guideline',
};

const standaloneCopy = {
    ar: {
        label: { sdle: 'SDLE', sphle: 'SPHLE', srtle: 'SRTLE', prometric: 'Prometric' },
        sdle: {
            kicker: 'SDLE',
            title: 'اختبار SDLE لطب الأسنان: الشكل ودرجة النجاح والتقديم',
            metaDescription: 'اختبار الرخصة السعودية لطب الأسنان SDLE: جزآن من 100 سؤال، درجة النجاح 542 من 800، خمسة مجالات بنسب معلنة، وشروط التقديم والمحاولات.',
            intro: 'اختبار الرخصة السعودية لطب الأسنان (SDLE) تضعه الهيئة السعودية للتخصصات الصحية ويُعقد بالحاسوب في مراكز Prometric. هذه الصفحة تجمع في مكان واحد شكله ودرجة النجاح وتوزيع المجالات وشروط التقديم وعدد المحاولات، كما وردت في دليل الهيئة.',
            sections: [
                {
                    heading: 'الإجابات القصيرة',
                    blocks: [
                        {
                            ul: [
                                '**ما هو؟** اختبار الترخيص لأطباء الأسنان. يعرّف دليل الهيئة اختبارات الترخيص بأنها اختبارات موحّدة يجب أن يجتازها المتقدّم للحصول على رخصة مزاولة المهن الصحية.',
                                '**كم سؤالاً؟** جزآن، في كل جزء **100 سؤال**، ومدة كل جزء **120 دقيقة**، وبينهما **استراحة مجدولة 30 دقيقة**. لكل سؤال أربعة خيارات تختار منها الأفضل.',
                                '**ما درجة النجاح؟** **542** على مقياس التقارير من 200 إلى 800.',
                                '**متى تظهر النتيجة؟** ليست فورية. تُعلن خلال **2 إلى 6 أسابيع** من انتهاء فترة الاختبار.',
                                '**من يستطيع التقديم؟** حامل درجة جامعية أولى معترفاً بها في طب الأسنان (BDS أو ما يعادلها)، ومن بدأ سنة الامتياز، ومن تبقّى له سنة على التخرّج.',
                                '**كم محاولة لديّ؟** حتى **أربع مرات في السنة** إلى أن تحقق درجة النجاح.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'شكل الاختبار',
                    blocks: [
                        {
                            ul: [
                                'اختبار محوسب، يُعقد في مراكز Prometric المعتمدة من الهيئة.',
                                'جزآن من 100 سؤال، **120 دقيقة لكل جزء**، واستراحة مجدولة 30 دقيقة بينهما.',
                                'قد يتضمّن الاختبار **حتى 10% أسئلة تجريبية** (pilot) توضع لقياس أداء السؤال نفسه. لا يذكر الدليل طريقة لتمييزها، فعامل كل سؤال على أنه محسوب.',
                                'يحتوي أسئلة استرجاع تقيس المعرفة، وأسئلة سيناريو تقيس التفسير والتحليل واتخاذ القرار والاستدلال وحل المشكلات.',
                            ],
                        },
                        { p: 'هذا البناء مطابق لما يصفه دليلا SMLE وSNLE، ولذلك تخدم صفحتا [[/exams/format|شكل الاختبارات]] و[[/exams/test-day|يوم الاختبار]] الاختبارات الثلاثة. الاختلاف في المحتوى وفي درجة النجاح، لا في الشكل.' },
                    ],
                },
                {
                    heading: 'درجة النجاح والنتيجة',
                    blocks: [
                        { p: 'حدّدت الهيئة درجة النجاح **542 على مقياس التقارير من 200 إلى 800** بعد تمرين لتحديد المعيار شاركت فيه لجنة من خبراء طب الأسنان السعوديين، واعتمدتها لجنة التقييم المركزية.' },
                        { p: 'تُجرى بعد إغلاق فترة الاختبار تحليلات سيكومترية، ثم تُعلن النتائج خلال 2 إلى 6 أسابيع من انتهاء الفترة. يصلك تقريران: **بيان النتيجة**، و**تقرير أداء** يقارنك ببقية المتقدّمين.' },
                        { p: 'درجة النجاح لكل اختبار تخصه وحده: SDLE هي 542، وهي ليست درجة SMLE ولا SNLE. قارن مع [[/exams/smle/passing-score|درجة النجاح في SMLE]] و[[/exams/snle/passing-score|درجة النجاح في SNLE]] إن اختلط عليك الأمر.' },
                    ],
                },
                {
                    heading: 'توزيع الاختبار: خمسة مجالات',
                    blocks: [
                        { p: 'يبني الدليل الاختبار على خمسة مجالات بنسب معلنة، مجموعها 100%:' },
                        {
                            ul: [
                                '**طب الأسنان الترميمي (Restorative Dentistry): 40%** — يشمل الأطقم الكاملة والجزئية المتحركة، والتعويضات الثابتة، وطب الأسنان العلاجي (Operative)، وتشريح الأسنان والإطباق، وأساسيات الزراعة.',
                                '**اللثة (Periodontics): 18%** — التشخيص والتصنيف، والعوامل المسببة، والفحص، والعلاج غير الجراحي والجراحي، وأساسيات الزراعة وأمراض ما حول الزرعات، والرعاية متعددة التخصصات والإحالة.',
                                '**علاج الجذور (Endodontics): 17%** — الطوارئ، والأدوات، وتخطيط العلاج، والأخطاء الإجرائية، وتشريح القنوات، وأمراض اللب وما حول الذروة، وإصابات الأسنان الدائمة، وكسر الجذر العمودي.',
                                '**طب الفم والجراحة (Oral medicine and surgery): 15%** — الخلع والتخدير الموضعي والأسنان المنطمرة، وآلام الوجه، والخزعات، والآفات المخاطية والأورام والأكياس، وعلاقة الأمراض الجهازية بالفم.',
                                '**تقويم الأسنان وأسنان الأطفال (Orthodontics/Pediatric Dentistry): 10%** — إرشاد سلوك الطفل، وتسوّس الأطفال والوقاية، وعلاج اللب، وإصابات الأسنان، وتشخيص سوء الإطباق وتخطيط علاجه.',
                            ],
                        },
                        { p: 'ويعدّد الدليل في جدول مراجعه بنوداً «مشتركة بين كل الأقسام»: التخدير الموضعي، والمهنية وأخلاقيات المهنة، ومكافحة العدوى وسلامة المريض. لا ينسبها إلى نسبة مئوية خاصة بها.' },
                        { p: 'نسبة الترميمي وحدها 40%، فهو أكبر من طب الفم والجراحة وتقويم أسنان الأطفال معاً. وزّع وقت مذاكرتك على هذا الأساس، ولا تعامل المجالات الخمسة كأنها متساوية.' },
                        { p: 'تفاصيل البنود الفرعية والكفاءات المطلوبة في كل مجال في دليل الهيئة نفسه، وفيه أيضاً قائمة مراجع لكل قسم، قالت الهيئة إنها للاستئناس فقط ولا تعني أن الأسئلة مأخوذة منها.' },
                    ],
                },
                {
                    heading: 'شروط التقديم',
                    blocks: [
                        { p: 'للتقديم على SDLE يجب أن تكون في إحدى هذه الحالات:' },
                        {
                            ul: [
                                'تحمل **درجة جامعية أولى معترفاً بها (BDS أو ما يعادلها)** من برنامج علوم صحية معتمد، أو',
                                '**بدأت سنة الامتياز (internship)**، أو',
                                '**تبقّى لك سنة واحدة على التخرّج**.',
                            ],
                        },
                        { p: 'وطلاب الجامعات والكليات السعودية يمكنهم دخول SDLE **في السنة الجامعية الأخيرة** من الدراسة الجامعية.' },
                        { p: 'لا يذكر الدليل رسوماً للاختبار. للرسوم راجع موقع الهيئة.' },
                    ],
                },
                {
                    heading: 'خطوات التقديم والحجز',
                    blocks: [
                        {
                            ul: [
                                'تقدّم عبر **الخدمة الإلكترونية (e-application)** لدى الهيئة. عند التقديم تُقرّ بأنك قرأت الدليل وفهمته.',
                                'بعد معالجة طلبك يُصدر لك **تصريح جدولة (scheduling permit)** ومعه فترة الأهلية، ويصلك بريد إلكتروني بتعليمات الوصول إليه.',
                                'ادخل موقع الحجز المحدد (Prometric) واختر موعدك. **الحجز غير متاح لأكثر من ثلاثة أشهر مقدماً**، وراجع الهيئة لمعرفة نوافذ الاختبار المتاحة.',
                                'يمكنك الاختبار في أي مركز Prometric معتمد من الهيئة داخل المملكة أو خارجها حسب المواقع الظاهرة عند الحجز.',
                            ],
                        },
                        { p: 'مواعيد فترات الاختبار منشورة في [[/exams/dates|صفحة مواعيد اختبارات الهيئة]]، وهي جدول واحد لاختبارات الرخصة المهنية لا يخصّص صفوفاً لـ SDLE وحده. وللتعرّف على المركز وإجراءاته راجع [[/exams/prometric|برومترك والاختبارات الثلاثة]] و[[/exams/test-day|يوم الاختبار]].' },
                        { p: 'توفّر الهيئة أيضاً **اختباراً تجريبياً لـ SDLE** يشبه التوزيع الفعلي ومسحوباً من بنك أسئلة الاختبار، يُطلب عبر موقع الهيئة.' },
                    ],
                },
                {
                    heading: 'المحاولات وإعادة الاختبار',
                    blocks: [
                        {
                            ul: [
                                'يحق للمتقدم الأهل الاختبار **حتى أربع مرات في السنة**، بدءاً من المحاولة الأولى وحتى تحقيق درجة النجاح.',
                                'بعد النجاح تحصل على **محاولتين إضافيتين** لتحسين درجتك، بهدف فرصة أفضل في اختيار الإقامة.',
                                'لا يجوز أن تدخل الاختبار مرتين في فترة الاختبار نفسها: تُعلن نتيجة الأول، ويُحتسب الثاني محاولة وتُلغى نتيجته.',
                                'جدولة المحاولات خلال السنة مسؤوليتك وحدك، والهيئة غير مسؤولة إن أخّرتها إلى آخر السنة فلم تجد مقعداً.',
                                'التأخر أكثر من 30 دقيقة عن الموعد في تذكرة الدخول، أو الغياب، يُحتسب محاولة ما لم يُقبل عذر موثّق.',
                                'تسري قواعد التصنيف والتسجيل في الهيئة على من لم ينجح في SDLE خلال سنتين من تاريخ التخرج.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'تدرّب على SDLE في SQB',
                    blocks: [
                        { p: 'تجميعات أسئلة SDLE المنشورة على SQB، كل مجموعة في صفحة:' },
                        {
                            ul: [
                                '[[/past-papers/sdle-core|المجموعة الأساسية — طب الأسنان]]',
                                '[[/past-papers/sdle-recall-2026|تجميعة 2026 — طب الأسنان]]',
                                '[[/past-papers/sdle-recall-2025|تجميعات 2025 — طب الأسنان]]',
                                '[[/past-papers/sdle-recall-2024|تجميعة 2024 — طب الأسنان]]',
                            ],
                        },
                        { p: 'التجميعات المنقولة من ذاكرة المتقدمين قد تحتاج بعض إجاباتها إلى مراجعة، وهي ليست أسئلة اختبار رسمية. كل المجموعات في [[/past-papers|صفحة التجميعات]]، وأسئلة التخصصات المفتوحة للجميع في [[/questions|الأسئلة المجانية]].' },
                        { p: '[[/signup?track=dental|طب أسنان (SDLE): ابدأ بـ 10 أسئلة مجانية]]' },
                    ],
                },
            ],
        },

        prometric: {
            kicker: 'Prometric',
            title: 'اختبار برومترك للأطباء والممرضين: SMLE وSNLE وSDLE',
            metaDescription: 'ما المقصود بـ«برومترك» في اختبارات الهيئة السعودية: مراكز الاختبار التي تجلس فيها لـ SMLE وSNLE وSDLE، وخطوات الحجز ويوم الاختبار.',
            intro: 'يبحث كثيرون عن «اختبار برومترك» وهم يقصدون اختبار الرخصة المهنية من الهيئة السعودية للتخصصات الصحية. في وثائق الهيئة، Prometric هي مراكز الاختبار التي تحجز فيها موعدك وتجلس فيها للاختبار المحوسب. أما الاختبار نفسه فاسمه يتبع تخصصك: SMLE للأطباء، وSNLE للتمريض، وSDLE لطب الأسنان.',
            sections: [
                {
                    heading: 'أيّ اختبار تجلس له في برومترك؟',
                    blocks: [
                        {
                            ul: [
                                '**طب بشري:** [[/exams/smle|اختبار SMLE]].',
                                '**تمريض:** [[/exams/snle|اختبار SNLE]].',
                                '**طب أسنان:** [[/exams/sdle|اختبار SDLE]].',
                            ],
                        },
                        { p: 'الثلاثة محوسبة وتُعقد في مراكز Prometric المعتمدة من الهيئة، داخل المملكة وخارجها حسب المواقع الظاهرة عند الحجز، بالإجراءات نفسها. تتغيّر الأسئلة ودرجة النجاح بين الاختبارات، لا مكان الاختبار ولا قواعد الدخول.' },
                        { p: 'للمقارنة بين طبيعة الأسئلة وأسلوب المذاكرة، اقرأ [[/guides/smle-vs-prometric-differences|دليل الفرق بين SMLE وPrometric]]. لا نكرّره هنا، فهذه الصفحة عن الإجراءات لا عن أسلوب المذاكرة.' },
                    ],
                },
                {
                    heading: 'من التقديم إلى الجلوس في المركز',
                    blocks: [
                        {
                            ul: [
                                'تقدّم عبر **الخدمة الإلكترونية (e-application)** لدى الهيئة بعد التأكد من شروط التقديم لاختبارك: [[/exams/snle/eligibility|SNLE]] أو [[/exams/sdle|SDLE]] (وشروط SMLE في [[/exams/smle/eligibility|صفحته]]).',
                                'بعد معالجة طلبك يُصدر لك **تصريح جدولة (scheduling permit)** مع فترة الأهلية، ويصلك بريد إلكتروني بتعليمات الوصول إليه.',
                                'بعد التصريح تدخل موقع الحجز (Prometric) وتختار مركزاً وموعداً. **الحجز غير متاح لأكثر من ثلاثة أشهر مقدماً**، فراجع [[/exams/dates|مواعيد فترات الاختبار]].',
                                'يوم الاختبار تحضر التصريح والهوية، وتجلس للاختبار على جزأين.',
                            ],
                        },
                        { p: 'نوافذ الاختبار محدودة، وجدولة المحاولات خلال السنة مسؤولية المتقدّم نفسه بحسب الدليل. من يؤخّر الحجز قد لا يجد مقعداً.' },
                    ],
                },
                {
                    heading: 'يوم الاختبار في المركز',
                    blocks: [
                        {
                            ul: [
                                'مراكز الهيئة **تفتح الساعة 7:30 صباحاً**.',
                                '**إن تأخّرت أكثر من 30 دقيقة** عن الموعد في تذكرة الدخول، أو غبت، فلن يُسمح لك بالدخول وتُحتسب عليك محاولة، إلا بعذر موثّق تقبله اللجنة.',
                                'أحضر **تصريح الجدولة** ورقياً أو على هاتفك، و**هوية سارية**: جواز السفر، أو الهوية الوطنية/الإقامة (داخل المملكة فقط).',
                                '**اسمك في الهوية يجب أن يطابق اسمك في التصريح مطابقة تامة.** من يصل بلا التصريح أو الهوية لا يدخل، ويدفع رسوماً لإعادة الجدولة.',
                                'فحص أمني قبل الدخول ويُعاد بعد كل استراحة. تُعطى لوح كتابة وأقلاماً للملاحظات، ولا يجوز الكتابة على غيرها.',
                                'اختبارك جزآن، **120 دقيقة لكل جزء**، وبينهما استراحة مجدولة 30 دقيقة. إن زدت عليها خُصم الزائد من وقت اختبارك. احضر قبل الجزء التالي بـ 10 إلى 15 دقيقة، لأن تسجيل الدخول قد يستغرق نحو 10 دقائق.',
                                'بعد أن تبدأ الاختبار **لا يمكنك إلغاؤه ولا إعادة جدولته**. إن حدثت مشكلة في الجهاز فأبلغ موظفي المركز فوراً، وبرنامج الاختبار يعيد التشغيل من نقطة الانقطاع.',
                            ],
                        },
                        { p: 'التفصيل الكامل في [[/exams/test-day|صفحة يوم الاختبار]]، وأرقام الأسئلة والوقت في [[/exams/format|صفحة شكل الاختبارات]].' },
                    ],
                },
                {
                    heading: 'جهّز نفسك للاختبار',
                    blocks: [
                        {
                            ul: [
                                '[[/exams/smle|SMLE للأطباء]] · [[/exams/snle|SNLE للتمريض]] · [[/exams/sdle|SDLE لطب الأسنان]]',
                                '[[/questions|أسئلة تدريبية مجانية]] بشرح مكتوب لكل إجابة، و[[/past-papers|تجميعات الأسئلة]] لكل تخصص.',
                                '[[/exams/dates|مواعيد اختبارات الهيئة]] قبل أن تحجز.',
                            ],
                        },
                    ],
                },
            ],
        },

        /** The last section of the Prometric page: three documents, not one. */
        prometricSource: () => ({
            heading: 'مصدر هذه المعلومات',
            blocks: [
                { p: 'إجراءات التقديم والحجز ويوم الاختبار منقولة من أدلة الهيئة السعودية للتخصصات الصحية: [[' + SDLE_PDF + '|دليل SDLE]] (قُرئ في 8 ديسمبر 2026)، و[[' + SMLE_PDF + '|دليل SMLE]] و[[' + SNLE_PDF + '|دليل SNLE]] (قُرئا في 31 أغسطس 2026).' },
                { p: 'الهيئة تحدّث هذه الأدلة من حين لآخر. **قبل التقديم، افتح الدليل الحالي على موقع الهيئة وتأكّد بنفسك.** هذه الصفحة ليست بديلاً عن الوثيقة الرسمية.' },
            ],
        }),
    },

    en: {
        label: { sdle: 'SDLE', sphle: 'SPHLE', srtle: 'SRTLE', prometric: 'Prometric' },
        sdle: {
            kicker: 'SDLE',
            title: 'SDLE dental licensing exam: format, pass mark, how to apply',
            metaDescription: 'The Saudi dental licensing exam (SDLE): two parts of 100 questions, passing score 542 of 800, five blueprint domains, eligibility and attempts.',
            intro: 'The Saudi Dental Licensure Examination (SDLE) is set by the Saudi Commission for Health Specialties and sat on a computer at Prometric centres. This page puts its format, pass mark, blueprint, eligibility and attempts in one place, as stated in the Commission’s guide.',
            sections: [
                {
                    heading: 'The short answers',
                    blocks: [
                        {
                            ul: [
                                '**What is it?** The licensing exam for dentists. The Commission’s guide defines licensure exams as standardised tests a candidate must pass to obtain a licence to practise a health profession.',
                                '**How many questions?** Two parts of **100 questions** each, **120 minutes per part**, with a **scheduled 30-minute break** between them. Every question has four options and you choose the best one.',
                                '**What is the passing score?** **542** on the reporting scale of 200 to 800.',
                                '**When do results come out?** Not instantly. They are announced **2 to 6 weeks** after the end of the test window.',
                                '**Who can apply?** Someone holding a recognised primary dental degree (BDS or equivalent), someone who has started the internship year, or a student one year from graduating.',
                                '**How many attempts?** Up to **four a year**, until you reach the passing score.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'Format',
                    blocks: [
                        {
                            ul: [
                                'Computer-based, sat at SCFHS-approved Prometric centres.',
                                'Two parts of 100 questions, **120 minutes each**, with a scheduled 30-minute break between them.',
                                'It may include **up to 10% pilot questions**, placed to measure the question rather than you. The guide gives no way to tell them apart, so treat every question as scored.',
                                'It mixes recall questions that test knowledge with scenario questions that test interpretation, analysis, decision-making, reasoning and problem-solving.',
                            ],
                        },
                        { p: 'This structure matches what the SMLE and SNLE guides describe, which is why the [[/exams/format|exam format]] and [[/exams/test-day|test day]] pages serve all three exams. What differs is the content and the pass mark, not the format.' },
                    ],
                },
                {
                    heading: 'Passing score and results',
                    blocks: [
                        { p: 'The Commission set the passing score at **542 on the reporting scale of 200 to 800** after a standard-setting exercise with a panel of Saudi dental experts, and the Central Assessment Committee approved it.' },
                        { p: 'Psychometric analysis runs after the window closes, and results are announced within 2 to 6 weeks of its end. You receive two reports: a **statement of results** and a **feedback report** comparing you with other test takers.' },
                        { p: 'Each exam has its own pass mark. The SDLE’s is 542, which is neither the SMLE’s nor the SNLE’s. Compare [[/exams/smle/passing-score|SMLE passing score]] and [[/exams/snle/passing-score|SNLE passing score]] if you are unsure.' },
                    ],
                },
                {
                    heading: 'Blueprint: five domains',
                    blocks: [
                        { p: 'The guide builds the exam on five domains with stated weights that add up to 100%:' },
                        {
                            ul: [
                                '**Restorative Dentistry: 40%.** Complete and removable partial prosthodontics, fixed prosthodontics, operative dentistry, dental anatomy and occlusion, basic implantology.',
                                '**Periodontics: 18%.** Diagnosis and classification, aetiology and risk factors, examination, non-surgical and surgical therapy, basic implant dentistry and peri-implant diseases, multidisciplinary care and referral.',
                                '**Endodontics: 17%.** Emergencies, instruments, treatment planning, mishaps, root canal anatomy, pulpal and periapical pathosis, trauma to permanent teeth, vertical root fracture.',
                                '**Oral medicine and surgery: 15%.** Extractions, local anaesthesia and impacted teeth, facial pain, biopsy, mucosal lesions, tumours and cysts, and how systemic disease shows in the mouth.',
                                '**Orthodontics/Pediatric Dentistry: 10%.** Behaviour guidance, caries and prevention in children, pulp therapy, dental trauma, diagnosis and treatment planning for malocclusion.',
                            ],
                        },
                        { p: 'The guide’s reference table also lists items “common to all sections”: local anaesthesia, professionalism and bioethics, and infection control and patient safety. It does not give them a weight of their own.' },
                        { p: 'Restorative alone is 40%, more than oral medicine and surgery plus orthodontics and pediatric dentistry together. Split your study time on that basis rather than treating the five domains as equal.' },
                        { p: 'The sub-topics and competencies for each domain are in the Commission’s guide itself, along with a reading list for each section, which the Commission says is a study aid only and does not mean the questions come from those books.' },
                    ],
                },
                {
                    heading: 'Eligibility',
                    blocks: [
                        { p: 'To apply for the SDLE you must be in one of these positions:' },
                        {
                            ul: [
                                'You hold a **recognised primary degree (BDS or equivalent)** from an accredited health science programme, or',
                                'you have **started the internship year**, or',
                                'you are **one year away from graduating**.',
                            ],
                        },
                        { p: 'Students at Saudi universities and colleges can sit the SDLE **in the final year** of their undergraduate studies.' },
                        { p: 'The guide states no exam fee. Check the Commission’s website for fees.' },
                    ],
                },
                {
                    heading: 'Applying and booking',
                    blocks: [
                        {
                            ul: [
                                'Apply through the Commission’s **e-application**. You acknowledge at that point that you have read and understood the guide.',
                                'Once your application is processed you get a **scheduling permit** with your eligibility period, and an email with instructions to access it.',
                                'Then visit the booking site (Prometric) and pick a date. **Scheduling is not available more than three months in advance**; check with the Commission for available testing windows.',
                                'You can test at any SCFHS-approved Prometric centre, in the Kingdom or abroad, as locations appear when you schedule.',
                            ],
                        },
                        { p: 'The testing windows are on the [[/exams/dates|SCFHS exam dates]] page. It is one schedule for the professional licensure exams and has no rows for the SDLE alone. For the centres and their procedures, read [[/exams/prometric|Prometric and the three exams]] and [[/exams/test-day|test day]].' },
                        { p: 'The Commission also offers an **SDLE practice test** that resembles the actual blueprint and is drawn from the SDLE item bank, requested through its website.' },
                    ],
                },
                {
                    heading: 'Attempts and retakes',
                    blocks: [
                        {
                            ul: [
                                'An eligible candidate may take the SDLE **up to four times a year**, from the first attempt until a passing score.',
                                'After passing you are eligible for **two further attempts** to improve your mark, for a better chance in residency selection.',
                                'You may not sit twice in the same testing window: the first result is announced and the second counts as an attempt with an invalid result.',
                                'Scheduling your attempts within the year is solely your responsibility, and the Commission is not responsible if you leave it to the end of the year and find no seat.',
                                'Arriving more than 30 minutes late to the time on your admission ticket, or not appearing, counts as an attempt unless an accepted, documented reason is presented.',
                                'SCFHS classification and registration rules apply to candidates who fail the SDLE for two years after the graduation date.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'Practise for the SDLE on SQB',
                    blocks: [
                        { p: 'The SDLE question collections published on SQB, one page each:' },
                        {
                            ul: [
                                '[[/past-papers/sdle-core|Core collection (SDLE)]]',
                                '[[/past-papers/sdle-recall-2026|Recall 2026 (SDLE)]]',
                                '[[/past-papers/sdle-recall-2025|Recall 2025 (SDLE)]]',
                                '[[/past-papers/sdle-recall-2024|Recall 2024 (SDLE)]]',
                            ],
                        },
                        { p: 'Collections compiled from candidates’ memory may have answers that need a second look, and they are not official exam questions. All collections are on the [[/past-papers|collections page]], and the open practice questions are under [[/questions|free practice questions]].' },
                        { p: '[[/signup?track=dental|Dental (SDLE): start with 10 free questions]]' },
                    ],
                },
            ],
        },

        prometric: {
            kicker: 'Prometric',
            title: 'Prometric for SCFHS exams: SMLE, SNLE and SDLE explained',
            metaDescription: 'What “Prometric” means for the Saudi SCFHS licensing exams: the centres where you sit the SMLE, SNLE and SDLE, how booking works, and test day.',
            intro: 'Many candidates search for “the Prometric exam” when they mean the professional licensure exam of the Saudi Commission for Health Specialties. In the Commission’s documents, Prometric is the network of test centres where you book your slot and sit the computer-based exam. The exam itself is named for your profession: the SMLE for physicians, the SNLE for nurses and the SDLE for dentists.',
            sections: [
                {
                    heading: 'Which exam do you sit at Prometric?',
                    blocks: [
                        {
                            ul: [
                                '**Medicine:** the [[/exams/smle|SMLE]].',
                                '**Nursing:** the [[/exams/snle|SNLE]].',
                                '**Dentistry:** the [[/exams/sdle|SDLE]].',
                            ],
                        },
                        { p: 'All three are computer-based and sat at SCFHS-approved Prometric centres, in the Kingdom or abroad as locations appear when you book, under the same procedures. The questions and the pass mark change between exams; the venue and entry rules do not.' },
                        { p: 'For how the question style and study approach compare, read the [[/guides/smle-vs-prometric-differences|SMLE vs Prometric guide]]. We do not repeat it here: this page is about procedure, not study technique.' },
                    ],
                },
                {
                    heading: 'From application to the test centre',
                    blocks: [
                        {
                            ul: [
                                'Apply through the Commission’s **e-application**, after checking the eligibility rules for your exam: [[/exams/snle/eligibility|SNLE]], [[/exams/sdle|SDLE]] or [[/exams/smle/eligibility|SMLE]].',
                                'Once your application is processed you get a **scheduling permit** with your eligibility period, and an email with instructions to access it.',
                                'With the permit you visit the booking site (Prometric) and choose a centre and date. **Scheduling is not available more than three months in advance**, so check the [[/exams/dates|testing windows]].',
                                'On test day you bring the permit and your ID and sit the exam in two parts.',
                            ],
                        },
                        { p: 'Testing windows are limited, and the guides make scheduling your attempts within the year the candidate’s own responsibility. Leave booking late and you may find no seat.' },
                    ],
                },
                {
                    heading: 'Test day at the centre',
                    blocks: [
                        {
                            ul: [
                                'SCFHS test centres **open at 7:30 a.m.**',
                                '**If you are more than 30 minutes late** for the time on your admission ticket, or absent, you will not be admitted and it counts as an attempt, unless an accepted, documented reason is presented.',
                                'Bring your **scheduling permit**, on paper or on your phone, and **unexpired ID**: a passport, or a national/residence ID (in the Kingdom only).',
                                '**The name on your ID must match the name on your permit exactly.** Without the permit or acceptable ID you are not admitted and must pay a fee to reschedule.',
                                'There is a security check before you enter, repeated after every break. You are given a laminated writing surface and markers for notes; do not write on anything else.',
                                'The exam has two parts of **120 minutes each** with a scheduled 30-minute break. Overrun the break and the excess comes off your testing time. Arrive 10 to 15 minutes before the next part, because sign-in can take about 10 minutes.',
                                'Once you start the exam you **cannot cancel or reschedule it**. If a computer problem occurs, tell centre staff immediately; the software restarts at the point of interruption.',
                            ],
                        },
                        { p: 'The full detail is on the [[/exams/test-day|test day page]], and the question counts and timing on the [[/exams/format|exam format page]].' },
                    ],
                },
                {
                    heading: 'Get ready for your exam',
                    blocks: [
                        {
                            ul: [
                                '[[/exams/smle|SMLE for physicians]] · [[/exams/snle|SNLE for nurses]] · [[/exams/sdle|SDLE for dentists]]',
                                '[[/questions|Free practice questions]] with a written explanation for every answer, and [[/past-papers|question collections]] for each track.',
                                'The [[/exams/dates|SCFHS exam dates]], before you book.',
                            ],
                        },
                    ],
                },
            ],
        },

        prometricSource: () => ({
            heading: 'Where this comes from',
            blocks: [
                { p: 'The application, booking and test-day procedures are transcribed from the Saudi Commission for Health Specialties guides: the [[' + SDLE_PDF + '|SDLE guide]] (read on 8 December 2026), and the [[' + SMLE_PDF + '|SMLE guide]] and [[' + SNLE_PDF + '|SNLE guide]] (read on 31 August 2026).' },
                { p: 'SCFHS revises these guides from time to time. **Before you apply, open the current guide on the Commission’s site and check for yourself.** This page is not a substitute for the official document.' },
            ],
        }),
    },
};

Object.assign(standaloneCopy.ar, NEW_TRACK_PAGES.ar);
Object.assign(standaloneCopy.en, NEW_TRACK_PAGES.en);

export default standaloneCopy;
