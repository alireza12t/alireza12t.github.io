// Shared by every page: theme, language, menu, and the work lists.
// Booking lives in booking.js.

// ===== Translations (EN / FR / FA). Every language needs the same keys; tests check it. =====
const translations = {
    en: {
        skip: "Skip to content",
        name: "Alireza Toghiani",
        nav_services: "Services",
        nav_work: "Work",
        nav_experience: "Experience",
        nav_about: "About",
        nav_contact: "Contact",
        nav_booking: "Book a call",
        archive_label: "Archive:",
        nav_home: "Home",
        nav_links: "All my links",
        nav_personal: "Running",
        dark_mode: "Dark mode",
        hero_title: "I build apps from idea to App Store.",
        hero_lead: "Senior Software Engineer (iOS) in Canada. Open to full-time roles and freelance projects.",
        hero_services: "Freelance work: apps, websites and automation workflows.",
        cta_book: "Book a call",
        cta_email: "Email me",
        next_label: "My next open times, in your time zone",
        next_more: "More times",
        scene_label: "A website connected to an automation, connected to a phone app",
        flow_1: "Calendar checked",
        flow_2: "Meet link made",
        flow_3: "Invite sent",
        services_title: "What I can build for you",
        svc_auto: "Automation workflows",
        svc_auto_p: "I connect the tools you already use, so the work you repeat every week runs by itself: bookings, reports, alerts, files, posts.",
        svc_auto_proof: "The booking on this site checks my calendar, makes the Google Meet link and sends the invite. If something breaks, I get a message.",
        svc_auto_link: "See it work",
        svc_web: "Websites",
        svc_web_p: "Sites that load fast, read well on a phone and do a job: sell, explain, take bookings. In more than one language if you need it.",
        svc_web_proof: "I built the sites for my own apps, and a 3D cinema seat demo that runs in the browser.",
        svc_app: "App development",
        svc_app_p: "iPhone, iPad, Mac and Apple Watch apps in SwiftUI, from the first screen to the App Store. I can also join an app you already have.",
        svc_app_proof: "The first version of VIN.Meet, built solo for a client: 14 modules, 55+ screens, live chat and payments.",
        apps_title: "Apps I've shipped",
        apps_client: "Client work",
        apps_own: "My own app",
        apps_website: "Website",
        oss_title: "Code on GitHub",
        oss_intro: "Free tools and features I build and share the code for.",
        oss_tool: "Tool for",
        oss_alt: "Free alternative to",
        oss_and: "and",
        oss_missing: "Missing feature, not affiliated with",
        oss_soon: "Coming soon",
        oss_demo: "Demo",
        oss_code: "Code",
        oss_video: "Video",
        oss_short: "Short",
        work_all: "See all my work",
        projects_title: "My work",
        projects_lead: "Apps on the App Store, tools with their code on GitHub, and a few older projects.",
        earlier_title: "Other projects",
        project_unfold_desc: "An animated YouTube channel I make in code: tech facts, weird history, what if stories and crime stories where viewers vote.",
        project_arscanner_desc: "3D modeling in augmented reality with ARKit.",
        project_dailydiet_desc: "A nutrition planning app for iPhone that works with HealthKit.",
        project_tedx_desc: "The open source iPhone app for TEDxTehran, with talks and event info.",
        about_title: "Who you'd be working with",
        about_p1: "I've led the iOS team on an app with 8 million users, built a client's app alone from the first line to the App Store, and I design, build and ship my own.",
        about_now: "Right now I'm building my own apps and projects, and I'm looking for a full-time role as a Senior Software Engineer (iOS), in Canada or remote. I take freelance work too.",
        about_p2: "My master's is in information systems security, from Concordia University. I won a silver medal in mobile app development at WorldSkills Asia 2021. I speak English and Persian, and a little French.",
        exp_short_title: "Where I've worked",
        exp_all: "Full experience",
        resume: "Résumé (PDF)",
        role_founder: "Founder and iOS developer",
        job_own: "My own apps",
        role_senior: "Senior iOS Engineer",
        role_lead: "iOS Team Lead",
        role_contract: "Senior iOS Engineer, contract",
        role_part: "Senior iOS Engineer, part-time",
        role_free: "Senior iOS Engineer, freelance",
        exp_title: "Experience",
        exp_lead: "iOS since 2019, across health, sport, telecom and privacy apps.",
        edu_title: "Education",
        skills_title: "Skills",
        skills_languages: "Languages and frameworks",
        skills_tools: "Tools and platforms",
        skills_design: "Design and architecture",
        skills_spoken: "Spoken languages",
        lang_list: "English (professional), Persian (native), French (basic)",
        recognition_title: "Recognition and community",
        achievement_silver: "Silver medal, Mobile App Development",
        achievement_sap: "SAP Challenge winner",
        volunteer_tedx: "iOS engineer, volunteer",
        achievement_clean: "Clean Solution nomination",
        volunteer_vp: "Vice president and lead of app development",
        volunteer_marketing: "Lead of marketing",
        volunteer_instructor: "iOS instructor",
        contact_title: "Tell me what you need",
        contact_lead: "A call is 30 minutes on Google Meet. If you'd rather write, send a few lines about the project and when you need it.",
        contact_email_label: "Email",
        contact_phone_label: "Phone",
        contact_hiring: "Hiring a Senior Software Engineer (iOS)? I'm open to full-time roles.",
        booking_title: "Book a call",
        booking_lead: "30 minutes on Google Meet. Pick a day and a time, and the invite lands in your inbox.",
        booking_tz: "Time zone",
        booking_prev: "Previous month",
        booking_next: "Next month",
        booking_loading: "Loading open times",
        booking_none: "No open times right now. Send me an email and we'll find one.",
        booking_times_for: "Open times on",
        booking_change: "Change time",
        booking_name: "Your name",
        booking_email: "Your email",
        booking_name_err: "Please enter your name.",
        booking_email_err: "Please enter an email like name@example.com.",
        booking_confirm: "Confirm and send the invite",
        booking_sending: "Booking your call",
        booking_taken: "That time was just taken. Please pick another one.",
        booking_done: "You're booked",
        booking_done_p: "The calendar invite is on its way to",
        booking_meet: "Open the Google Meet link",
        booking_again: "Book another call",
        booking_fail: "The booking didn't go through. Email me this time and I'll send the invite myself.",
        booking_fail_link: "Email this time",
        booking_noscript: "Booking needs JavaScript. You can email me instead.",
        nf_title: "This page isn't here",
        nf_p: "The link may be old. These should get you where you wanted to go.",
    },
    fr: {
        skip: "Aller au contenu",
        name: "Alireza Toghiani",
        nav_services: "Services",
        nav_work: "Projets",
        nav_experience: "Expérience",
        nav_about: "À propos",
        nav_contact: "Contact",
        nav_booking: "Réserver un appel",
        archive_label: "Archives :",
        nav_home: "Accueil",
        nav_links: "Tous mes liens",
        nav_personal: "Course à pied",
        dark_mode: "Mode sombre",
        hero_title: "Je crée des apps, de l'idée à l'App Store.",
        hero_lead: "Ingénieur logiciel senior (iOS) au Canada. Ouvert aux postes à temps plein et aux projets en freelance.",
        hero_services: "En freelance : apps, sites web et automatisation.",
        cta_book: "Réserver un appel",
        cta_email: "M'écrire",
        next_label: "Mes prochaines disponibilités, dans votre fuseau horaire",
        next_more: "Autres heures",
        scene_label: "Un site web relié à une automatisation, reliée à une app mobile",
        flow_1: "Agenda vérifié",
        flow_2: "Lien Meet créé",
        flow_3: "Invitation envoyée",
        services_title: "Ce que je peux construire pour vous",
        svc_auto: "Automatisation",
        svc_auto_p: "Je relie les outils que vous utilisez déjà, pour que les tâches répétées chaque semaine se fassent toutes seules : réservations, rapports, alertes, fichiers, publications.",
        svc_auto_proof: "Le système de réservation de ce site vérifie mon agenda, crée le lien Google Meet et envoie l'invitation. Si quelque chose casse, je reçois un message.",
        svc_auto_link: "Voir comment ça marche",
        svc_web: "Sites web",
        svc_web_p: "Des sites rapides, agréables sur téléphone et utiles : vendre, expliquer, prendre des réservations. En plusieurs langues au besoin.",
        svc_web_proof: "J'ai créé les sites de mes propres apps, et une démo 3D de sièges de cinéma qui tourne dans le navigateur.",
        svc_app: "Développement d'apps",
        svc_app_p: "Des apps iPhone, iPad, Mac et Apple Watch en SwiftUI, du premier écran à l'App Store. Je peux aussi rejoindre une app existante.",
        svc_app_proof: "La première version de VIN.Meet, construite en solo pour un client : 14 modules, plus de 55 écrans, messagerie en direct et paiements.",
        apps_title: "Les apps que j'ai livrées",
        apps_client: "Projet client",
        apps_own: "Ma propre app",
        apps_website: "Site web",
        oss_title: "Code sur GitHub",
        oss_intro: "Des outils et fonctionnalités gratuits que je crée et dont je partage le code.",
        oss_tool: "Outil pour",
        oss_alt: "Alternative gratuite à",
        oss_and: "et",
        oss_missing: "Fonctionnalité manquante, sans lien avec",
        oss_soon: "Bientôt",
        oss_demo: "Démo",
        oss_code: "Code",
        oss_video: "Vidéo",
        oss_short: "Short",
        work_all: "Voir tous mes projets",
        projects_title: "Mes projets",
        projects_lead: "Des apps sur l'App Store, des outils dont le code est sur GitHub et quelques projets plus anciens.",
        earlier_title: "Autres projets",
        project_unfold_desc: "Une chaîne YouTube d'animation que je fais en code : faits tech, histoire insolite, histoires « et si » et enquêtes où le public vote.",
        project_arscanner_desc: "Modélisation 3D en réalité augmentée avec ARKit.",
        project_dailydiet_desc: "Une app iPhone de planification des repas, reliée à HealthKit.",
        project_tedx_desc: "L'app iPhone open source de TEDxTehran, avec les conférences et les infos de l'événement.",
        about_title: "Avec qui vous travailleriez",
        about_p1: "J'ai dirigé l'équipe iOS d'une app de 8 millions d'utilisateurs, construit seul l'app d'un client de la première ligne à l'App Store, et je conçois, développe et publie les miennes.",
        about_now: "En ce moment, je développe mes propres apps et projets, et je cherche un poste à temps plein d'ingénieur logiciel senior (iOS), au Canada ou à distance. Je prends aussi des projets en freelance.",
        about_p2: "J'ai une maîtrise en sécurité des systèmes d'information de l'Université Concordia et une médaille d'argent en développement mobile aux WorldSkills Asia 2021. Je parle anglais et persan, et un peu français.",
        exp_short_title: "Où j'ai travaillé",
        exp_all: "Expérience complète",
        resume: "CV (PDF)",
        role_founder: "Fondateur et développeur iOS",
        job_own: "Mes propres apps",
        role_senior: "Ingénieur iOS senior",
        role_lead: "Chef d'équipe iOS",
        role_contract: "Ingénieur iOS senior, contractuel",
        role_part: "Ingénieur iOS senior, temps partiel",
        role_free: "Ingénieur iOS senior, freelance",
        exp_title: "Expérience",
        exp_lead: "iOS depuis 2019, dans la santé, le sport, les télécoms et la vie privée.",
        edu_title: "Formation",
        skills_title: "Compétences",
        skills_languages: "Langages et frameworks",
        skills_tools: "Outils et plateformes",
        skills_design: "Design et architecture",
        skills_spoken: "Langues parlées",
        lang_list: "Anglais (professionnel), persan (langue maternelle), français (notions)",
        recognition_title: "Distinctions et communauté",
        achievement_silver: "Médaille d'argent, développement d'apps mobiles",
        achievement_sap: "Gagnant du défi SAP",
        volunteer_tedx: "Ingénieur iOS, bénévole",
        achievement_clean: "Nomination pour la solution la plus propre",
        volunteer_vp: "Vice-président et responsable du développement d'apps",
        volunteer_marketing: "Responsable du marketing",
        volunteer_instructor: "Formateur iOS",
        contact_title: "Dites-moi ce qu'il vous faut",
        contact_lead: "Un appel dure 30 minutes sur Google Meet. Si vous préférez écrire, envoyez quelques lignes sur le projet et vos délais.",
        contact_email_label: "Courriel",
        contact_phone_label: "Téléphone",
        contact_hiring: "Vous cherchez un ingénieur logiciel senior (iOS) ? Je suis ouvert aux postes à temps plein.",
        booking_title: "Réserver un appel",
        booking_lead: "30 minutes sur Google Meet. Choisissez un jour et une heure, et l'invitation arrive dans votre boîte.",
        booking_tz: "Fuseau horaire",
        booking_prev: "Mois précédent",
        booking_next: "Mois suivant",
        booking_loading: "Chargement des disponibilités",
        booking_none: "Aucune disponibilité pour le moment. Écrivez-moi et on en trouvera une.",
        booking_times_for: "Heures libres le",
        booking_change: "Changer l'heure",
        booking_name: "Votre nom",
        booking_email: "Votre courriel",
        booking_name_err: "Entrez votre nom.",
        booking_email_err: "Entrez un courriel comme nom@exemple.com.",
        booking_confirm: "Confirmer et envoyer l'invitation",
        booking_sending: "Réservation en cours",
        booking_taken: "Cette heure vient d'être prise. Choisissez-en une autre.",
        booking_done: "C'est réservé",
        booking_done_p: "L'invitation est en route vers",
        booking_meet: "Ouvrir le lien Google Meet",
        booking_again: "Réserver un autre appel",
        booking_fail: "La réservation n'a pas fonctionné. Envoyez-moi cette heure par courriel et j'enverrai l'invitation moi-même.",
        booking_fail_link: "Envoyer cette heure",
        booking_noscript: "La réservation nécessite JavaScript. Vous pouvez aussi m'écrire.",
        nf_title: "Cette page n'existe pas",
        nf_p: "Le lien est peut-être ancien. Voici de quoi retrouver votre chemin.",
    },
    fa: {
        skip: "رفتن به محتوا",
        name: "علیرضا طغیانی",
        nav_services: "خدمات",
        nav_work: "کارها",
        nav_experience: "تجربه",
        nav_about: "درباره من",
        nav_contact: "تماس",
        nav_booking: "رزرو تماس",
        archive_label: "آرشیو:",
        nav_home: "خانه",
        nav_links: "همهٔ لینک‌ها",
        nav_personal: "دویدن",
        dark_mode: "حالت تیره",
        hero_title: "از ایده تا اپ استور، اپ می‌سازم.",
        hero_lead: "مهندس ارشد نرم‌افزار (iOS) در کانادا. آماده برای کار تمام‌وقت و پروژه‌های فریلنس.",
        hero_services: "کار فریلنس: اپ، وب‌سایت و اتوماسیون.",
        cta_book: "رزرو تماس",
        cta_email: "ایمیل بزنید",
        next_label: "نزدیک‌ترین وقت‌های خالی، به وقت شما",
        next_more: "وقت‌های دیگر",
        scene_label: "یک وب‌سایت که به اتوماسیون و بعد به اپ موبایل وصل است",
        flow_1: "تقویم بررسی شد",
        flow_2: "لینک Meet ساخته شد",
        flow_3: "دعوت‌نامه فرستاده شد",
        services_title: "چه چیزی می‌توانم برایتان بسازم",
        svc_auto: "اتوماسیون",
        svc_auto_p: "ابزارهایی را که همین حالا دارید به هم وصل می‌کنم تا کارهای تکراری هفتگی خودشان انجام شوند: رزرو، گزارش، هشدار، فایل و پست.",
        svc_auto_proof: "رزرو همین سایت تقویمم را بررسی می‌کند، لینک Google Meet می‌سازد و دعوت‌نامه می‌فرستد. اگر چیزی خراب شود، پیام می‌گیرم.",
        svc_auto_link: "ببینید چطور کار می‌کند",
        svc_web: "وب‌سایت",
        svc_web_p: "سایت‌هایی که سریع باز می‌شوند، روی موبایل خوانا هستند و کاری انجام می‌دهند: فروش، توضیح، رزرو. اگر لازم باشد، چندزبانه.",
        svc_web_proof: "سایت اپ‌های خودم را ساخته‌ام، و یک دموی سه‌بعدی صندلی سینما که در مرورگر اجرا می‌شود.",
        svc_app: "ساخت اپ",
        svc_app_p: "اپ‌های آیفون، آیپد، مک و اپل واچ با SwiftUI، از اولین صفحه تا اپ استور. می‌توانم روی اپی که دارید هم کار کنم.",
        svc_app_proof: "نسخهٔ اول VIN.Meet را تنها برای یک مشتری ساختم: ۱۴ ماژول، بیش از ۵۵ صفحه، چت زنده و پرداخت.",
        apps_title: "اپ‌هایی که منتشر کرده‌ام",
        apps_client: "پروژهٔ مشتری",
        apps_own: "اپ خودم",
        apps_website: "وب‌سایت",
        oss_title: "کد روی گیت‌هاب",
        oss_intro: "ابزارها و قابلیت‌های رایگانی که می‌سازم و کدشان را منتشر می‌کنم.",
        oss_tool: "ابزار برای",
        oss_alt: "جایگزین رایگان برای",
        oss_and: "و",
        oss_missing: "قابلیت جاافتاده، بدون وابستگی به",
        oss_soon: "به‌زودی",
        oss_demo: "دمو",
        oss_code: "کد",
        oss_video: "ویدیو",
        oss_short: "ویدیوی کوتاه",
        work_all: "دیدن همهٔ کارها",
        projects_title: "کارهای من",
        projects_lead: "اپ‌های اپ استور، ابزارهایی که کدشان روی گیت‌هاب است و چند پروژهٔ قدیمی‌تر.",
        earlier_title: "پروژه‌های دیگر",
        project_unfold_desc: "کانال انیمیشن یوتیوب که با کد می‌سازم: نکته‌های فناوری، تاریخ عجیب، داستان‌های «اگر» و داستان‌های جنایی که بیننده رأی می‌دهد.",
        project_arscanner_desc: "مدل‌سازی سه‌بعدی در واقعیت افزوده با ARKit.",
        project_dailydiet_desc: "اپ برنامه‌ریزی تغذیه برای آیفون که با HealthKit کار می‌کند.",
        project_tedx_desc: "اپ متن‌باز آیفون برای TEDxTehran، با سخنرانی‌ها و اطلاعات رویداد.",
        about_title: "با چه کسی کار می‌کنید",
        about_p1: "تیم iOS اپی با ۸ میلیون کاربر را رهبری کرده‌ام، اپ یک مشتری را تنها از اولین خط تا اپ استور ساخته‌ام، و اپ‌های خودم را طراحی می‌کنم، می‌سازم و منتشر می‌کنم.",
        about_now: "الان روی اپ‌ها و پروژه‌های خودم کار می‌کنم و دنبال کار تمام‌وقت به عنوان مهندس ارشد نرم‌افزار (iOS) هستم، در کانادا یا دورکاری. پروژهٔ فریلنس هم می‌گیرم.",
        about_p2: "کارشناسی ارشدم امنیت سیستم‌های اطلاعاتی از دانشگاه کانکوردیاست. در WorldSkills Asia 2021 مدال نقرهٔ ساخت اپ موبایل گرفتم. انگلیسی و فارسی حرف می‌زنم و کمی فرانسه.",
        exp_short_title: "کجا کار کرده‌ام",
        exp_all: "تجربهٔ کامل",
        resume: "رزومه (PDF)",
        role_founder: "بنیان‌گذار و توسعه‌دهندهٔ iOS",
        job_own: "اپ‌های خودم",
        role_senior: "مهندس ارشد iOS",
        role_lead: "سرپرست تیم iOS",
        role_contract: "مهندس ارشد iOS، قراردادی",
        role_part: "مهندس ارشد iOS، پاره‌وقت",
        role_free: "مهندس ارشد iOS، فریلنس",
        exp_title: "تجربهٔ کاری",
        exp_lead: "از ۲۰۱۹ اپ iOS می‌سازم، در حوزهٔ سلامت، ورزش، مخابرات و حریم خصوصی.",
        edu_title: "تحصیلات",
        skills_title: "مهارت‌ها",
        skills_languages: "زبان‌ها و فریم‌ورک‌ها",
        skills_tools: "ابزارها و پلتفرم‌ها",
        skills_design: "طراحی و معماری",
        skills_spoken: "زبان‌های گفتاری",
        lang_list: "انگلیسی (حرفه‌ای)، فارسی (زبان مادری)، فرانسه (مقدماتی)",
        recognition_title: "افتخارات و فعالیت اجتماعی",
        achievement_silver: "مدال نقره، ساخت اپ موبایل",
        achievement_sap: "برندهٔ چالش SAP",
        volunteer_tedx: "مهندس iOS، داوطلب",
        achievement_clean: "نامزد تمیزترین راه‌حل",
        volunteer_vp: "نایب‌رئیس و مسئول ساخت اپ",
        volunteer_marketing: "مسئول بازاریابی",
        volunteer_instructor: "مدرس iOS",
        contact_title: "بگویید چه لازم دارید",
        contact_lead: "تماس ۳۰ دقیقه است و در Google Meet. اگر نوشتن راحت‌تر است، چند خط دربارهٔ پروژه و زمانش بفرستید.",
        contact_email_label: "ایمیل",
        contact_phone_label: "تلفن",
        contact_hiring: "دنبال مهندس ارشد نرم‌افزار (iOS) هستید؟ برای کار تمام‌وقت آماده‌ام.",
        booking_title: "رزرو تماس",
        booking_lead: "۳۰ دقیقه در Google Meet. روز و ساعت را انتخاب کنید تا دعوت‌نامه به ایمیلتان برسد.",
        booking_tz: "منطقهٔ زمانی",
        booking_prev: "ماه قبل",
        booking_next: "ماه بعد",
        booking_loading: "در حال بارگذاری وقت‌ها",
        booking_none: "الان وقت خالی نیست. ایمیل بزنید تا یک وقت پیدا کنیم.",
        booking_times_for: "وقت‌های خالی",
        booking_change: "تغییر ساعت",
        booking_name: "نام شما",
        booking_email: "ایمیل شما",
        booking_name_err: "لطفاً نامتان را بنویسید.",
        booking_email_err: "لطفاً ایمیلی مثل name@example.com بنویسید.",
        booking_confirm: "تأیید و ارسال دعوت‌نامه",
        booking_sending: "در حال رزرو",
        booking_taken: "این وقت همین الان پر شد. لطفاً وقت دیگری انتخاب کنید.",
        booking_done: "رزرو شد",
        booking_done_p: "دعوت‌نامهٔ تقویم فرستاده شد به",
        booking_meet: "باز کردن لینک Google Meet",
        booking_again: "رزرو تماس دیگر",
        booking_fail: "رزرو انجام نشد. همین وقت را ایمیل کنید تا خودم دعوت‌نامه را بفرستم.",
        booking_fail_link: "ایمیل کردن این وقت",
        booking_noscript: "رزرو به جاوااسکریپت نیاز دارد. می‌توانید ایمیل بزنید.",
        nf_title: "این صفحه اینجا نیست",
        nf_p: "شاید لینک قدیمی باشد. از اینجا ادامه بدهید.",
    },
};

