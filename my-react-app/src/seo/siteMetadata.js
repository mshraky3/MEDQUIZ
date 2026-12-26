import guidesCopy from '../i18n/copy/guides.js';
import mockExamCopy from '../i18n/copy/mockExam.js';
import telegramHubCopy from '../i18n/copy/telegramHub.js';
import { telegramHubHtml } from './telegramHub.js';
import { guideArticleHtml, guidesHubHtml, guidesTeaserHtml, siteFooterNavHtml } from './prerenderHtml.js';
import { capDescription, capTitle } from './fitText.js';
import { EN_PRERENDER, FAQ_ITEMS_EN, enLandingHtml, enQuestionsTeaserHtml } from './staticPrerenderEn.js';
import {
    absoluteUrl,
    alternatesFor,
    hasEnglishTwin,
    localizedPath,
    ogLocale,
    stripLocale,
} from './locales.js';

const SITE_ORIGIN = 'https://www.smle-question-bank.com';
const SITE_NAME = 'SQB';
const DEFAULT_IMAGE = `${SITE_ORIGIN}/og-image.png`;
const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
// Freshness signal: recomputed at module load (build time for prerendered HTML,
// current date for client-injected JSON-LD). Keeps `dateModified` from going stale.
const BUILD_DATE = new Date().toISOString().slice(0, 10);

const faqItems = [
    {
        question: 'ما هي منصة SQB؟',
        answer: 'SQB هي منصة تعليمية متخصصة في التحضير لاختبار الهيئة السعودية للتخصصات الصحية واختبار البرومترك، وتوفر بنك أسئلة وتحليلات أداء وخطط تدريب عملية.'
    },
    {
        question: 'هل المنصة مناسبة للتحضير لاختبار SMLE؟',
        answer: 'نعم، المنصة مصممة لمساعدة الأطباء والطلاب على التدريب على أسئلة SMLE وبرومترك عبر جلسات قصيرة وطويلة وتحليلات تفصيلية.'
    },
    {
        question: 'هل تدعم SQB مسار التمريض SNLE؟',
        answer: 'نعم، SQB توفر مساراً كاملاً ومستقلاً للتمريض يغطي أساسيات التمريض والتمريض الباطني والجراحي وتمريض الأمومة والمواليد وتمريض الأطفال والصحة النفسية والأدوية وحسابات الجرعات، بأسئلته وملخصاته وتحليلات أدائه الخاصة.'
    },
    {
        question: 'هل يمكنني إنشاء حساب مجاني؟',
        answer: 'نعم، يمكنك إنشاء حساب مجاني والبدء في استكشاف المنصة قبل الانتقال إلى استخدام أوسع حسب احتياجك.'
    },
    {
        question: 'هل تعمل SQB على الجوال؟',
        answer: 'نعم، المنصة تعمل على الهواتف والأجهزة اللوحية وأجهزة الكمبيوتر من خلال المتصفح مع تصميم متجاوب بالكامل.'
    },
    {
        question: 'كيف أتواصل مع فريق SQB؟',
        answer: 'يمكنك التواصل عبر صفحة اتصل بنا أو البريد الإلكتروني للحصول على المساعدة أو إرسال الاقتراحات.'
    }
];

function makeUrl(path = '/') {
    return new URL(path, `${SITE_ORIGIN}/`).toString();
}

const breadcrumbs = (items) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: makeUrl(item.path)
    }))
});

function routePageData(path, name, description) {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name,
        description,
        url: makeUrl(path),
        inLanguage: 'ar-SA'
    };
}

function articleSchema(path, headline, description, keywords = '') {
    return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline,
        description,
        url: makeUrl(path),
        inLanguage: 'ar-SA',
        datePublished: '2026-04-21',
        dateModified: BUILD_DATE,
        author: {
            '@type': 'Organization',
            name: 'SQB'
        },
        publisher: {
            '@type': 'EducationalOrganization',
            name: 'SQB',
            logo: {
                '@type': 'ImageObject',
                url: `${SITE_ORIGIN}/icons/icon-512.png`
            }
        },
        image: DEFAULT_IMAGE,
        keywords
    };
}

function courseSchema(path, name, description, keywords = '') {
    return {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name,
        description,
        url: makeUrl(path),
        inLanguage: 'ar-SA',
        educationalLevel: 'Professional',
        about: 'Saudi Medical Licensing Examination (SMLE)',
        keywords,
        provider: {
            '@type': 'EducationalOrganization',
            name: 'SQB',
            sameAs: SITE_ORIGIN
        }
    };
}

const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'اس كيو بي',
    alternateName: 'SQB',
    url: SITE_ORIGIN,
    logo: `${SITE_ORIGIN}/icons/icon-512.png`,
    image: DEFAULT_IMAGE,
    email: 'alshraky3@gmail.com',
    areaServed: 'Saudi Arabia',
    sameAs: [SITE_ORIGIN, 'https://www.tiktok.com/@sqb987'],
    address: {
        '@type': 'PostalAddress',
        addressCountry: 'SA'
    }
};

const webSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'اس كيو بي',
    alternateName: 'SQB',
    url: SITE_ORIGIN,
    inLanguage: 'ar-SA',
    description: 'منصة عربية للتحضير لاختبار SMLE للطب البشري وSNLE للتمريض وSDLE لطب الأسنان وSPHLE للصحة العامة وSRTLE للأشعة والبرومترك، من خلال بنك أسئلة وتحليلات أداء ومسارات تدريب عملية.'
};

