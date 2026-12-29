// AUTO-COPIED from my-react-app/src/i18n/copy/auth.js. Do not edit here:
// change the website's file, then run `npm run sync:copy` in mobile/.
/**
 * Login, signup and password-reset copy.
 *
 * Error strings live here too — an English-reading user who mistypes a password
 * must not get an Arabic error back. Messages the SERVER returns are still
 * shown as-is; only the client-side validation and the fallbacks are localised.
 */
const authCopy = {
    ar: {
        login: {
            pill: 'مرحباً بعودتك',
            title: 'تسجيل الدخول',
            subtitle: 'استكمل رحلتك التدريبية وتابع تقدمك',
            sessionExpired: 'انتهت جلسة الدخول الخاصة بك أو قام مستخدم آخر بتسجيل الدخول بهذا الحساب. الرجاء تسجيل الدخول مرة أخرى.',
            emailLabel: 'البريد الإلكتروني',
            emailPlaceholder: 'البريد الإلكتروني',
            passwordLabel: 'كلمة المرور',
            passwordPlaceholder: 'كلمة المرور',
            showPassword: 'إظهار كلمة المرور',
            hidePassword: 'إخفاء كلمة المرور',
            forgot: 'نسيت كلمة المرور؟',
            submit: 'تسجيل الدخول',
            submitting: 'جاري تسجيل الدخول...',
            noAccount: 'لا تملك حساباً؟',
            signupLink: 'إنشاء حساب مجاني',

            dividerOr: 'أو',
            oauthError: 'تعذر تسجيل الدخول. يرجى المحاولة مرة أخرى.',
            // صفحة الدخول تسجّل الدخول فقط، ولا تنشئ حساباً. إذا لم يكن لحساب
            // جوجل هذا حساب لدينا، نقول ذلك ونشير إلى صفحة إنشاء الحساب.
            googleNoAccount: 'لا يوجد حساب مرتبط بحساب جوجل هذا.',
            googleNoAccountCta: 'أنشئ حساباً جديداً',

            requiredFieldsError: 'يرجى إدخال البريد الإلكتروني وكلمة المرور.',
            accountInUseError: 'هذا الحساب مستخدم حالياً على جهاز أو متصفح آخر. يرجى الانتظار 30 دقيقة أو تسجيل الخروج من الجهاز الآخر.',
            credentialsError: 'البريد الإلكتروني أو كلمة المرور غير صحيحة. حاول مرة أخرى.',
            accountDeletedError: 'تم حذف حسابك لعدم إضافة بريد إلكتروني بعد 3 محاولات. يمكنك إنشاء حساب جديد.',
            acceptTermsError: 'تعذر قبول الشروط. يرجى المحاولة مرة أخرى.',

            popupTitle: 'تجديد الاشتراك',
            popupBody: 'انتهى اشتراكك أو أنك مستخدم جديد؟ يرجى التواصل معنا لإعادة التفعيل.',
            close: 'إغلاق',
            contactUs: 'تواصل معنا للاشتراك',
            contactSupport: 'تواصل مع الدعم',
            supportSubject: 'دعم تسجيل الدخول',
            supportBody: 'مرحباً، أحتاج مساعدة في تسجيل الدخول إلى حسابي.',
        },

        terms: {
            title: 'شروط الاستخدام',
            accept: 'أوافق على شروط الاستخدام',
            continue: 'متابعة',
            sections: [
                { heading: 'هدف المنصة', body: 'جميع الأسئلة والمواد المتاحة هنا جُمعت بجهود طلابية فردية ولا ترتبط بأي جهة تعليمية أو صحية رسمية، ومنها الهيئة السعودية للتخصصات الصحية (SCFHS) وPrometric، وSQB ليست الاختبار الرسمي. الغرض منها تعليمي بحت للمراجعة والتحضير.' },
                { heading: 'تنبيه حول الدقة', body: 'نبذل قصارى جهدنا للحفاظ على دقة المحتوى، لكن قد توجد أخطاء أو معلومات ناقصة. لا نضمن صحة أو اكتمال أو موثوقية أي مادة، ويجب الرجوع للمصادر الرسمية عند الاستعداد للاختبارات.' },
                { heading: 'سياسات الحساب', body: 'أنت مسؤول عن سرية بيانات الدخول. يمنع مشاركة الحساب مع أشخاص غير مصرح لهم، وللإدارة الحق في إيقاف أو حذف أي حساب مخالف.' },
            ],
            prohibitedHeading: 'سلوكيات محظورة',
            prohibited: [
                'تحميل أو نسخ المحتوى دون إذن كتابي من إدارة المنصة.',
                'استخدام أدوات آلية لجمع أو نسخ الأسئلة.',
                'تزييف الهوية أو الانتحال عند استخدام الخدمة.',
            ],
            sectionsAfter: [
                { heading: 'الملكية الفكرية', body: 'جميع المحتوى محمي بحقوق الملكية الفكرية، وأي استخدام غير مصرح به يعرض صاحبه للمساءلة.' },
                { heading: 'حدود المسؤولية', body: 'لا تتحمل المنصة أو القائمون عليها أي مسؤولية عن أضرار مباشرة أو غير مباشرة ناتجة عن استخدامك للموقع أو اعتمادك على المحتوى.' },
            ],
            closing: 'باستخدامك لهذه الخدمة فأنت تقر بقراءة الشروط والموافقة عليها بالكامل.',
        },

        signup: {
            pillInvite: 'إنشاء حساب',
            pillFree: '🎁 10 أسئلة مجانية',
            pillSeat: '👥 مقعد في مجموعة',
            titleInvite: 'أنشئ حسابك',
            titleFree: 'أنشئ حسابك',
            titleSeat: 'فعّل مقعدك',
            subtitleInvite: 'أنشئ حسابك المجاني ثم ابدأ اختباراً سريعاً من 10 أسئلة',
            subtitleFree: 'أدخل بياناتك أدناه للمتابعة',
            subtitleSeat: 'أحدهم اشترى لك مقعداً — أنشئ حسابك ليصبح اشتراكك مفعّلاً فوراً',
            subtitleOtpInvite: (email) => `أدخل رمز التحقق المرسل إلى ${email}`,
            subtitleOtpFree: (email) => `أدخل الرمز المرسل إلى ${email} لتفعيل حسابك`,

            freeCalloutTitle: '10 أسئلة مجانية + أول درس من كل تخصص',
            freeCalloutBody: 'بدون بطاقة دفع وبدون التزام — وحسابك يبقى مفتوحاً لك دائماً حتى بعد انتهاء الأسئلة المجانية.',

            seatCalloutTitle: 'اشتراكك مدفوع مسبقاً',
            seatCalloutBody: (date) => `وصول كامل لبنك الأسئلة والملخصات حتى ${date}. اختر مسارك الدراسي بنفسك أدناه.`,

            trackLockedPrefix: 'مسار الدراسة:',
            trackLockedSuffix: '— محدَّد مسبقاً في رابط الدعوة.',
            trackLabel: 'مسارك الدراسي',
            trackUnset: 'لم يُحدَّد بعد',
            trackChange: 'تغيير',
            trackChoose: 'اختر الآن',

            emailLabel: 'البريد الإلكتروني',
            emailPlaceholder: 'أدخل بريدك الإلكتروني',
            passwordLabel: 'كلمة المرور',
            passwordPlaceholder: '8 أحرف على الأقل',
            confirmLabel: 'تأكيد كلمة المرور',
            confirmPlaceholder: 'أعد كتابة كلمة المرور',
            examDateLabel: 'موعد اختبارك',
            examDateOptional: '(اختياري)',
            examDateHint: 'إن كنت تعرفه — سنذكّرك به تدريجياً مع اقترابه. يمكنك إضافته أو تغييره لاحقاً من لوحتك.',
            agreePrefix: 'أوافق على',
            termsLink: 'شروط الاستخدام',
            and: 'و',
            privacyLink: 'سياسة الخصوصية',
            submitInvite: 'إنشاء الحساب',
            submitSeat: 'تفعيل مقعدي',
            submitFree: 'إرسال رمز التحقق',
            creatingAccount: 'جاري إنشاء الحساب...',
            sending: 'جاري الإرسال...',
            haveAccount: 'لديك حساب بالفعل؟',
            loginLink: 'تسجيل الدخول',
            troubleQuestion: 'تواجه مشكلة؟',
            contactSupport: 'تواصل مع الدعم',

            // كان يعنون الحقول تحته حين كانت ظاهرة دائماً؛ الآن يعنون زراً واحداً.
            dividerOr: 'أو',
            emailInstead: 'التسجيل بالبريد الإلكتروني',
            oauthError: 'تعذر إنشاء الحساب عبر جوجل. حاول مرة أخرى.',

            otpLabel: 'رمز التحقق',
            otpPlaceholder: 'أدخل الرمز المكون من 6 أرقام',
            otpSpamHintBefore: '⚠️ إذا لم تجد الرمز في بريدك، تحقّق من مجلد',
            otpSpamFolder: 'الرسائل غير المرغوب فيها (Spam)',
            otpSpamOr: 'أو',
            otpTrashFolder: 'المهملات',
            otpSubmit: 'تأكيد وبدء المذاكرة',
            changeEmail: 'تغيير البريد الإلكتروني',
            noCode: 'لم يصلك الرمز؟',
            resend: 'أعد الإرسال',
            resendCooldown: (s) => `إعادة الإرسال بعد ${s} ثانية`,

            successTitle: 'تم إنشاء الحساب بنجاح!',
            successFree: 'لديك الآن 10 أسئلة مجانية، وأول درس من كل تخصص مفتوح لك دائماً 🎉',
            successInvite: 'حسابك جاهز — ابدأ من أول اختبار 🎉',
            successSeat: 'تم تفعيل مقعدك — لديك وصول كامل لبنك الأسئلة والملخصات 🎉',
            successRedirect: 'جاري تسجيل دخولك وتحويلك للمنصة...',
            createdFallback: 'تم إنشاء الحساب بنجاح! يمكنك تسجيل الدخول الآن.',

            validatingLink: 'جاري التحقق من الرابط...',
            invalidLinkTitle: 'رابط الدعوة غير صالح',
            invalidLinkBody: 'انتهت صلاحية هذا الرابط أو تم استخدامه من قبل. يمكنك إنشاء حساب عادي الآن والبدء بـ 10 أسئلة مجانية.',
            invalidLinkCta: 'إنشاء حساب والبدء مجاناً',
            // Reasons specific to a PAID group seat — "used" and "expired" need
            // different answers from whoever sent the link.
            seatReasons: {
                malformed: 'الرابط غير مكتمل. تأكد من نسخه كاملاً كما وصلك.',
                not_found: 'لم نتعرّف على هذا الرابط. تأكد منه مع من أرسله لك.',
                already_claimed: 'تم استخدام هذا الرابط لإنشاء حساب من قبل. اطلب رابطاً آخر ممن أرسله لك.',
                expired: 'انتهى اشتراك هذه المجموعة، ولم يعد الرابط صالحاً.',
                error: 'تعذّر التحقق من الرابط الآن. حاول مرة أخرى بعد قليل.',
            },
            invalidLinkThinkError: 'تعتقد أن هذا خطأ؟',

            errTrackFirst: 'يرجى اختيار مسارك الدراسي أولاً',
            errAllFields: 'جميع الحقول مطلوبة',
            errEmail: 'يرجى إدخال بريد إلكتروني صحيح',
            errPasswordLength: 'كلمة المرور يجب أن تكون 8 أحرف على الأقل',
            errPasswordMatch: 'كلمات المرور غير متطابقة',
            errTerms: 'يجب الموافقة على شروط الاستخدام للمتابعة',
            errOtpLength: 'يرجى إدخال الرمز المكون من 6 أرقام',
            errSendOtp: 'فشل إرسال رمز التحقق. حاول مرة أخرى.',
            errCreate: 'فشل في إنشاء الحساب',
        },

        // Shared by Signup (every entry path but an invite link, which already
        // carries its own track) and Login (a brand-new Google identity signing
        // in via /login must still choose, same as any other new account).
        trackModal: {
            eyebrow: 'الخطوة الأولى',
            title: 'ما تخصصك: طب بشري أم تمريض أم طب أسنان أم أشعة أم صحة عامة؟',
            body: 'اختيارك يحدّد بنك الأسئلة والملخصات وتحليل الأداء الذي ستستخدمه. اختر بدقّة — لا يمكن تغييره لاحقاً إلا عبر الدعم.',
            confirm: (label) => `متابعة كـ«${label}»`,
            confirmEmpty: 'اختر مسارك للمتابعة',
            note: 'اخترت المسار الخطأ؟ راسل الدعم قبل الاشتراك ونحوّل حسابك مجاناً.',
        },

        // The optional question at sign-up (HeardFrom.jsx). The keys are the ones
        // backend/services/funnelContext.js accepts.
        heardFrom: {
            title: 'كيف عرفت عن SQB؟',
            optional: '(اختياري)',
            options: [
                ['google', 'جوجل'],
                ['ai', 'ChatGPT أو ذكاء اصطناعي آخر'],
                ['telegram', 'تيليجرام'],
                ['tiktok', 'تيك توك'],
                ['whatsapp', 'واتساب'],
                ['friend', 'صديق أو زميل'],
                ['other', 'غير ذلك'],
            ],
        },

        forgot: {
            pill: 'استعادة الحساب',
            title: 'نسيت كلمة المرور؟',
            subtitleEmail: 'أدخل بريدك الإلكتروني لاستقبال رمز التحقق',
            subtitleOtp: 'أدخل الرمز المرسل إلى بريدك الإلكتروني',
            subtitlePassword: 'أدخل كلمة المرور الجديدة',
            emailLabel: 'البريد الإلكتروني',
            emailPlaceholder: 'أدخل بريدك الإلكتروني',
            sendOtp: 'إرسال رمز التحقق',
            sending: 'جاري الإرسال...',
            backToLogin: 'العودة لتسجيل الدخول',
            otpLabel: 'رمز التحقق',
            otpPlaceholder: 'أدخل الرمز المكون من 6 أرقام',
            otpSentTo: 'تم إرسال الرمز إلى:',
            spamHintBefore: '⚠️ إذا لم تجد الرمز، تحقّق من مجلد',
            spamFolder: 'الرسائل غير المرغوب فيها (Spam)',
            spamOr: 'أو',
            trashFolder: 'المهملات',
            next: 'التالي',
            changeEmail: 'تغيير البريد الإلكتروني',
            newPasswordLabel: 'كلمة المرور الجديدة',
            newPasswordPlaceholder: '8 أحرف على الأقل',
            confirmLabel: 'تأكيد كلمة المرور',
            confirmPlaceholder: 'أعد إدخال كلمة المرور',
            submit: 'تغيير كلمة المرور',
            submitting: 'جاري التغيير...',
            done: 'تم تغيير كلمة المرور بنجاح',

            errEmailRequired: 'يرجى إدخال البريد الإلكتروني',
            errEmailInvalid: 'يرجى إدخال بريد إلكتروني صحيح',
            errSendFailed: 'فشل إرسال الرمز. حاول مرة أخرى.',
            errOtpLength: 'يرجى إدخال الرمز المكون من 6 أرقام',
            errAllFields: 'يرجى ملء جميع الحقول',
            errPasswordLength: 'كلمة المرور يجب أن تكون 8 أحرف على الأقل',
            errPasswordMatch: 'كلمتا المرور غير متطابقتين',
            errResetFailed: 'فشل تغيير كلمة المرور. حاول مرة أخرى.',
        },
    },

    en: {
        login: {
            pill: 'Welcome back',
            title: 'Log in',
            subtitle: 'Pick up your preparation and keep your progress moving',
            sessionExpired: 'Your session ended, or someone else signed in to this account. Please log in again.',
            emailLabel: 'Email address',
            emailPlaceholder: 'Email address',
            passwordLabel: 'Password',
            passwordPlaceholder: 'Password',
            showPassword: 'Show password',
            hidePassword: 'Hide password',
            forgot: 'Forgotten your password?',
            submit: 'Log in',
            submitting: 'Logging in…',
            noAccount: 'Do not have an account?',
            signupLink: 'Create a free account',

            dividerOr: 'or',
            oauthError: 'Could not sign in. Please try again.',
            // The login page signs people in; it does not open accounts. When
            // Google verifies someone we have no account for, say so and point
            // at the page that does open one.
            googleNoAccount: 'No account is linked to that Google account.',
            googleNoAccountCta: 'Create an account',

            requiredFieldsError: 'Please enter your email address and password.',
            accountInUseError: 'This account is currently in use on another device or browser. Wait 30 minutes, or log out on the other device.',
            credentialsError: 'That email address or password is not correct. Please try again.',
            accountDeletedError: 'Your account was deleted because no email address was added after 3 attempts. You can create a new account.',
            acceptTermsError: 'We could not record your acceptance of the terms. Please try again.',

            popupTitle: 'Renew your subscription',
            popupBody: 'Has your subscription ended, or are you a new user? Get in touch and we will reactivate it.',
            close: 'Close',
            contactUs: 'Contact us to subscribe',
            contactSupport: 'Contact support',
            supportSubject: 'Login support',
            supportBody: 'Hello, I need help logging in to my account.',
        },

        terms: {
            title: 'Terms of Use',
            accept: 'I agree to the Terms of Use',
            continue: 'Continue',
            sections: [
                { heading: 'What this platform is for', body: 'Every question and all material here was collected through individual student effort and is not connected to any official educational or health authority, including SCFHS and Prometric. SQB is not the official exam. It is purely educational, for revision and preparation.' },
                { heading: 'A note on accuracy', body: 'We do our best to keep the content accurate, but errors and gaps are possible. We do not guarantee that any material is correct, complete or reliable, and you should consult official sources when preparing for your exam.' },
                { heading: 'Account rules', body: 'You are responsible for keeping your login details private. Sharing your account with unauthorised people is not allowed, and we may suspend or delete any account that breaks this rule.' },
            ],
            prohibitedHeading: 'What is not allowed',
            prohibited: [
                'Downloading or copying the content without written permission from the platform.',
                'Using automated tools to scrape or copy the questions.',
                'Falsifying your identity or impersonating someone else while using the service.',
            ],
            sectionsAfter: [
                { heading: 'Intellectual property', body: 'All content is protected by intellectual property rights, and any unauthorised use exposes the user to liability.' },
                { heading: 'Limitation of liability', body: 'Neither the platform nor those who run it accept liability for any direct or indirect damage arising from your use of the site or your reliance on its content.' },
            ],
            closing: 'By using this service you confirm that you have read these terms and accept them in full.',
        },

        signup: {
            pillInvite: 'Create an account',
            pillFree: '🎁 10 free questions',
            pillSeat: '👥 A seat in a group',
            titleInvite: 'Create your account',
            titleFree: 'Create your account',
            titleSeat: 'Activate your seat',
            subtitleInvite: 'Create your free account, then start a quick 10-question quiz',
            subtitleFree: 'Enter your details below to continue',
            subtitleSeat: 'Someone bought you a seat — create your account and your subscription is active straight away',
            subtitleOtpInvite: (email) => `Enter the verification code sent to ${email}`,
            subtitleOtpFree: (email) => `Enter the code sent to ${email} to activate your account`,

            freeCalloutTitle: '10 free questions + the first lesson of every specialty',
            freeCalloutBody: 'No payment card, no commitment — and your account stays yours for good, even once the free questions are gone.',

            seatCalloutTitle: 'Your subscription is already paid for',
            seatCalloutBody: (date) => `Full access to the question bank and the summaries until ${date}. Pick your own study track below.`,

            trackLockedPrefix: 'Study track:',
            trackLockedSuffix: '— set in advance by your invite link.',
            trackLabel: 'Your study track',
            trackUnset: 'Not chosen yet',
            trackChange: 'Change',
            trackChoose: 'Choose now',

            emailLabel: 'Email address',
            emailPlaceholder: 'Enter your email address',
            passwordLabel: 'Password',
            passwordPlaceholder: 'At least 8 characters',
            confirmLabel: 'Confirm password',
            confirmPlaceholder: 'Re-enter your password',
            examDateLabel: 'Your exam date',
            examDateOptional: '(optional)',
            examDateHint: "If you know it, we'll remind you as it gets closer. You can add or change it later from your hub.",
            agreePrefix: 'I agree to the',
            termsLink: 'Terms of Use',
            and: 'and the',
            privacyLink: 'Privacy Policy',
            submitInvite: 'Create account',
            submitSeat: 'Activate my seat',
            submitFree: 'Send verification code',
            creatingAccount: 'Creating your account…',
            sending: 'Sending…',
            haveAccount: 'Already have an account?',
            loginLink: 'Log in',
            troubleQuestion: 'Having trouble?',
            contactSupport: 'Contact support',

            // Labelled the fields below it while they were always visible;
            // now it labels a single button.
            dividerOr: 'or',
            emailInstead: 'Sign up with email',
            oauthError: 'Could not sign up with Google. Please try again.',

            otpLabel: 'Verification code',
            otpPlaceholder: 'Enter the 6-digit code',
            otpSpamHintBefore: '⚠️ If the code is not in your inbox, check your',
            otpSpamFolder: 'Spam',
            otpSpamOr: 'or',
            otpTrashFolder: 'Bin',
            otpSubmit: 'Confirm and start studying',
            changeEmail: 'Change email address',
            noCode: 'Code did not arrive?',
            resend: 'Send it again',
            resendCooldown: (s) => `Resend available in ${s}s`,

            successTitle: 'Your account is ready!',
            successFree: 'You have 10 free questions, and the first lesson of every specialty is yours to read any time 🎉',
            successInvite: 'Your account is ready — start with your first quiz 🎉',
            successSeat: 'Your seat is active — you have full access to the question bank and the summaries 🎉',
            successRedirect: 'Logging you in and taking you to the platform…',
            createdFallback: 'Your account was created. You can log in now.',

            validatingLink: 'Checking your link…',
            invalidLinkTitle: 'This invite link is not valid',
            invalidLinkBody: 'This link has expired or has already been used. You can create a normal account now and start with 10 free questions.',
            invalidLinkCta: 'Create an account and start free',
            // Reasons specific to a PAID group seat — "used" and "expired" need
            // different answers from whoever sent the link.
            seatReasons: {
                malformed: 'The link looks incomplete. Check that you copied all of it.',
                not_found: 'We do not recognise this link. Check it with whoever sent it to you.',
                already_claimed: 'This link has already been used to create an account. Ask whoever sent it for another one.',
                expired: 'This group subscription has ended, so the link no longer works.',
                error: 'We could not check this link right now. Please try again shortly.',
            },
            invalidLinkThinkError: 'Think this is a mistake?',

            errTrackFirst: 'Please choose your study track first',
            errAllFields: 'All fields are required',
            errEmail: 'Please enter a valid email address',
            errPasswordLength: 'Your password must be at least 8 characters',
            errPasswordMatch: 'The two passwords do not match',
            errTerms: 'You must accept the Terms of Use to continue',
            errOtpLength: 'Please enter the 6-digit code',
            errSendOtp: 'We could not send the verification code. Please try again.',
            errCreate: 'We could not create your account',
        },

        // Shared by Signup (every entry path but an invite link, which already
        // carries its own track) and Login (a brand-new Google identity signing
        // in via /login must still choose, same as any other new account).
        trackModal: {
            eyebrow: 'First step',
            title: 'Are you studying medicine, nursing, dentistry, radiology or public health?',
            body: 'Your choice decides which question bank, summaries and performance analytics your account uses. Choose carefully — it can only be changed later through support.',
            confirm: (label) => `Continue as “${label}”`,
            confirmEmpty: 'Choose your track to continue',
            note: 'Picked the wrong track? Message support before you subscribe and we will move your account free of charge.',
        },

        heardFrom: {
            title: 'Where did you hear about SQB?',
            optional: '(optional)',
            options: [
                ['google', 'Google'],
                ['ai', 'ChatGPT or another AI'],
                ['telegram', 'Telegram'],
                ['tiktok', 'TikTok'],
                ['whatsapp', 'WhatsApp'],
                ['friend', 'A friend or colleague'],
                ['other', 'Other'],
            ],
        },

        forgot: {
            pill: 'Account recovery',
            title: 'Forgotten your password?',
            subtitleEmail: 'Enter your email address and we will send you a verification code',
            subtitleOtp: 'Enter the code we sent to your email address',
            subtitlePassword: 'Enter your new password',
            emailLabel: 'Email address',
            emailPlaceholder: 'Enter your email address',
            sendOtp: 'Send verification code',
            sending: 'Sending…',
            backToLogin: 'Back to log in',
            otpLabel: 'Verification code',
            otpPlaceholder: 'Enter the 6-digit code',
            otpSentTo: 'Code sent to:',
            spamHintBefore: '⚠️ If the code is not in your inbox, check your',
            spamFolder: 'Spam',
            spamOr: 'or',
            trashFolder: 'Bin',
            next: 'Next',
            changeEmail: 'Change email address',
            newPasswordLabel: 'New password',
            newPasswordPlaceholder: 'At least 8 characters',
            confirmLabel: 'Confirm password',
            confirmPlaceholder: 'Re-enter your password',
            submit: 'Change password',
            submitting: 'Changing…',
            done: 'Your password has been changed',

            errEmailRequired: 'Please enter your email address',
            errEmailInvalid: 'Please enter a valid email address',
            errSendFailed: 'We could not send the code. Please try again.',
            errOtpLength: 'Please enter the 6-digit code',
            errAllFields: 'Please fill in all the fields',
            errPasswordLength: 'Your password must be at least 8 characters',
            errPasswordMatch: 'The two passwords do not match',
            errResetFailed: 'We could not change your password. Please try again.',
        },
    },
};

export default authCopy;