const getCurrentLang = () => (translations[localStorage.getItem('lang')] ? localStorage.getItem('lang') : 'en');
const t = key => translations[getCurrentLang()][key] ?? translations.en[key] ?? key;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Dates and times follow the chosen language; Persian keeps the Gregorian calendar
const locale = () => ({ en: 'en-US', fr: 'fr-CA', fa: 'fa-IR-u-ca-gregory' }[getCurrentLang()]);

function applyTranslations() {
    const lang = getCurrentLang();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-label]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nLabel)));
    const select = document.getElementById('lang-select');
    if (select) select.value = lang;
    document.dispatchEvent(new CustomEvent('langchange'));
}

// ===== Theme, language and menu =====
// The first theme is set by a one-line script in each page's head, so dark pages never flash white.
(function shell() {
    const root = document.documentElement;
    const toggle = document.getElementById('theme-toggle');
    const sync = () => toggle?.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    toggle?.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', root.dataset.theme);
        sync();
    });
    sync();

    document.getElementById('lang-select')?.addEventListener('change', e => {
        localStorage.setItem('lang', e.target.value);
        applyTranslations();
    });

    const menu = document.getElementById('menu');
    const burger = document.getElementById('burger');
    if (!menu || !burger) return;
    const setMenu = open => {
        menu.classList.toggle('open', open);
        burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', e => { if (!e.target.closest('.top')) setMenu(false); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); }
    });
})();