const routeMap = {
    '/': {
        title: 'بنك أسئلة SMLE وSNLE وSDLE وSPHLE وSRTLE وبرومترك | SQB',
        description: 'منصة SQB: بنك أسئلة SMLE للطب وSNLE للتمريض وSDLE للأسنان وSPHLE للصحة العامة وSRTLE للأشعة، مع تحليلات أداء واختبارات تدريبية.',
        keywords: 'SMLE, SNLE, SDLE, SPHLE, SRTLE, Saudi Dental Licensing Examination, Prometric, Saudi Medical Licensing Examination, Saudi Nursing Licensure Examination, بنك أسئلة SMLE, بنك اسئلة تمريض, اسئلة SNLE, اسئلة برومترك, اسئلة الهيئة السعودية للتخصصات الصحية, تحضير SMLE, تحضير اختبار التمريض, منصة طبية, بنك اسئلة طبية, Saudi Prometric questions, nursing MCQ, medical MCQ',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/', 'اس كيو بي | بنك أسئلة SMLE وبرومترك', 'منصة عربية للتحضير لاختبار الهيئة السعودية للتخصصات الصحية وبرومترك.'),
            organizationSchema,
            webSiteSchema
        ],
        prerenderHtml: `
      <main class="seo-shell" dir="rtl">
        <header class="seo-hero">
          <p class="seo-kicker">SQB</p>
          <h1>منصة عربية للتحضير لاختبارات SMLE وSNLE وSDLE وSPHLE وSRTLE والبرومترك</h1>
          <p>بنك أسئلة، تحليلات أداء، مراجعة للأخطاء، واختبارات تدريبية تساعد الأطباء والممرضين وأطباء الأسنان ومختصي الصحة العامة وتقنيي الأشعة وطلابهم في السعودية على الاستعداد لاختبارات الهيئة السعودية للتخصصات الصحية.</p>
        </header>
        <section>
          <h2>لماذا يستخدم الطلاب والأطباء منصة SQB؟</h2>
          <p>لأنها تجمع بين الأسئلة التدريبية المنظمة، وتتبع التقدم، والقدرة على التركيز على نقاط الضعف، مع تجربة عربية سهلة على الجوال والكمبيوتر.</p>
        </section>
        <section>
          <h2>خمسة مسارات مستقلة: الطب البشري والتمريض وطب الأسنان والصحة العامة والأشعة</h2>
          <p>تختار مسارك عند إنشاء الحساب. مسار الطب البشري يغطي الباطنة والجراحة والأطفال والنساء والولادة، ومسار التمريض يغطي أساسيات التمريض والتمريض الباطني والجراحي وتمريض الأمومة والمواليد وتمريض الأطفال والصحة النفسية والأدوية وحسابات الجرعات. وهناك مسارات مستقلة لطب الأسنان (SDLE) والصحة العامة (SPHLE) وتقنية الأشعة (SRTLE). كل مسار له بنك أسئلته وملخصاته وتحليلات أدائه الخاصة.</p>
        </section>
        <section>
          <h2>دروس فيديو لاختبارات SMLE وSNLE وSDLE وSPHLE وSRTLE</h2>
          <p>دروس قصيرة بالإنجليزية تشرح كيف يسأل الاختبار وأين تضيع الدرجات، ومع كل فيديو أسئلته. أول درس من كل تخصص مجاني بعد إنشاء الحساب.</p>
        </section>
        <section>
          <h2>طب الأسنان والصحة العامة والأشعة</h2>
          <p>للمنصة مسارات لاختبار طب الأسنان <a href="/exams/sdle">SDLE</a> والصحة العامة <a href="/exams/sphle">SPHLE</a> وتقنية الأشعة <a href="/exams/srtle">SRTLE</a>.</p>
        </section>
        <section>
          <h2>ماذا ستجد داخل المنصة؟</h2>
          <ul>
            <li>جلسات تدريب قصيرة وطويلة تحاكي نمط الاختبار.</li>
            <li>تحليلات أداء حسب الموضوع والدقة وسرعة الإجابة.</li>
            <li>مراجعة للأسئلة الخاطئة لمساعدتك على تحسين مستواك.</li>
            <li>صفحات مساعدة مثل من نحن والأسئلة الشائعة والتواصل.</li>
          </ul>
        </section>
        <section>
          <h2>أسئلة تدريبية مجانية بدون حساب</h2>
          <p>نشرنا عيّنة من بنك الأسئلة مفتوحة للجميع: أسئلة بنمط الاختبار في الطب البشري والتمريض، كل سؤال بخياراته الأربعة وشرح مكتوب يوضّح سبب صحة الإجابة. لا تحتاج حساباً ولا بطاقة دفع لقراءتها.</p>
          <p><a href="/questions">تصفّح الأسئلة التدريبية المجانية</a></p>
          <p><a href="/mock-exam/smle">${mockExamCopy.ar.promoTitle('SMLE')}</a> · <a href="/mock-exam/snle">${mockExamCopy.ar.promoTitle('SNLE')}</a></p>
        </section>
        <section>
          <h2>أسئلة تدريبية مجانية حسب التخصص</h2>
          <p>اختر تخصصك وتصفّح أسئلة بخياراتها وشرح الإجابة، بدون حساب:</p>
          <ul>
            <li><a href="/questions/medicine">أسئلة الباطنة</a></li>
            <li><a href="/questions/surgery">أسئلة الجراحة</a></li>
            <li><a href="/questions/pediatric">أسئلة الأطفال</a></li>
            <li><a href="/questions/obstetrics-and-gynecology">أسئلة النساء والولادة</a></li>
            <li><a href="/questions/nursing-fundamentals">أسئلة أساسيات التمريض</a></li>
            <li><a href="/questions/medical-surgical-nursing">أسئلة التمريض الباطني والجراحي</a></li>
            <li><a href="/questions/maternal-and-newborn-nursing">أسئلة تمريض الأمومة والمواليد</a></li>
            <li><a href="/questions/pediatric-nursing">أسئلة تمريض الأطفال</a></li>
            <li><a href="/questions/mental-health-nursing">أسئلة تمريض الصحة النفسية</a></li>
            <li><a href="/questions/nursing-pharmacology">أسئلة الأدوية في التمريض</a></li>
          </ul>
          <p><a href="/exams">شكل اختبارات الهيئة وتوزيعها ودرجة النجاح</a> · <a href="/past-papers">تجميعات الأسئلة</a></p>
        </section>
${guidesTeaserHtml(guidesCopy.ar.hub, {
        heading: 'أدلة التحضير لاختبارات SMLE وSNLE وSDLE',
        intro: 'تسعة أدلة مكتوبة بالكامل ومتاحة للجميع بدون حساب: التوزيع الرسمي لاختبار التمريض SNLE، وكيف تستخدم بنك الأسئلة، وخطط مذاكرة SMLE وSNLE وSDLE، ومراجعة الأخطاء، والفرق بين SMLE وبرومترك، والمواضيع عالية العائد في SMLE وSNLE.'
    })}
        <nav aria-label="روابط مهمة">
          <a href="/about">من نحن</a>
          <a href="/guides">أدلة التحضير</a>
          <a href="/questions">أسئلة تدريبية مجانية</a>
          <a href="/past-papers">تجميعات الأسئلة</a>
          <a href="/faq">الأسئلة الشائعة</a>
          <a href="/contact">اتصل بنا</a>
          <a href="/signup">إنشاء حساب مجاني</a>
          <a href="/login">تسجيل الدخول</a>
        </nav>
      </main>
    `
    },
    '/about': {
        title: 'من نحن: بنك أسئلة SQB لاختبارات الهيئة السعودية | SQB',
        description: 'تعرف على منصة SQB ورسالتها في مساعدة الأطباء وطلاب الطب على التحضير لاختبار SMLE والبرومترك في السعودية عبر بنك أسئلة وتحليلات عملية.',
        keywords: 'من نحن SQB, منصة SQB, تحضير SMLE, بنك أسئلة برومترك',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            {
                '@context': 'https://schema.org',
                '@type': 'AboutPage',
                name: 'من نحن | SQB',
                description: 'تعرف على منصة SQB ورسالتها وفريقها وما تقدمه للطلاب والأطباء.',
                url: makeUrl('/about'),
                inLanguage: 'ar-SA'
            },
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'من نحن', path: '/about' }
            ])
        ],
        prerenderHtml: `
      <main class="seo-shell" dir="rtl">
        <h1>من نحن في SQB</h1>
        <p>SQB منصة تعليمية سعودية تساعد الأطباء وطلاب الطب على التحضير لاختبار الهيئة السعودية للتخصصات الصحية واختبار البرومترك من خلال محتوى تدريبي منظم وتحليلات أداء واضحة.</p>
        <section>
          <h2>رسالتنا</h2>
          <p>تقديم تجربة تدريب عملية وسهلة الوصول تساعد المستخدم على تحديد نقاط قوته وضعفه والتركيز على المواضيع الأكثر أهمية قبل الاختبار.</p>
        </section>
      </main>
    `
    },
    '/faq': {
        title: 'الأسئلة الشائعة عن SQB واختبارات الهيئة السعودية | SQB',
        description: 'إجابات واضحة على أكثر الأسئلة شيوعاً حول منصة SQB، الاشتراك، بنك الأسئلة، التحضير لاختبار SMLE، والتواصل مع الدعم.',
        keywords: 'الأسئلة الشائعة SQB, FAQ SMLE, FAQ Prometric, أسئلة منصة طبية, تحضير SMLE',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: faqItems.map((item) => ({
                    '@type': 'Question',
                    name: item.question,
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: item.answer
                    }
                }))
            },
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'الأسئلة الشائعة', path: '/faq' }
            ])
        ],
        // The English twin gets English FAQ entities; the same markup describing
        // Arabic answers on an English page would be describing text that page
        // does not contain.
        structuredDataEn: [
            {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                inLanguage: 'en',
                mainEntity: FAQ_ITEMS_EN.map((item) => ({
                    '@type': 'Question',
                    name: item.question,
                    acceptedAnswer: { '@type': 'Answer', text: item.answer }
                }))
            }
        ],
        prerenderHtml: `
      <main class="seo-shell" dir="rtl">
        <h1>الأسئلة الشائعة حول منصة SQB</h1>
        <p>هذه الصفحة توضح أهم المعلومات عن بنك الأسئلة، إنشاء الحساب، وتجربة المنصة للتحضير لاختبار SMLE والبرومترك.</p>
        <section>
          <ol>
            ${faqItems.map((item) => `<li><strong>${item.question}</strong><p>${item.answer}</p></li>`).join('')}
          </ol>
        </section>
      </main>
    `
    },
    '/contact': {
        title: 'اتصل بنا | SQB',
        description: 'تواصل مع فريق SQB للحصول على الدعم أو الاستفسار عن الاشتراكات أو إرسال الملاحظات والاقتراحات المتعلقة بمنصة التحضير لاختبار SMLE.',
        keywords: 'اتصل بنا SQB, دعم SMLE, تواصل منصة طبية, دعم برومترك, contact SQB',
        // Indexable on purpose. This page carries the business's real contact
        // details, and it already has ContactPage structured data, breadcrumbs,
        // hreflang alternates and prerendered HTML — all of which were wasted
        // while it was marked `noindex, nofollow`. A reachable contact page is
        // a standard trust signal for a registered business; `nofollow` was
        // also throwing away its internal links.
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            {
                '@context': 'https://schema.org',
                '@type': 'ContactPage',
                name: 'اتصل بنا | SQB',
                url: makeUrl('/contact'),
                inLanguage: 'ar-SA',
                mainEntity: {
                    '@type': 'Organization',
                    name: 'SQB',
                    email: 'alshraky3@gmail.com'
                }
            },
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'اتصل بنا', path: '/contact' }
            ])
        ],
        prerenderHtml: `
      <main class="seo-shell" dir="rtl">
        <h1>اتصل بنا</h1>
        <p>إذا كنت تحتاج مساعدة في استخدام المنصة أو تريد الاستفسار عن الاشتراك أو لديك ملاحظة، يمكنك التواصل مع فريق SQB مباشرة.</p>
        <ul>
          <li>البريد الإلكتروني: <a href="mailto:alshraky3@gmail.com">alshraky3@gmail.com</a></li>
        </ul>
      </main>
    `
    },
    // Only the logged-out half of /groups is indexable — GroupsPage flips the
    // robots tag to noindex once a session exists, because the signed-in view
    // lists a person's own seats and invite links.
    '/groups': {
        title: 'الاشتراك الجماعي | SQB',
        description: 'اشتراك جماعي في SQB لك ولأصدقائك: 3 حسابات بـ 399 ريالاً أو 5 حسابات بـ 599 ريالاً لمدة أربعة أشهر، بدفعة واحدة وروابط دعوة توزّعها بنفسك.',
        keywords: 'اشتراك جماعي SMLE, بنك أسئلة للمجموعات, اشتراك SQB للأصدقاء, خصم مجموعات',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/groups', 'الاشتراك الجماعي | SQB', 'خطط الاشتراك الجماعي في منصة SQB.'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'الاشتراك الجماعي', path: '/groups' }
            ])
        ],
        prerenderHtml: `
      <main class="seo-shell" dir="rtl">
        <h1>الاشتراك الجماعي</h1>
        <p>دفعة واحدة تفعّل حسابك مباشرة وتعطيك روابط دعوة لبقية المقاعد توزّعها على أصدقائك. كل المقاعد تنتهي في نفس التاريخ، وكل رابط يفتح حساباً واحداً فقط.</p>
        <ul>
          <li>3 حسابات لمدة 4 أشهر — 399 ريالاً (133 ريالاً للحساب)</li>
          <li>5 حسابات لمدة 4 أشهر — 599 ريالاً (120 ريالاً للحساب)</li>
        </ul>
      </main>
    `
    },
    '/privacy': {
        title: 'سياسة الخصوصية | SQB',
        description: 'راجع سياسة الخصوصية في SQB لمعرفة كيفية جمع البيانات الشخصية واستخدامها وحماية معلومات المستخدمين عند استخدام منصة التحضير لاختبار SMLE.',
        keywords: 'سياسة الخصوصية SQB, privacy policy SMLE, حماية البيانات, خصوصية منصة طبية',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/privacy', 'سياسة الخصوصية | SQB', 'سياسة الخصوصية الخاصة بمنصة SQB واستخدام البيانات.'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'سياسة الخصوصية', path: '/privacy' }
            ])
        ],
        prerenderHtml: `
      <main class="seo-shell" dir="rtl">
        <h1>سياسة الخصوصية</h1>
        <p>توضح هذه الصفحة كيفية تعامل منصة SQB مع بيانات المستخدمين ومعلومات الحساب وملفات تعريف الارتباط وطرق التواصل.</p>
      </main>
    `
    },
    '/terms': {
        title: 'شروط الخدمة | SQB',
        description: 'اطلع على شروط استخدام منصة SQB بما يشمل الحسابات، الملكية الفكرية، إخلاء المسؤولية التعليمية، والتزامات المستخدم عند استخدام الموقع.',
        keywords: 'شروط الخدمة SQB, terms of service SMLE, شروط استخدام منصة طبية',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/terms', 'شروط الخدمة | SQB', 'شروط استخدام منصة SQB للتحضير لاختبار SMLE والبرومترك.'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'شروط الخدمة', path: '/terms' }
            ])
        ],
        prerenderHtml: `
      <main class="seo-shell" dir="rtl">
        <h1>شروط الخدمة</h1>
        <p>تشرح هذه الصفحة شروط استخدام منصة SQB، بما في ذلك مسؤوليات المستخدم وطبيعة المحتوى التعليمي داخل الموقع.</p>
      </main>
    `
    },
    // Public on purpose: this URL is the one given to the Google Play Data
    // safety form. It had no prerender, so a non-JS fetch (and the Play
    // reviewer's crawler) got the home shell with the home canonical. No
    // English twin: the page itself serves both languages from one URL.
    '/delete-account': {
        title: 'حذف حسابك في SQB | SQB',
        description: 'اطلب حذف حسابك وبياناتك في SQB في أي وقت دون تسجيل الدخول: ما الذي يُحذف، وما الذي يبقى، وكيف تؤكد الطلب برمز يصل إلى بريدك.',
        keywords: 'حذف حساب SQB, delete SQB account, حذف البيانات, طلب حذف الحساب',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/delete-account', 'حذف حسابك في SQB | SQB', 'صفحة طلب حذف الحساب والبيانات في منصة SQB.'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'حذف الحساب', path: '/delete-account' }
            ])
        ],
        prerenderHtml: `
      <main class="seo-shell" dir="rtl">
        <h1>حذف حسابك في SQB</h1>
        <p>يمكنك طلب حذف حسابك وبياناتك في أي وقت من هذه الصفحة، دون الحاجة إلى تسجيل الدخول. يصلك رمز تأكيد من 6 أرقام على بريد الحساب، ثم يتم الحذف عند إدخاله.</p>
        <p>توضّح الصفحة ما الذي يُحذف وما الذي يبقى (سجلات الدفع فقط وفق متطلبات الأنظمة في المملكة)، ومتى لا يتم الحذف تلقائياً، وكيف تتواصل معنا. إن كانت لديك أسئلة فراسلنا من <a href="/contact">صفحة التواصل</a>.</p>
        <p>Delete your SQB account: request deletion of your account and personal data at any time, with a 6-digit confirmation code sent to your account email.</p>
      </main>
    `
    },
    '/refund-policy': {
        title: 'سياسة الاسترداد | SQB',
        // Said "الخدمة مجانية حالياً ولا تُحصّل أي مدفوعات" — the service is
        // free and takes no payments — long after it started taking payments.
        // The page itself has described a real refund window since June; only
        // the crawler's copy of it was still living in the free era.
        description: 'سياسة الاسترجاع في SQB: استرجاع كامل خلال 3 أيام من شراء الخطة الشهرية، وخلال 14 يوماً لخطة 4 أشهر والخطة السنوية، وكيف تُقدَّم طلبات الاسترجاع.',
        keywords: 'سياسة الاسترداد SQB, refund policy SMLE, استرداد الاشتراك, منصة طبية',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/refund-policy', 'سياسة الاسترداد | SQB', 'سياسة الاسترداد الخاصة بمنصة SQB.'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'سياسة الاسترداد', path: '/refund-policy' }
            ])
        ],
        prerenderHtml: `
      <main class="seo-shell" dir="rtl">
        <h1>سياسة الاسترجاع</h1>
        <p>تقدّم SQB اشتراكاً مدفوعاً بثلاث مدد: شهري، و4 أشهر، وسنوي. ومهلة الاسترجاع الكامل تتناسب مع مدة الخطة نفسها.</p>
        <ul>
          <li>الخطة الشهرية: استرجاع كامل خلال 3 أيام من تاريخ الشراء.</li>
          <li>خطة 4 أشهر والخطة السنوية: استرجاع كامل خلال 14 يوماً من تاريخ الشراء.</li>
        </ul>
        <p>تُرسل طلبات الاسترجاع عبر البريد الإلكتروني من <a href="/contact">صفحة التواصل</a>. وتُعالَج المدفوعات عبر بوابة ميسر، ولا نخزّن بيانات البطاقة كاملةً على خوادمنا.</p>
      </main>
    `
    },
    '/guides': {
        title: 'أدلة التحضير لاختبارات SMLE وSNLE وSDLE | SQB',
        description: 'مكتبة أدلة عملية للتحضير لاختبارات الهيئة: التوزيع الرسمي لاختبار التمريض SNLE، وخطط مذاكرة SMLE وSNLE وSDLE، ومراجعة الأخطاء، وإدارة الوقت، ونصائح أداء عالية العائد.',
        keywords: 'SMLE study guides, دليل SMLE, دليل SNLE, دليل SDLE, خطة مذاكرة SNLE, خطة مذاكرة SDLE, خطة مذاكرة SMLE, مراجعة أخطاء SMLE, برومترك طب, نصائح اختبار الهيئة',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/guides', 'أدلة التحضير لاختبارات SMLE وSNLE وSDLE | SQB', 'أدلة ومقالات تعليمية للتحضير لاختبارات SMLE وSNLE والبرومترك.'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'الأدلة', path: '/guides' }
            ])
        ],
        prerenderHtml: guidesHubHtml(guidesCopy.ar.hub)
    },
    '/guides/how-to-use-a-question-bank': {
        title: 'كيف تستخدم بنك أسئلة SMLE وSNLE: طريقة مذاكرة خطوة بخطوة | SQB',
        description: 'كيف تستخدم بنك أسئلة SMLE وSNLE لرفع أدائك: جلسة تشخيصية، حل بوقت الاختبار، مراجعة كل إجابة، وتوزيع الأسئلة حسب العائد. دليل عملي بخطوات واضحة.',
        keywords: 'كيف تستخدم بنك الأسئلة, how to use a question bank, question bank strategy SMLE, question bank prometric exam, تحسين الأداء ببنك الأسئلة, smle qbank tips',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/guides/how-to-use-a-question-bank', 'كيف تستخدم بنك أسئلة SMLE وSNLE: طريقة مذاكرة خطوة بخطوة | SQB', 'دليل عملي لاستخدام بنك الأسئلة بالترتيب الصحيح لرفع الأداء في SMLE والبرومترك.'),
            articleSchema('/guides/how-to-use-a-question-bank', 'كيف تستخدم بنك أسئلة SMLE وSNLE: طريقة مذاكرة خطوة بخطوة | SQB', 'دليل عملي لاستخدام بنك الأسئلة بالترتيب الصحيح لرفع الأداء في SMLE والبرومترك.', 'كيف تستخدم بنك الأسئلة, how to use a question bank, question bank strategy SMLE'),
            courseSchema('/guides/how-to-use-a-question-bank', 'كيف تستخدم بنك أسئلة SMLE وSNLE: طريقة مذاكرة خطوة بخطوة', 'دليل عملي لاستخدام بنك الأسئلة بالترتيب الصحيح لرفع الأداء في SMLE والبرومترك.', 'كيف تستخدم بنك الأسئلة, how to use a question bank, question bank strategy SMLE'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'الأدلة', path: '/guides' },
                { name: 'كيف تستخدم بنك الأسئلة', path: '/guides/how-to-use-a-question-bank' }
            ])
        ],
        prerenderHtml: guideArticleHtml(guidesCopy.ar.howToUseBank, { hub: guidesCopy.ar.hub, currentPath: '/guides/how-to-use-a-question-bank' })
    },
    '/guides/smle-study-plan': {
        title: 'خطة مذاكرة SMLE من 12 أسبوعاً: جدول أسبوعي كامل | SQB',
        description: 'دليل عملي لبناء خطة مذاكرة 12 أسبوع لاختبار SMLE: تقسيم المراحل، إدارة الوقت، ومؤشرات الجاهزية قبل يوم الاختبار.',
        keywords: 'خطة SMLE, study plan SMLE, جدول مذاكرة SMLE, التحضير لاختبار الهيئة السعودية',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/guides/smle-study-plan', 'خطة SMLE من 12 أسبوع | SQB', 'دليل تدريجي للتحضير لاختبار SMLE خلال 12 أسبوع.'),
            articleSchema('/guides/smle-study-plan', 'خطة SMLE من 12 أسبوع | SQB', 'دليل تدريجي للتحضير لاختبار SMLE خلال 12 أسبوع.', 'خطة SMLE, study plan SMLE, جدول مذاكرة SMLE'),
            courseSchema('/guides/smle-study-plan', 'خطة SMLE من 12 أسبوع', 'دليل تدريجي للتحضير لاختبار SMLE خلال 12 أسبوع.', 'خطة SMLE, study plan SMLE, جدول مذاكرة SMLE'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'الأدلة', path: '/guides' },
                { name: 'خطة 12 أسبوع', path: '/guides/smle-study-plan' }
            ])
        ],
        prerenderHtml: guideArticleHtml(guidesCopy.ar.studyPlan, { hub: guidesCopy.ar.hub, currentPath: '/guides/smle-study-plan' })
    },
    '/guides/wrong-questions-method': {
        title: 'طريقة مراجعة الأسئلة الخاطئة في SMLE وSNLE | SQB',
        description: 'طريقة عملية لتحويل أخطاء أسئلة SMLE إلى قواعد قرار ثابتة: تصنيف الخطأ، التكرار المتباعد، وبناء قائمة أخطاء عالية العائد.',
        keywords: 'مراجعة الأخطاء SMLE, wrong questions method, أخطاء اختبار SMLE, تحسين دقة الإجابة',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/guides/wrong-questions-method', 'طريقة مراجعة الأسئلة الخاطئة | SQB', 'دليل عملي لمنهجية مراجعة الأسئلة الخاطئة في SMLE.'),
            articleSchema('/guides/wrong-questions-method', 'طريقة مراجعة الأسئلة الخاطئة | SQB', 'دليل عملي لمنهجية مراجعة الأسئلة الخاطئة في SMLE.', 'مراجعة الأخطاء SMLE, wrong questions method, أخطاء اختبار SMLE'),
            courseSchema('/guides/wrong-questions-method', 'طريقة مراجعة الأسئلة الخاطئة في SMLE', 'دليل عملي لمنهجية مراجعة الأسئلة الخاطئة في SMLE.', 'مراجعة الأخطاء SMLE, wrong questions method, أخطاء اختبار SMLE'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'الأدلة', path: '/guides' },
                { name: 'مراجعة الأخطاء', path: '/guides/wrong-questions-method' }
            ])
        ],
        prerenderHtml: guideArticleHtml(guidesCopy.ar.wrongQuestions, { hub: guidesCopy.ar.hub, currentPath: '/guides/wrong-questions-method' })
    },
    '/guides/smle-vs-prometric-differences': {
        title: 'الفرق بين SMLE وبرومترك: الاختبار ومركز الاختبار | SQB',
        description: 'برومترك هو شبكة مراكز الاختبار لا اختبار مستقل. الفرق الحقيقي بين SMLE وSNLE وSDLE وما يهمّك يوم الاختبار وكيف تعدّل مذاكرتك.',
        keywords: 'الفرق بين SMLE وبرومترك, SMLE وبرومترك, SMLE vs Prometric, مراكز برومترك, اختبار الهيئة السعودية',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/guides/smle-vs-prometric-differences', 'الفرق بين SMLE وبرومترك: الاختبار ومركز الاختبار | SQB', 'برومترك هو شبكة مراكز الاختبار لا اختبار مستقل. الفرق الحقيقي بين SMLE وSNLE وSDLE وما يهمّك يوم الاختبار وكيف تعدّل مذاكرتك.'),
            articleSchema('/guides/smle-vs-prometric-differences', 'الفرق بين SMLE وبرومترك: الاختبار ومركز الاختبار | SQB', 'برومترك هو شبكة مراكز الاختبار لا اختبار مستقل. الفرق الحقيقي بين SMLE وSNLE وSDLE وما يهمّك يوم الاختبار وكيف تعدّل مذاكرتك.', 'الفرق بين SMLE وبرومترك, SMLE وبرومترك, SMLE vs Prometric, مراكز برومترك, اختبار الهيئة السعودية'),
            courseSchema('/guides/smle-vs-prometric-differences', 'الفرق بين SMLE وبرومترك', 'برومترك هو شبكة مراكز الاختبار لا اختبار مستقل. الفرق الحقيقي بين SMLE وSNLE وSDLE وما يهمّك يوم الاختبار وكيف تعدّل مذاكرتك.', 'الفرق بين SMLE وبرومترك, SMLE وبرومترك, SMLE vs Prometric, مراكز برومترك, اختبار الهيئة السعودية'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'الأدلة', path: '/guides' },
                { name: 'الفرق بين SMLE وبرومترك', path: '/guides/smle-vs-prometric-differences' }
            ])
        ],
        prerenderHtml: guideArticleHtml(guidesCopy.ar.vsPrometric, { hub: guidesCopy.ar.hub, currentPath: '/guides/smle-vs-prometric-differences' })
    },
    '/guides/smle-high-yield-topics': {
        title: 'أهم مواضيع SMLE عالية العائد وكيف توزّع وقتك | SQB',
        description: 'دليل لتحديد مواضيع SMLE الأكثر تأثيرا على الدرجة مع نموذج عملي لتوزيع وقت المذاكرة وفق الأولويات.',
        keywords: 'مواضيع SMLE عالية العائد, high yield SMLE topics, أولويات مذاكرة SMLE, توزيع وقت SMLE',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/guides/smle-high-yield-topics', 'أهم مواضيع SMLE عالية العائد | SQB', 'دليل يوضح ترتيب أولويات مواضيع SMLE حسب العائد.'),
            articleSchema('/guides/smle-high-yield-topics', 'أهم مواضيع SMLE عالية العائد | SQB', 'دليل يوضح ترتيب أولويات مواضيع SMLE حسب العائد.', 'مواضيع SMLE عالية العائد, high yield SMLE topics, أولويات مذاكرة SMLE'),
            courseSchema('/guides/smle-high-yield-topics', 'أهم مواضيع SMLE عالية العائد', 'دليل يوضح ترتيب أولويات مواضيع SMLE حسب العائد.', 'مواضيع SMLE عالية العائد, high yield SMLE topics, أولويات مذاكرة SMLE'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'الأدلة', path: '/guides' },
                { name: 'مواضيع SMLE عالية العائد', path: '/guides/smle-high-yield-topics' }
            ])
        ],
        prerenderHtml: guideArticleHtml(guidesCopy.ar.highYield, { hub: guidesCopy.ar.hub, currentPath: '/guides/smle-high-yield-topics' })
    },
    '/guides/snle-study-plan': {
        title: 'خطة مذاكرة SNLE للتمريض: 8 أسابيع | SQB',
        description: 'خطة مذاكرة لاختبار الرخصة السعودية للتمريض SNLE على أقسامه الأربعة بنسبها الرسمية، مع جلسات الأسئلة ومراجعة الأخطاء والمحاكاة.',
        keywords: 'خطة مذاكرة SNLE, جدول مذاكرة اختبار التمريض, SNLE study plan, اختبار الرخصة السعودية للتمريض',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/guides/snle-study-plan', 'خطة مذاكرة SNLE للتمريض: 8 أسابيع | SQB', 'خطة مذاكرة لاختبار الرخصة السعودية للتمريض SNLE على أقسامه الأربعة بنسبها الرسمية، مع جلسات الأسئلة ومراجعة الأخطاء والمحاكاة.'),
            articleSchema('/guides/snle-study-plan', 'خطة مذاكرة SNLE للتمريض: 8 أسابيع | SQB', 'خطة مذاكرة لاختبار الرخصة السعودية للتمريض SNLE على أقسامه الأربعة بنسبها الرسمية، مع جلسات الأسئلة ومراجعة الأخطاء والمحاكاة.', 'خطة مذاكرة SNLE, جدول مذاكرة اختبار التمريض, SNLE study plan, اختبار الرخصة السعودية للتمريض'),
            courseSchema('/guides/snle-study-plan', 'خطة مذاكرة SNLE', 'خطة مذاكرة لاختبار الرخصة السعودية للتمريض SNLE على أقسامه الأربعة بنسبها الرسمية، مع جلسات الأسئلة ومراجعة الأخطاء والمحاكاة.', 'خطة مذاكرة SNLE, جدول مذاكرة اختبار التمريض, SNLE study plan, اختبار الرخصة السعودية للتمريض'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'الأدلة', path: '/guides' },
                { name: 'خطة مذاكرة SNLE', path: '/guides/snle-study-plan' }
            ])
        ],
        prerenderHtml: guideArticleHtml(guidesCopy.ar.snleStudyPlan, { hub: guidesCopy.ar.hub, currentPath: '/guides/snle-study-plan' })
    },
    '/guides/snle-high-yield-topics': {
        title: 'أهم مواضيع SNLE بحسب التوزيع الرسمي | SQB',
        description: 'أولويات مذاكرة SNLE على الأقسام الأربعة ونسبها في دليل الهيئة، مع روابط لأسئلة التمريض المفتوحة لكل قسم.',
        keywords: 'مواضيع SNLE, أهم مواضيع اختبار التمريض, توزيع SNLE, SNLE high yield topics, SNLE blueprint',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/guides/snle-high-yield-topics', 'أهم مواضيع SNLE بحسب التوزيع الرسمي | SQB', 'أولويات مذاكرة SNLE على الأقسام الأربعة ونسبها في دليل الهيئة، مع روابط لأسئلة التمريض المفتوحة لكل قسم.'),
            articleSchema('/guides/snle-high-yield-topics', 'أهم مواضيع SNLE بحسب التوزيع الرسمي | SQB', 'أولويات مذاكرة SNLE على الأقسام الأربعة ونسبها في دليل الهيئة، مع روابط لأسئلة التمريض المفتوحة لكل قسم.', 'مواضيع SNLE, أهم مواضيع اختبار التمريض, توزيع SNLE, SNLE high yield topics, SNLE blueprint'),
            courseSchema('/guides/snle-high-yield-topics', 'مواضيع SNLE بحسب التوزيع الرسمي', 'أولويات مذاكرة SNLE على الأقسام الأربعة ونسبها في دليل الهيئة، مع روابط لأسئلة التمريض المفتوحة لكل قسم.', 'مواضيع SNLE, أهم مواضيع اختبار التمريض, توزيع SNLE, SNLE high yield topics, SNLE blueprint'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'الأدلة', path: '/guides' },
                { name: 'مواضيع SNLE بحسب التوزيع الرسمي', path: '/guides/snle-high-yield-topics' }
            ])
        ],
        prerenderHtml: guideArticleHtml(guidesCopy.ar.snleHighYield, { hub: guidesCopy.ar.hub, currentPath: '/guides/snle-high-yield-topics' })
    },
    '/guides/sdle-study-plan': {
        title: 'خطة مذاكرة SDLE لطب الأسنان: 10 أسابيع | SQB',
        description: 'خطة مذاكرة لاختبار SDLE لطب الأسنان على أقسامه الخمسة بحسب دليل الهيئة: الأرقام الرسمية، ونسب الأقسام، وأسابيع المحاكاة.',
        keywords: 'خطة مذاكرة SDLE, اختبار الرخصة السعودية لطب الأسنان, SDLE study plan, اختبار الهيئة طب الأسنان',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/guides/sdle-study-plan', 'خطة مذاكرة SDLE لطب الأسنان: 10 أسابيع | SQB', 'خطة مذاكرة لاختبار SDLE لطب الأسنان على أقسامه الخمسة بحسب دليل الهيئة: الأرقام الرسمية، ونسب الأقسام، وأسابيع المحاكاة.'),
            articleSchema('/guides/sdle-study-plan', 'خطة مذاكرة SDLE لطب الأسنان: 10 أسابيع | SQB', 'خطة مذاكرة لاختبار SDLE لطب الأسنان على أقسامه الخمسة بحسب دليل الهيئة: الأرقام الرسمية، ونسب الأقسام، وأسابيع المحاكاة.', 'خطة مذاكرة SDLE, اختبار الرخصة السعودية لطب الأسنان, SDLE study plan, اختبار الهيئة طب الأسنان'),
            courseSchema('/guides/sdle-study-plan', 'خطة مذاكرة SDLE', 'خطة مذاكرة لاختبار SDLE لطب الأسنان على أقسامه الخمسة بحسب دليل الهيئة: الأرقام الرسمية، ونسب الأقسام، وأسابيع المحاكاة.', 'خطة مذاكرة SDLE, اختبار الرخصة السعودية لطب الأسنان, SDLE study plan, اختبار الهيئة طب الأسنان'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'الأدلة', path: '/guides' },
                { name: 'خطة مذاكرة SDLE', path: '/guides/sdle-study-plan' }
            ])
        ],
        prerenderHtml: guideArticleHtml(guidesCopy.ar.sdleStudyPlan, { hub: guidesCopy.ar.hub, currentPath: '/guides/sdle-study-plan' })
    },
    // Runtime placeholder for /questions and everything under it.
    //
    // No prerenderHtml here on purpose: those pages are emitted by
    // scripts/postbuild-seo.mjs from src/seo/publicQuestions.js, which is also
    // where their real per-page title, description and schema live. This entry
    // exists only so a client-side navigation into the library does not fall
    // through to the site-wide default for the moment before the question data
    // chunk resolves and the page renders its own <SEO>. Kept deliberately
    // generic so there is nothing here that can drift out of sync.
    // Same arrangement as /questions below: a generic placeholder for the
    // moment before the collection data resolves, with the real per-page
    // metadata rendered by the page from src/seo/pastPapers.js.
    '/past-papers': {
        title: 'تجميعات أسئلة SMLE وSNLE وSDLE وSPHLE وSRTLE | SQB',
        description: 'دليل تجميعات أسئلة اختبارات الهيئة السعودية للتخصصات الصحية للطب والتمريض والأسنان والصحة العامة والأشعة.',
        keywords: 'smle past papers, تجميعات سملي, تجميعات SMLE, تجميعات SNLE, اسئلة سملي سابقة',
        alternates: ['ar-SA', 'ar', 'x-default']
    },
    // Same arrangement again: the real metadata and crawler HTML of the mock
    // exam pages come from seo/mockExam.js.
    '/mock-exam': {
        title: 'اختبار تجريبي مجاني SMLE وSNLE | SQB',
        description: 'اختبار تجريبي مجاني وقصير بمؤقّت لاختباري SMLE وSNLE بدون حساب، مع النتيجة حسب القسم ومراجعة الإجابات مع الشرح.',
        keywords: 'اختبار SMLE تجريبي مجاني, اختبار SNLE تجريبي مجاني',
        alternates: ['ar-SA', 'ar', 'x-default']
    },
    // Placeholder for the whole /exams section — see resolveRouteKey. No
    // `prerenderHtml`: those files are written by buildExamRoutes in
    // seo/examGuides.js, which postbuild-seo.mjs calls directly. Putting a body
    // here as well would emit /exams twice with different content.
    '/exams': {
        title: 'اختبارات الهيئة: SMLE وSNLE وSDLE وSPHLE وSRTLE | SQB',
        description: 'شكل اختبارات الهيئة السعودية للتخصصات الصحية وتوزيعها ودرجات النجاح وشروط التقديم وعدد المحاولات، منقولة من أدلة الهيئة الرسمية.',
        keywords: 'اختبار SMLE, اختبار SNLE, اختبار SDLE, اختبار SPHLE, اختبار SRTLE, الهيئة السعودية للتخصصات الصحية, درجة النجاح, شروط التقديم',
        alternates: ['ar-SA', 'ar', 'x-default']
    },
    // Every Telegram channel on one page. Copy and body live with the page
    // (i18n/copy/telegramHub.js, seo/telegramHub.js).
    '/telegram': {
        title: telegramHubCopy.ar.meta.title,
        description: telegramHubCopy.ar.meta.description,
        keywords: telegramHubCopy.ar.meta.keywords,
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/telegram', telegramHubCopy.ar.title, telegramHubCopy.ar.meta.description),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: telegramHubCopy.ar.title, path: '/telegram' }
            ])
        ],
        structuredDataEn: [
            { ...routePageData('/en/telegram', telegramHubCopy.en.title, telegramHubCopy.en.meta.description), inLanguage: 'en' },
            breadcrumbs([
                { name: 'Home', path: '/en' },
                { name: telegramHubCopy.en.title, path: '/en/telegram' }
            ])
        ],
        prerenderHtml: telegramHubHtml('ar')
    },
    '/questions': {
        title: 'أسئلة تدريبية مجانية لاختبار SMLE وSNLE | SQB',
        description: 'أسئلة تدريبية بنمط اختبار الهيئة السعودية للتخصصات الصحية، مع الإجابة الصحيحة وشرح مكتوب لكل سؤال، مفتوحة بدون حساب.',
        keywords: 'أسئلة SMLE مجانية, اسئلة SNLE, اسئلة برومترك مجانية, SMLE practice questions, بنك أسئلة مجاني',
        alternates: ['ar-SA', 'ar', 'x-default']
    },
    '/login': {
        title: 'تسجيل الدخول | SQB',
        description: 'سجّل دخولك إلى منصة SQB للوصول إلى لوحة التدريب، جلسات الأسئلة، والمتابعة التحليلية الخاصة بالتحضير لاختبار SMLE والبرومترك.',
        keywords: 'تسجيل الدخول SQB, login SMLE, منصة تحضير برومترك, دخول بنك اسئلة SMLE',
        robots: 'noindex, nofollow, noarchive',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/login', 'تسجيل الدخول | SQB', 'صفحة تسجيل الدخول إلى منصة SQB.'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'تسجيل الدخول', path: '/login' }
            ])
        ],
        prerenderHtml: `
      <main class="seo-shell" dir="rtl">
        <h1>تسجيل الدخول إلى SQB</h1>
        <p>سجّل دخولك للوصول إلى اختباراتك السابقة، مراجعة الأداء، ومتابعة التحضير لاختبار SMLE والبرومترك من أي جهاز.</p>
      </main>
    `
    },
    // /signup and /login carry `noindex` while robots.txt deliberately leaves
    // both crawlable — see the comment there. Blocking the crawl would stop
    // Googlebot ever reading this directive, which is the one thing that keeps
    // a bare auth form out of the results. Do not "tidy" one without the other.
    '/signup': {
        title: 'إنشاء حساب مجاني | SQB',
        description: 'أنشئ حسابك المجاني في منصة SQB وابدأ التدريب على أسئلة SMLE والبرومترك مع تجربة عربية مبسطة وتحليلات تساعدك على تحسين مستواك.',
        keywords: 'إنشاء حساب SQB, signup SMLE, حساب مجاني برومترك, منصة اسئلة طبية',
        robots: 'noindex, nofollow, noarchive',
        alternates: ['ar-SA', 'ar', 'x-default'],
        structuredData: [
            routePageData('/signup', 'إنشاء حساب مجاني | SQB', 'صفحة إنشاء حساب مجاني في منصة SQB.'),
            breadcrumbs([
                { name: 'الرئيسية', path: '/' },
                { name: 'إنشاء حساب', path: '/signup' }
            ])
        ],
        prerenderHtml: `
      <main class="seo-shell" dir="rtl">
        <h1>إنشاء حساب مجاني في SQB</h1>
        <p>يمكنك إنشاء حساب مجاني والبدء في استخدام منصة SQB للوصول إلى أسئلة تدريبية وتحسين استعدادك لاختبار الهيئة السعودية للتخصصات الصحية.</p>
      </main>
    `
    },
    '/quizs': {
        title: 'اختيار الاختبار | SQB',
        description: 'صفحة اختيار عدد الأسئلة ونوعها داخل منصة SQB.',
        keywords: 'اختيار الاختبار SQB, quiz selection SMLE',
        robots: 'noindex, nofollow, noarchive',
        structuredData: [routePageData('/quizs', 'اختيار الاختبار | SQB', 'صفحة داخلية لاختيار جلسة التدريب.')]
    },
    '/exam': {
        title: 'وضع الاختبار | SQB',
        description: 'صفحة داخلية لجلسة اختبار محاكية داخل منصة SQB.',
        keywords: 'وضع الاختبار SQB',
        robots: 'noindex, nofollow, noarchive',
        structuredData: [routePageData('/exam', 'وضع الاختبار | SQB', 'صفحة جلسة اختبار محاكية داخلية.')]
    },
    '/suggestions': {
        title: 'الاقتراحات والأفكار | SQB',
        description: 'صفحة داخلية لإرسال اقتراحات المستخدمين إلى منصة SQB.',
        keywords: 'اقتراحات SQB',
        robots: 'noindex, nofollow, noarchive',
        structuredData: [routePageData('/suggestions', 'الاقتراحات والأفكار | SQB', 'صفحة إرسال الاقتراحات.')]
    },
    '/analysis': {
        title: 'تحليل الأداء | SQB',
        description: 'صفحة داخلية لتحليل الأداء في منصة SQB.',
        keywords: 'تحليل الأداء SQB',
        robots: 'noindex, nofollow, noarchive',
        structuredData: [routePageData('/analysis', 'تحليل الأداء | SQB', 'صفحة تحليل أداء داخلية.')]
    },
    '/summaries': {
        title: 'الملخصات | SQB',
        description: 'ملخصات المواضيع داخل منصة SQB — محتوى خاص بالأعضاء.',
        keywords: 'ملخصات SQB, ملخصات SMLE',
        robots: 'noindex, nofollow, noarchive',
        structuredData: [routePageData('/summaries', 'الملخصات | SQB', 'صفحة الملخصات الداخلية.')]
    },
    '/summaries-detail': {
        title: 'ملخص الموضوع | SQB',
        description: 'صفحة ملخص موضوع داخلية — محتوى خاص بالأعضاء.',
        keywords: 'ملخص SMLE',
        robots: 'noindex, nofollow, noarchive',
        canonicalPath: '/summaries',
        structuredData: [routePageData('/summaries', 'ملخص الموضوع | SQB', 'صفحة ملخص داخلية.')]
    },
    '/wrong-questions': {
        title: 'مراجعة الأسئلة الخاطئة | SQB',
        description: 'صفحة داخلية لمراجعة الأسئلة الخاطئة.',
        keywords: 'مراجعة الأسئلة الخاطئة SQB',
        robots: 'noindex, nofollow, noarchive',
        structuredData: [routePageData('/wrong-questions', 'مراجعة الأسئلة الخاطئة | SQB', 'صفحة مراجعة داخلية.')]
    },
    '/signup-token': {
        title: 'إنشاء حساب | SQB',
        description: 'رابط مخصص لإنشاء حساب داخل منصة SQB.',
        keywords: 'signup token SQB',
        robots: 'noindex, nofollow, noarchive',
        canonicalPath: '/signup',
        structuredData: [routePageData('/signup', 'إنشاء حساب | SQB', 'صفحة إنشاء حساب خاصة.')]
    },
    '/quiz-dynamic': {
        title: 'جلسة اختبار | SQB',
        description: 'صفحة جلسة اختبار داخلية.',
        keywords: 'جلسة اختبار SQB',
        robots: 'noindex, nofollow, noarchive',
        canonicalPath: '/quizs',
        structuredData: [routePageData('/quizs', 'جلسة اختبار | SQB', 'صفحة جلسة اختبار داخلية.')]
    },
    // Fallback for any path with no entry above — utility pages and, notably,
    // unmatched URLs (the 404 screen). noindex so mistyped/dead links never
    // enter the index, and canonical points at the homepage rather than at the
    // junk path itself.
    default: {
        title: 'SQB | بنك أسئلة SMLE وSNLE وSDLE وSPHLE وSRTLE',
        description: 'منصة SQB: بنك أسئلة SMLE للطب وSNLE للتمريض وSDLE للأسنان وSPHLE للصحة العامة وSRTLE للأشعة، مع تحليلات أداء واختبارات تدريبية.',
        keywords: 'SQB, SMLE, SNLE, SDLE, SPHLE, SRTLE, Prometric, بنك أسئلة SMLE, بنك أسئلة تمريض',
        robots: 'noindex, nofollow, noarchive',
        canonicalPath: '/',
        structuredData: [routePageData('/', 'SQB', 'منصة تحضير لاختبارات SMLE وSNLE وSDLE وSPHLE وSRTLE والبرومترك.')]
    }
};

