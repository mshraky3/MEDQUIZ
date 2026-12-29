// AUTO-COPIED from my-react-app/src/i18n/copy/legal.js. Do not edit here:
// change the website's file, then run `npm run sync:copy` in mobile/.
/**
 * The legal documents and the About page, as structured data.
 *
 * Rendered by components/legal/LegalDoc.jsx. Inline markup: `**bold**` and
 * `[[/path|label]]` (or `[[https://…|label]]` for external links).
 *
 * The Arabic is a real translation of the legal text, not a gloss: these pages
 * previously showed English and Arabic stacked paragraph-by-paragraph, which is
 * unreadable in either language. The company name, commercial registration
 * number, contact details, and the names SMLE / SNLE / SCFHS / Prometric /
 * Moyasar / GDPR / CCPA stay as they are in both versions.
 */

const CONTACT_EMAIL = 'alshraky3@gmail.com';

const legalCopy = {
    ar: {
        terms: {
            title: 'شروط الاستخدام',
            updated: 'آخر تحديث: ديسمبر 2026',
            sections: [
                {
                    heading: '1. قبول الشروط',
                    blocks: [{ p: 'باستخدامك منصة SQB («الخدمة») فإنك تقبل الالتزام بشروط الاستخدام هذه. إذا كنت لا توافق عليها، فيرجى عدم استخدام الخدمة.' }],
                },
                {
                    heading: '2. وصف الخدمة',
                    blocks: [
                        { p: 'SQB منصة تعليمية تساعد الأطباء والممرضين وأطباء الأسنان ومختصي الصحة العامة وتقنيي الأشعة، وطلاب هذه التخصصات، على التحضير لاختبارات الترخيص السعودية: الطب البشري (SMLE) والتمريض (SNLE) وطب الأسنان (SDLE) والصحة العامة (SPHLE) وتقنية الأشعة (SRTLE). تقدّم الخدمة:' },
                        {
                            ul: [
                                'بنك أسئلة شامل يُحدَّث باستمرار',
                                'اختبارات تدريبية واختبارات محاكية',
                                'تحليلات أداء وتتبّعاً للتقدّم',
                                'محتوى دراسي مرتّب حسب التخصص',
                                'دروس فيديو قصيرة',
                            ],
                        },
                        { h3: 'دروس الفيديو' },
                        {
                            ul: [
                                'دروس الفيديو باللغة الإنجليزية، والتعليق الصوتي والرسوم المتحركة فيها مولَّدة بالحاسوب.',
                                'هي لمذاكرة الاختبار فقط، وليست نصيحة طبية، وقد تحتوي على أخطاء.',
                                'لا يجوز تنزيل الفيديوهات أو تسجيلها أو إعادة نشرها أو مشاركتها أو مشاركة روابطها.',
                                'قد نضيف فيديوهات أو نغيّرها أو نحذفها، وقد تكون غير متاحة أحياناً.',
                                'أول درس فيديو من كل تخصص مجاني.',
                            ],
                        },
                    ],
                },
                {
                    heading: '3. حسابات المستخدمين',
                    blocks: [
                        { p: 'للوصول إلى بعض مزايا الخدمة يلزمك إنشاء حساب. وأنت توافق على:' },
                        {
                            ul: [
                                'تقديم معلومات صحيحة وكاملة عند التسجيل',
                                'الحفاظ على سرّية كلمة المرور وبيانات حسابك',
                                'إبلاغنا فوراً بأي استخدام غير مصرّح به لحسابك',
                                'تحمّل المسؤولية عن كل نشاط يتم عبر حسابك',
                            ],
                        },
                    ],
                },
                {
                    heading: '4. الاستخدام المقبول',
                    blocks: [
                        { p: 'أنت توافق على عدم:' },
                        {
                            ul: [
                                'استخدام الخدمة لأي غرض مخالف للقانون',
                                'مشاركة بيانات دخولك مع الآخرين',
                                'نسخ محتوانا أو إعادة إنتاجه أو توزيعه دون إذن',
                                'تعطيل الخدمة أو خوادمها أو التشويش عليها',
                                'استخدام أدوات آلية للوصول إلى الخدمة دون إذن',
                                'انتحال شخصية أي فرد أو جهة',
                            ],
                        },
                    ],
                },
                {
                    heading: '5. الملكية الفكرية',
                    blocks: [
                        { p: 'كل ما تحتويه المنصة — بما في ذلك الأسئلة والتفسيرات والرسوم والشعارات والبرمجيات — مملوك لـ SQB أو لمزوّدي محتواها، ومحميّ بقوانين الملكية الفكرية.' },
                        { p: 'لا يجوز لك نسخ أي محتوى أو توزيعه أو تعديله أو اشتقاق أعمال منه دون إذن كتابي مسبق منّا.' },
                    ],
                },
                {
                    heading: '6. إخلاء مسؤولية تعليمي',
                    blocks: [
                        { p: 'المحتوى المقدَّم في المنصة لأغراض تعليمية ومعلوماتية فقط. ورغم حرصنا على دقّته وتحديثه:' },
                        {
                            ul: [
                                'SQB منصة مستقلة وليست الاختبار الرسمي، ولسنا تابعين لشركة Prometric أو الهيئة السعودية للتخصصات الصحية (SCFHS) أو أي جهة ترخيص رسمية',
                                'أسئلتنا مواد تدريبية وقد لا تطابق محتوى الاختبار الفعلي',
                                'النجاح على منصتنا لا يضمن النجاح في اختبار الترخيص الفعلي الخاص بك',
                                'على المستخدم التحقق من المعلومات عبر المصادر الرسمية',
                            ],
                        },
                    ],
                },
                {
                    heading: '7. حدود المسؤولية',
                    blocks: [{ p: 'إلى أقصى حدّ يسمح به النظام، لا تتحمّل SQB أي مسؤولية عن أضرار غير مباشرة أو عرضية أو خاصة أو تبعية أو تأديبية، ولا عن أي خسارة في الأرباح أو الإيرادات أو البيانات أو السمعة، سواء وقعت بشكل مباشر أو غير مباشر.' }],
                },
                {
                    heading: '8. الاشتراك والدفع',
                    blocks: [
                        { p: 'تعمل الخدمة بنظام مجاني محدود مع اشتراكات مدفوعة اختيارية:' },
                        {
                            ul: [
                                'يحصل كل حساب جديد على **10 أسئلة مجانية** مدى الحياة، بالإضافة إلى **أول درس من كل تخصص** في الملخصات، ويبقى ذلك متاحاً دون حد زمني.',
                                'استنفاد الأسئلة المجانية **لا يُغلق الحساب**: يظل بإمكانك تسجيل الدخول والاطلاع على تحليلاتك وتقدّمك ودروسك المجانية، ويقتصر الأثر على عدم إمكانية بدء اختبارات جديدة.',
                                'الاشتراكات الفردية: **79 ريالاً سعودياً للشهر**، أو **179 ريالاً لأربعة أشهر**، أو **299 ريالاً للسنة**.',
                                'الاشتراكات الجماعية: **399 ريالاً لثلاثة حسابات** أو **599 ريالاً لخمسة حسابات**، ومدتها أربعة أشهر. يُفعَّل حساب المشتري مباشرة، ويحصل على روابط دعوة أحادية الاستخدام لبقية المقاعد. وتنتهي جميع مقاعد المجموعة في تاريخ واحد يُحدَّد وقت الشراء، ولا يمدّد استخدام أي رابط هذا التاريخ.',
                                'قد نطرح أسعاراً ترويجية لفترات محدودة (مثل المناسبات الوطنية). الأسعار المذكورة أعلاه هي الأسعار المعتادة، والسعر الذي يظهر لك في صفحة الدفع قبل إتمام الشراء هو السعر الذي تدفعه.',
                                'أي تغيير في الأسعار لا يؤثر على مدة سبق أن دفعت ثمنها.',
                                'جميع الخطط **دفعة واحدة ولا تتجدّد تلقائياً**. لا نحفظ بيانات بطاقتك لخصم لاحق، ولن يُخصم منك أي مبلغ ما لم تقم بعملية شراء جديدة بنفسك.',
                                'المستخدمون الذين سجّلوا قبل تفعيل الاشتراك المدفوع يحتفظون بوصولهم المجاني.',
                                'الحسابات التي ينشئها المشرفون معفاة من رسوم الاشتراك.',
                                'يخضع الاسترجاع، حيثما ينطبق، لـ[[/refund-policy|سياسة الاسترجاع]] الخاصة بنا.',
                            ],
                        },
                        { p: 'تُعالَج المدفوعات بشكل آمن عبر ميسر، وهي بوابة دفع سعودية مرخّصة. نحن لا نخزّن بيانات بطاقتك كاملةً على خوادمنا.' },
                    ],
                },
                {
                    heading: '9. تعديل الخدمة',
                    blocks: [{ p: 'نحتفظ بالحق في تعديل الخدمة أو تعليقها أو إيقافها (كلياً أو جزئياً) في أي وقت، بإشعار أو بدونه، ودون أن نتحمّل مسؤولية تجاهك أو تجاه أي طرف ثالث نتيجة ذلك.' }],
                },
                {
                    heading: '10. إنهاء الحساب',
                    blocks: [{ p: 'يجوز لنا إيقاف حسابك أو إنهاء وصولك إلى الخدمة فوراً، دون إشعار مسبق أو مسؤولية، لأي سبب — بما في ذلك مخالفة هذه الشروط.' }],
                },
                {
                    heading: '11. تعديل الشروط',
                    blocks: [{ p: 'نحتفظ بالحق في تحديث هذه الشروط في أي وقت، وسننشر إشعاراً على الموقع عند إجراء تغييرات جوهرية. استمرارك في استخدام الخدمة بعد التغيير يُعدّ قبولاً بالشروط الجديدة.' }],
                },
                {
                    heading: '12. القانون الواجب التطبيق',
                    blocks: [{ p: 'تخضع هذه الشروط لأنظمة المملكة العربية السعودية وتُفسَّر وفقاً لها، دون اعتبار لقواعد تنازع القوانين.' }],
                },
                {
                    heading: '13. للتواصل',
                    blocks: [
                        { p: 'إذا كان لديك أي سؤال حول هذه الشروط، تواصل معنا:' },
                        { p: `**البريد الإلكتروني:** ${CONTACT_EMAIL}` },
                        { p: '**الكيان القانوني:** شركة دار الخبرة التجارية' },
                        { p: '**السجل التجاري:** 7040567922' },
                    ],
                },
            ],
        },

        refund: {
            title: 'سياسة الاسترجاع',
            updated: 'آخر تحديث: ديسمبر 2026',
            sections: [
                {
                    heading: '1. الاشتراك',
                    blocks: [{ p: 'تقدّم SQB اشتراكاً مدفوعاً بثلاث مدد — **شهري، 4 أشهر، وسنوي** — بالأسعار المعروضة عند الاشتراك. أما المستخدمون الذين سجّلوا قبل تفعيل الاشتراك المدفوع والحسابات التي أنشأها المشرفون، فيحتفظون بوصولهم المجاني ولا تُحتسب عليهم أي رسوم.' }],
                },
                {
                    heading: '2. شروط الاسترجاع',
                    blocks: [
                        { p: 'مهلة الاسترجاع الكامل تتناسب مع مدة الخطة نفسها، حتى لا تسمح خطة قصيرة باسترجاع شبه كامل بعد استخدامها كاملاً تقريباً:' },
                        {
                            ul: [
                                '**الخطة الشهرية:** يمكن طلب استرجاع كامل خلال **3 أيام** من تاريخ الشراء فقط.',
                                '**خطة 4 أشهر والخطة السنوية:** يمكن طلب استرجاع كامل خلال **14 يوماً** من تاريخ الشراء.',
                                'لا يشمل الاسترجاع الكامل الحساب الذي شاهد عدداً كبيراً من دروس الفيديو.',
                                'في جميع الحالات، يجب أن يكون طلب الاسترجاع بحسن نيّة، وطلبات الاسترجاع بعد انتهاء المهلة المذكورة أعلاه غير مؤهّلة عادةً، إلا في الحالات التي يوجبها نظام حماية المستهلك السعودي.',
                                'الخطط دفعة واحدة ولا تتجدّد تلقائياً (راجع [[/terms|شروط الاستخدام]])، لذلك لا يوجد تجديد لإلغائه ولن يُخصم منك أي مبلغ مستقبلاً ما لم تقم بعملية شراء جديدة بنفسك. والتوقف عن استخدام SQB وحده لا يسترجع قيمة الفترة الجارية؛ ويخضع الاسترجاع للمهل المذكورة أعلاه.',
                                'الحسابات التي حصلت على وصول مجاني (المستخدمون السابقون والحسابات التي أنشأها المشرفون) لا تُحتسب عليها رسوم، وبالتالي لا تنطبق عليها سياسة الاسترجاع.',
                            ],
                        },
                    ],
                },
                {
                    heading: '3. كيف تطلب الاسترجاع',
                    blocks: [{ p: 'يمكن إرسال طلبات الاسترجاع عبر البريد الإلكتروني باستخدام بيانات التواصل أدناه. يرجى ذكر بريد حسابك وتاريخ الشراء التقريبي، ويمكنك إضافة رقم واتساب إن رغبت بمتابعة الطلب هناك. نسعى للرد خلال 5 أيام عمل.' }],
                },
                {
                    heading: '4. معالجة المدفوعات',
                    blocks: [{ p: 'تُعالَج المدفوعات بشكل آمن عبر ميسر، وهي بوابة دفع سعودية مرخّصة. نحن لا نخزّن بيانات بطاقتك كاملةً على خوادمنا.' }],
                },
                {
                    heading: '5. القانون الواجب التطبيق',
                    blocks: [{ p: 'تخضع سياسة الاسترجاع هذه لأنظمة المملكة العربية السعودية وتُفسَّر وفقاً لها.' }],
                },
                {
                    heading: '6. للتواصل',
                    blocks: [
                        { p: 'لطلبات الاسترجاع أو الاستفسار عن هذه السياسة، تواصل معنا:' },
                        { p: `**البريد الإلكتروني:** ${CONTACT_EMAIL}` },
                        { p: '**الكيان القانوني:** شركة دار الخبرة التجارية' },
                        { p: '**السجل التجاري:** 7040567922' },
                        { p: 'اطّلع أيضاً على [[/terms|شروط الاستخدام]] و[[/privacy|سياسة الخصوصية]].' },
                    ],
                },
            ],
        },

        privacy: {
            title: 'سياسة الخصوصية',
            updated: 'آخر تحديث: ديسمبر 2026',
            sections: [
                {
                    heading: '1. مقدمة',
                    blocks: [
                        { p: 'مرحباً بك في SQB («نحن»). نلتزم بحماية معلوماتك الشخصية وحقك في الخصوصية. توضّح هذه السياسة كيف نجمع معلوماتك ونستخدمها ونفصح عنها ونحميها عند زيارتك لموقعنا (www.smle-question-bank.com) واستخدامك لخدماتنا.' },
                    ],
                },
                {
                    heading: '2. المعلومات التي نجمعها',
                    blocks: [
                        { h3: 'المعلومات الشخصية' },
                        { p: 'قد نجمع معلومات شخصية تقدّمها لنا طوعاً عند:' },
                        {
                            ul: [
                                'إنشاء حساب (الاسم والبريد الإلكتروني)',
                                'استخدام الاختبارات والتدريب (بيانات الأداء)',
                                'التواصل معنا عبر نموذج الاتصال',
                                'الاشتراك في خدماتنا',
                            ],
                        },
                        { p: 'وقد تشمل هذه المعلومات:' },
                        {
                            ul: [
                                'الاسم وعنوان البريد الإلكتروني',
                                'اسم المستخدم وكلمة المرور',
                                'بيانات أدائك وتقدّمك في الاختبارات',
                                'رقم الجوال أو واتساب (إن قدّمته)',
                            ],
                        },
                        { h3: 'المعلومات المجمَّعة تلقائياً' },
                        { p: 'عند دخولك موقعنا قد نجمع تلقائياً معلومات عن جهازك، منها نوع المتصفح وعنوان IP والمنطقة الزمنية وبعض ملفات تعريف الارتباط المخزّنة على جهازك. كما نجمع معلومات عن الصفحات التي تزورها، والدولة التي تزورنا منها، والموقع أو عبارة البحث التي أوصلتك إلينا، وكيفية تفاعلك مع الموقع. وعند إنشاء حسابك نحفظ معه طريقة وصولك إلينا ودولتك، وإجابتك عن سؤال «كيف عرفت عن SQB؟» إن أجبت.' },
                        { h3: 'تطبيق أندرويد وتسجيل الدخول بحساب Google' },
                        { p: 'يستخدم تطبيق SQB لأندرويد حسابك نفسه وبياناتك نفسها على الموقع، وتُنشأ الحسابات عبر الموقع. وإذا سجّلت الدخول بحساب Google فإننا نستخدم البريد الإلكتروني الموثَّق للحساب ومعرّف حساب Google لربطه بحسابك في SQB. ولا نعرض إعلانات ولا نستخدم معرّفات إعلانية.' },
                        { p: 'إذا انضممت من الموقع إلى برنامج مجرّبي تطبيق أندرويد فإننا نحفظ بريد حساب Google الذي تكتبه لمتجر Google Play مرتبطًا بحسابك، ونضيفه إلى قائمة الاختبار لدى Google، ولا نستخدمه إلا لهذا البرنامج. يُحذف مع حذف حسابك، ويمكنك طلب حذفه من صفحة التواصل.' },
                        { h3: 'دروس الفيديو وتقارير الأعطال' },
                        {
                            ul: [
                                '**دروس الفيديو:** ملفات الفيديو محفوظة لدى Cloudflare R2 وOracle Cloud وBackblaze، ويتصل متصفحك بها مباشرة، فتستقبل هذه الخدمات عنوان IP ونوع متصفحك.',
                                '**موضع المشاهدة:** يُحفظ موضعك في كل فيديو داخل متصفحك فقط.',
                                '**تقارير الأعطال:** عند حدوث عطل يرسل الموقع إلى فريقنا تقريراً بالبريد الإلكتروني يتضمن: الصفحة، ونص الخطأ وتفاصيله التقنية، والوقت، واسم المستخدم ورقم الحساب إن كنت مسجّلاً دخولك. ولا يتضمن التقرير محتوى الطلبات ولا كلمة المرور، وتُحجب من تلك النصوص عناوين البريد الإلكتروني، ورموز الدخول، والأكواد الواردة في الروابط.',
                            ],
                        },
                    ],
                },
                {
                    heading: '3. كيف نستخدم معلوماتك',
                    blocks: [
                        { p: 'نستخدم المعلومات التي نجمعها من أجل:' },
                        {
                            ul: [
                                'إنشاء حسابك وإدارته',
                                'تقديم تجربة اختبارات مخصّصة وتتبّع تقدّمك',
                                'تحليل خدماتنا ومحتوانا وتحسينهما',
                                'التواصل معك بشأن التحديثات والمزايا الجديدة',
                                'الحماية من الاحتيال والنشاط غير المصرّح به',
                                'الالتزام بالمتطلبات النظامية',
                            ],
                        },
                        { p: '**الأساس النظامي للمعالجة (GDPR):** نعالج بياناتك الشخصية استناداً إلى:' },
                        {
                            ul: [
                                '**الموافقة:** عند موافقتك على استخدام ملفات تعريف الارتباط',
                                '**العقد:** لتقديم الخدمات التي اشتركت فيها',
                                '**المصلحة المشروعة:** لتحسين المنصة ومنع الاحتيال',
                            ],
                        },
                    ],
                },
                {
                    heading: '4. ملفات تعريف الارتباط وتقنيات التتبّع',
                    blocks: [
                        { p: 'نستخدم ملفات تعريف الارتباط وتقنيات تتبّع مشابهة لتتبّع النشاط على موقعنا وتخزين بعض المعلومات. أنواع الملفات التي نستخدمها:' },
                        {
                            ul: [
                                '**الملفات الأساسية:** لازمة لعمل الموقع بشكل صحيح (مثل تسجيل الدخول وإدارة الجلسة)',
                                '**ملفات التحليلات:** تساعدنا على فهم كيفية تفاعل الزوّار مع الموقع',
                                '**ملفات التفضيلات:** تحفظ إعداداتك وتفضيلاتك (مثل لغة الواجهة)',
                            ],
                        },
                        { p: 'يمكنك ضبط متصفحك لرفض كل ملفات تعريف الارتباط أو لتنبيهك عند إرسال أحدها. لكن إذا لم تقبلها فقد لا تعمل بعض مزايا الموقع بشكل صحيح.' },
                        { p: '**موافقة ملفات تعريف الارتباط:** نعرض شريط موافقة عند زيارتك الأولى للموقع، ويمكنك قبول جميع الملفات أو الملفات الضرورية فقط. ويمكنك تغيير تفضيلاتك في أي وقت بحذف ملفات المتصفح ثم إعادة زيارة الموقع.' },
                    ],
                },
                {
                    heading: '5. الاحتفاظ بالبيانات',
                    blocks: [
                        { p: 'نحتفظ بمعلوماتك الشخصية طالما ظلّ حسابك نشطاً أو بالقدر اللازم لتقديم خدماتنا. وتحديداً:' },
                        {
                            ul: [
                                '**بيانات الحساب:** تُحفظ حتى تطلب حذف حسابك',
                                '**بيانات الأداء في الاختبارات:** تُحفظ طوال مدة وجود حسابك',
                                '**بيانات نموذج الاتصال:** تُحفظ حتى 12 شهراً',
                            ],
                        },
                        { h3: 'حذف الحساب' },
                        {
                            ul: [
                                '**كيف تطلب الحذف:** من صفحة [[/delete-account|حذف الحساب]] دون الحاجة إلى تسجيل الدخول، أو من تبويب «المزيد» في تطبيق SQB (يفتح الصفحة نفسها).',
                                '**ما الذي يُحذف:** بريدك واسم المستخدم وكلمة المرور وربط حساب جوجل، وسجل إجاباتك واختباراتك وتحليل أدائك وأهدافك وإنجازاتك وتقدمك في الملخصات، وسجل الدخول (عنوان IP ونوع الجهاز) وقصة النجاح وبلاغاتك عن الأسئلة.',
                                '**ما الذي يبقى:** سجلات الدفع فقط (رقم العملية والمبلغ والعملة والحالة والتاريخ والباقة) للمدة التي تلزمنا بها أنظمة الضريبة والمحاسبة في المملكة، وتُمحى منها البيانات الشخصية. وإذا سبق أن دفعت يبقى سجل الحساب فارغاً دون اسم أو بريد ويُنهى الوصول إليه.',
                                '**متى لا يتم الحذف:** لا يتم تلقائياً ما دام لديك اشتراك مدفوع ساري أو باقة جماعية تملكها ما زالت قائمة. راسلنا وتنطبق [[/refund-policy|سياسة الاسترداد]].',
                                '**نسخ خارج أنظمتنا:** طلب الحذف لا يصل إلى سجلات الجهات التي تشغّل الخدمة (مثل بوابة الدفع ومزوّد البريد والاستضافة) ولا إلى النسخ الاحتياطية لديها.',
                            ],
                        },
                    ],
                },
                {
                    heading: '6. أمن البيانات',
                    blocks: [{ p: 'نطبّق إجراءات أمنية تقنية وتنظيمية مناسبة لحماية معلوماتك الشخصية، بما في ذلك النقل الآمن للبيانات. ومع ذلك، لا توجد وسيلة نقل عبر الإنترنت أو تخزين إلكتروني آمنة بنسبة 100%.' }],
                },
                {
                    heading: '7. حقوقك',
                    blocks: [
                        { h3: 'لجميع المستخدمين' },
                        {
                            ul: [
                                'الوصول إلى بياناتك الشخصية',
                                'تصحيح البيانات غير الدقيقة',
                                'طلب حذف بياناتك',
                                'الاعتراض على معالجة بياناتك',
                            ],
                        },
                        { h3: 'حقوق GDPR (مستخدمو الاتحاد الأوروبي)' },
                        { p: 'إذا كنت مقيماً في المنطقة الاقتصادية الأوروبية، فلك حقوق إضافية:' },
                        {
                            ul: [
                                '**حق نقل البيانات:** طلب نسخة من بياناتك بصيغة قابلة للنقل',
                                '**حق التقييد:** طلب تقييد معالجة بياناتك',
                                '**حق سحب الموافقة:** سحب موافقتك في أي وقت',
                                '**حق تقديم شكوى:** رفع شكوى إلى هيئة حماية البيانات المحلية لديك',
                            ],
                        },
                        { h3: 'حقوق CCPA (مستخدمو كاليفورنيا)' },
                        { p: 'إذا كنت مقيماً في كاليفورنيا، فلك الحق في:' },
                        {
                            ul: [
                                'معرفة المعلومات الشخصية التي نجمعها عنك',
                                'معرفة ما إذا كانت معلوماتك الشخصية تُباع أو يُفصح عنها',
                                'رفض بيع معلوماتك الشخصية',
                                'الوصول إلى معلوماتك الشخصية',
                                'الحصول على الخدمة نفسها والسعر نفسه حتى عند ممارستك لحقوق الخصوصية',
                            ],
                        },
                        { h3: 'حقوقك بموجب نظام حماية البيانات الشخصية في المملكة العربية السعودية (PDPL)' },
                        { p: 'نعالج البيانات الشخصية للمستخدمين في المملكة وفق نظام حماية البيانات الشخصية السعودي ولوائحه التنفيذية. ولك، بحسب ما يقرره النظام، الحق في العلم بالغرض من جمع بياناتك وكيفية معالجتها، والوصول إليها والحصول على نسخة منها، وطلب تصحيحها، وطلب إتلافها، وسحب موافقتك متى كانت المعالجة قائمة عليها. لممارسة أيٍّ من هذه الحقوق تواصل معنا عبر البيانات الواردة في قسم «تواصل معنا» أدناه. وإن رأيت أن حقوقك لم تُراعَ فيمكنك تقديم شكوى إلى الجهة المختصة، وهي الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا).' },
                    ],
                },
                {
                    heading: '8. خصوصية الأطفال',
                    blocks: [{ p: 'خدمتنا غير موجّهة للأطفال دون سن 13 عاماً، ولا نجمع معلومات شخصية منهم عن قصد. وإذا اكتشفنا أن طفلاً دون 13 عاماً قدّم لنا معلومات شخصية، فسنحذفها فوراً.' }],
                },
                {
                    heading: '9. نقل البيانات دولياً',
                    blocks: [{ p: 'قد تُنقل معلوماتك وتُحفظ على خوادم خارج بلد إقامتك. ونحرص على وجود ضمانات كافية لحماية بياناتك عند نقلها دولياً.' }],
                },
                {
                    heading: '10. التغييرات على هذه السياسة',
                    blocks: [{ p: 'قد نحدّث سياسة الخصوصية من وقت لآخر، وسنخطرك بأي تغييرات بنشر السياسة الجديدة على هذه الصفحة وتحديث تاريخ «آخر تحديث». ونشجّعك على مراجعة هذه الصفحة دورياً.' }],
                },
                {
                    heading: '11. تواصل معنا',
                    blocks: [
                        { p: 'إذا كان لديك أي سؤال حول سياسة الخصوصية هذه، أو رغبت في ممارسة حقوقك على بياناتك، أو لديك أي ملاحظة على طريقة التعامل معها، تواصل معنا:' },
                        {
                            ul: [
                                `**البريد الإلكتروني:** ${CONTACT_EMAIL}`,
                                '**الموقع:** المملكة العربية السعودية',
                                '**الكيان القانوني:** شركة دار الخبرة التجارية — السجل التجاري: 7040567922',
                            ],
                        },
                        { p: '[[/contact|صفحة الاتصال]]' },
                    ],
                },
            ],
        },

        about: {
            title: 'من نحن',
            updated: 'SQB · بنك أسئلة SMLE وSNLE وSDLE وSPHLE وSRTLE',
            sections: [
                {
                    heading: 'من نحن',
                    blocks: [{ p: 'SQB منصة تعليمية سعودية متخصّصة في التحضير لاختبارات الهيئة السعودية للتخصصات الصحية والبرومترك، بخمسة مسارات مستقلّة: الطب البشري (SMLE) والتمريض (SNLE) وطب الأسنان (SDLE) والصحة العامة (SPHLE) وتقنية الأشعة (SRTLE). تأسّست المنصة لمساعدة طلاب وخريجي هذه التخصصات في المملكة والمنطقة العربية على اجتياز هذه الاختبارات بنجاح.' }],
                },
                {
                    heading: 'مهمتنا',
                    blocks: [{ p: 'نسعى لتوفير أفضل تجربة تحضيرية للاختبارات الطبية، عبر بنك أسئلة شامل وتحليلات متقدّمة تساعدك على تحديد نقاط قوّتك وضعفك والتركيز على ما يحتاج مراجعة فعلية.' }],
                },
                {
                    heading: 'ماذا نقدّم',
                    blocks: [
                        {
                            ul: [
                                '**بنك أسئلة شامل:** أسئلة محدّثة باستمرار تغطي جميع التخصصات.',
                                '**تحليلات مفصّلة:** تتبّع أداءك وحدّد نقاط قوّتك وضعفك.',
                                '**اختبارات متنوّعة:** من جلسات قصيرة (10 أسئلة) إلى عدد مخصّص تختاره، إضافة إلى اختبار نهائي لكل تخصص.',
                                '**تتبّع التقدّم:** تابع تطوّرك عبر الزمن بإحصائيات دقيقة.',
                                '**خمسة مسارات مستقلّة:** الطب البشري (SMLE) والتمريض (SNLE) وطب الأسنان (SDLE) والصحة العامة (SPHLE) وتقنية الأشعة (SRTLE)، لكلٍّ منها أسئلته وملخّصاته وتحليلاته.',
                                '**بداية مجانية:** 10 أسئلة مجانية وأول درس من كل تخصص، بلا حد زمني وبلا بطاقة دفع.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'لماذا SQB؟',
                    blocks: [
                        {
                            ul: [
                                '**تحديث مستمر:** يُحدَّث بنك الأسئلة بانتظام ليواكب أحدث المعايير.',
                                '**تصميم سهل الاستخدام:** واجهة بسيطة وواضحة على جميع الأجهزة.',
                                '**دعم لغتين:** المنصة متاحة بالعربية والإنجليزية بالكامل.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'آخر التحديثات',
                    blocks: [
                        { h3: 'إطلاق مسار التمريض SNLE' },
                        { p: '31 يوليو 2026 — مسار التمريض صار متاحاً بالكامل: بنك أسئلة مستقل وملخصات مصوّرة تغطي أساسيات التمريض، والتمريض الباطني والجراحي، وتمريض الأمومة والمواليد، وتمريض الأطفال، والصحة النفسية، والأدوية وحسابات الجرعات — مع تحليل أداء خاص بالمسار. اختر «تمريض» عند إنشاء حسابك.' },
                        { h3: 'صور طبية حقيقية داخل الملخصات' },
                        { p: '25 يوليو 2026 — الملخصات صارت مصوّرة بأشعة وصور مجهرية ورسوم تشريحية حقيقية — علامة الـSteeple في الخانوق، وعلامة الإبهام في التهاب لسان المزمار، والنزف فوق وتحت الجافية على الأشعة المقطعية، وبلورات النقرس تحت الضوء المستقطب. مع مخططات جديدة في كل تخصص وأسئلة تفاعلية أكثر بعد كل ملخص.' },
                        { h3: 'اختصار SQB على شاشة جوالك' },
                        { p: '25 يوليو 2026 — ثبّت SQB على الشاشة الرئيسية لجوالك وافتحه بضغطة واحدة كأي تطبيق — بدون متجر تطبيقات وبدون تحميل.' },
                        { h3: 'تحديث الأسئلة لنمط 2026 Midgard & Gameboy' },
                        { p: '15 يوليو 2026 — تمت مراجعة بنك الأسئلة وتحديثه بالكامل ليواكب أحدث نمط اختبار 2026 (Midgard & Gameboy)، لتتدرب على الأقرب لما ستراه فعلياً في الاختبار.' },
                        { h3: 'إضافة التجميعات الشهرية لشهري 5 و6' },
                        { p: '15 يوليو 2026 — انضمت التجميعات الشهرية الجديدة لشهر مايو ويونيو إلى بنك الأسئلة، بعد مراجعة وتدقيق كامل لكل سؤال.' },
                        { h3: 'تطوير وتحديث الملخصات' },
                        { p: '15 يوليو 2026 — أعدنا صياغة الملخصات وحدّثنا محتواها لتكون أكثر وضوحاً وتركيزاً على النقاط عالية الأهمية.' },
                    ],
                },
                {
                    heading: 'تواصل معنا',
                    blocks: [
                        { p: 'نرحّب بأسئلتك واقتراحاتك. يمكنك التواصل معنا عبر:' },
                        {
                            ul: [
                                `**البريد الإلكتروني:** ${CONTACT_EMAIL}`,
                                '**صفحة الاتصال:** [[/contact|اتصل بنا]]',
                            ],
                        },
                        { p: '**الموقع:** المملكة العربية السعودية' },
                        { p: 'شركة دار الخبرة التجارية · السجل التجاري: 7040567922' },
                    ],
                },
            ],
        },
    },

    en: {
        terms: {
            title: 'Terms of Service',
            updated: 'Last updated: December 2026',
            sections: [
                {
                    heading: '1. Acceptance of terms',
                    blocks: [{ p: 'By accessing and using SQB (“the Service”), you accept and agree to be bound by these Terms of Service. If you do not agree to them, please do not use the Service.' }],
                },
                {
                    heading: '2. Description of the service',
                    blocks: [
                        { p: 'SQB is an educational platform that helps doctors, nurses, dentists, public health specialists and radiologic technologists, and students in these fields, prepare for the Saudi licensing examinations: the Saudi Medical Licensing Examination (SMLE), the Saudi Nursing Licensure Examination (SNLE), the Saudi Dental Licensing Examination (SDLE), the Saudi Public Health Licensure Examination (SPHLE) and the Saudi Radiologic Technologist Licensure Examination (SRTLE). The Service provides:' },
                        {
                            ul: [
                                'Access to a comprehensive, regularly updated question bank',
                                'Quiz and practice-test functionality',
                                'Performance analytics and progress tracking',
                                'Study resources organised by specialty',
                                'Short video lessons',
                            ],
                        },
                        { h3: 'Video lessons' },
                        {
                            ul: [
                                'Video lessons are in English; the narration and animation are computer-generated.',
                                'They are for exam study only. They are not medical advice and may contain errors.',
                                'You may not download, record, re-publish or share the videos or their links.',
                                'Videos may be added, changed or removed, or be unavailable at times.',
                                'The first video lesson of every specialty is free.',
                            ],
                        },
                    ],
                },
                {
                    heading: '3. User accounts',
                    blocks: [
                        { p: 'To access certain features of the Service you must create an account. You agree to:' },
                        {
                            ul: [
                                'Provide accurate and complete information during registration',
                                'Keep your password and account details secure',
                                'Notify us immediately of any unauthorised use of your account',
                                'Accept responsibility for all activity that occurs under your account',
                            ],
                        },
                    ],
                },
                {
                    heading: '4. Acceptable use',
                    blocks: [
                        { p: 'You agree not to:' },
                        {
                            ul: [
                                'Use the Service for any unlawful purpose',
                                'Share your account credentials with others',
                                'Copy, reproduce or distribute our content without permission',
                                'Interfere with or disrupt the Service or its servers',
                                'Use automated systems to access the Service without permission',
                                'Impersonate any person or entity',
                            ],
                        },
                    ],
                },
                {
                    heading: '5. Intellectual property',
                    blocks: [
                        { p: 'All content on SQB — including but not limited to questions, explanations, graphics, logos and software — is the property of SQB or its content suppliers, and is protected by intellectual property law.' },
                        { p: 'You may not reproduce, distribute, modify or create derivative works from any content without our prior written consent.' },
                    ],
                },
                {
                    heading: '6. Educational disclaimer',
                    blocks: [
                        { p: 'The content provided on SQB is for educational and informational purposes only. While we work to keep it accurate and up to date:' },
                        {
                            ul: [
                                'SQB is an independent platform and is not the official exam. We are not affiliated with Prometric, SCFHS, or any official licensing body',
                                'Our questions are practice material and may not reflect actual exam content',
                                'Success on our platform does not guarantee success in your actual licensing exam',
                                'You should verify information against official sources',
                            ],
                        },
                    ],
                },
                {
                    heading: '7. Limitation of liability',
                    blocks: [{ p: 'To the maximum extent permitted by law, SQB shall not be liable for any indirect, incidental, special, consequential or punitive damages, nor for any loss of profits or revenue, whether incurred directly or indirectly, nor for any loss of data, use, goodwill or other intangible losses.' }],
                },
                {
                    heading: '8. Subscription and payment',
                    blocks: [
                        { p: 'The Service operates on a limited free tier with optional paid subscriptions:' },
                        {
                            ul: [
                                'Every new account receives **10 free questions** for the lifetime of the account, plus **the first lesson of every specialty** in the summaries, with no time limit on either.',
                                'Using up the free questions **does not close the account**: you can still sign in and access your analytics, your progress and your free lessons. The only effect is that new quizzes cannot be started.',
                                'Individual subscriptions: **79 SAR for one month**, **179 SAR for four months**, or **299 SAR for one year**.',
                                'Group subscriptions: **399 SAR for three accounts** or **599 SAR for five accounts**, each for four months. The purchaser’s own account is activated immediately and they receive single-use invite links for the remaining seats. All seats in a group expire on one shared date fixed at the time of purchase; claiming a link later does not extend that date.',
                                'We may run promotional prices for limited periods (for example around national occasions). The prices above are our standard prices; the price shown at checkout, before you complete your purchase, is the price you pay.',
                                'A price change does not affect a term you have already paid for.',
                                'All plans are **a single payment and do not renew automatically**. We do not retain your card details for future charges, and you will never be charged again unless you make a new purchase yourself.',
                                'Users who registered before the paid rollout are grandfathered and retain free access.',
                                'Accounts created by administrators are exempt from subscription charges.',
                                'Refunds, where applicable, are governed by our [[/refund-policy|Refund Policy]].',
                            ],
                        },
                        { p: 'Payments are processed securely through Moyasar, a licensed Saudi payment gateway. We do not store full card details on our servers.' },
                    ],
                },
                {
                    heading: '9. Service modifications',
                    blocks: [{ p: 'We reserve the right to modify, suspend or discontinue the Service (or any part of it) at any time, with or without notice. We shall not be liable to you or any third party for any such modification, suspension or discontinuation.' }],
                },
                {
                    heading: '10. Termination',
                    blocks: [{ p: 'We may terminate or suspend your account and access to the Service immediately, without prior notice or liability, for any reason — including breach of these Terms.' }],
                },
                {
                    heading: '11. Changes to these terms',
                    blocks: [{ p: 'We reserve the right to update these Terms at any time. We will notify users of significant changes by posting a notice on our website. Continued use of the Service after a change constitutes acceptance of the new Terms.' }],
                },
                {
                    heading: '12. Governing law',
                    blocks: [{ p: 'These Terms are governed by, and construed in accordance with, the laws of the Kingdom of Saudi Arabia, without regard to its conflict of law provisions.' }],
                },
                {
                    heading: '13. Contact information',
                    blocks: [
                        { p: 'If you have any questions about these Terms, please contact us at:' },
                        { p: `**Email:** ${CONTACT_EMAIL}` },
                        { p: '**Legal entity:** Dar Al Khibra Trading Co.' },
                        { p: '**Commercial registration:** 7040567922' },
                    ],
                },
            ],
        },

        refund: {
            title: 'Refund Policy',
            updated: 'Last updated: December 2026',
            sections: [
                {
                    heading: '1. Subscription',
                    blocks: [{ p: 'SQB offers a paid subscription in three terms — **monthly, 4-month, and annual** — at the prices shown at checkout. Users who registered before the paid rollout, and admin-created accounts, retain free access and are not billed.' }],
                },
                {
                    heading: '2. Refund terms',
                    blocks: [
                        { p: 'The full-refund window scales with the plan\'s own term, so a short plan cannot be refunded almost in full after being used nearly to the end:' },
                        {
                            ul: [
                                '**Monthly plan:** a full refund may be requested within **3 days** of purchase.',
                                '**4-month and annual plans:** a full refund may be requested within **14 days** of purchase.',
                                'The full refund does not cover an account that has already watched many of the video lessons.',
                                'In all cases the request must be made in good faith, and requests made after the window above are generally not eligible, except where required by applicable Saudi consumer protection law.',
                                'Plans are a single payment and do not renew automatically (see the [[/terms|Terms of Service]]), so there is no renewal to cancel and you will not be charged again unless you make a new purchase yourself. Simply ceasing to use SQB does not by itself refund the current active period; refunds follow the windows above.',
                                'Accounts that received access for free (grandfathered users and admin-created accounts) are not billed and are therefore not eligible for refunds.',
                            ],
                        },
                    ],
                },
                {
                    heading: '3. How to request a refund',
                    blocks: [{ p: 'Refund requests can be submitted by email using the contact details below. Please include your account email and the approximate date of purchase; you may add a WhatsApp number if you would like us to follow up there. We aim to respond within 5 business days.' }],
                },
                {
                    heading: '4. Payment processing',
                    blocks: [{ p: 'Payments are processed securely through Moyasar, a licensed Saudi payment gateway. We do not store full card details on our servers.' }],
                },
                {
                    heading: '5. Governing law',
                    blocks: [{ p: 'This Refund Policy is governed by, and construed in accordance with, the laws of the Kingdom of Saudi Arabia.' }],
                },
                {
                    heading: '6. Contact information',
                    blocks: [
                        { p: 'For refund requests or questions about this policy, contact us at:' },
                        { p: `**Email:** ${CONTACT_EMAIL}` },
                        { p: '**Legal entity:** Dar Al Khibra Trading Co.' },
                        { p: '**Commercial registration:** 7040567922' },
                        { p: 'See also our [[/terms|Terms of Service]] and [[/privacy|Privacy Policy]].' },
                    ],
                },
            ],
        },

        privacy: {
            title: 'Privacy Policy',
            updated: 'Last updated: December 2026',
            sections: [
                {
                    heading: '1. Introduction',
                    blocks: [{ p: 'Welcome to SQB (“we”, “our”, “us”). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose and safeguard your information when you visit our website (www.smle-question-bank.com) and use our services.' }],
                },
                {
                    heading: '2. Information we collect',
                    blocks: [
                        { h3: 'Personal information' },
                        { p: 'We may collect personal information that you voluntarily provide when you:' },
                        {
                            ul: [
                                'Register for an account (name and email address)',
                                'Use our quiz and practice features (performance data)',
                                'Contact us through our contact form',
                                'Subscribe to our services',
                            ],
                        },
                        { p: 'This information may include:' },
                        {
                            ul: [
                                'Name and email address',
                                'Username and password',
                                'Quiz performance and progress data',
                                'Phone / WhatsApp number (if provided)',
                            ],
                        },
                        { h3: 'Automatically collected information' },
                        { p: 'When you access our website we may automatically collect certain information about your device, including your browser, IP address, time zone and some of the cookies installed on your device. We also collect information about the pages you visit, the country you visit from, the site or search terms that referred you to us, and how you interact with our website. When you create an account we store with it how you reached us, your country, and your answer to “Where did you hear about SQB?” if you give one.' },
                        { h3: 'Android app and Google sign-in' },
                        { p: 'The SQB Android app uses the same SQB account and the same data as the website, and accounts are created on the website. If you sign in with Google, we use the verified e-mail address of your Google account and Google’s account identifier to link it to your SQB account. We do not show advertisements and do not use advertising identifiers.' },
                        { p: 'If you join the Android app tester programme on the website, we store the Google Play account e-mail you type, linked to your SQB account, add it to the test list held by Google, and use it only for that programme. It is deleted when your account is deleted, and you can ask us to delete it from the contact page.' },
                        { h3: 'Video lessons and error reports' },
                        {
                            ul: [
                                '**Video lessons:** the video files are stored with Cloudflare R2, Oracle Cloud and Backblaze, and your browser connects to them directly, so those services receive your IP address and browser type.',
                                '**Your place in a video:** saved in your browser only.',
                                '**Error reports:** when something fails, the site e-mails our team a report with the page, the error text and technical details, the time, and your username and account number if you are signed in. The report contains no request contents and no password. In those texts, e-mail addresses, sign-in tokens and access codes in links are masked.',
                            ],
                        },
                    ],
                },
                {
                    heading: '3. How we use your information',
                    blocks: [
                        { p: 'We use the information we collect to:' },
                        {
                            ul: [
                                'Create and manage your account',
                                'Provide a personalised quiz experience and track your progress',
                                'Analyse and improve our services and content',
                                'Communicate with you about updates and features',
                                'Protect against fraudulent or unauthorised activity',
                                'Comply with legal obligations',
                            ],
                        },
                        { p: '**Legal basis for processing (GDPR):** we process your personal data on the basis of:' },
                        {
                            ul: [
                                '**Consent:** when you agree to cookie usage',
                                '**Contract:** to provide the services you have subscribed to',
                                '**Legitimate interest:** to improve our platform and prevent fraud',
                            ],
                        },
                    ],
                },
                {
                    heading: '4. Cookies and tracking technologies',
                    blocks: [
                        { p: 'We use cookies and similar tracking technologies to track activity on our website and store certain information. The types of cookie we use are:' },
                        {
                            ul: [
                                '**Essential cookies:** required for the website to function properly (e.g. authentication, session management)',
                                '**Analytics cookies:** help us understand how visitors interact with our website',
                                '**Preference cookies:** remember your settings and preferences (e.g. your language)',
                            ],
                        },
                        { p: 'You can instruct your browser to refuse all cookies, or to tell you when a cookie is being sent. If you do not accept cookies, however, some features of our website may not work properly.' },
                        { p: '**Cookie consent:** we display a cookie consent banner on your first visit. You can accept all cookies or only the essential ones, and you can change your choice at any time by clearing your browser cookies and revisiting the site.' },
                    ],
                },
                {
                    heading: '5. Data retention',
                    blocks: [
                        { p: 'We retain your personal information for as long as your account is active, or as needed to provide our services. Specifically:' },
                        {
                            ul: [
                                '**Account data:** retained until you request account deletion',
                                '**Quiz performance data:** retained for the lifetime of your account',
                                '**Contact form data:** retained for up to 12 months',
                            ],
                        },
                        { h3: 'Deleting your account' },
                        {
                            ul: [
                                '**How to ask:** from the [[/delete-account|Delete account]] page, no sign-in needed, or from the “More” tab in the SQB app (it opens the same page).',
                                '**What is deleted:** your e-mail, username, password and linked Google sign-in, your answer history, quizzes, performance analysis, goals, achievements and summary progress, your sign-in history (IP address and device type), any success story, and your question reports.',
                                '**What is kept:** payment records only (reference, amount, currency, status, date, plan), for the period Saudi tax and accounting rules require; personal data is removed from them. If you ever paid, the account record stays as an empty shell with no name or e-mail, and access to it is ended.',
                                '**When deletion is not done:** it is not done automatically while you have paid time still running or own a group plan that is still active. E-mail us and our [[/refund-policy|Refund Policy]] applies.',
                                '**Copies outside our systems:** a deletion request does not reach the logs of the services that run SQB (for example the payment gateway, e-mail provider and hosting) or their backups.',
                            ],
                        },
                    ],
                },
                {
                    heading: '6. Data security',
                    blocks: [{ p: 'We implement appropriate technical and organisational security measures to protect your personal information, including secure data transmission. However, no method of transmission over the internet or of electronic storage is 100% secure.' }],
                },
                {
                    heading: '7. Your rights',
                    blocks: [
                        { h3: 'For all users' },
                        {
                            ul: [
                                'Access your personal data',
                                'Correct inaccurate data',
                                'Request deletion of your data',
                                'Object to the processing of your data',
                            ],
                        },
                        { h3: 'GDPR rights (EU/EEA users)' },
                        { p: 'If you are a resident of the European Economic Area (EEA), you have additional rights:' },
                        {
                            ul: [
                                '**Right to data portability:** request a copy of your data in a portable format',
                                '**Right to restriction:** request that processing of your data be restricted',
                                '**Right to withdraw consent:** withdraw your consent at any time',
                                '**Right to lodge a complaint:** file a complaint with your local data protection authority',
                            ],
                        },
                        { h3: 'CCPA rights (California users)' },
                        { p: 'If you are a California resident, you have the right to:' },
                        {
                            ul: [
                                'Know what personal information is collected about you',
                                'Know whether your personal information is sold or disclosed',
                                'Say no to the sale of personal information',
                                'Access your personal information',
                                'Receive equal service and pricing, even if you exercise your privacy rights',
                            ],
                        },
                        { h3: 'Rights under the Saudi Personal Data Protection Law (PDPL)' },
                        { p: 'We process the personal data of users in Saudi Arabia in line with the Saudi Personal Data Protection Law (PDPL) and its implementing regulations. Under the PDPL you have, as the law provides, the right to be informed of why your data is collected and how it is processed, to access it and obtain a copy, to ask for it to be corrected, to ask for it to be destroyed, and to withdraw your consent where processing relies on it. To exercise any of these rights, contact us using the details in “Contact us” below. If you believe your rights have not been respected, you may complain to the competent authority, the Saudi Data and Artificial Intelligence Authority (SDAIA).' },
                    ],
                },
                {
                    heading: '8. Children’s privacy',
                    blocks: [{ p: 'Our service is not intended for children under 13 years of age, and we do not knowingly collect personal information from them. If we discover that a child under 13 has provided us with personal information, we will delete it immediately.' }],
                },
                {
                    heading: '9. International data transfers',
                    blocks: [{ p: 'Your information may be transferred to, and held on, servers located outside your country of residence. We ensure that adequate safeguards are in place to protect your data when it is transferred internationally.' }],
                },
                {
                    heading: '10. Changes to this policy',
                    blocks: [{ p: 'We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the “Last updated” date. We encourage you to review this page periodically.' }],
                },
                {
                    heading: '11. Contact us',
                    blocks: [
                        { p: 'If you have any questions about this Privacy Policy, wish to exercise your data rights, or have concerns about how your data is handled, please contact us at:' },
                        {
                            ul: [
                                `**Email:** ${CONTACT_EMAIL}`,
                                '**Location:** Saudi Arabia',
                                '**Legal entity:** Dar Al Khibra Trading Co. — Commercial registration: 7040567922',
                            ],
                        },
                        { p: '[[/contact|Contact us page]]' },
                    ],
                },
            ],
        },

        about: {
            title: 'About us',
            updated: 'SQB · SMLE, SNLE, SDLE, SPHLE & SRTLE Question Bank',
            sections: [
                {
                    heading: 'Who we are',
                    blocks: [{ p: 'SQB is a Saudi educational platform dedicated to preparing candidates for the SCFHS licensing and Prometric exams, across five independent tracks: medicine (SMLE), nursing (SNLE), dentistry (SDLE), public health (SPHLE) and radiology (SRTLE). It was built to help students and graduates of these fields in Saudi Arabia and the wider region pass those exams.' }],
                },
                {
                    heading: 'Our mission',
                    blocks: [{ p: 'To deliver the best exam-prep experience available, through a comprehensive question bank and advanced analytics that show you exactly where you are strong, where you are weak, and what actually needs revising.' }],
                },
                {
                    heading: 'What we offer',
                    blocks: [
                        {
                            ul: [
                                '**A comprehensive question bank:** continuously updated questions across every specialty.',
                                '**Detailed analytics:** track your performance and identify your strengths and weaknesses.',
                                '**Varied quizzes:** from short 10-question sessions to any custom length, plus a full final exam per specialty.',
                                '**Progress tracking:** monitor your improvement over time with precise statistics.',
                                '**Five independent tracks:** Medicine (SMLE), Nursing (SNLE), Dentistry (SDLE), Public Health (SPHLE) and Radiology (SRTLE), each with its own questions, summaries and analytics.',
                                '**A free start:** 10 free questions and the first lesson of every specialty, with no time limit and no payment card.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'Why SQB?',
                    blocks: [
                        {
                            ul: [
                                '**Kept up to date:** the question bank is updated regularly to match the latest standards.',
                                '**Easy to use:** a simple, clear interface on every device.',
                                '**Fully bilingual:** the whole platform is available in Arabic and English.',
                            ],
                        },
                    ],
                },
                {
                    heading: 'Recent updates',
                    blocks: [
                        { h3: 'The SNLE nursing track is live' },
                        { p: '31 July 2026 — The nursing track is now fully available: a standalone question bank and illustrated summaries covering nursing fundamentals, medical-surgical nursing, maternal and newborn nursing, paediatric nursing, mental health, and pharmacology with dosage calculations — plus performance analytics specific to the track. Choose “Nursing” when you create your account.' },
                        { h3: 'Real medical imaging inside the summaries' },
                        { p: '25 July 2026 — The summaries are now illustrated with genuine radiographs, micrographs and anatomical figures — the steeple sign in croup, the thumb sign in epiglottitis, extradural and subdural haemorrhage on CT, and gout crystals under polarised light. Plus new diagrams in every specialty and more interactive questions after each summary.' },
                        { h3: 'An SQB shortcut on your phone screen' },
                        { p: '25 July 2026 — Add SQB to your phone’s home screen and open it in a single tap like any app — no app store, no download.' },
                        { h3: 'Questions updated to the 2026 Midgard & Gameboy format' },
                        { p: '15 July 2026 — The question bank has been fully reviewed and updated to the latest 2026 exam format (Midgard & Gameboy), so you practise on what is closest to what you will actually see.' },
                        { h3: 'May and June monthly collections added' },
                        { p: '15 July 2026 — The new May and June monthly collections have joined the question bank, after a full review and verification of every question.' },
                        { h3: 'Summaries rewritten and updated' },
                        { p: '15 July 2026 — We rewrote the summaries and refreshed their content so they are clearer and more focused on the high-yield points.' },
                    ],
                },
                {
                    heading: 'Contact us',
                    blocks: [
                        { p: 'We welcome your questions and suggestions. You can reach us at:' },
                        {
                            ul: [
                                `**Email:** ${CONTACT_EMAIL}`,
                                '**Contact page:** [[/contact|Contact us]]',
                            ],
                        },
                        { p: '**Location:** Saudi Arabia' },
                        { p: 'Dar Al Khibra Trading Co. · Commercial registration: 7040567922' },
                    ],
                },
            ],
        },
    },
};

export default legalCopy;