// ===== Apps =====
// To add an app, append one object. `featured: true` gives it the wide band (only one can have it);
// `client` marks work built for someone else. Leave out `appStore` when the store version isn't mine any more. Screenshots: WebP, ~600px wide, real pixel size in w/h.
const APPS = [
    {
        name: 'MonFrigo',
        pitch: 'Track your fridge, waste less food.',
        description: 'Keep tabs on your fridge, freezer and pantry, get a nudge before things go off, and cook with what you already have. In English and French.',
        platforms: ['iPhone', 'iPad'],
        accent: '#E0A33A',
        icon: 'images/apps/monfrigo-icon.webp',
        screenshots: [
            { src: 'images/apps/monfrigo-fridge.webp', w: 600, h: 1299, alt: 'MonFrigo fridge list showing items to eat soon' },
            { src: 'MonFrigo/assets/shots/recipes.webp', w: 600, h: 1299, alt: 'MonFrigo recipes that use what is in the fridge' },
        ],
        appStore: 'https://apps.apple.com/ca/app/monfrigo/id6808321210',
        website: 'MonFrigo/',
        featured: true,
    },
    {
        name: 'Ganjineh',
        nativeName: 'گنجینه',
        pitch: 'Classical Persian poetry: Hafez, Rumi, Saadi and 200+ poets.',
        description: 'Read and listen to the great Persian poets, with a verse of the day, Fal-e Hafez and full-text search. One app for iPhone, iPad, Mac and Apple Watch.',
        platforms: ['iPhone', 'iPad', 'Mac', 'Apple Watch'],
        accent: '#3B5BB5',
        icon: 'images/apps/ganjineh-icon.webp',
        screenshots: [
            { src: 'images/apps/ganjineh-home.webp', w: 506, h: 1100, alt: 'Ganjineh home screen with the verse of the day and Fal-e Hafez' },
            { src: 'images/apps/ganjineh-poem.webp', w: 506, h: 1100, alt: 'A Hafez ghazal open in Ganjineh' },
        ],
        appStore: 'https://apps.apple.com/us/app/ganjineh/id6822480269',
        website: 'https://ganjinehparsi.com',
    },
    {
        name: 'VIN.Meet',
        pitch: 'Social sports networking: find people and meets to play with.',
        description: 'I built the first version solo as a contractor, from architecture to App Store release: 14 modules, 55+ screens, real-time chat, Stripe and Apple Pay.',
        platforms: ['iPhone'],
        accent: '#9DBB12',
        icon: 'images/apps/vinmeet-icon.webp',
        screenshots: [
            { src: 'images/apps/vinmeet-matching.webp', w: 600, h: 1300, alt: 'VIN.Meet AI-powered matching screen listing people to meet' },
        ],
        client: 'VIN.Meet',
        website: 'https://vinmeet.io',
    },
];