/**
 * English overlay for the browser tab title and meta description.
 *
 * Deliberately NOT a full second SEO surface: canonical URLs, hreflang, JSON-LD
 * and the prerendered HTML stay Arabic, because each page is indexed at exactly
 * one URL and that URL's indexed language should not change based on a
 * visitor's client-side toggle. This map only fixes what an English-reading
 * visitor actually sees — the tab title and the share/description string.
 */
const enOverlay = {
    '/': {
        title: 'SQB | SMLE, SNLE, SDLE, SPHLE & SRTLE Question Bank',
        description: 'Prepare for the SMLE, SNLE, SDLE, SPHLE, SRTLE and Prometric exams with a question bank, performance analytics and practice quizzes.'
    },
    '/about': { title: 'About us | SQB', description: 'Who is behind SQB, what the platform offers, and how it helps you prepare for the SMLE, SNLE, SDLE, SPHLE and SRTLE exams.' },
    '/faq': { title: 'Frequently asked questions | SQB', description: 'Answers to the most common questions about SQB: subscriptions, the question bank, the nursing track, refunds and support.' },
    '/contact': { title: 'Contact us | SQB', description: 'Get in touch with the SQB team by email for help, feedback or billing questions.' },
    '/telegram': { title: telegramHubCopy.en.meta.title, description: telegramHubCopy.en.meta.description },
    '/privacy': { title: 'Privacy Policy | SQB', description: 'How SQB collects, uses and protects your personal data.' },
    '/terms': { title: 'Terms of Service | SQB', description: 'The terms that govern your use of the SQB platform.' },
    '/refund-policy': { title: 'Refund Policy | SQB', description: 'When and how you can request a refund for an SQB subscription.' },
    '/groups': { title: 'Group plans | SQB', description: 'Share one SQB subscription with your study group: 3 accounts for SAR 399 or 5 for SAR 599 over four months, one payment, invite links you hand out yourself.' },
    '/guides': { title: 'SMLE, SNLE & SDLE study guides | SQB', description: 'Practical guides for the Saudi Commission exams: SMLE, SNLE and SDLE study plans, high-yield topics, and how to review your wrong questions.' },
    '/exams': { title: 'Saudi licensing exams: SMLE, SNLE, SDLE, SPHLE, SRTLE | SQB', description: 'Format, blueprint, passing score, eligibility, attempts and test day for the SMLE, SNLE, SDLE, SPHLE and SRTLE, from the SCFHS applicant guides.' },
    '/mock-exam': { title: 'Free SMLE and SNLE mock exams | SQB', description: 'A short timed SMLE or SNLE mock with no account, your score by section and every answer explained.' },
    '/guides/how-to-use-a-question-bank': { title: 'How to Use a Question Bank for the SMLE & SNLE | SQB', description: 'How to use a question bank for the SMLE and SNLE, the Saudi Prometric exams: a diagnostic block, timed sets, reviewing every answer, and weighting topics.' },
    '/guides/smle-study-plan': { title: 'The 12-week SMLE study plan | SQB', description: 'A week-by-week SMLE study plan you can actually follow, built around question practice and spaced review.' },
    '/guides/wrong-questions-method': { title: 'How to review your wrong questions | SQB', description: 'A repeatable method for turning every wrong answer into a question you will never miss again.' },
    '/guides/smle-vs-prometric-differences': { title: 'SMLE vs Prometric: the exam vs the test centre | SQB', description: 'Prometric is the network of test centres, not a separate exam. The real differences between the SMLE, SNLE and SDLE, and how to adjust your study.' },
    '/guides/smle-high-yield-topics': { title: 'High-yield SMLE topics | SQB', description: 'The topics that carry the most marks in the SMLE, and how much time each one deserves.' },
    '/guides/snle-study-plan': { title: 'An 8-week SNLE study plan for nurses | SQB', description: 'A week-by-week SNLE plan built on the four official sections and their weights, with question sessions, mistake review and mock exams.' },
    '/guides/snle-high-yield-topics': { title: 'SNLE high-yield topics from the blueprint | SQB', description: 'SNLE study priorities across the four official sections and their weights, linked to the open nursing questions for each.' },
    '/guides/sdle-study-plan': { title: 'A 10-week SDLE study plan for dentistry | SQB', description: 'A ten-week SDLE plan across the five sections in the Commission’s guide: the official numbers, section weights, and simulation weeks.' },
    '/login': { title: 'Log in | SQB', description: 'Log in to your SQB account to continue studying.' },
    '/signup': { title: 'Create a free account | SQB', description: 'Create an SQB account and start practising for the SMLE, SNLE, SDLE, SPHLE and SRTLE exams.' },
    '/quizs': { title: 'Start a quiz | SQB', description: 'Choose how many questions to practise and which mode to use.' },
    '/exam': { title: 'Exam mode | SQB', description: 'An exam-style simulation inside SQB.' },
    '/suggestions': { title: 'Suggestions and ideas | SQB', description: 'Send the SQB team your suggestions.' },
    '/analysis': { title: 'Performance analytics | SQB', description: 'Your performance analytics inside SQB.' },
    '/summaries': { title: 'Study material | SQB', description: 'Topic summaries inside SQB — members-only content.' },
    '/summaries-detail': { title: 'Topic summary | SQB', description: 'A topic summary page — members-only content.' },
    '/wrong-questions': { title: 'Review your wrong questions | SQB', description: 'Review the questions you got wrong.' },
    '/signup-token': { title: 'Create an account | SQB', description: 'A personal invite link for creating an SQB account.' },
    '/quiz-dynamic': { title: 'Quiz session | SQB', description: 'An SQB quiz session.' },
    default: { title: 'SQB | SMLE, SNLE, SDLE, SPHLE & SRTLE Question Bank', description: 'Prepare for the SMLE, SNLE, SDLE, SPHLE, SRTLE and Prometric exams with a question bank and performance analytics.' }
};

