// AUTO-COPIED from my-react-app/src/i18n/copy/publicQuestions.js. Do not edit here:
// change the website's file, then run `npm run sync:copy` in mobile/.
/**
 * Chrome for the public question library (/questions).
 *
 * Only the wrapper is translated. The questions, options and explanations stay
 * in English under both site languages, exactly as they do inside the app —
 * clinical content is English on the real exam, and rendering an Arabic
 * mock-up of it would promise something the product does not do.
 */
/**
 * Hand-written search copy for single specialty pages, keyed by URL slug.
 *
 * The generic specialty templates below fit every specialty, but one page
 * (nursing fundamentals) is shown for Arabic queries that ask for "questions
 * with answers" and "بالعربي", so it carries its own title, description, H1
 * and intro. Search Console, 8 Nov to 5 Dec 2026: 97 impressions, 1 click at
 * position 7.4 for the Arabic query. Both languages live here side by side so
 * the pair cannot drift; every other specialty keeps the generic templates.
 * Honest wording only: the page chrome is Arabic, the question text and the
 * explanations are English, exactly as on the real exam.
 */
const SPECIALTY_OVERRIDES = {
    'nursing-fundamentals': {
        ar: {
            title: 'أسئلة أساسيات التمريض مع الإجابات والشرح، مجانية | SQB',
            description: (n) => `أسئلة أساسيات التمريض بنمط اختبار الهيئة السعودية: ${n} سؤالاً بالإجابة الصحيحة وشرح مكتوب لكل سؤال. الصفحة بالعربي والأسئلة بالإنجليزية. بدون حساب.`,
            h1: 'أسئلة أساسيات التمريض مع الإجابات، مجانية وبدون حساب',
            intro: (n) => `${n} سؤالاً في أساسيات التمريض بنمط الاختبار، لكل سؤال أربعة خيارات وإجابة صحيحة وشرح مكتوب يوضّح السبب. الصفحة بالعربي، ونص الأسئلة والشرح بالإنجليزية كما في اختبار الهيئة. مفتوحة للجميع بدون تسجيل.`,
        },
        en: {
            title: 'Nursing Fundamentals questions with answers, free | SQB',
            description: (n) => `${n} exam-style Nursing Fundamentals questions in the Saudi Commission format, each with the correct answer and a written explanation. Free, no account.`,
            h1: 'Nursing Fundamentals questions with answers, free and no account',
            intro: (n) => `${n} exam-style questions in Nursing Fundamentals, each with its four options, the correct answer and a written explanation of why it is right. Open to everyone, no sign-up.`,
        },
    },
};

const override = (slug, lang) => (slug && SPECIALTY_OVERRIDES[slug] ? SPECIALTY_OVERRIDES[slug][lang] : null);

