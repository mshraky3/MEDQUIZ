// AUTO-COPIED from my-react-app/src/i18n/copy/pastPapers.js. Do not edit here:
// change the website's file, then run `npm run sync:copy` in mobile/.
/**
 * Chrome for /past-papers.
 *
 * The collection names, blurbs and the not-official-papers note live in
 * src/seo/pastPapers.js, because the prerendered HTML needs them too and one
 * copy of a factual claim is safer than two. Only the framing is here.
 */
const pastPapersCopy = {
    ar: {
        breadcrumbHome: 'الرئيسية',
        breadcrumbRoot: 'تجميعات الأسئلة',
        breadcrumbLabel: 'مسار التنقل',

        seo: {
            hubTitle: 'تجميعات أسئلة SMLE وSNLE وSDLE: محتوى كل تجميعة | SQB',
            hubDescription: 'دليل تجميعات أسئلة اختبارات الهيئة السعودية للتخصصات الصحية للطب والتمريض وطب الأسنان: ما تحتويه كل تجميعة، وكم سؤالاً فيها، مع أسئلة مفتوحة للاطلاع من بعضها بدون حساب.',
            hubKeywords: 'smle past papers, تجميعات سملي, تجميعات SMLE, تجميعات SNLE, تجميعات SDLE, اسئلة سملي سابقة, snle past papers, اسئلة برومترك سابقة',
            hubCollectionName: 'تجميعات أسئلة SMLE وSNLE وSDLE',
            collectionTitle: (label, total, track) => `${label} — ${total} سؤال ${track} | SQB`,
            collectionDescription: (blurb, total, track) => `${blurb} ${total} سؤالاً بنمط اختبار ${track}.`,
            collectionKeywords: (labelAr, labelEn, track) => `${labelEn}, ${labelAr}, smle past papers, تجميعات ${track}, اسئلة ${track}`,
        },

        relatedLinksLabel: 'روابط ذات صلة',

        hub: {
            kicker: 'SMLE, SNLE & SDLE collections',
            title: 'تجميعات أسئلة SMLE وSNLE وSDLE',
            intro: 'هذه الصفحة تشرح ما تحتويه كل تجميعة من تجميعات SMLE وSNLE وSDLE في بنك SQB، مع أسئلة مفتوحة للاطلاع من بعضها بدون حساب. وقد يرد السؤال الواحد في أكثر من تجميعة.',
            tracks: { medical: 'الطب البشري — SMLE', nursing: 'التمريض — SNLE', dental: 'طب الأسنان — SDLE' },
            countLabel: (n) => `${n} سؤالاً`,
            // Two exams with a bank but no published sample: the guide is what is public.
            newTracks: {
                title: 'الصحة العامة وتقنية الأشعة',
                body: 'أسئلة هذين الاختبارين متاحة داخل الحساب، ولا توجد منها عيّنات مفتوحة هنا بعد. ابدأ من دليل الاختبار.',
                links: [
                    { to: '/exams/sphle', name: 'الصحة العامة — SPHLE', note: 'شكل الاختبار ودرجة النجاح وتوزيع الأقسام' },
                    { to: '/exams/srtle', name: 'تقنية الأشعة — SRTLE', note: 'شكل الاختبار ودرجة النجاح وتوزيع الأقسام' },
                ],
            },
        },

        collection: {
            intro: (blurb, total, track) => `${blurb} تضم هذه التجميعة ${total} سؤالاً بنمط اختبار ${track}.`,
            specialtiesTitle: 'التخصصات التي تغطيها',
            openCount: (n) => `${n} سؤالاً مفتوحاً`,
            tryFree: 'جرّب 10 أسئلة مجانية',
            samplesTitle: 'أسئلة مفتوحة من هذه التجميعة',
            siblingsTitle: 'تجميعات أخرى',
        },

        faqTitle: 'أسئلة شائعة عن التجميعات',
        faq: [
            {
                q: 'ما الفرق بين التجميعات؟',
                a: 'لكل اختبار عدة تجميعات، وقد يرد السؤال الواحد في أكثر من تجميعة. بعضها مرتبط بمصدر معروف بين المتقدمين مثل Midgard وGameBoy، وبعضها مجموعات مبنية على معيار: «الأسئلة المؤكدة» هي ما ورد في أكثر من مصدر، و«الأكثر تكراراً» هي الأكثر ورودًا عبر مصادر البنك.',
            },
            {
                q: 'هل يمكنني الاطلاع على تجميعة كاملة مجاناً؟',
                a: 'لا. المنشور هنا عيّنات مفتوحة للاطلاع بدون حساب. للوصول إلى التجميعات كاملة أنشئ حساباً مجانياً — يمنحك 10 أسئلة من البنك كله بدون بطاقة دفع.',
            },
            {
                q: 'هل تُحدَّث التجميعات؟',
                a: 'نعم. تُضاف تجميعات جديدة بعد مراجعة أسئلتها وتدقيق إجاباتها، وتُحدَّث الأعداد على هذه الصفحة مع كل إضافة.',
            },
        ],

        cta: {
            title: '10 أسئلة مجانية من البنك الكامل',
            body: 'الأسئلة المعروضة هنا عيّنة. أنشئ حساباً مجانياً للتدرب على البنك الكامل مع تحليل أدائك حسب التخصص ومراجعة أخطائك.',
            button: 'إنشاء حساب مجاني',
            note: 'بدون بطاقة دفع',
        },

        links: { allQuestions: 'كل الأسئلة التدريبية المجانية', guides: 'أدلة التحضير' },

        notFound: {
            title: 'لم نجد هذه التجميعة',
            body: 'ربما تغيّر الرابط. تصفّح بقية التجميعات من هنا.',
            back: 'كل التجميعات',
        },
    },

    en: {
        breadcrumbHome: 'Home',
        breadcrumbRoot: 'Question collections',
        breadcrumbLabel: 'Breadcrumb',

        seo: {
            hubTitle: 'SMLE, SNLE and SDLE question collections: what each holds | SQB',
            hubDescription: 'A guide to the SMLE, SNLE and SDLE question collections: what each one contains, how many questions it holds, and open sample questions from some of them with no account.',
            hubKeywords: 'smle past papers, snle past papers, SMLE question collections, Saudi Prometric past questions',
            hubCollectionName: 'SMLE, SNLE and SDLE question collections',
            collectionTitle: (label, total, track) => `${label} — ${total} ${track} questions | SQB`,
            collectionDescription: (blurb, total, track) => `${blurb} ${total} ${track}-style questions.`,
            collectionKeywords: (labelAr, labelEn, track) => `${labelEn}, smle past papers, ${track} question collection, ${track} practice questions`,
        },

        relatedLinksLabel: 'Related links',

        hub: {
            kicker: 'SMLE, SNLE & SDLE collections',
            title: 'SMLE, SNLE and SDLE question collections',
            intro: 'This page sets out what each SMLE, SNLE and SDLE collection in the SQB bank contains, with open sample questions from some of them, no account needed. One question can appear in more than one collection.',
            tracks: { medical: 'Medicine — SMLE', nursing: 'Nursing — SNLE', dental: 'Dentistry — SDLE' },
            countLabel: (n) => `${n} questions`,
            newTracks: {
                title: 'Public health and radiologic technology',
                body: 'Questions for these two exams are inside the account. There is no open sample of them here yet, so start with the exam guide.',
                links: [
                    { to: '/exams/sphle', name: 'Public health — SPHLE', note: 'Exam format, pass mark and section weights' },
                    { to: '/exams/srtle', name: 'Radiologic technology — SRTLE', note: 'Exam format, pass mark and section weights' },
                ],
            },
        },

        collection: {
            intro: (blurb, total, track) => `${blurb} This collection holds ${total} ${track}-style questions.`,
            specialtiesTitle: 'Specialties it covers',
            openCount: (n) => `${n} open questions`,
            tryFree: 'Try 10 free questions',
            samplesTitle: 'Open questions from this collection',
            siblingsTitle: 'Other collections',
        },

        faqTitle: 'Questions about the collections',
        faq: [
            {
                q: 'What is the difference between the collections?',
                a: 'Each exam has several collections, and one question can appear in more than one of them. Some carry a name candidates already know, such as Midgard and GameBoy; others are grouped by a rule — "Confirmed" means the question appears in more than one source, "Most repeated" means it recurs most often across the bank\'s sources.',
            },
            {
                q: 'Can I read a whole collection for free?',
                a: 'No. What is published here is an open sample you can read without an account. For the collections in full, create a free account — it gives you 10 questions from the whole bank, with no payment card.',
            },
            {
                q: 'Are the collections updated?',
                a: 'Yes. New collections are added once their questions are reviewed and their answers checked, and the counts on this page update with each addition.',
            },
        ],

        cta: {
            title: '10 free questions from the full bank',
            body: 'The questions shown here are a sample. Create a free account to practise on the full bank, with performance analytics by specialty and a page for reviewing your mistakes.',
            button: 'Create a free account',
            note: 'No payment card',
        },

        links: { allQuestions: 'All free practice questions', guides: 'Study guides' },

        notFound: {
            title: 'We could not find that collection',
            body: 'The link may have changed. Browse the rest of the collections here.',
            back: 'All collections',
        },
    },
};

export default pastPapersCopy;