function resolveRouteKey(pathname) {
    if (pathname.startsWith('/signup/')) {
        return '/signup-token';
    }

    if (/^\/quiz\/[^/]+/.test(pathname)) {
        return '/quiz-dynamic';
    }

    if (/^\/summaries\/[^/]+/.test(pathname)) {
        return '/summaries-detail';
    }

    // /questions/<specialty> and /questions/<specialty>/<slug> share the
    // placeholder above; the page itself renders the precise metadata.
    if (pathname.startsWith('/questions/')) {
        return '/questions';
    }

    if (pathname.startsWith('/past-papers/')) {
        return '/past-papers';
    }

    // Only the two real exams: any other slug is a 404 and stays noindex.
    if (/^\/mock-exam\/(smle|snle)\/?$/.test(pathname)) {
        return '/mock-exam';
    }

    // Every /exams page shares one placeholder; ExamPage.jsx then renders the
    // precise metadata for the route it resolved, the same way QuestionsHub
    // does. The prerendered HTML already carries the real tags.
    if (pathname === '/exams' || pathname.startsWith('/exams/')) {
        return '/exams';
    }

    return routeMap[pathname] ? pathname : 'default';
}

/**
 * SEO config for a pathname.
 *
 * The LANGUAGE COMES FROM THE URL, not from the visitor's toggle: /en/x is the
 * English document and /x is the Arabic one, and that has to hold no matter
 * which language the reader has selected — otherwise the page's canonical, its
 * hreflang set and its content stop agreeing, which is the exact failure this
 * whole scheme exists to fix.
 */