(function renderApps() {
    const root = document.getElementById('apps-root');
    if (!root) return;
    const external = url => (/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : '');
    const phone = s => `<div class="phone"><img src="${esc(s.src)}" alt="${esc(s.alt)}" width="${s.w}" height="${s.h}" loading="lazy" decoding="async"></div>`;
    // App names and descriptions stay in English, so they're marked as English for screen readers
    root.innerHTML = [...APPS].sort((a, b) => !!b.featured - !!a.featured).map(app => `
        <article class="app${app.featured ? ' app-wide' : ''}" style="--accent: ${app.accent}">
            <div class="app-text">
                <img class="app-icon" src="${esc(app.icon)}" alt="" width="72" height="72" loading="lazy">
                <p class="kind"><span data-i18n="${app.client ? 'apps_client' : 'apps_own'}">${t(app.client ? 'apps_client' : 'apps_own')}</span></p>
                <h3 lang="en">${esc(app.name)}${app.nativeName ? ` <span lang="fa">${esc(app.nativeName)}</span>` : ''}</h3>
                <p class="pitch" lang="en" dir="ltr">${esc(app.pitch)}</p>
                <p lang="en" dir="ltr">${esc(app.description)}</p>
                <p class="platforms" lang="en" dir="ltr">${app.platforms.map(esc).join(', ')}</p>
                <div class="actions">
                    ${app.appStore ? `<a class="store" href="${esc(app.appStore)}" target="_blank" rel="noopener"><img src="images/apps/app-store-badge.svg" alt="${esc(app.name)} on the App Store" width="132" height="44"></a>` : ''}
                    ${app.website ? `<a class="more-link" href="${esc(app.website)}"${external(app.website)}><span data-i18n="apps_website">${t('apps_website')}</span><span class="sr"> ${esc(app.name)}</span></a>` : ''}
                </div>
            </div>
            <div class="app-shots">${(app.screenshots || []).slice(0, app.featured ? 2 : 1).map(phone).join('')}</div>
        </article>`).join('');
})();