const publicQuestionsCopy = {
    ar: {
        breadcrumbHome: 'الرئيسية',
        breadcrumbRoot: 'أسئلة تدريبية مجانية',
        breadcrumbLabel: 'مسار التنقل',

        // Titles and descriptions for the prerendered <head>. They live with the
        // rest of the copy so the English tree gets English metadata from the
        // same place the English page gets its words.
        seo: {
            hubTitle: (n) => `${n} سؤال تدريبي مجاني لاختبار SMLE وSNLE | SQB`,
            hubDescription: (n) => `${n} سؤالاً بنمط اختبار الهيئة السعودية للتخصصات الصحية في الطب والتمريض، مع الإجابة الصحيحة وشرح مكتوب لكل سؤال. مفتوحة للجميع بدون حساب وبدون بطاقة دفع.`,
            hubKeywords: 'أسئلة SMLE مجانية, اسئلة SNLE, اسئلة برومترك مجانية, SMLE practice questions free, SNLE MCQ, بنك أسئلة مجاني, smle past papers',
            hubCollectionName: 'أسئلة تدريبية مجانية لاختبار SMLE وSNLE',
            specialtyTitle: (labelAr, labelEn, slug) => override(slug, 'ar')?.title || `أسئلة ${labelAr} مجانية — ${labelEn} MCQs | SQB`,
            specialtyDescription: (n, labelAr, labelEn, slug) => override(slug, 'ar')?.description(n) || `${n} سؤالاً تدريبياً في ${labelAr} بنمط اختبار الهيئة السعودية، مع الإجابة الصحيحة وشرح مكتوب لكل سؤال. مفتوحة بدون حساب.`,
            specialtyKeywords: (labelAr, labelEn) => `أسئلة ${labelAr}, ${labelEn} MCQ, ${labelEn} questions, اسئلة SMLE, اسئلة SNLE, اسئلة برومترك`,
            specialtyCollectionName: (labelAr) => `أسئلة ${labelAr}`,
            questionTitle: (headline, labelEn) => `${headline} | ${labelEn} | SQB`,
            questionDescription: (headline, labelAr) => `${headline} — سؤال تدريبي بنمط ${labelAr} مع الإجابة الصحيحة وشرح مكتوب. مجاني وبدون حساب.`,
            questionKeywords: (labelAr, labelEn) => `${labelEn} MCQ, SMLE practice question, SNLE practice question, أسئلة ${labelAr}, اسئلة برومترك`,
        },

        hub: {
            kicker: 'Free practice questions',
            title: 'أسئلة تدريبية مجانية لاختبار SMLE وSNLE',
            intro: (n) => `${n} سؤالاً بنمط الاختبار، مفتوحة للجميع بدون حساب وبدون بطاقة دفع — كل سؤال بخياراته الأربعة وشرح مكتوب يوضّح سبب صحة الإجابة. مأخوذة من بنك أسئلة SQB الكامل.`,
            tracks: {
                medical: 'الطب البشري — SMLE',
                nursing: 'التمريض — SNLE',
            },
            countLabel: (n) => `${n} سؤالاً`,
        },

        specialty: {
            title: (label, slug) => override(slug, 'ar')?.h1 || `أسئلة ${label} — تدريب مجاني بدون حساب`,
            intro: (n, label, slug) => override(slug, 'ar')?.intro(n) || `${n} سؤالاً بنمط الاختبار في ${label}، كل سؤال بخياراته الأربعة وشرح مكتوب يوضّح سبب صحة الإجابة. مفتوحة للجميع بدون تسجيل.`,
            listTitle: 'الأسئلة',
            siblingsTitle: 'تخصصات أخرى',
        },

        question: {
            answerLabel: 'الإجابة الصحيحة',
            yourAnswer: 'إجابتك',
            explanationTitle: 'الشرح',
            tryFirst: 'اختر إجابتك قبل قراءة الشرح بالأسفل.',
            relatedTitle: (label) => `أسئلة أخرى في ${label}`,
            allInSpecialty: (label) => `كل أسئلة ${label}`,
            sourceLabel: 'المصدر',
        },

        faqTitle: 'أسئلة شائعة عن الأسئلة المجانية',
        faq: (total, bankTotal) => [
            {
                q: 'هل هذه الأسئلة مجانية فعلاً؟',
                a: `نعم. الأسئلة المنشورة هنا وعددها ${total} سؤالاً مفتوحة للجميع: لا تحتاج حساباً، ولا بريداً إلكترونياً، ولا بطاقة دفع. كل سؤال معروض بخياراته الأربعة وإجابته الصحيحة وشرحه المكتوب كاملاً على الصفحة نفسها.`,
            },
            {
                q: 'لماذا الأسئلة والشروحات بالإنجليزية؟',
                a: 'لأن اختبار الهيئة السعودية للتخصصات الصحية نفسه يُقدَّم بالإنجليزية. ترجمة الأسئلة كانت ستجعل التدريب أسهل من الاختبار الحقيقي، وهذا يضر أكثر مما ينفع. واجهة الموقع بالعربية، أما المحتوى الطبي فيبقى بلغة الاختبار.',
            },
            {
                q: 'ما الفرق بين هذه الأسئلة والبنك الكامل؟',
                a: `هذه عيّنة ثابتة من ${total} سؤالاً منشورة للاطلاع. البنك الكامل يضم ${bankTotal} سؤالاً، ويأتي معه تحليل أدائك حسب التخصص، وصفحة تجمع أسئلتك الخاطئة، واختبارات محاكية بوقت. تحصل على 10 أسئلة منه مجاناً عند إنشاء حساب.`,
            },
            {
                q: 'هل الأسئلة محدَّثة على نمط الاختبار الحالي؟',
                a: 'نعم. البنك مراجَع على نمط أسئلة 2026، وتُضاف إليه تجميعات جديدة بعد مراجعتها. صفحة التجميعات توضّح ما تحتويه كل مجموعة ومتى أُضيفت.',
            },
        ],

        cta: {
            title: '10 أسئلة مجانية مع حساب',
            body: 'الأسئلة المنشورة هنا عيّنة ثابتة. أنشئ حساباً مجانياً لتتدرب على بنك الأسئلة الكامل، مع تحليل أدائك حسب التخصص وصفحة لمراجعة أخطائك.',
            button: 'إنشاء حساب مجاني',
            note: 'بدون بطاقة دفع',
        },

        notFound: {
            title: 'لم نجد هذا السؤال',
            body: 'ربما تغيّر الرابط. تصفّح بقية الأسئلة المجانية من هنا.',
            back: 'كل الأسئلة المجانية',
        },
    },

    en: {
        breadcrumbHome: 'Home',
        breadcrumbRoot: 'Free practice questions',
        breadcrumbLabel: 'Breadcrumb',

        seo: {
            hubTitle: (n) => `${n} free SMLE and SNLE practice questions | SQB`,
            hubDescription: (n) => `${n} exam-style questions for the Saudi Commission for Health Specialties exams in medicine and nursing, each with the correct answer and a written explanation. Open to everyone, no account and no payment card.`,
            hubKeywords: 'free SMLE questions, SNLE MCQ, free Prometric questions, SMLE practice questions free, Saudi medical licensing exam questions, smle past papers',
            hubCollectionName: 'Free SMLE and SNLE practice questions',
            specialtyTitle: (labelAr, labelEn, slug) => override(slug, 'en')?.title || `Free ${labelEn} practice questions — SMLE & SNLE MCQs | SQB`,
            specialtyDescription: (n, labelAr, labelEn, slug) => override(slug, 'en')?.description(n) || `${n} exam-style ${labelEn} questions in the Saudi Commission format, each with the correct answer and a written explanation. Open without an account.`,
            specialtyKeywords: (labelAr, labelEn) => `${labelEn} MCQ, ${labelEn} practice questions, ${labelEn} SMLE questions, SNLE questions, Prometric questions`,
            specialtyCollectionName: (labelAr, labelEn) => `${labelEn} practice questions`,
            questionTitle: (headline, labelEn) => `${headline} | ${labelEn} | SQB`,
            questionDescription: (headline, labelAr, labelEn) => `${headline} — an exam-style ${labelEn} question with the correct answer and a written explanation. Free, no account.`,
            questionKeywords: (labelAr, labelEn) => `${labelEn} MCQ, SMLE practice question, SNLE practice question, Prometric question, ${labelEn} exam questions`,
        },

        hub: {
            kicker: 'Free practice questions',
            title: 'Free SMLE and SNLE practice questions',
            intro: (n) => `${n} exam-style questions, open to everyone with no account and no payment card — each with its four options and a written explanation of why the answer is right. Taken from the full SQB question bank.`,
            tracks: {
                medical: 'Medicine — SMLE',
                nursing: 'Nursing — SNLE',
            },
            countLabel: (n) => `${n} questions`,
        },

        specialty: {
            title: (label, slug) => override(slug, 'en')?.h1 || `${label} practice questions — free, no account`,
            intro: (n, label, slug) => override(slug, 'en')?.intro(n) || `${n} exam-style questions in ${label}, each with its four options and a written explanation of why the answer is right. Open to everyone, no sign-up.`,
            listTitle: 'Questions',
            siblingsTitle: 'Other specialties',
        },

        question: {
            answerLabel: 'Correct answer',
            yourAnswer: 'Your answer',
            explanationTitle: 'Explanation',
            tryFirst: 'Pick your answer before reading the explanation below.',
            relatedTitle: (label) => `More ${label} questions`,
            allInSpecialty: (label) => `All ${label} questions`,
            sourceLabel: 'Source',
        },

        faqTitle: 'Questions about the free questions',
        faq: (total, bankTotal) => [
            {
                q: 'Are these questions really free?',
                a: `Yes. The ${total} questions published here are open to everyone: no account, no email, no payment card. Each one shows its four options, the correct answer and the full written explanation on the page itself.`,
            },
            {
                q: 'Why are the questions and explanations in English?',
                a: 'Because the SCFHS exam itself is sat in English. Translating the questions would make practice easier than the real thing, which helps nobody. The site interface is available in Arabic; the clinical content stays in the language of the exam.',
            },
            {
                q: 'How is this different from the full bank?',
                a: `This is a fixed sample of ${total} questions. The full bank holds ${bankTotal}, and comes with performance analytics by specialty, a page collecting every question you got wrong, and timed mock exams. Creating a free account gives you 10 questions from it.`,
            },
            {
                q: 'Are the questions current?',
                a: 'Yes. The bank is reviewed against the 2026 question style, and new collections are added after review. The collections page sets out what each group contains.',
            },
        ],

        cta: {
            title: '10 free questions with an account',
            body: 'The questions published here are a fixed sample. Create a free account to practise on the full bank, with performance analytics by specialty and a page for reviewing your mistakes.',
            button: 'Create a free account',
            note: 'No payment card',
        },

        notFound: {
            title: 'We could not find that question',
            body: 'The link may have changed. Browse the rest of the free questions here.',
            back: 'All free questions',
        },
    },
};

export default publicQuestionsCopy;