export function getSeoConfig(pathname = '/') {
    const { lang, path } = stripLocale(pathname);
    // /en/<something with no English twin> is not a page — the router has no
    // route for it and renders the 404. Falling through to `default` (which is
    // noindex) keeps that 404 from being dressed up in the metadata of its
    // Arabic namesake and indexed as a real page.
    const key = lang === 'en' && !hasEnglishTwin(path) ? 'default' : resolveRouteKey(path);
    const route = routeMap[key] || routeMap.default;
    const canonicalPath = route.canonicalPath || path;
    const overlay = (lang === 'en' && (enOverlay[key] || enOverlay.default)) || null;
    const title = capTitle(overlay?.title || route.title);
    const description = capDescription(overlay?.description || route.description);

    return {
        title,
        description,
        keywords: route.keywords,
        image: route.image || DEFAULT_IMAGE,
        imageAlt: route.imageAlt || title,
        url: absoluteUrl(localizedPath(canonicalPath, lang)),
        type: path === '/' ? 'website' : 'article',
        siteName: SITE_NAME,
        robots: route.robots || DEFAULT_ROBOTS,
        lang,
        locale: ogLocale(lang),
        // Every variant, including this one, each at its own URL. A route with
        // no English body published (see prerenderFor) still lists both, because
        // the React app serves /en for it either way.
        alternates: alternatesFor(canonicalPath),
        structuredData: (lang === 'en' && route.structuredDataEn) || route.structuredData || []
    };
}