// ===== Code on GitHub =====
// To add a project, append one object.
// group: 'rebuild' is a free version of a paid app (`replaces` names the paid apps, names only, no prices).
// group: 'brand' is a feature built for a brand's app (`brand` is the brand's name).
// group: 'tool' is a tool I use for my own work (`audience` says who else it's for).
// status: 'soon' shows "Coming soon" and no links. Leave it out once the project is public and add `links`.
const OPEN_SOURCE = [
    {
        group: 'brand',
        name: 'SeatSight',
        brand: 'any cinema ticket app',
        pitch: 'Why doesn\'t any movie app show you the view from your seat?',
        description: 'Tap a seat on the cinema seat map, fly into it in 3D and see the screen at its real format: IMAX, UltraAVX, Regular or VIP. No server and no 3D library. The renderer is written by hand, in Canvas2D on the web and SwiftUI Canvas on iOS.',
        platforms: ['Web', 'iOS'],
        accent: '#D6283A',
        license: 'MIT',
        image: { src: 'https://alireza12t.github.io/seatsight/og.jpg', w: 1200, h: 630, alt: 'SeatSight showing a cinema screen from a chosen seat' },
        links: {
            demo: 'https://alireza12t.github.io/seatsight/',
            code: 'https://github.com/alireza12t/seatsight',
            video: 'https://youtu.be/xLEtWH8cA_4',
        },
    },
    {
        group: 'tool',
        name: 'Foldline',
        audience: 'Claude Code, Codex and Cursor',
        pitch: 'Render HTML canvas animations to MP4, fast, on a Mac.',
        description: 'Hardware H.264 through WebCodecs in headless Chrome, plus an MCP server so AI coding agents can make films with 66 code-made styles. Free for noncommercial use.',
        platforms: ['Mac', 'npm', 'MCP'],
        accent: '#6B4FD8',
        image: { src: 'https://alireza12t.github.io/foldline/foldline/social-preview.png', w: 1280, h: 640, alt: 'Foldline: HTML canvas to MP4, fast, on a Mac' },
        links: {
            demo: 'https://alireza12t.github.io/foldline/',
            code: 'https://github.com/alireza12t/foldline',
            video: 'https://www.youtube.com/watch?v=VWgjNfQqT7k',
        },
    },
    {
        group: 'brand',
        name: 'Thinstream',
        brand: 'YouTube',
        pitch: 'Listen to YouTube on slow internet, with a transcript that follows along.',
        description: 'One button holds the video at 144p, hides it and shows a transcript that follows the audio. Tap a line to jump. A browser extension for Chrome, Firefox and Safari, with no account and no tracking. Free for noncommercial use.',
        platforms: ['Chrome', 'Firefox', 'Safari'],
        accent: '#1FA97A',
        image: { src: 'https://alireza12t.github.io/thinstream/assets/og.png', w: 1280, h: 640, alt: 'Thinstream listen mode on a YouTube video: the picture is hidden and a transcript fills the player' },
        links: {
            demo: 'https://alireza12t.github.io/thinstream/',
            code: 'https://github.com/alireza12t/thinstream',
            video: 'https://www.youtube.com/watch?v=9wmyV0hV_Lw',
        },
    },
    {
        group: 'rebuild',
        name: 'Gapsy',
        pitch: 'Takes the pauses out of videos where you talk to camera, and out of podcasts.',
        description: 'Finds the silences, shows them on a waveform and lets you preview the tighter cut. Export an MP4, or send the edit to Final Cut Pro, DaVinci Resolve or Premiere Pro. Everything runs on your Mac.',
        platforms: ['Mac'],
        accent: '#2FA36B',
        replaces: ['TimeBolt', 'Recut'],
        status: 'soon',
    },
    {
        group: 'rebuild',
        name: 'Saypop',
        pitch: 'Animated word by word captions for Reels, Shorts and TikTok.',
        description: 'Listens to your video on your device and adds captions that pop in as you speak. Fix any word, pick one of five styles and export. No account, no upload, no watermark.',
        platforms: ['iPhone', 'iPad', 'Mac'],
        accent: '#7C4DFF',
        replaces: ['Submagic'],
        status: 'soon',
    },
    {
        group: 'rebuild',
        name: 'Statpop',
        pitch: 'Your live workout stats on your workout videos.',
        description: 'Heart rate, pace, distance, splits, laps and your route, drawn on top of your clip. Works with Apple Health, FIT, GPX and TCX files, and lines the video up with the workout by itself.',
        platforms: ['iPhone', 'iPad', 'Mac'],
        accent: '#F2645A',
        replaces: ['Telemetry Overlay', 'Rushboard'],
        status: 'soon',
    },
];

