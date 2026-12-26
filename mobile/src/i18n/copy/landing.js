// AUTO-COPIED from my-react-app/src/i18n/copy/landing.js. Do not edit here:
// change the website's file, then run `npm run sync:copy` in mobile/.
/**
 * Landing page copy.
 *
 * This is marketing prose, so the English is written as English — not as a
 * word-for-word rendering of the Arabic. Both versions make the same promises,
 * quote the same price and carry the same structure, but each reads the way a
 * native speaker would write it.
 *
 * Never translated: SQB, SMLE, SNLE, Prometric, Moyasar/mada/Visa/Mastercard,
 * "Midgard & GameBoy 2026" (the bank's name) and the specialty names that come
 * from tracks.js.
 *
 * The Android app copies this file (mobile/src/i18n/copy/landing.js) and its
 * welcome screen reads keys the website no longer draws: the `pill`s,
 * `hero.newSet`, `hero.trust`, `value.points`, `flow`. Keep them. The website's
 * own additions (the video lessons, which the app does not have yet) are the
 * separate keys `hero.note`, `demo`, `topics`, `inside`, `start` and the ones
 * marked "website only".
 */
const landingCopy = {
    ar: {
        topbar: { exams: 'الاختبارات', account: 'حسابي', login: 'تسجيل الدخول', signup: 'ابدأ مجاناً' },

        heroReturning: {
            pill: 'مرحباً بعودتك',
            title: 'أهلاً بك من جديد',
            // The username is rendered separately inside a <bdi>, so this is
            // only the run of text that precedes it.
            titlePrefix: 'أهلاً بك من جديد، ',
            body: 'حسابك محفوظ على هذا الجهاز — تابع تدريبك من حيث توقفت، أو راجع تحليلاتك وواصل التحضير لاختبارك.',
            primary: 'متابعة إلى حسابي',
            secondary: 'تسجيل الخروج',
        },
        // Website only.
        lesson: { title: 'جرّب درساً الآن', body: 'كل درس يريك الكلمات التي تدلّك على الجواب، والأخطاء الشائعة، ثم سؤالاً تجيبه بنفسك.' },
        hero: {
            // New-collection notice above the pill, shown while the December SMLE set is the freshest addition.
            newTag: 'جديد',
            newSet: 'تجميعة ديسمبر 2026 الجديدة (1 إلى 23 ديسمبر) لاختبار SMLE، وتجميعات نوفمبر لاختباري SNLE وSDLE',
            pill: 'مسار مستقل لكل تخصص · ابدأ بـ 10 أسئلة مجانية',
            title: 'تدرّب بذكاء، واجتَز اختبار الترخيص بثقة',
            body: 'بنك أسئلة محدّث على نمط البرومترك، مع تفسيرات مكتوبة وتحليل فوري يكشف نقاط ضعفك ويرتّب أولويات مراجعتك.',
            // Website only.
            nameTitle: ['من علامة استفهام', 'إلى إجابة'],
            videoBody: 'دروس فيديو قصيرة وبنك أسئلة لاختبارات الترخيص السعودية: SMLE وSNLE وSDLE وSPHLE وSRTLE.',
            note: '10 أسئلة وأول درس من كل تخصص مجاناً. بدون بطاقة دفع.',
            primary: 'ابدأ بـ 10 أسئلة مجانية',
            // سطر صغير تحت الأزرار لمن لم يقرّر بعد: 78 من 120 اختاروا مساراً
            // هذا الشهر ثم تركوا نموذج التسجيل — أرادوا رؤية الأسئلة أولاً.
            // شريط أرقام حيّة من قاعدة البيانات (/api/public/stats). الاعتراض
            // على ملفات PDF المجانية المتداولة أنها قديمة وغير موثّقة — والردّ
            // الوحيد المقنع هو رقم يُحسب الآن ولا يمكن أن يتقادم.
            liveQuestions: (n) => `${n} سؤالاً في البنك`,
            liveDecks: (n) => `${n} ملزمة ملخّصات`,
            liveUpdated: (date) => `آخر إضافة ${date}`,
            secondary: 'تسجيل الدخول',
            trust: [
                'تفسيرات مكتوبة للإجابات',
                '10 أسئلة مجانية بلا حد زمني',
                'أول درس من كل تخصص مجاني للأبد',
                'من 79 ريالاً شهرياً',
                'بدون تجديد تلقائي',
            ],
            // Rendered only when config/examDates.js has a real, verified future
            // date — otherwise ExamCountdown renders nothing.
            tryLesson: 'جرّب درساً',
            freeTopic: 'أول درس من كل تخصص مجاني',
            examCountdown: (days) => `فترة الاختبار القادمة تبدأ بعد ${days === 1 ? 'يوم واحد' : days === 2 ? 'يومين' : `${days} ${days <= 10 ? 'أيام' : 'يوماً'}`}`,
        },

        // The sample lesson in the hero (LessonDemo.jsx). What is inside the
        // lesson stays English in both languages, like the real videos.
        demo: {
            label: 'درس فيديو',
            scenes: { clues: 'كيف يسأل الاختبار', traps: 'أين تضيع الدرجة', question: 'جرّب سؤالاً' },
            ask: 'الدرس يتوقف هنا وينتظر إجابتك.',
            right: 'إجابة صحيحة. الكلمات المظللة هي التي دلّت عليها.',
            wrong: 'الإجابة هي C. الكلمات المظللة هي التي تدل عليها.',
            look: 'نموذج مصغّر من دروسنا. الشرح الصوتي بالإنجليزية.',
            cta: 'ابدأ مجاناً',
            again: 'أعد المحاولة',
        },

        // The explanations section. This is the platform's strongest single
        // claim, so the wording stays concrete: what a student actually reads
        // after answering, and what the two quiz modes do. No question counts —
        // the number is deliberately kept out of all landing copy.
        explain: {
            sectionLabel: 'تفسير كل إجابة',
            pill: 'أقوى ما في المنصة',
            title: 'افهم لماذا هذه هي الإجابة',
            body: 'السؤال المشروح لا يكتفي بأن «الجواب ب». تقرأ الفكرة الأساسية خلف السؤال، والعرض السريري الذي يميّزه، وكيف يُشخَّص، وكيف يُعالج — فتخرج بمعلومة تنفعك في أسئلة أخرى.',
            points: [
                {
                    icon: 'lightbulb',
                    title: 'الترتيب نفسه في كل تفسير',
                    desc: 'الفكرة، ثم العرض السريري، ثم التشخيص، ثم العلاج. تعرف دائماً أين تنظر.',
                },
                {
                    icon: 'target',
                    title: 'ولماذا بقية الخيارات خاطئة',
                    desc: 'التفسير يبيّن ما الذي يميّز التشخيص الصحيح عن أقرب البدائل له — وهذا بالضبط ما يُختبر فيه سؤال الاختبار الحقيقي.',
                },
                {
                    icon: 'refresh',
                    title: 'وضع مذاكرة ووضع اختبار',
                    desc: 'يظهر التفسير فوراً في وضع المذاكرة، وينتظر حتى الانتهاء في وضع الاختبار — أنت من يختار.',
                },
            ],
            sampleTitle: 'شرح الإجابة',
            cta: 'اقرأ تفسيراتك الأولى مجاناً',
            ctaNote: '10 أسئلة مجانية، بدون بطاقة دفع',
        },

        tracks: {
            pill: 'اختر مسارك عند التسجيل',
            title: 'اختر اختبارك',
            body: 'محتوى مخصّص لكل تخصص: لن يظهر لك إلا ما يخصّ اختبارك أنت.',
            ready: 'متاح الآن',
            soon: 'المحتوى قيد الإعداد',
            soonNote: 'يمكنك إنشاء حسابك على هذا المسار الآن، وسنبلغك بالبريد فور رفع المحتوى.',
            medicalDesc: 'بنك أسئلة وملخصات كاملة للباطنة والجراحة والأطفال والنساء والولادة.',
            nursingDesc: 'مسار مستقل بأسئلته وملخصاته وتحليلات أدائه الخاصة — منفصل تماماً عن مسار الطب.',
            dentalDesc: 'مسار طب الأسنان لاختبار SDLE: أسئلة موزعة على 13 تخصصاً، ومنها بنك مشروح بالمراجع ومجموعات أسئلة تدريبية إضافية.',
            cardCta: (title) => `ابدأ مسار ${title}`,
            // Website only.
            start: 'ابدأ مجاناً',
            videos: (n) => `${n} فيديو`,
            noVideos: 'أسئلة فقط',
            aboutExam: 'عن الاختبار',
            ctaNote: '10 أسئلة مجانية · بدون بطاقة دفع',
        },

        // The numbers under the hero (website only).
        stats: { videos: 'درس فيديو' },
        score: {
            bank: { label: 'سؤال في البنك', sub: 'تجميعات كل شهر وبنك لكل اختبار' },
            videos: { label: 'درس فيديو', sub: 'مع أسئلة بعد كل درس' },
            answered: { label: 'سؤالاً حلّه الطلاب', sub: 'في آخر 30 يوماً على SQB' },
            decks: { label: 'ملزمة ملخّصة', sub: 'على ما يتكرر في الاختبار' },
            free: { label: 'أسئلة مجانية الآن', sub: 'بدون بطاقة دفع، ابدأ من هنا' },
        },

        // Lesson, question, result (website only). The figures in the third
        // picture are an example and are labelled as one.
        how: {
            title: 'من الدرس إلى الدرجة في ثلاث خطوات',
            example: 'مثال توضيحي',
            steps: [
                { title: 'شاهد الدرس', desc: 'دروس قصيرة تريك كيف يسأل الاختبار، وأين تضيع الدرجة.' },
                { title: 'حلّ أسئلته', desc: 'مع كل فيديو أسئلته، ثم أسئلة البنك بوضع المذاكرة أو الاختبار.' },
                { title: 'اعرف ضعفك', desc: 'تحليل بعد كل جلسة يريك ما تراجعه أولاً، وتعيد ما أخطأت فيه.' },
            ],
        },

        // The first lesson of every topic is free (website only).
        topics: {
            features: [
                { icon: 'check-circle', title: 'أسئلة بعد كل درس', desc: 'تجيب وأنت لسه فاكر، وتعرف أين أخطأت.' },
                { icon: 'message-circle', title: 'ترجمة ونص مكتوب', desc: 'اقرأ مع الصوت، أو ارجع للجملة التي تريدها.' },
                { icon: 'zap', title: 'السرعة التي تناسبك', desc: 'سرّع المراجعة أو أبطئ الجزء الصعب.' },
                { icon: 'clock', title: 'تكمل من حيث وقفت', desc: 'على الجهاز نفسه.' },
            ],
            title: 'أول درس من كل تخصص مجاني',
            body: 'أنشئ حسابك وشاهد أول درس فيديو من كل تخصص في اختبارك، بلا اشتراك. ومع كل فيديو أسئلته.',
            pick: 'اختر الاختبار',
            sum: (videos, topics) => `${videos} فيديو في ${topics} ${topics <= 10 ? 'تخصصات' : 'تخصصاً'}`,
            free: 'أول درس مجاني',
            questions: 'أسئلة تدريبية',
            noVideos: 'هذا الاختبار بلا دروس فيديو حتى الآن. أسئلته متاحة.',
            cta: (exam) => `شاهد دروس ${exam} المجانية`,
            ctaQuestions: (exam) => `ابدأ أسئلة ${exam}`,
        },

        // What else is in the subscription. Numbers come from /api/public/stats.
        inside: {
            title: 'وبعد الدرس، بنك كامل من الأسئلة',
            bank: 'بنك أسئلة لاختبارك',
            bankDesc: 'اختر التخصص وعدد الأسئلة والوقت، ثم أعد حلّ ما أخطأت فيه.',
            bankLink: 'اقرأ أسئلة مجانية بلا حساب',
            bankChips: ['وضع المذاكرة', 'وضع الاختبار', 'مراجعة أخطائك', 'أنت تختار العدد والوقت'],
            recalls: 'تجميعات جديدة كل شهر',
            recallsDesc: 'أسئلة كتبها المتقدمون من ذاكرتهم بعد الاختبار، مرتّبة حسب الشهر.',
            recallsLink: 'كل التجميعات',
            decks: 'ملخصات للمراجعة',
            decksDesc: 'ملخصات مركّزة على ما يتكرر في الاختبار، بترتيب التخصصات.',
            mocks: 'اختبارات محاكية',
            mocksDesc: 'بتوقيت حقيقي، ثم تحليل يريك أين خسرت درجاتك.',
        },

        compare: {
            sectionLabel: 'مقارنة طرق التحضير',
            pill: 'قارن بنفسك',
            title: 'لماذا SQB بدل الملفات المتناثرة والدورات المكلفة؟',
            body: 'معظم المتقدمين يجمعون تجميعات من مصادر متفرقة أو يدفعون آلاف الريالات لدورات تحضيرية. إليك المقارنة الصريحة.',
            colSqb: 'منصة SQB',
            badge: 'الخيار الذكي',
            colFiles: 'ملفات وتجميعات متناثرة',
            colCourses: 'الدورات التحضيرية',
            rows: [
                { label: 'التكلفة', sqb: 'من 79 ريالاً شهرياً — و299 للسنة كاملة', files: 'مجانية لكن مبعثرة وغير موثوقة', courses: 'آلاف الريالات' },
                { label: 'تحديث المحتوى', sqb: 'تجميعات جديدة كل شهر', files: 'غير منتظم', courses: 'ينتهي بانتهاء الدورة' },
                { label: 'شرح الإجابات', sqb: 'تفسيرات مكتوبة: الفكرة والتشخيص والعلاج', files: 'إجابات بلا شرح غالباً', courses: 'يعتمد على المحاضر' },
                { label: 'تحليل الأداء والأخطاء', sqb: 'تحليلات تلقائية بعد كل جلسة', files: 'يدوي — إن وُجد', courses: 'غير متوفر غالباً' },
                { label: 'مدة الوصول', sqb: 'شهر أو 4 أشهر أو سنة — تختار أنت', files: 'روابط تنتهي وملفات تضيع', courses: 'فترة محدودة' },
            ],
            // Website only.
            videoRow: { label: 'دروس الفيديو', sqb: 'دروس قصيرة ومع كل فيديو أسئلته', files: 'غالباً لا يوجد', courses: 'محاضرات طويلة غالباً' },
            cta: 'جرّب SQB بـ 10 أسئلة مجانية',
            ctaNote: 'قارن بنفسك قبل أن تدفع ريالاً واحداً',
        },

        value: {
            sectionLabel: 'الاشتراك والأسعار',
            pill: 'لماذا الاشتراك؟',
            // Sharpened to lead with the stake rather than the price. Every
            // consequence named here is real and verifiable — a resit fee, a
            // limited sitting calendar, a delayed licence. Nothing invents a
            // deadline, a vanishing discount or a seat cap.
            title: 'السؤال ليس «كم يكلفني الاشتراك؟» — بل «كم يكلفني الرسوب؟»',
            body: 'اشتراك سنة كاملة هنا أقل من ستة ريالات في الأسبوع — والرسوب يكلفك أكثر من ذلك بكثير.',
            // Website only.
            payOnce: 'ادفع مرة واحدة، ولا شيء يتجدد تلقائياً',
            payOnceBody: 'شهر أو أربعة أشهر أو سنة. السنة كاملة بأقل من ستة ريالات في الأسبوع.',
            videosIncluded: 'كل دروس الفيديو لاختبارك مع أسئلتها',
            perks: ['كل دروس الفيديو لاختبارك', 'بنك الأسئلة والتجميعات', 'تفسيرات وملخصات', 'وضع المذاكرة والاختبار', 'تحليل نقاط ضعفك'],
            // The three price cards. Same numbers as amount / perMonth below;
            // landingPrices.test.js keeps them together.
            tiers: {
                unit: 'ريالاً',
                best: 'الأوفر',
                was: 'بدلاً من',
                perDay: (n) => (n < 1 ? 'أقل من ريال في اليوم' : `نحو ${n.toFixed(1)} ريال في اليوم`),
                save: (n) => `توفّر ${n} ريالاً عن الدفع شهرياً`,
                month: { name: 'شهر', price: '79', note: 'لمن اختباره قريب' },
                four: { name: '4 أشهر', price: '179' },
                year: { name: 'سنة كاملة', price: '299' },
            },
            points: [
                { icon: 'trending-down', title: 'ثمن المحاولة الثانية أعلى من الاشتراك بكثير' },
                { icon: 'target', title: 'لا تدخل الاختبار وأنت تجهل نقاط ضعفك' },
                { icon: 'refresh', title: 'أسئلة محدّثة، لا ملفات عمرها ثلاث سنوات' },
                { icon: 'check-circle', title: 'جرّب قبل أن تدفع' },
            ],
            priceCardLabel: 'تفاصيل الاشتراك',
            plan: 'شهر · 4 أشهر · سنة — دفعة واحدة في كل الحالات',
            amount: '79',
            currency: 'ريال / شهر',
            perMonth: 'أربعة أشهر بـ 179 ريالاً · 299 ريالاً للسنة · واشتراكات جماعية للأصدقاء',
            included: [
                'بنك أسئلة شامل لاختبارك، يُحدَّث باستمرار',
                'تفسيرات مكتوبة للإجابات',
                'ملخصات مركّزة على النقاط عالية التكرار',
                'اختبارات محاكية بتوقيت حقيقي',
                'تحليلات تكشف نقاط ضعفك وتتيح لك مراجعة أخطائك حتى تتقنها',
            ],
            cta: 'ابدأ بـ 10 أسئلة مجانية',
            note: '10 أسئلة مجانية أولاً · دفع آمن عبر ميسر · مدى / Visa / Mastercard / Apple Pay · بدون تجديد تلقائي',
            // The public shop window for the group plans. Prices here must stay
            // in step with PLANS.group_3 / group_5 in backend/services/paymentService.js.
            group: {
                badge: 'وفّر حتى ٣٣٪ للحساب',
                title: 'تذاكرون مجموعة؟ الاشتراك الجماعي أرخص بكثير',
                body: 'دفعة واحدة تفعّل حسابك فوراً وتعطيك روابط دعوة لبقية المقاعد، توزّعها على أصدقائك. كل المقاعد تنتهي في نفس التاريخ، وكل رابط يفتح حساباً واحداً فقط.',
                tiers: [
                    { label: '3 حسابات · 4 أشهر', price: '399 ريال', each: '133 ريالاً للحساب' },
                    { label: '5 حسابات · 4 أشهر', price: '599 ريال', each: '120 ريالاً للحساب' },
                ],
                cta: 'اعرض الاشتراكات الجماعية',
            },
        },


        flow: {
            pill: 'تدفق واضح',
            title: 'ابدأ وتدرّب وراجع خلال دقائق',
            body: 'مسار بسيط يقودك من إنشاء الحساب إلى جلسات المراجعة الذكية دون تشتيت.',
            steps: [
                { label: 'أنشئ حسابك وأكّد بريدك', hint: 'تحصل فوراً على 10 أسئلة مجانية، وأول درس من كل تخصص.' },
                { label: 'تمرن بدقة', hint: 'اختر المواضيع، اضبط الوقت، وركّز على المهارات المطلوبة.' },
                { label: 'راجع وتحسّن', hint: 'تحليلات فورية، سلاسل إنجاز، وتوصيات مخصصة.' },
            ],
            cta: 'ابدأ بالخطوة الأولى',
            ctaNote: 'التسجيل يستغرق أقل من دقيقة',
        },

        // The closing band (website only).
        start: {
            title: 'ابدأ في أقل من دقيقة',
            steps: ['اختر اختبارك', 'أنشئ حسابك وأكّد بريدك', 'افتح أول درس أو أول 10 أسئلة'],
        },

        ctaBand: {
            returning: {
                pill: 'جاهز لمتابعة التدريب؟',
                title: 'أكمل من حيث توقفت',
                body: 'حسابك متزامن وجاهز — عد إلى لوحتك وواصل التدريب أو راجع تحليلاتك.',
                primary: 'الذهاب إلى حسابي',
                secondary: 'تسجيل الخروج',
            },
            visitor: {
                pill: 'جاهز للبدء؟',
                title: 'كل يوم تأجيل هو يوم تدريب يكسبه غيرك عليك',
                body: 'أنشئ حسابك، أكّد بريدك، وابدأ فوراً بـ 10 أسئلة مجانية — من بنك أسئلة بشروحات مكتوبة، ويُحدَّث بتجميعات شهرية.',
                primary: 'إنشاء حساب',
                secondary: 'تسجيل الدخول',
                note: '10 أسئلة مجانية · ثم من 79 ريالاً شهرياً · دفع آمن عبر ميسر · بدون تجديد تلقائي',
            },
        },

        mobileCta: {
            continue: 'متابعة',
            logout: 'خروج',
            tryFree: 'ابدأ بـ 10 أسئلة مجانية',
            login: 'دخول',
        },
    },

    en: {
        topbar: { exams: 'Exams', account: 'My account', login: 'Log in', signup: 'Start free' },

        heroReturning: {
            pill: 'Welcome back',
            title: 'Good to see you again',
            titlePrefix: 'Good to see you again, ',
            body: 'Your account is saved on this device — pick up your practice where you left off, or review your analytics and keep preparing for your exam.',
            primary: 'Go to my account',
            secondary: 'Log out',
        },
        lesson: { title: 'Try a lesson now', body: 'Every lesson shows you the words that give the answer away, the usual traps, then a question to answer yourself.' },
        hero: {
            newTag: 'New',
            newSet: 'New December 2026 recall set (1 to 23 Dec) for the SMLE, plus the November sets for the SNLE and SDLE',
            pill: 'A separate track for each field · Start with 10 free questions',
            title: 'Practise smarter, and walk into your licensing exam confident',
            body: 'A question bank updated to the Prometric style, written explanations, and instant analytics that expose your weak spots and tell you what to revise next.',
            // Website only.
            nameTitle: ['From question mark', 'to answer'],
            videoBody: 'Short video lessons and a question bank for the Saudi licensing exams: SMLE, SNLE, SDLE, SPHLE and SRTLE.',
            note: '10 questions and the first lesson of every topic, free. No payment card.',
            primary: 'Start with 10 free questions',
            // A quiet line under the buttons for anyone not ready: 78 of the
            // 120 who picked a track this month left at the signup form.
            // A strip of live numbers counted from the database
            // (/api/public/stats). The objection to the free PDF collections
            // people use instead is that they are old and unverified, and the
            // only convincing answer is a figure that is counted now and
            // cannot go stale.
            liveQuestions: (n) => `${n} questions in the bank`,
            liveDecks: (n) => `${n} summary decks`,
            liveUpdated: (date) => `newest added ${date}`,
            secondary: 'Log in',
            trust: [
                'Written explanations for the answers',
                '10 free questions, with no time limit',
                'The first lesson of every specialty, free for good',
                'From SAR 79 a month',
                'No auto-renewal',
            ],
            // Rendered only when config/examDates.js has a real, verified future
            // date — otherwise ExamCountdown renders nothing.
            tryLesson: 'Try a lesson',
            freeTopic: 'First lesson of every topic free',
            examCountdown: (days) => `Next exam window in ${days} day${days === 1 ? '' : 's'}`,
        },

        // The sample lesson in the hero (LessonDemo.jsx).
        demo: {
            label: 'Video lesson',
            scenes: { clues: 'How the exam asks', traps: 'Where marks are lost', question: 'Try a question' },
            ask: 'The lesson pauses here and waits for your answer.',
            right: 'Correct. The marked words are what gave it away.',
            wrong: 'The answer is C. The marked words are what give it away.',
            look: 'A small sample of our lessons. The real ones are narrated in English.',
            cta: 'Start free',
            again: 'Try again',
        },

        // The explanations section. This is the platform's strongest single
        // claim, so the wording stays concrete: what a student actually reads
        // after answering, and what the two quiz modes do. No question counts —
        // the number is deliberately kept out of all landing copy.
        explain: {
            sectionLabel: 'An explanation for every answer',
            pill: 'The strongest thing we do',
            title: 'Know why it is the answer',
            body: 'An explained question does not stop at “the answer is B”. You get the core concept behind the question, the presentation that distinguishes it, how it is diagnosed and how it is managed. You leave with something that works on other questions too.',
            points: [
                {
                    icon: 'lightbulb',
                    title: 'The same order every time',
                    desc: 'Concept, then presentation, then diagnosis, then management. You always know where to look.',
                },
                {
                    icon: 'target',
                    title: 'And why the other options are wrong',
                    desc: 'The explanation names what separates the right diagnosis from its nearest look-alike — which is precisely what the real exam question is testing.',
                },
                {
                    icon: 'refresh',
                    title: 'Study mode and exam mode',
                    desc: 'Study mode reveals it the moment you answer; exam mode waits until you finish — you choose.',
                },
            ],
            sampleTitle: 'Why this answer',
            cta: 'Read your first explanations free',
            ctaNote: '10 free questions, no payment card',
        },

        tracks: {
            pill: 'Choose your track when you sign up',
            title: 'Choose your exam',
            body: 'Content is tailored per field: you only ever see what belongs to your own exam.',
            ready: 'Available now',
            soon: 'Content in preparation',
            soonNote: 'You can create your account on this track now — we will email you the moment the content goes live.',
            medicalDesc: 'A full question bank and summaries for internal medicine, surgery, paediatrics, and obstetrics & gynaecology.',
            nursingDesc: 'A standalone track with its own questions, summaries and performance analytics — completely separate from the medical track.',
            dentalDesc: 'The dental track for the SDLE: questions across 13 specialties, including an explained bank with references and additional practice collections.',
            cardCta: (title) => `Start the ${title} track`,
            // Website only.
            start: 'Start free',
            videos: (n) => `${n} videos`,
            noVideos: 'Questions only',
            aboutExam: 'About the exam',
            ctaNote: '10 free questions · No payment card',
        },

        // The numbers under the hero (website only).
        stats: { videos: 'video lessons' },
        score: {
            bank: { label: 'questions in the bank', sub: 'New recalls monthly, a bank for every exam' },
            videos: { label: 'video lessons', sub: 'With questions after every lesson' },
            answered: { label: 'questions answered', sub: 'By students on SQB in the last 30 days' },
            decks: { label: 'summary decks', sub: 'On what the exam keeps asking' },
            free: { label: 'free questions now', sub: 'No card needed, start here' },
        },

        // Lesson, question, result (website only).
        how: {
            title: 'From lesson to score in three steps',
            example: 'An example',
            steps: [
                { title: 'Watch the lesson', desc: 'Short lessons that show how the exam asks, and where marks are lost.' },
                { title: 'Answer its questions', desc: 'Every video has its own, then the bank in study mode or exam mode.' },
                { title: 'See your weak spots', desc: 'A breakdown after every session shows what to revise first, and what to redo.' },
            ],
        },

        // The first lesson of every topic is free (website only).
        topics: {
            features: [
                { icon: 'check-circle', title: 'Questions after every lesson', desc: 'Answer while it is fresh and see what slipped.' },
                { icon: 'message-circle', title: 'Subtitles and transcript', desc: 'Read along, or jump back to the line you need.' },
                { icon: 'zap', title: 'Your own speed', desc: 'Go fast to revise, slow down for the hard part.' },
                { icon: 'clock', title: 'Resume where you stopped', desc: 'On the same device.' },
            ],
            title: 'The first lesson of every topic is free',
            body: 'Create an account and watch the first video lesson of every topic in your exam without subscribing. Each video comes with its own questions.',
            pick: 'Choose the exam',
            sum: (videos, topics) => `${videos} videos across ${topics} topics`,
            free: 'First lesson free',
            questions: 'Practice questions',
            noVideos: 'This exam has no video lessons yet. Its questions are ready.',
            cta: (exam) => `Watch the free ${exam} lessons`,
            ctaQuestions: (exam) => `Start ${exam} questions`,
        },

        // What else is in the subscription. Numbers come from /api/public/stats.
        inside: {
            title: 'After the lesson, a whole bank of questions',
            bank: 'A question bank for your exam',
            bankDesc: 'Choose the topic, the number of questions and the time, then redo the ones you got wrong.',
            bankLink: 'Read free questions, no account',
            bankChips: ['Study mode', 'Test mode', 'Redo your mistakes', 'You pick the count and time'],
            recalls: 'New recall sets every month',
            recallsDesc: 'Questions candidates wrote down from memory after their exam, arranged by month.',
            recallsLink: 'All recall sets',
            decks: 'Summaries for revision',
            decksDesc: 'Focused on what the exam repeats, arranged by topic.',
            mocks: 'Mock exams',
            mocksDesc: 'Timed like the real thing, then a breakdown of where you lost marks.',
        },

        compare: {
            sectionLabel: 'Comparing ways to prepare',
            pill: 'See for yourself',
            title: 'Why SQB instead of scattered files and expensive courses?',
            body: 'Most candidates stitch together question collections from random sources, or pay thousands for a prep course. Here is the honest comparison.',
            colSqb: 'SQB',
            badge: 'The smart choice',
            colFiles: 'Scattered files and collections',
            colCourses: 'Prep courses',
            rows: [
                { label: 'Cost', sqb: 'From SAR 79 a month — SAR 299 for a whole year', files: 'Free, but scattered and unreliable', courses: 'Thousands of riyals' },
                { label: 'Content updates', sqb: 'New recall sets every month', files: 'Irregular', courses: 'Ends when the course ends' },
                { label: 'Answer explanations', sqb: 'Written explanations: concept, diagnosis, management', files: 'Usually answers with no reasoning', courses: 'Depends on the lecturer' },
                { label: 'Performance and error analysis', sqb: 'Automatic analytics after every session', files: 'Manual — if at all', courses: 'Usually not offered' },
                { label: 'How long you keep access', sqb: 'A month, four months or a year — your choice', files: 'Links expire and files get lost', courses: 'A limited window' },
            ],
            // Website only.
            videoRow: { label: 'Video lessons', sqb: 'Short lessons, each video with its own questions', files: 'Usually none', courses: 'Usually long lectures' },
            cta: 'Try SQB with 10 free questions',
            ctaNote: 'See it for yourself before you pay a riyal',
        },

        value: {
            sectionLabel: 'Subscription and pricing',
            pill: 'Why subscribe?',
            // Sharpened to lead with the stake rather than the price. Every
            // consequence named here is real and verifiable — a resit fee, a
            // limited sitting calendar, a delayed licence. Nothing invents a
            // deadline, a vanishing discount or a seat cap.
            title: 'The question is not “what does a subscription cost?” — it is “what does failing cost me?”',
            body: 'A full year here costs less than six riyals a week — failing costs a lot more than that.',
            // Website only.
            payOnce: 'Pay once. Nothing renews by itself',
            payOnceBody: 'A month, four months or a year. A full year comes to less than six riyals a week.',
            videosIncluded: 'Every video lesson for your exam, with its questions',
            perks: ['Every video lesson for your exam', 'The question bank and recalls', 'Explanations and summaries', 'Study mode and exam mode', 'Your weak spots, analysed'],
            tiers: {
                unit: 'SAR',
                best: 'Best value',
                was: 'instead of',
                perDay: (n) => (n < 1 ? 'Less than SAR 1 a day' : `About SAR ${n.toFixed(1)} a day`),
                save: (n) => `Saves SAR ${n} over paying monthly`,
                month: { name: 'One month', price: '79', note: 'For an exam that is close' },
                four: { name: 'Four months', price: '179' },
                year: { name: 'A full year', price: '299' },
            },
            points: [
                { icon: 'trending-down', title: 'A second attempt costs far more than a subscription' },
                { icon: 'target', title: "Don't walk in blind to your own weak spots" },
                { icon: 'refresh', title: 'Current questions, not files three years old' },
                { icon: 'check-circle', title: 'Try it before you pay' },
            ],
            priceCardLabel: 'Subscription details',
            plan: 'A month, four months or a year — one payment either way',
            amount: '79',
            currency: 'SAR / month',
            perMonth: 'Four months for SAR 179 · SAR 299 for a year · group plans for study partners',
            included: [
                'A full question bank for your exam, updated continually',
                'Written explanations for the answers',
                'Focused, high-yield summaries',
                'Timed mock exams under real exam conditions',
                "Analytics that find your weak spots and let you drill your wrong questions until they're gone",
            ],
            cta: 'Start with 10 free questions',
            note: '10 free questions first · Secure payment via Moyasar · mada / Visa / Mastercard / Apple Pay · No auto-renewal',
            // The public shop window for the group plans. Prices here must stay
            // in step with PLANS.group_3 / group_5 in backend/services/paymentService.js.
            group: {
                badge: 'Save up to 33% per seat',
                title: 'Studying as a group? A group plan costs far less each',
                body: 'One payment activates your own account straight away and gives you invite links for the other seats to hand out. Every seat ends on the same date, and each link opens exactly one account.',
                tiers: [
                    { label: '3 accounts · 4 months', price: 'SAR 399', each: 'SAR 133 per account' },
                    { label: '5 accounts · 4 months', price: 'SAR 599', each: 'SAR 120 per account' },
                ],
                cta: 'See the group plans',
            },
        },


        flow: {
            pill: 'A clear path',
            title: 'Start, practise and review within minutes',
            body: 'A simple route that takes you from creating an account to smart review sessions, with nothing in the way.',
            steps: [
                { label: 'Create your account and confirm your email', hint: 'You immediately get 10 free questions, plus the first lesson of every specialty.' },
                { label: 'Practise precisely', hint: 'Pick your topics, set the timer, and drill the skills you need.' },
                { label: 'Review and improve', hint: 'Instant analytics, streaks, and recommendations made for you.' },
            ],
            cta: 'Start with step one',
            ctaNote: 'Signing up takes under a minute',
        },

        // The closing band (website only).
        start: {
            title: 'Start in under a minute',
            steps: ['Choose your exam', 'Create your account and confirm your email', 'Open your first lesson or your first 10 questions'],
        },

        ctaBand: {
            returning: {
                pill: 'Ready to keep going?',
                title: 'Pick up where you left off',
                body: 'Your account is synced and ready — head back to your dashboard and keep practising, or review your analytics.',
                primary: 'Go to my account',
                secondary: 'Log out',
            },
            visitor: {
                pill: 'Ready to start?',
                title: 'Every day you put it off is a day of practice someone else gains on you',
                body: 'Create your account, confirm your email, and start with 10 free questions — from a bank with written explanations, updated with monthly collections.',
                primary: 'Create an account',
                secondary: 'Log in',
                note: '10 free questions · then from SAR 79 a month · Secure payment via Moyasar · No auto-renewal',
            },
        },

        mobileCta: {
            continue: 'Continue',
            logout: 'Log out',
            tryFree: 'Start with 10 free questions',
            login: 'Log in',
        },
    },
};

export default landingCopy;
