/**
 * The "Android testers offer": the section on the landing page
 * (components/landing/AndroidTestersSection.jsx) and the closable card on the
 * study home (AndroidTestersHubCard.jsx) for signed-in accounts the server still
 * accepts (owner, 2026-11-26 evening). Not on /login and not on /account.
 *
 * Website-only: the Android app has no such section, so mobile/scripts/sync-copy.mjs
 * skips this file (see its SKIP list).
 *
 * Wording is deliberate (Google Play policy, see mobile/docs/PLAY-LAUNCH-CHECKLIST.md):
 * it is a tester programme that asks for feedback; it never asks for a rating or a
 * review, and the number of seats is never shown.
 *
 * Two sets of "next steps" for someone who joined:
 *   stepsGroup   VITE_ANDROID_GROUP_URL is set: the student joins the Google Group
 *                that is the Play closed-test list, so nothing waits for the owner.
 *   stepsManual  not set: the owner adds each e-mail to the Play list by hand, so
 *                the test link only works after that. Do not promise faster.
 */
const androidTestersCopy = {
    ar: {
        pill: 'تطبيق أندرويد · نسخة تجريبية',
        hubShow: 'التفاصيل والانضمام',
        hubShowJoined: 'اعرض خطوات التنزيل',
        hubJoinedTitle: 'أكمل الخطوات وخذ شهرك المجاني',
        hubHide: 'إخفاء التفاصيل',
        hubDismiss: 'إغلاق البطاقة',
        teaserTitle: 'انضم إلى مجرّبي تطبيق أندرويد',
        title: 'انضم إلى مجرّبي SQB على أندرويد',
        offerTitle: 'شهر مجاني: جرّب تطبيق SQB على أندرويد',
        gift: 'شهر مجاني لأوائل المجرّبين',
        body: 'نجرّب تطبيق SQB على هواتف أندرويد ونحتاج إلى ملاحظاتك لتحسينه. من ينضم إلى المجرّبين يحصل على شهر مجاني على حسابه، يعمل في الموقع وفي التطبيق، ويُضاف عند أول تسجيل دخول من تطبيق أندرويد.',
        terms: 'لأوائل المستخدمين ولفترة محدودة، للحسابات التي لم تدفع من قبل وليس لديها اشتراك أو منحة حالية.',
        saudi: 'الاختبار المغلق متاح حاليًا في السعودية فقط.',
        guestSteps: [
            'أنشئ حسابك المجاني.',
            'نعيدك إلى هنا لتنضم إلى المجرّبين.',
            'ثلاث خطوات قصيرة وينزل التطبيق على هاتفك.',
        ],
        guestCta: 'أنشئ حسابًا وانضم',
        guestLogin: 'لديك حساب؟ سجّل الدخول',
        androidOnly: 'التطبيق لهواتف أندرويد فقط، أرسلها لزميل لديه هاتف أندرويد.',
        memberLead: 'خطوة واحدة: اكتب بريد Google الذي تستخدمه على هاتف أندرويد.',
        spots: () => 'مقاعد محدودة لأوائل المستخدمين فقط',
        full: 'اكتملت مقاعد هذا العرض. شكرًا لاهتمامك.',
        emailLabel: 'بريد حساب Google على هاتفك',
        emailHint: 'هو البريد الذي تستخدمه في متجر Google Play. نحفظه لإضافتك إلى قائمة الاختبار.',
        privacyLink: 'سياسة الخصوصية',
        join: 'انضم إلى المجرّبين',
        joining: 'جارٍ الانضمام...',
        limit: 'مقعد واحد لكل حساب، والمقاعد بالأسبقية.',
        joinedTitle: 'تم تسجيلك في قائمة المجرّبين',
        savedAs: 'البريد المسجّل:',
        nextTitle: 'خطواتك التالية',
        oneTap: {
            lead: 'سنسجّلك بهذا البريد:',
            check: 'تأكّد أنه نفس البريد المستخدم في متجر Google Play على هاتفك.',
            join: 'نعم، سجّلني',
            other: 'أستخدم بريدًا آخر في هاتفي',
        },
        guide: {
            title: 'شهرك المجاني ينتظرك',
            sub: 'سجّلناك. باقي ثلاث خطوات بالترتيب.',
            accountTitle: 'نفس حساب Google في الخطوات الثلاث',
            accountBody: 'استخدم الحساب المختار في متجر Play على هاتفك (افتح المتجر وانظر إلى صورتك في الأعلى).',
            accountSaved: 'البريد الذي سجّلته:',
            ios: 'التطبيق لهواتف أندرويد فقط ولا يعمل على آيفون. افتح هذه الصفحة من هاتف أندرويد وسجّل الدخول بحسابك.',
            desktop: 'الأسهل أن تكمل من هاتف أندرويد: افتح الموقع هناك وسجّل الدخول بحسابك.',
            opened: 'فتحتها',
            keep: 'بعد التنزيل: لا تغادر الاختبار ولا تحذف التطبيق لمدة 14 يومًا، وافتحه كل يومين.',
            helpTitle: 'ما اشتغلت معك؟',
            help: [
                'صفحة المجموعة تقول إنك لا تملك صلاحية؟ إذا ظهر زر Join group فاضغطه، وإذا لم يظهر فأنت منضم: انتقل للخطوة 2.',
                'صفحة الاختبار أو المتجر تقول إن التطبيق غير متاح؟ إمّا لم تنضم للمجموعة بعد، أو الصفحة مفتوحة بحساب آخر. بدّل الحساب من صورتك، وانتظر دقائق وجرّب.',
                'فتحت الموقع من داخل تيك توك أو تيليجرام أو إنستغرام؟ افتحه في متصفح Chrome.',
                'التطبيق متاح حاليًا لحسابات متجر Play في السعودية فقط.',
            ],
            helpContact: 'ما زالت المشكلة؟ راسلنا:',
            steps: {
                group: { title: 'انضم إلى المجموعة', hint: 'هناك اضغط Join group ثم ارجع هنا.' },
                optin: { title: 'وافق على الاختبار', hint: 'هناك اضغط Become a tester ثم ارجع هنا.' },
                install: { title: 'نزّل التطبيق وسجّل الدخول', hint: 'في Google Play اضغط تثبيت (Install).' },
            },
            signin: {
                google: 'في التطبيق اضغط زر Google واختر حساب SQB نفسه.',
                password: 'في التطبيق سجّل الدخول بنفس اسم المستخدم وكلمة المرور.',
                account: 'حسابك في SQB:',
                done: 'لا تنشئ حسابًا جديدًا. يُضاف الشهر المجاني تلقائيًا عند أول دخول.',
            },
        },
        stepsGroup: {
            group: 'انضم إلى مجموعة Google الخاصة بالمجرّبين بحساب Google نفسه الذي سجّلته.',
            optIn: 'من هاتف أندرويد، وبالحساب نفسه، افتح رابط الاختبار ووافق على الانضمام.',
            install: 'نزّل التطبيق من Google Play وسجّل الدخول بحساب SQB نفسه. إذا كنت تدخل بحساب Google فاستخدم زر Google.',
        },
        stepsManual: {
            wait: 'نضيف بريدك يدويًا إلى قائمة الاختبار في Google Play، وعادةً يتم ذلك خلال يوم.',
            optIn: 'رابط الاختبار لا يعمل إلا بعد إضافة بريدك. بعدها افتحه من هاتف أندرويد بالحساب نفسه ووافق على الانضمام. إذا ظهرت رسالة خطأ من Google فأعد المحاولة لاحقًا.',
            install: 'نزّل التطبيق من Google Play وسجّل الدخول بحساب SQB نفسه. إذا كنت تدخل بحساب Google فاستخدم زر Google.',
        },
        openGroup: 'افتح مجموعة Google',
        openOptIn: 'افتح رابط الاختبار',
        openDownload: 'تنزيل التطبيق من Google Play',
        noLink: 'سيظهر رابط الاختبار هنا عندما يكون جاهزًا.',
        monthNote: 'يُضاف الشهر المجاني إلى حسابك تلقائيًا عند أول تسجيل دخول من تطبيق أندرويد.',
        redeemedTitle: 'تم تفعيل شهرك المجاني',
        redeemedBody: 'سجّلت الدخول من تطبيق أندرويد وأُضيف شهر مجاني إلى حسابك في SQB، ويعمل في الموقع وفي التطبيق. شكرًا لتجربتك.',
        returningNotice: 'جاري تسجيل دخولك وإعادتك لإكمال الانضمام إلى المجرّبين...',
        errors: {
            invalidEmail: 'اكتب بريدًا إلكترونيًا صحيحًا.',
            emailTaken: 'لا يمكن استخدام هذا البريد. جرّب بريد حساب Google آخر.',
            full: 'اكتملت مقاعد هذا العرض.',
            alreadyJoined: 'حسابك مسجّل بالفعل.',
            notEligible: 'هذا العرض لحسابات بلا اشتراك مدفوع أو منحة حالية.',
            generic: 'تعذّر الانضمام الآن. حاول مرة أخرى بعد قليل.',
        },
    },
    en: {
        pill: 'Android app · test version',
        hubShow: 'Details and join',
        hubShowJoined: 'Show install steps',
        hubJoinedTitle: 'Finish the steps to get your free month',
        hubHide: 'Hide details',
        hubDismiss: 'Close this card',
        teaserTitle: 'Join the Android app testers',
        title: 'Join the SQB Android testers',
        offerTitle: 'Get a free month: test the SQB Android app',
        gift: 'A free month for the first testers',
        body: 'We are testing the SQB app on Android phones and we need your feedback to improve it. Everyone who joins the testers gets 1 free month on their account, usable on the website and in the app, added the first time they sign in from the Android app.',
        terms: 'For the first few users and for a limited time, for accounts that have never paid and have no current plan or grant.',
        saudi: 'The closed test is currently available in Saudi Arabia only.',
        guestSteps: [
            'Create your free account.',
            'We bring you back here to join the testers.',
            'Three short steps and the app is on your phone.',
        ],
        guestCta: 'Create an account and join',
        guestLogin: 'Already have an account? Log in',
        androidOnly: 'Android only, send it to a friend.',
        memberLead: 'One step: enter the Google email you use on your Android phone.',
        spots: () => 'Limited seats, first few users only',
        full: 'All seats for this offer are taken. Thank you for your interest.',
        emailLabel: 'Google account email on your phone',
        emailHint: 'The email you use in Google Play. We save it to add you to the test list.',
        privacyLink: 'Privacy policy',
        join: 'Join the testers',
        joining: 'Joining...',
        limit: 'One spot per account, first come first served.',
        joinedTitle: 'You are on the testers list',
        savedAs: 'Saved email:',
        nextTitle: 'Your next steps',
        oneTap: {
            lead: 'We will sign you up with this email:',
            check: 'Check that it is the same email your phone uses in Google Play.',
            join: 'Yes, sign me up',
            other: 'My phone uses another email',
        },
        guide: {
            title: 'Your free month is waiting',
            sub: 'You are signed up. Three steps left, in order.',
            accountTitle: 'Same Google account in all three steps',
            accountBody: 'Use the account selected in the Play Store on your phone (open the store and look at your picture at the top).',
            accountSaved: 'Email you gave us:',
            ios: 'The app is for Android phones only, not iPhone. Open this page on an Android phone and sign in to your account.',
            desktop: 'Easiest on your Android phone: open the website there and sign in to your account.',
            opened: 'Opened',
            keep: 'After installing: do not leave the test or delete the app for 14 days, and open it every couple of days.',
            helpTitle: 'Not working?',
            help: [
                'The group page says you have no permission? If you see a Join group button, tap it. If not, you are already in: go to step 2.',
                'The test page or the store says the app is not available? Either you have not joined the group yet, or the page is open with another account. Switch from your picture, wait a few minutes and try again.',
                'Opened this site inside TikTok, Telegram or Instagram? Open it in Chrome.',
                'The app is currently available to Play Store accounts in Saudi Arabia only.',
            ],
            helpContact: 'Still stuck? Write to us:',
            steps: {
                group: { title: 'Join the group', hint: 'There, tap Join group, then come back.' },
                optin: { title: 'Accept the test', hint: 'There, tap Become a tester, then come back.' },
                install: { title: 'Install and sign in', hint: 'In Google Play, tap Install.' },
            },
            signin: {
                google: 'In the app, tap the Google button and choose your SQB account.',
                password: 'In the app, sign in with the same username and password.',
                account: 'Your SQB account:',
                done: 'Do not create a new account. The free month is added at your first sign-in.',
            },
        },
        stepsGroup: {
            group: 'Join the testers Google Group with the same Google account you entered.',
            optIn: 'On your Android phone, with that same account, open the test link and accept.',
            install: 'Install the app from Google Play and sign in with the same SQB account. If you sign in with Google, use the Google button.',
        },
        stepsManual: {
            wait: 'We add your email to the Google Play test list by hand, usually within a day.',
            optIn: 'The test link works only after your email has been added. Then open it on your Android phone with the same account and accept. If Google shows an error, try again later.',
            install: 'Install the app from Google Play and sign in with the same SQB account. If you sign in with Google, use the Google button.',
        },
        openGroup: 'Open the Google Group',
        openOptIn: 'Open the test link',
        openDownload: 'Get the app on Google Play',
        noLink: 'The test link will appear here when it is ready.',
        monthNote: 'The free month is added to your account automatically the first time you sign in from the Android app.',
        redeemedTitle: 'Your free month is active',
        redeemedBody: 'You signed in from the Android app and 1 free month was added to your SQB account, usable on the website and in the app. Thank you for testing.',
        returningNotice: 'Logging you in and taking you back to finish joining the testers…',
        errors: {
            invalidEmail: 'Enter a valid email address.',
            emailTaken: 'This address cannot be used. Try another Google account email.',
            full: 'All seats for this offer are taken.',
            alreadyJoined: 'Your account is already on the list.',
            notEligible: 'This offer is for accounts without a paid plan or an existing grant.',
            generic: 'Could not join right now. Please try again in a moment.',
        },
    },
};

export default androidTestersCopy;