(function renderOpenSource() {
    const label = key => `<span data-i18n="${key}">${t(key)}</span>`;
    const name = s => `<bdi lang="en">${esc(s)}</bdi>`;
    const kind = i => i.group === 'tool' ? `${label('oss_tool')} ${name(i.audience)}`
        : i.group === 'brand' ? `${label('oss_missing')} ${name(i.brand)}`
        : `${label('oss_alt')} ${i.replaces.map(name).join(` ${label('oss_and')} `)}`;
    const links = i => ['demo', 'code', 'video', 'short'].filter(k => i.links?.[k]).map(k =>
        `<a href="${esc(i.links[k])}" target="_blank" rel="noopener">${label('oss_' + k)}<span class="sr"> ${esc(i.name)}</span></a>`).join('');

    const live = document.getElementById('oss-root');
    if (live) live.innerHTML = OPEN_SOURCE.filter(i => i.status !== 'soon').map(i => `
        <article class="oss">
            ${i.image ? `<img src="${esc(i.image.src)}" alt="${esc(i.image.alt)}" width="${i.image.w}" height="${i.image.h}" loading="lazy" decoding="async">` : ''}
            <h3 lang="en">${esc(i.name)}</h3>
            <p lang="en" dir="ltr">${esc(i.pitch)}</p>
            <p class="kind">${kind(i)}</p>
            <div class="link-row">${links(i)}</div>
        </article>`).join('');

    const soon = document.getElementById('oss-soon');
    if (soon) soon.innerHTML = OPEN_SOURCE.filter(i => i.status === 'soon').map(i => `
        <li>
            <h3 lang="en">${esc(i.name)}</h3>
            <div><p lang="en" dir="ltr">${esc(i.pitch)}</p><p class="kind">${kind(i)}</p></div>
            <p class="soon">${label('oss_soon')}</p>
        </li>`).join('');
})();

applyTranslations();