/**
 * The English body for a hand-written route.
 *
 * The guide routes regenerate from guidesCopy.en; the rest come from
 * staticPrerenderEn.js. Returns null when no English body exists, and the
 * route is then simply not emitted into the English tree — publishing an
 * English URL containing Arabic prose would be worse than not publishing it.
 */
function englishPrerenderFor(path) {
    if (path === '/') {
        return enLandingHtml({
            questionsTeaser: enQuestionsTeaserHtml(),
            guidesTeaser: guidesTeaserHtml(guidesCopy.en.hub, {
                lang: 'en',
                heading: 'Study guides for the SMLE, SNLE and SDLE exams',
                intro: 'Nine complete guides, open to everyone with no account: the official SNLE nursing blueprint, how to use a question bank in the right order, study plans for the SMLE, SNLE and SDLE, reviewing your mistakes, SMLE versus Prometric, and the high-yield topics for the SMLE and SNLE.'
            })
        });
    }
    if (path === '/telegram') return telegramHubHtml('en');
    if (path === '/guides') return guidesHubHtml(guidesCopy.en.hub, { lang: 'en' });

    const guideKey = EN_GUIDE_KEYS[path];
    if (guideKey) {
        return guideArticleHtml(guidesCopy.en[guideKey], {
            lang: 'en',
            hub: guidesCopy.en.hub,
            currentPath: path
        });
    }

    return EN_PRERENDER[path] || null;
}

const EN_GUIDE_KEYS = {
    '/guides/how-to-use-a-question-bank': 'howToUseBank',
    '/guides/smle-study-plan': 'studyPlan',
    '/guides/wrong-questions-method': 'wrongQuestions',
    '/guides/smle-vs-prometric-differences': 'vsPrometric',
    '/guides/smle-high-yield-topics': 'highYield',
    '/guides/snle-study-plan': 'snleStudyPlan',
    '/guides/snle-high-yield-topics': 'snleHighYield',
    '/guides/sdle-study-plan': 'sdleStudyPlan'
};

/**
 * Prerendered routes for one language.
 *
 * The footer nav is appended rather than written into each block: it is the
 * crawler's equivalent of Footer.jsx, and it is what gives /guides (and the
 * articles below it) an internal link from every crawlable page instead of
 * none. It is generated per language so an English page's footer keeps the
 * reader in the English tree.
 */
export function getPrerenderRoutes(lang = 'ar') {
    const footerNav = siteFooterNavHtml(lang);

    return Object.entries(routeMap)
        .filter(([path, config]) => path !== 'default' && config.prerenderHtml)
        .map(([path, config]) => {
            const html = lang === 'en' ? englishPrerenderFor(path) : config.prerenderHtml;
            if (!html) return null;
            const localized = localizedPath(path, lang);
            return {
                path: localized,
                html: `${html}${footerNav}`,
                seo: getSeoConfig(localized)
            };
        })
        .filter(Boolean);
}

export { DEFAULT_IMAGE, SITE_NAME, SITE_ORIGIN };