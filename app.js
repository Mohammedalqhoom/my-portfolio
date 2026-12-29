const storageKey = "mohammed-alqahom-portfolio-v3";
const previousStorageKey = "mohammed-alqahom-portfolio-v2";
const languageKey = "mohammed-portfolio-language";
const adminSessionKey = "mohammed-admin-session";
const adminPasswordHash = "";

const tailoringProject = {
  id: "tailoring-management-system-mts",
  featured: true,
  image: "assets/mts-login.png",
  title: {
    ar: "نظام إدارة محلات الخياطة MTS",
    en: "Tailoring Management System (MTS)",
  },
  category: "C# / WinForms / SQL Server / Crystal Reports / 3-Tier Architecture",
  description: {
    ar: "ساهمت في تطوير نظام تعاوني لإدارة طلبات الخياطة والعملاء والمقاسات والمخزون والفواتير والصلاحيات والتقارير. يفصل التصميم ثلاثي الطبقات بين واجهات WinForms ومنطق الأعمال وقاعدة SQL Server.",
    en: "I contributed to a collaborative desktop system for tailoring shops, covering orders, customers, measurements, inventory, invoices, permissions and reports. Its three-tier design separates WinForms, business logic and SQL Server data access.",
  },
  speed: {
    ar: "نظام حقيقي متعدد الوحدات مع صلاحيات وتقارير",
    en: "Real multi-module system with RBAC and reporting",
  },
  github: "https://github.com/MOGAHEDMOHAMMED/Tailoring-Management-System_MTS",
  demo: "#",
  colors: ["#1428a0", "#3ad6b0"],
};

const tajerProject = {
  id: "tajer-offline-first-business-system",
  featured: true,
  image: "assets/tajer-dashboard.jpg",
  gallery: [
    "assets/tajer-screen-1.jpg",
    "assets/tajer-screen-2.jpg",
    "assets/tajer-screen-3.jpg",
    "assets/tajer-screen-4.jpg",
    "assets/tajer-screen-5.jpg",
    "assets/tajer-screen-6.jpg",
    "assets/tajer-screen-7.jpg",
    "assets/tajer-screen-8.jpg",
    "assets/tajer-screen-9.jpg",
    "assets/tajer-screen-10.jpg",
  ],
  icon: "assets/tajer-logo.png",
  docs: "assets/tager-system-reference.pdf",
  title: {
    ar: "نظام تاجر لإدارة المتاجر والمبيعات",
    en: "Tajer Store and Sales Management System",
  },
  category: "Flutter / GetX / SQLite / Firebase / Offline First / sync_queue",
  description: {
    ar: "نظام لإدارة المبيعات والمخزون والمشتريات والعملاء والفواتير والمدفوعات يعمل دون اتصال بالإنترنت. يعتمد على SQLite للتخزين المحلي وFirebase للمزامنة السحابية، مع طابور للعمليات المؤجلة حتى عودة الاتصال.",
    en: "An offline-first Flutter system for sales, inventory, purchases, customers, invoices and payments. SQLite supports local data, while Firebase and a sync queue handle cloud synchronization when connectivity returns.",
  },
  speed: {
    ar: "Offline First مع مزامنة Firebase وطابور عمليات آمن",
    en: "Offline First with Firebase sync and a safe operation queue",
  },
  github: "#",
  demo: "#",
  colors: ["#107a58", "#f1b827"],
};

const rowadCollectProject = {
  id: "rowad-collect-web-billing-system",
  featured: true,
  visualType: "logo",
  image: "assets/rowad-collect-logo.png",
  title: {
    ar: "نظام رواد كولكت للتحصيل والفوترة",
    en: "Rowad Collect Billing and Collection System",
  },
  category: "PHP / MySQL / PDO / JavaScript / mPDF / Responsive Web",
  description: {
    ar: "نظام ويب لإدارة التحصيل والفوترة، يشمل العملاء والمستخدمين والفواتير والدفعات ومتابعة حالات السداد. يوفّر البحث والتصفية وتوليد تقارير مالية بصيغة PDF باستخدام mPDF.",
    en: "A web-based billing and collections system for customers, invoices, payments and due-status tracking. It supports search, filtering and PDF financial reports generated with mPDF.",
  },
  speed: {
    ar: "نظام ويب ديناميكي مع تقارير PDF وحسابات مالية",
    en: "Dynamic web system with PDF reports and financial calculations",
  },
  github: "#",
  demo: "#",
  colors: ["#4e54c8", "#8f94fb"],
};

const i18n = {
  ar: {
    "nav.skip": "انتقل إلى المحتوى",
    "hero.eyebrow": "متاح للعمل عن بُعد · مطور برمجيات",
    "work.eyebrow": "أعمال مختارة / 01",
    "work.note": "أنظمة أعمال وتطبيقات موثّقة، مع الكود أو الوثائق المتاحة.",
    "project.screenshots": "شاهد واجهات التطبيق",
    "project.noPublicCode": "عرض وصف النظام · الكود غير مرتبط علنًا",
    "project.code": "المصدر على GitHub",
    "project.screenshot": "واجهة موثقة",
    "project.logo": "هوية المشروع",
    "project.source": "مشروع موثق بالكود",
    "nav.fit": "طريقتي",
    "nav.work": "المشاريع",
    "nav.skills": "المهارات",
    "nav.backend": "الباك إند",
    "nav.certificates": "الشهادات",
    "nav.about": "الخبرات",
    "nav.contact": "تواصل",
    "hero.projects": "استعراض المشاريع",
    "hero.cv": "طلب السيرة الذاتية",
    "stats.projects": "مشروع",
    "stats.tech": "مهارة",
    "stats.certificates": "شهادات",
    "fit.title": "ما الذي أحاول تقديمه في أي فريق؟",
    "fit.card1.title": "أبني على أساس برمجي واضح",
    "fit.card1.text": "أحلّل المتطلبات وأقسّم المشكلة قبل التنفيذ، وأستخدم مبادئ البرمجة الكائنية والمهيكلة لتنظيم الكود.",
    "fit.card2.title": "أحول الفكرة إلى مشروع يمكن تجربته",
    "fit.card2.text": "أهتم بتنظيم الكود، وتوثيق المشاريع، وتصميم واجهات واضحة يمكن مراجعتها وتجربتها.",
    "fit.card3.title": "أتعلم بسرعة وأراجع عملي",
    "fit.card3.text": "أبحث وأجرّب وأراجع الحلول تدريجيًا، مع التركيز على الجودة وسهولة الصيانة.",
    "snapshot.title": "ما أريد أن يعرفه مسؤول التوظيف عني",
    "snapshot.item1": "أفهم المشكلة والمتطلبات قبل التنفيذ، ثم أبني واجهة ومنطقًا خلفيًا وقاعدة بيانات متناسقة.",
    "snapshot.item2": "أتعامل مع التعقيد بهدوء: أقسم المشكلة، أنظم الكود، وأحافظ على وضوح الحل حتى مع المسائل الطويلة.",
    "snapshot.item3": "لدي مشاريع تجارية موثقة وصور وشهادات تدعم مهاراتي بدل الاكتفاء بسرد التقنيات.",
    "snapshot.item4": "أبحث عن فرصة برمجية عن بُعد، بدوام كامل أو جزئي، لأتعلم وأساهم في تقديم قيمة من المهام الأولى.",
    "work.title": "مشاريع مختارة",
    "skills.title": "المهارات والتقنيات",
    "skills.note": "مهاراتي التقنية منظّمة بحسب مجالات العمل، من التطوير إلى هندسة البرمجيات.",
    "backend.title": "أقوى جانب أعمل على تطويره هو الباك إند وقواعد البيانات",
    "backend.note": "أهتم ببناء منطق واضح، قواعد بيانات منظمة، وربط الواجهات بعمليات يمكن فهمها وفحصها وتطويرها.",
    "backend.card1.title": "أفكر بالكائنات والطبقات",
    "backend.card1.text": "أستخدم فهمي لـ OOP وتنظيم الكود لبناء طبقات واضحة وكائنات مفهومة بدل وضع كل المنطق في مكان واحد.",
    "backend.card2.title": "أتعامل مع البيانات كجزء أساسي من النظام",
    "backend.card2.text": "عملت مع MySQL وSQL Server، وأهتم بالعلاقات، الاستعلامات، الحسابات المالية، والتقارير.",
    "backend.card3.title": "أفهم أهمية العمل بدون إنترنت",
    "backend.card3.text": "في نظام تاجر استخدمت فكرة sync_queue لحفظ العمليات محليًا ثم رفعها عند توفر الاتصال.",
    "backend.card4.title": "أبني أنظمة ويب ديناميكية",
    "backend.card4.text": "أعمل على صفحات PHP لإدارة العملاء والفواتير والمدفوعات والتقارير مع اتصال واضح بقاعدة البيانات.",
    "certificates.title": "شهادات تدعم الأساس البرمجي",
    "certificates.note": "أضيف هنا الشهادات التي تثبت عملي على الخوارزميات، حل المشكلات، C++، C#، Java، OOP، Agile، والتفكير التصميمي، مع تركيز خاص على النضج العملي في Level 4.",
    "certificates.open": "فتح الشهادة",
    "certificates.card1.title": "Algorithms & Problem Solving - Level 3",
    "certificates.card1.text": "تدريب عملي بعد C++ Level 2 يركز على 51 مسألة متدرجة، Clean Code، Divide & Conquer، والانتقال من حل المسائل إلى تنفيذ مشاريع حقيقية.",
    "certificates.card2.title": "Introduction to Programming Using C++ – Level 2",
    "certificates.card2.text": "أساس قوي في البرمجة باستخدام لغة C++.",
    "certificates.card3.title": "Algorithms & Problem Solving - Level 2",
    "certificates.card3.text": "تدريب عملي على خطوات حل المشكلات قبل كتابة الكود.",
    "certificates.card4.title": "OOP as it Should Be",
    "certificates.card4.text": "شهادة في مفاهيم البرمجة الكائنية وطريقة التفكير بالكائنات.",
    "certificates.card5.title": "Java Programming 3",
    "certificates.card5.text": "شهادة من إدراك في مفاهيم Java المتقدمة والبرمجة الكائنية.",
    "certificates.card6.title": "Agile Project Management",
    "certificates.card6.text": "شهادة في منهجية Agile وScrum وإدارة العمل على المنتجات.",
    "certificates.card7.title": "Design Thinking",
    "certificates.card7.text": "شهادة في التفكير التصميمي وفهم المشكلة من منظور المستخدم قبل بناء الحل.",
    "certificates.card8.title": "Algorithms & Problem Solving - Level 4",
    "certificates.card8.text": "تدريب مكثف على حل مسائل متقدمة بكميات كبيرة، مع تطبيق Clean Code وDivide & Conquer والتعامل مع التعقيد بمنهجية منظمة.",
    "certificates.card8.outcome1": "تنظيم الحلول داخل كود طويل بدون فقدان السيطرة.",
    "certificates.card8.outcome2": "استخدام Divide & Conquer وClean Code في مسائل متقدمة.",
    "certificates.card8.outcome3": "الانتقال من حل المسائل إلى التفكير بمشاريع وأنظمة واقعية.",
    "certificates.card9.title": "OOP As It Should Be In C#",
    "certificates.card9.text": "تدريب عملي على البرمجة الكائنية باستخدام C# وبناء التفكير القائم على الكلاسات.",
    "certificates.card10.title": "C# - Level 1",
    "certificates.card10.text": "أساس مركز في لغة C#، منطق البرمجة، ومبادئ التطوير على .NET.",
    "certificates.card11.title": "C# & Database Connectivity",
    "certificates.card11.text": "ربط تطبيقات C# بقواعد البيانات وبناء أنظمة سطح مكتب وأعمال تعتمد على البيانات.",
    "about.title": "كيف أعمل وأتعلم",
    "about.flutter.title": "أبني تطبيقات موبايل بـ Dart",
    "about.flutter.text": "أهتم بتنظيم الواجهات، إدارة الحالة، ربط البيانات، وتجهيز التطبيق ليكون قابلًا للتطوير.",
    "about.web.title": "أصمم واجهات ويب واضحة ومتجاوبة",
    "about.web.text": "أستخدم HTML وCSS وJavaScript لبناء صفحات حديثة تهتم بالتجربة، الأداء، وسهولة الاستخدام.",
    "about.backend.title": "أربط الواجهة بمنطق خلفي واضح",
    "about.backend.text": "أعمل على فهم النماذج، قواعد البيانات، والاستعلامات، وربطها بواجهات المستخدم بشكل منظم.",
    "about.core.title": "أبني على أساس C# وC++ وOOP",
    "about.core.text": "أعتمد على مبادئ البرمجة الكائنية والبرمجة المهيكلة حتى تكون الحلول أوضح وأسهل في الصيانة.",
    "contact.title": "للتواصل أو طلب السيرة الذاتية",
    "contact.cv": "طلب السيرة الذاتية",
    "footer.rights": "جميع الحقوق محفوظة.",
    "footer.update": "تحديث الموقع",
    "admin.siteName": "لوحة التحكم الخاصة",
    "admin.privateTitle": "صفحة الإدارة منفصلة عن موقع التقديم",
    "admin.privateText": "استخدم هذه الصفحة فقط لتحديث المحتوى، بينما يبقى موقع التقديم العام نظيفًا بدون أي مدخل للوحة التحكم.",
    "admin.backToSite": "العودة للموقع",
    "admin.preview": "معاينة الموقع",
    "admin.title": "لوحة التحكم",
    "admin.lock": "قفل اللوحة",
    "admin.identity": "الهوية",
    "admin.metrics": "الأرقام",
    "admin.project": "مشروع",
    "admin.links": "الروابط",
    "form.nameAr": "الاسم بالعربية",
    "form.nameEn": "Name in English",
    "form.roleAr": "التخصص بالعربية",
    "form.roleEn": "Role in English",
    "form.availabilityAr": "حالة التوفر بالعربية",
    "form.availabilityEn": "Availability in English",
    "form.headlineAr": "العنوان الرئيسي بالعربية",
    "form.headlineEn": "Headline in English",
    "form.bioAr": "النبذة بالعربية",
    "form.bioEn": "Bio in English",
    "form.photo": "الصورة الشخصية",
    "form.saveIdentity": "حفظ الهوية",
    "form.projectsCount": "عدد المشاريع",
    "form.techCount": "عدد التقنيات",
    "form.certificates": "عدد الشهادات",
    "form.saveMetrics": "تحديث الأرقام",
    "form.projectTitleAr": "اسم المشروع بالعربية",
    "form.projectTitleEn": "Project title in English",
    "form.category": "التقنية أو التصنيف",
    "form.speedAr": "الإنجاز بالعربية",
    "form.speedEn": "Impact in English",
    "form.github": "رابط GitHub",
    "form.demo": "رابط المعاينة",
    "form.descAr": "الوصف بالعربية",
    "form.descEn": "Description in English",
    "form.addProject": "إضافة المشروع",
    "form.email": "البريد الإلكتروني",
    "form.cv": "رابط السيرة الذاتية",
    "form.saveLinks": "حفظ الروابط",
    "auth.title": "لوحة التحكم محمية",
    "auth.text": "أدخل كلمة مرور المالك لفتح أدوات تعديل الموقع.",
    "auth.password": "كلمة المرور",
    "auth.open": "فتح اللوحة",
    "auth.cancel": "إلغاء",
    "auth.error": "كلمة المرور غير صحيحة.",
    "project.github": "GitHub",
    "project.demo": "معاينة",
    "project.docs": "التوثيق",
    "saved": "تم الحفظ",
  },
  en: {
    "nav.skip": "Skip to content",
    "hero.eyebrow": "OPEN TO REMOTE WORK · SOFTWARE DEVELOPER",
    "work.eyebrow": "SELECTED WORK / 01",
    "work.note": "Business systems and applications, with available source code or project documentation.",
    "project.screenshots": "View application screens",
    "project.noPublicCode": "System description · public source not linked",
    "project.code": "View source on GitHub",
    "project.screenshot": "Application screen",
    "project.logo": "Project identity",
    "project.source": "Source available",
    "nav.fit": "My Approach",
    "nav.work": "Projects",
    "nav.skills": "Skills",
    "nav.backend": "Backend",
    "nav.certificates": "Certificates",
    "nav.about": "Experience",
    "nav.contact": "Contact",
    "hero.projects": "View Projects",
    "hero.cv": "Request CV",
    "stats.projects": "Projects",
    "stats.tech": "Skills",
    "stats.certificates": "Certificates",
    "fit.title": "What I Try to Bring to a Team",
    "fit.card1.title": "I Build on a Clear Programming Foundation",
    "fit.card1.text": "I analyze requirements and break problems down before organizing implementation around OOP and structured programming.",
    "fit.card2.title": "I Turn Ideas into Work You Can Review",
    "fit.card2.text": "I organize code, document projects and build clear interfaces that others can review and try.",
    "fit.card3.title": "I Learn Fast and Improve My Work",
    "fit.card3.text": "I research, test and improve solutions incrementally, with attention to quality and maintainability.",
    "snapshot.title": "What I Want Recruiters to Know About Me",
    "snapshot.item1": "I understand the problem and requirements before implementation, then build a consistent interface, backend logic, and database.",
    "snapshot.item2": "I handle complexity calmly: I break problems down, organize code, and keep solutions clear even across long problem sets.",
    "snapshot.item3": "My business-focused projects, screenshots, and certificates support my skills instead of only listing technologies.",
    "snapshot.item4": "I am open to remote junior software opportunities, full-time or part-time, where I can learn quickly and contribute meaningful work.",
    "work.title": "Selected projects",
    "skills.title": "Skills and Technologies",
    "skills.note": "My technical toolkit, grouped by development area and engineering practice.",
    "backend.title": "The Area I Am Strengthening Most Is Backend and Databases",
    "backend.note": "I care about building clear logic, organized databases, and interface connections that can be understood, reviewed, and improved.",
    "backend.card1.title": "I Think in Objects and Layers",
    "backend.card1.text": "I use my understanding of OOP and code organization to build clear layers and understandable objects instead of placing all logic in one place.",
    "backend.card2.title": "I Treat Data as a Core Part of the System",
    "backend.card2.text": "I have worked with MySQL and SQL Server, and I care about relationships, queries, financial calculations, and reports.",
    "backend.card3.title": "I Understand Why Offline Work Matters",
    "backend.card3.text": "In Tajer, I used a sync_queue approach to save operations locally and upload them when the connection returns.",
    "backend.card4.title": "I Build Dynamic Web Systems",
    "backend.card4.text": "I work on PHP pages for customers, invoices, payments, and reports with clear database connectivity.",
    "certificates.title": "Certificates That Support My Programming Foundation",
    "certificates.note": "Here I include certificates that support my work in algorithms, problem solving, C++, C#, Java, OOP, Agile, and design thinking, with a special focus on practical maturity in Level 4.",
    "certificates.open": "Open Certificate",
    "certificates.card1.title": "Algorithms & Problem Solving - Level 3",
    "certificates.card1.text": "Practice-focused training after C++ Level 2, built around 51 ordered problems, Clean Code, Divide & Conquer, and moving from problem solving into real project implementation.",
    "certificates.card2.title": "Introduction to Programming Using C++ – Level 2",
    "certificates.card2.text": "A strong foundation in programming with the C++ language.",
    "certificates.card3.title": "Algorithms & Problem Solving - Level 2",
    "certificates.card3.text": "Practical training on solving problems before writing code.",
    "certificates.card4.title": "OOP as it Should Be",
    "certificates.card4.text": "A certificate in object-oriented programming concepts and object-based thinking.",
    "certificates.card5.title": "Java Programming 3",
    "certificates.card5.text": "An Edraak certificate in advanced Java concepts and object-oriented programming.",
    "certificates.card6.title": "Agile Project Management",
    "certificates.card6.text": "A certificate in Agile methodology, Scrum, and product work management.",
    "certificates.card7.title": "Design Thinking",
    "certificates.card7.text": "A certificate in design thinking and understanding problems from the user perspective before building solutions.",
    "certificates.card8.title": "Algorithms & Problem Solving - Level 4",
    "certificates.card8.text": "Intensive training in solving large volumes of advanced problems while applying Clean Code, Divide & Conquer, and structured complexity handling.",
    "certificates.card8.outcome1": "Keeping long solutions organized without losing control.",
    "certificates.card8.outcome2": "Using Divide & Conquer and Clean Code in advanced problem solving.",
    "certificates.card8.outcome3": "Moving from problem solving into realistic system-level thinking.",
    "certificates.card9.title": "OOP As It Should Be In C#",
    "certificates.card9.text": "Practical object-oriented programming with C# and class-based system thinking.",
    "certificates.card10.title": "C# - Level 1",
    "certificates.card10.text": "A focused foundation in C# syntax, programming logic, and .NET development basics.",
    "certificates.card11.title": "C# & Database Connectivity",
    "certificates.card11.text": "Connecting C# applications with databases and building data-driven desktop/business systems.",
    "about.title": "How I Work and Learn",
    "about.flutter.title": "I Build Mobile Apps with Dart",
    "about.flutter.text": "I care about organized interfaces, state handling, data connection, and preparing apps for future development.",
    "about.web.title": "I Design Clear Responsive Web Interfaces",
    "about.web.text": "I use HTML, CSS, and JavaScript to build modern pages with attention to experience, performance, and usability.",
    "about.backend.title": "I Connect Interfaces with Clear Backend Logic",
    "about.backend.text": "I work on understanding models, databases, queries, and connecting them with user interfaces in an organized way.",
    "about.core.title": "I Build on C#, C++, and OOP",
    "about.core.text": "I rely on object-oriented and structured programming principles so solutions are clearer and easier to maintain.",
    "contact.title": "Contact or Request My CV",
    "contact.cv": "Request CV",
    "footer.rights": "All rights reserved.",
    "footer.update": "Update Site",
    "admin.siteName": "Private Dashboard",
    "admin.privateTitle": "The Admin Page Is Separate from the Application Portfolio",
    "admin.privateText": "Use this page only to update content, while the public portfolio stays clean with no dashboard entry point.",
    "admin.backToSite": "Back to Site",
    "admin.preview": "Preview Site",
    "admin.title": "Dashboard",
    "admin.lock": "Lock Dashboard",
    "admin.identity": "Identity",
    "admin.metrics": "Metrics",
    "admin.project": "Project",
    "admin.links": "Links",
    "form.nameAr": "Arabic Name",
    "form.nameEn": "English Name",
    "form.roleAr": "Arabic Role",
    "form.roleEn": "English Role",
    "form.availabilityAr": "Arabic Availability",
    "form.availabilityEn": "English Availability",
    "form.headlineAr": "Arabic Headline",
    "form.headlineEn": "English Headline",
    "form.bioAr": "Arabic Bio",
    "form.bioEn": "English Bio",
    "form.photo": "Profile Photo",
    "form.saveIdentity": "Save Identity",
    "form.projectsCount": "Projects Count",
    "form.techCount": "Technologies Count",
    "form.certificates": "Certificates Count",
    "form.saveMetrics": "Update Metrics",
    "form.projectTitleAr": "Arabic Project Title",
    "form.projectTitleEn": "English Project Title",
    "form.category": "Technology or Category",
    "form.speedAr": "Arabic Impact",
    "form.speedEn": "English Impact",
    "form.github": "GitHub Link",
    "form.demo": "Live Demo Link",
    "form.descAr": "Arabic Description",
    "form.descEn": "English Description",
    "form.addProject": "Add Project",
    "form.email": "Email",
    "form.cv": "CV Link",
    "form.saveLinks": "Save Links",
    "auth.title": "Protected Dashboard",
    "auth.text": "Enter the owner password to open the editing tools.",
    "auth.password": "Password",
    "auth.open": "Open Dashboard",
    "auth.cancel": "Cancel",
    "auth.error": "Incorrect password.",
    "project.github": "GitHub",
    "project.demo": "Live Demo",
    "project.docs": "Documentation",
    "saved": "Saved",
  },
};

const defaults = {
  identity: {
    name: { ar: "محمد القحوم", en: "Mohammad Al-Qhoom" },
    role: { ar: "مطوّر برمجيات | أنظمة الأعمال والتطوير الخلفي", en: "Software Developer | Business Systems & Backend" },
    availability: {
      ar: "متاح لفرص العمل عن بُعد · دوام كامل أو جزئي",
      en: "Available for remote work · Full-time or part-time",
    },
    headline: {
      ar: "أطوّر أنظمة أعمال عملية وقابلة للتطوير.",
      en: "I build practical business systems.",
    },
    bio: {
      ar: "أنا محمد القحوم، مطوّر برمجيات أعمل على تطبيقات سطح المكتب والويب والهواتف باستخدام C#‎ و.NET وPHP وFlutter. أركّز على فهم المتطلبات وتصميم قواعد البيانات وبناء حلول قابلة للصيانة.",
      en: "I am Mohammad Al-Qhoom, a software developer working across desktop, web and mobile applications with C#/.NET, SQL Server, PHP/MySQL and Flutter. I focus on understanding requirements, designing data models and building maintainable software.",
    },
    photo: "assets/profile-mohammed.png",
  },
  metrics: { projects: 9, technologies: 44, certificates: 11 },
  links: {
    email: "alqhoom.dev@gmail.com",
    github: "https://github.com/Mohammedalqhoom",
    linkedin: "https://www.linkedin.com/in/mohammad-al-qhoom-4406a5394/",
    cv: "#",
  },
  skills: [
    { ar: "Flutter", en: "Flutter" },
    { ar: "Dart", en: "Dart" },
    { ar: "PHP", en: "PHP" },
    { ar: "HTML", en: "HTML" },
    { ar: "CSS", en: "CSS" },
    { ar: "JavaScript", en: "JavaScript" },
    { ar: "Java", en: "Java" },
    { ar: "C#", en: "C#" },
    { ar: "C# Backend", en: "C# Backend" },
    { ar: "C++", en: "C++" },
    { ar: "OOP", en: "OOP" },
    { ar: "أساسيات الكود النظيف", en: "Clean Code Basics" },
    { ar: "GitHub", en: "GitHub" },
    { ar: "مفاهيم REST", en: "REST Concepts" },
    { ar: "البرمجة المهيكلة", en: "Structured Programming" },
    { ar: "سرعة التعلم", en: "Fast Learning" },
    { ar: "Software Engineering", en: "Software Engineering" },
    { ar: "System Design", en: "System Design" },
    { ar: "Clean Architecture", en: "Clean Architecture" },
    { ar: "Database Design", en: "Database Design" },
    { ar: "Business Automation", en: "Business Automation" },
    { ar: "ERP Systems", en: "ERP Systems" },
    { ar: "Offline First", en: "Offline First" },
    { ar: "SQLite", en: "SQLite" },
    { ar: "Firebase", en: "Firebase" },
    { ar: "GetX", en: "GetX" },
    { ar: "Repository Pattern", en: "Repository Pattern" },
    { ar: "Controllers / Models", en: "Controllers / Models" },
    { ar: "Sync Queue", en: "Sync Queue" },
    { ar: "Data Modeling", en: "Data Modeling" },
    { ar: "RBAC Permissions", en: "RBAC Permissions" },
    { ar: "Inventory Systems", en: "Inventory Systems" },
    { ar: "POS Workflows", en: "POS Workflows" },
    { ar: "MySQL", en: "MySQL" },
    { ar: "SQL Server", en: "SQL Server" },
    { ar: "PDO", en: "PDO" },
    { ar: "PDF Reports", en: "PDF Reports" },
    { ar: "mPDF", en: "mPDF" },
    { ar: "Agile", en: "Agile" },
    { ar: "Scrum", en: "Scrum" },
    { ar: "التفكير التصميمي", en: "Design Thinking" },
    { ar: "حل المشكلات المتقدمة", en: "Advanced Problem Solving" },
    { ar: "Divide & Conquer", en: "Divide & Conquer" },
    { ar: "System-Level Thinking", en: "System-Level Thinking" },
  ],
  projects: [
    tailoringProject,
    tajerProject,
    rowadCollectProject,
    {
      id: "sejl",
      title: { ar: "سجل — إدارة البيانات المالية", en: "SEJL — Financial Records" },
      category: "Flutter / Dart",
      description: { ar: "تطبيق لإدارة البيانات والعمليات المالية. يعرض المستودع واجهات التطبيق ويحتوي على الشفرة المصدرية.", en: "A Flutter application for managing financial data and operations. The repository includes application screens and source code." },
      speed: { ar: "تطبيق مالي موثق على GitHub", en: "Financial application with documented screens" },
      github: "https://github.com/Mohammedalqhoom/SEJL",
    },
    {
      id: "bank-management",
      title: { ar: "نظام إدارة البنك", en: "Bank Management System" },
      category: "C++ / OOP / File Persistence",
      description: { ar: "نظام يعمل من سطر الأوامر لإدارة العملاء والمعاملات المالية وتسجيل الدخول والصلاحيات وحفظ البيانات في ملفات.", en: "A console-based system covering client management, financial transactions, authentication, permissions, and file-based persistence." },
      speed: { ar: "تطبيق عملي لمفاهيم البرمجة الكائنية", en: "Practical object-oriented programming" },
      github: "https://github.com/Mohammedalqhoom/Bank-Management-System-CPP",
    },
    {
      id: "atm-system",
      title: { ar: "نظام الصراف الآلي", en: "ATM System" },
      category: "C++ / Input Validation / File Persistence",
      description: { ar: "تطبيق سطر أوامر لتسجيل الدخول والسحب والإيداع والاستعلام عن الرصيد والتحقق من المدخلات وحفظ البيانات.", en: "A console application supporting authentication, withdrawals, deposits, balance checks, input validation, and file-based persistence." },
      speed: { ar: "تدريب عملي على منطق العمليات المالية", en: "Practical transaction logic and validation" },
      github: "https://github.com/Mohammedalqhoom/ATM-System-CPP",
    },
    {
      id: "my-notes",
      title: { ar: "مذكراتي — إدارة الملاحظات", en: "My Notes" },
      category: "HTML / CSS / JavaScript / Local Storage",
      description: { ar: "تطبيق ويب RTL لتنظيم الملاحظات والبحث والفرز والتحرير والحذف والألوان وتبديل المظهر مع حفظ محلي.", en: "An RTL web notes app featuring search, sorting, editing, deletion, color labels, theme switching, and local persistence." },
      speed: { ar: "تطبيق ويب خفيف مع تخزين محلي", en: "Lightweight web app with local persistence" },
      github: "https://github.com/Mohammedalqhoom/My_note.-",
    },
    {
      id: "rwad-logo-studio",
      title: { ar: "استوديو رواد لتصميم الهوية البصرية", en: "RWAD Logo Studio" },
      category: "React / Tailwind CSS / HTML Canvas",
      description: { ar: "أداة ويب للتصميم البصري تتيح قوالب صور منصات التواصل والمعاينة المباشرة وتخصيص عرض الصور وتصديرها بصيغة JPEG.", en: "A browser-based visual branding tool with social media image presets, live visual previews, customizable image presentation and JPEG export." },
      speed: { ar: "معاينة وتصدير صور عبر المتصفح", en: "Browser-based visual previews and export" },
      github: "https://github.com/Mohammedalqhoom/rwad-logo-studio",
      demo: "https://rwad-logo-studio.vercel.app/",
    },
    {
      id: "portfolio",
      title: { ar: "محفظتي المهنية", en: "Professional Portfolio" },
      category: "HTML / CSS / JavaScript / RTL",
      description: { ar: "معرض أعمال ثنائي اللغة ومتجاوب يعرض المشاريع والشهادات مع دعم اللغة والمظهر وحفظ التفضيلات.", en: "A responsive bilingual software portfolio with project and certificate evidence, language switching, and theme preferences." },
      speed: { ar: "موقع ثابت متجاوب يدعم العربية والإنجليزية", en: "Responsive static site with English and Arabic" },
      github: "https://github.com/Mohammedalqhoom/my-portfolio",
      demo: "https://mohammedalqhoom.github.io/my-portfolio/",
    },
  ],
};

let currentLang = localStorage.getItem(languageKey) === "ar" ? "ar" : "en";
let state = loadState();
state = ensureFeaturedProjects(state);
state = ensureProfileLinks(state);
state = ensureSkillSet(state);
state = sanitizeUnsupportedTechnologies(state);
state = strengthenBackendProfile(state);
state = enforceProfessionalIntro(state);
saveState();
let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved) return mergeState(saved);

    const previous = JSON.parse(localStorage.getItem(previousStorageKey));
    if (previous) return migratePreviousState(previous);
  } catch {
    return structuredClone(defaults);
  }
  return structuredClone(defaults);
}

function mergeState(saved) {
  return {
    ...structuredClone(defaults),
    ...saved,
    identity: { ...defaults.identity, ...saved.identity },
    metrics: { ...defaults.metrics, ...saved.metrics },
    links: { ...defaults.links, ...saved.links },
    skills: saved.skills || defaults.skills,
    projects: saved.projects || defaults.projects,
  };
}

function migratePreviousState(previous) {
  const migrated = structuredClone(defaults);
  if (previous.identity) {
    migrated.identity.name.ar = previous.identity.name || defaults.identity.name.ar;
    migrated.identity.role.ar = previous.identity.role || defaults.identity.role.ar;
    migrated.identity.availability.ar = previous.identity.availability || defaults.identity.availability.ar;
    migrated.identity.headline.ar = previous.identity.headline || defaults.identity.headline.ar;
    migrated.identity.bio.ar = previous.identity.bio || defaults.identity.bio.ar;
    migrated.identity.photo = previous.identity.photo || "";
  }
  if (previous.metrics) migrated.metrics = { ...migrated.metrics, ...previous.metrics };
  if (previous.links) migrated.links = { ...migrated.links, ...previous.links };
  if (Array.isArray(previous.projects)) {
    migrated.projects = previous.projects.map((project, index) => ({
      title: { ar: project.title || "مشروع", en: defaults.projects[index]?.title.en || "Project" },
      category: project.category || "Software Project",
      description: { ar: project.description || "", en: defaults.projects[index]?.description.en || "" },
      speed: { ar: project.speed || "", en: defaults.projects[index]?.speed.en || "" },
      github: project.github || "#",
      demo: project.demo || "#",
      colors: project.colors || defaults.projects[index % defaults.projects.length].colors,
    }));
  }
  localStorage.setItem(storageKey, JSON.stringify(migrated));
  return migrated;
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function ensureFeaturedProjects(currentState) {
  const known = structuredClone(defaults.projects);
  const old = Array.isArray(currentState.projects) ? currentState.projects : [];
  // Replace old generic cards with documented projects; keep custom distinct entries.
  const obsoleteTitles = new Set([
    "Flutter Task and Productivity App",
    "Professional Managed Portfolio Website",
    "PHP Data and Operations Management System",
    "تطبيق Flutter لإدارة المهام والإنتاجية",
    "موقع شخصي احترافي قابل للإدارة",
    "نظام PHP لإدارة البيانات والعمليات",
  ]);
  const normalizeRepo = (url) => String(url || "").replace(/\.git$|\/$/g, "");
  const custom = old.filter((project) => {
    if (obsoleteTitles.has(project.title?.en) || obsoleteTitles.has(project.title?.ar)) return false;
    return !known.some((item) => (
      (project.id && project.id === item.id) ||
      (project.github && project.github !== "#" && normalizeRepo(project.github) === normalizeRepo(item.github)) ||
      (project.title?.en && project.title.en === item.title?.en) ||
      (project.docs && project.docs === item.docs)
    ));
  });
  currentState.projects = [...known, ...custom];
  currentState.metrics.projects = currentState.projects.length;
  return currentState;
}

function ensureProfileLinks(currentState) {
  currentState.links = {
    ...currentState.links,
    email: "alqhoom.dev@gmail.com",
    github: "https://github.com/Mohammedalqhoom",
    linkedin: "https://www.linkedin.com/in/mohammad-al-qhoom-4406a5394/",
  };
  return currentState;
}

function ensureSkillSet(currentState) {
  const requiredSkills = defaults.skills;
  const currentSkills = Array.isArray(currentState.skills) ? currentState.skills : [];
  const existing = new Set(currentSkills.map((skill) => localizeSkillKey(skill)));

  requiredSkills.forEach((skill) => {
    const key = localizeSkillKey(skill);
    if (!existing.has(key)) {
      currentSkills.push(skill);
      existing.add(key);
    }
  });

  currentState.skills = currentSkills;
  currentState.metrics.technologies = currentSkills.length;
  return currentState;
}

function sanitizeUnsupportedTechnologies(currentState) {
  const cleanText = (value) =>
    String(value || "")
      .replaceAll(" وLaravel", "")
      .replaceAll(" Laravel", "")
      .replaceAll("Laravel و", "")
      .replaceAll("Laravel", "")
      .replaceAll("لارافيل", "")
      .replaceAll("لارفل", "")
      .replaceAll("PHP /  Concepts", "PHP / MySQL / Backend Concepts")
      .replaceAll("PHP / Concepts", "PHP / MySQL / Backend Concepts")
      .replaceAll("PHP  ومفاهيم", "PHP وMySQL ومفاهيم")
      .replace(/\s{2,}/g, " ")
      .trim();

  const cleanLocalized = (value) => {
    if (value && typeof value === "object") {
      return {
        ...value,
        ar: cleanText(value.ar),
        en: cleanText(value.en),
      };
    }
    return cleanText(value);
  };

  currentState.identity = {
    ...currentState.identity,
    role: cleanLocalized(currentState.identity.role),
    headline: cleanLocalized(currentState.identity.headline),
    bio: cleanLocalized(currentState.identity.bio),
  };
  currentState.skills = (currentState.skills || []).filter((skill) => !localizeSkillKey(skill).includes("laravel"));
  currentState.projects = (currentState.projects || []).map((project) => ({
    ...project,
    category: cleanText(project.category),
    title: cleanLocalized(project.title),
    description: cleanLocalized(project.description),
    speed: cleanLocalized(project.speed),
  }));

  return currentState;
}

function strengthenBackendProfile(currentState) {
  currentState.identity.bio = {
    ar: defaults.identity.bio.ar,
    en: defaults.identity.bio.en,
  };
  currentState.skills = currentState.skills || [];
  [
    { ar: "C# Backend", en: "C# Backend" },
    { ar: "SQL Server", en: "SQL Server" },
  ].forEach((skill) => {
    if (!currentState.skills.some((item) => localizeSkillKey(item) === localizeSkillKey(skill))) {
      currentState.skills.push(skill);
    }
  });
  currentState.metrics.technologies = currentState.skills.length;
  return currentState;
}

function enforceProfessionalIntro(currentState) {
  currentState.identity = {
    ...currentState.identity,
    name: defaults.identity.name,
    role: defaults.identity.role,
    availability: defaults.identity.availability,
    headline: defaults.identity.headline,
    bio: defaults.identity.bio,
    photo: currentState.identity.photo || defaults.identity.photo,
  };
  currentState.metrics = {
    ...currentState.metrics,
    certificates: 11,
  };
  delete currentState.metrics.level;
  return currentState;
}

function localizeSkillKey(skill) {
  if (skill && typeof skill === "object") return (skill.en || skill.ar || "").toLowerCase();
  return String(skill || "").toLowerCase();
}

function localize(value) {
  if (value && typeof value === "object") return value[currentLang] || value.ar || value.en || "";
  return value || "";
}

function translate(key) {
  return i18n[currentLang][key] || i18n.ar[key] || key;
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.title = document.body.classList.contains("admin-page")
    ? currentLang === "ar"
      ? "لوحة تحكم محمد القحوم"
      : "Mohammad Al-Qhoom Dashboard"
    : currentLang === "ar"
      ? "محمد القحوم | مطور برمجيات"
      : "Mohammad Al-Qhoom | Software Developer";
  const langToggle = document.querySelector("#langToggle");
  if (langToggle) {
    langToggle.textContent = currentLang === "ar" ? "EN" : "AR";
    langToggle.setAttribute("aria-label", currentLang === "ar" ? "Switch to English" : "Switch to Arabic");
  }
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = translate(node.dataset.i18n);
  });
  renderIdentity();
  renderMetrics();
  renderLinks();
  renderSkills();
  renderProjects();
  fillForms();
}

function renderIdentity() {
  document.querySelectorAll('[data-field="name"]').forEach((node) => {
    node.textContent = localize(state.identity.name);
  });
  setText("role", localize(state.identity.role));
  setText("availability", localize(state.identity.availability));
  setText("headline", localize(state.identity.headline));
  setText("bio", localize(state.identity.bio));

  const portrait = document.querySelector("#portrait");
  const initials = localize(state.identity.name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

  if (portrait) {
    portrait.classList.toggle("portrait-legacy-crop", state.identity.photo === defaults.identity.photo);
    if (state.identity.photo) {
      portrait.innerHTML = `<img src="${escapeAttr(state.identity.photo)}" alt="${escapeAttr(localize(state.identity.name))}" width="300" height="300" />`;
    } else {
      portrait.innerHTML = `<span>${escapeHtml(initials || "M")}</span>`;
    }
  }

  const brandMark = document.querySelector(".brand-mark");
  if (brandMark) brandMark.textContent = initials[0] || "M";
}

function renderMetrics() {
  Object.entries(state.metrics).forEach(([key, value]) => {
    const node = document.querySelector(`[data-stat="${key}"]`);
    if (node) node.textContent = value;
  });
}

function renderLinks() {
  const emailLink = document.querySelector('[data-field="emailLink"]');
  if (emailLink) {
    emailLink.textContent = state.links.email;
    emailLink.href = `mailto:${state.links.email}`;
  }
  setAnchor("githubLink", state.links.github);
  setAnchor("linkedinLink", state.links.linkedin);
  setAnchor("cvLink", state.links.cv && state.links.cv !== "#" ? state.links.cv : `mailto:${state.links.email}?subject=CV%20request`);
}

function renderSkills() {
  const grid = document.querySelector("#skillsGrid");
  if (!grid) return;
  grid.innerHTML = "";
  const groups = [
    { title: { ar: "التطوير الخلفي وسطح المكتب", en: "Backend & desktop" }, keys: ["C#", "C# Backend", "PHP", "Java", "C++", "REST Concepts", "PDO", "mPDF", "PDF Reports"] },
    { title: { ar: "تطبيقات الويب والهواتف", en: "Web & mobile" }, keys: ["Flutter", "Dart", "GetX", "HTML", "CSS", "JavaScript", "Firebase", "Controllers / Models"] },
    { title: { ar: "البيانات وأنظمة الأعمال", en: "Data & business systems" }, keys: ["SQL Server", "MySQL", "SQLite", "Database Design", "Data Modeling", "ERP Systems", "Inventory Systems", "POS Workflows", "RBAC Permissions", "Business Automation", "Offline First", "Sync Queue"] },
    { title: { ar: "هندسة البرمجيات", en: "Software engineering" }, keys: ["Software Engineering", "System Design", "OOP", "Clean Architecture", "Repository Pattern", "Clean Code Basics", "Structured Programming", "Advanced Problem Solving", "Divide & Conquer", "System-Level Thinking", "GitHub", "Agile", "Scrum", "Design Thinking", "Fast Learning"] },
  ];
  const remaining = new Map(state.skills.map((skill) => [localizeSkillKey(skill), skill]));
  function addGroup(title, skills) {
    if (!skills.length) return;
    const group = document.createElement("section");
    group.className = "skill-group";
    const heading = document.createElement("h3");
    heading.textContent = localize(title);
    const chips = document.createElement("div");
    chips.className = "skill-items";
    for (const skill of skills) {
      const chip = document.createElement("span");
      chip.className = "skill-chip";
      chip.textContent = localize(skill);
      chips.appendChild(chip);
    }
    group.appendChild(heading);
    group.appendChild(chips);
    grid.appendChild(group);
  }
  groups.forEach(({ title, keys }) => {
    const skills = keys.flatMap((key) => {
      const normalized = key.toLowerCase();
      if (!remaining.has(normalized)) return [];
      const skill = remaining.get(normalized);
      remaining.delete(normalized);
      return [skill];
    });
    addGroup(title, skills);
  });
  addGroup({ ar: "مهارات إضافية", en: "Additional skills" }, [...remaining.values()]);
}

function renderProjects() {
  const grid = document.querySelector("#projectGrid");
  if (!grid) return;
  grid.innerHTML = "";

  state.projects.forEach((project, index) => {
    const article = document.createElement("article");
    article.className = `project-card visible${project.featured ? " featured-project" : ""}${project.visualType === "logo" ? " logo-project" : ""}${!project.image ? " code-project" : ""}`;
    if (project.id) article.id = `project-${project.id}`;
    const number = String(index + 1).padStart(2, "0");
    const title = escapeHtml(localize(project.title));
    const imageLabel = project.visualType === "logo" ? translate("project.logo") : translate("project.screenshot");
    const sourceLink = project.github && project.github !== "#";
    article.innerHTML = `
      <div class="project-visual${project.image ? " has-image" : ""}">
        ${project.image ? `<div class="visual-chrome"><span></span><span></span><span></span><small>${escapeHtml(imageLabel)}</small></div><img class="project-image" src="${escapeAttr(project.image)}" alt="${escapeAttr(localize(project.title))}" loading="lazy" />` : `<span class="project-index" aria-hidden="true">${number}</span><strong>${title}</strong><small>${escapeHtml(translate(sourceLink ? "project.source" : "project.noPublicCode"))}</small>`}
      </div>
      <div class="project-body">
        <span class="project-category">${escapeHtml(project.category)}</span>
        <h3>${title}</h3>
        <p>${escapeHtml(localize(project.description))}</p>
        <span class="impact">${escapeHtml(localize(project.speed) || (currentLang === "ar" ? "عمل موثق" : "Documented work"))}</span>
        <div class="project-links">
          ${sourceLink ? `<a href="${escapeAttr(project.github)}" target="_blank" rel="noreferrer">${translate("project.code")} ↗</a>` : ""}
          ${project.demo && project.demo !== "#" ? `<a href="${escapeAttr(project.demo)}" target="_blank" rel="noreferrer">${translate("project.demo")} ↗</a>` : ""}
          ${project.docs && project.docs !== "#" ? `<a href="${escapeAttr(project.docs)}" target="_blank" rel="noreferrer">${translate("project.docs")} ↗</a>` : ""}
          ${!sourceLink && (!project.docs || project.docs === "#") && (!project.demo || project.demo === "#") ? `<small class="project-evidence-note">${translate("project.noPublicCode")}</small>` : ""}
        </div>
        ${renderProjectGallery(project)}
      </div>
    `;
    grid.appendChild(article);
  });
}

function renderProjectGallery(project) {
  if (!Array.isArray(project.gallery) || project.gallery.length === 0) return "";
  return `
    <details class="gallery-details">
      <summary>${translate("project.screenshots")} (${project.gallery.length})</summary>
      <div class="project-gallery">
        ${project.gallery
          .map((image, index) => `<a href="${escapeAttr(image)}" target="_blank" rel="noreferrer"><img src="${escapeAttr(image)}" alt="${escapeAttr(localize(project.title))} — ${index + 1}" loading="lazy" /></a>`)
          .join("")}
      </div>
    </details>
  `;
}

function fillForms() {
  const identityForm = document.querySelector("#identityPanel");
  if (!identityForm) return;
  identityForm.elements.nameAr.value = state.identity.name.ar;
  identityForm.elements.nameEn.value = state.identity.name.en;
  identityForm.elements.roleAr.value = state.identity.role.ar;
  identityForm.elements.roleEn.value = state.identity.role.en;
  identityForm.elements.availabilityAr.value = state.identity.availability.ar;
  identityForm.elements.availabilityEn.value = state.identity.availability.en;
  identityForm.elements.headlineAr.value = state.identity.headline.ar;
  identityForm.elements.headlineEn.value = state.identity.headline.en;
  identityForm.elements.bioAr.value = state.identity.bio.ar;
  identityForm.elements.bioEn.value = state.identity.bio.en;

  const metricsForm = document.querySelector("#metricsPanel");
  Object.entries(state.metrics).forEach(([key, value]) => {
    metricsForm.elements[key].value = value;
  });

  const linksForm = document.querySelector("#linksPanel");
  Object.entries(state.links).forEach(([key, value]) => {
    linksForm.elements[key].value = value;
  });
}

function bindDashboard() {
  if (!document.querySelector("#identityPanel")) return;
  document.querySelectorAll(".tab").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((tab) => tab.classList.remove("active"));
      document.querySelectorAll(".dashboard-panel").forEach((panel) => panel.classList.remove("active"));
      button.classList.add("active");
      document.querySelector(`[data-panel="${button.dataset.tab}"]`).classList.add("active");
    });
  });

  document.querySelector("#identityPanel").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const photoFile = form.elements.photo.files[0];
    const photo = photoFile ? await fileToDataUrl(photoFile) : state.identity.photo;
    state.identity = {
      name: {
        ar: form.elements.nameAr.value.trim() || defaults.identity.name.ar,
        en: form.elements.nameEn.value.trim() || defaults.identity.name.en,
      },
      role: {
        ar: form.elements.roleAr.value.trim() || defaults.identity.role.ar,
        en: form.elements.roleEn.value.trim() || defaults.identity.role.en,
      },
      availability: {
        ar: form.elements.availabilityAr.value.trim() || defaults.identity.availability.ar,
        en: form.elements.availabilityEn.value.trim() || defaults.identity.availability.en,
      },
      headline: {
        ar: form.elements.headlineAr.value.trim() || defaults.identity.headline.ar,
        en: form.elements.headlineEn.value.trim() || defaults.identity.headline.en,
      },
      bio: {
        ar: form.elements.bioAr.value.trim() || defaults.identity.bio.ar,
        en: form.elements.bioEn.value.trim() || defaults.identity.bio.en,
      },
      photo,
    };
    saveState();
    applyLanguage();
    pulseButton(form.querySelector("button"));
  });

  document.querySelector("#metricsPanel").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    state.metrics = {
      projects: Number(form.elements.projects.value) || 0,
      technologies: Number(form.elements.technologies.value) || 0,
      certificates: Number(form.elements.certificates.value) || 0,
    };
    saveState();
    renderMetrics();
    pulseButton(form.querySelector("button"));
  });

  document.querySelector("#projectPanel").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const palette = [
      ["#3ad6b0", "#ff755f"],
      ["#8f7cff", "#e0b95b"],
      ["#ff755f", "#3ad6b0"],
      ["#e0b95b", "#8f7cff"],
    ];
    state.projects.unshift({
      title: {
        ar: form.elements.titleAr.value.trim() || "مشروع جديد",
        en: form.elements.titleEn.value.trim() || "New Project",
      },
      category: form.elements.category.value.trim() || "Software Project",
      speed: {
        ar: form.elements.speedAr.value.trim() || "جاهز للعرض",
        en: form.elements.speedEn.value.trim() || "Ready to review",
      },
      github: form.elements.github.value.trim() || "#",
      demo: form.elements.demo.value.trim() || "#",
      description: {
        ar: form.elements.descriptionAr.value.trim() || "وصف مختصر للمشروع، التقنيات المستخدمة، والقيمة التي يقدمها.",
        en: form.elements.descriptionEn.value.trim() || "A short description of the project, technologies used, and the value it provides.",
      },
      colors: palette[state.projects.length % palette.length],
    });
    state.metrics.projects = state.projects.length;
    saveState();
    applyLanguage();
    form.reset();
    pulseButton(form.querySelector("button"));
  });

  document.querySelector("#linksPanel").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    state.links = {
      email: form.elements.email.value.trim() || defaults.links.email,
      github: form.elements.github.value.trim() || "#",
      linkedin: form.elements.linkedin.value.trim() || "#",
      cv: form.elements.cv.value.trim() || "#",
    };
    saveState();
    renderLinks();
    pulseButton(form.querySelector("button"));
  });
}

function bindDrawer() {
  if (!document.body.classList.contains("admin-page")) return;
  const adminLock = document.querySelector("#adminLock");
  const adminWorkspace = document.querySelector("#adminWorkspace");
  const authForm = document.querySelector("#authForm");
  const authError = document.querySelector("#authError");

  const openWorkspace = () => {
    adminLock.hidden = true;
    adminWorkspace.hidden = false;
    fillForms();
  };
  const lockWorkspace = () => {
    sessionStorage.removeItem(adminSessionKey);
    adminWorkspace.hidden = true;
    adminLock.hidden = false;
    authError.textContent = "";
    authForm.reset();
  };

  if (sessionStorage.getItem(adminSessionKey) === "true") openWorkspace();
  document.querySelector("#logoutAdmin").addEventListener("click", () => {
    lockWorkspace();
  });
  authForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const passwordHash = await hashPassword(authForm.elements.password.value);
    if (passwordHash === adminPasswordHash) {
      sessionStorage.setItem(adminSessionKey, "true");
      openWorkspace();
      return;
    }
    authError.textContent = translate("auth.error");
    authForm.elements.password.select();
  });
}

function bindLanguage() {
  const langToggle = document.querySelector("#langToggle");
  if (!langToggle) return;
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "ar" ? "en" : "ar";
    localStorage.setItem(languageKey, currentLang);
    applyLanguage();
  });
}

function bindTheme() {
  const savedTheme = localStorage.getItem("portfolio-theme");
  document.documentElement.classList.toggle("light", savedTheme !== "dark");
  const themeToggle = document.querySelector("#themeToggle");
  if (!themeToggle) return;
  const updateThemeLabel = () => {
    const isDark = !document.documentElement.classList.contains("light");
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  };
  updateThemeLabel();
  themeToggle.addEventListener("click", () => {
    document.documentElement.classList.toggle("light");
    updateThemeLabel();
    localStorage.setItem("portfolio-theme", document.documentElement.classList.contains("light") ? "light" : "dark");
  });
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.14 },
  );
  document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
}

function setupCanvas() {
  const canvas = document.querySelector("#heroCanvas");
  const context = canvas.getContext("2d");
  const points = Array.from({ length: 62 }, (_, index) => ({
    x: Math.random(),
    y: Math.random(),
    speed: 0.0014 + (index % 5) * 0.00022,
    radius: 1.4 + (index % 3) * 0.55,
  }));

  function resize() {
    canvas.width = window.innerWidth * window.devicePixelRatio;
    canvas.height = window.innerHeight * window.devicePixelRatio;
    context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  }

  function draw(time) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    context.clearRect(0, 0, width, height);
    points.forEach((point, index) => {
      const drift = Math.sin(time * point.speed + index) * 28;
      const x = point.x * width + drift + (mouse.x - width / 2) * 0.012;
      const y = point.y * height + Math.cos(time * point.speed + index) * 24 + (mouse.y - height / 2) * 0.012;
      context.beginPath();
      context.arc(x, y, point.radius, 0, Math.PI * 2);
      context.fillStyle = index % 3 === 0 ? "#3ad6b0" : index % 3 === 1 ? "#ff755f" : "#e0b95b";
      context.globalAlpha = 0.75;
      context.fill();
      for (let next = index + 1; next < points.length; next += 1) {
        const other = points[next];
        const ox = other.x * width + Math.sin(time * other.speed + next) * 28;
        const oy = other.y * height + Math.cos(time * other.speed + next) * 24;
        const distance = Math.hypot(x - ox, y - oy);
        if (distance < 145) {
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(ox, oy);
          context.strokeStyle = "#f5f2eb";
          context.globalAlpha = (145 - distance) / 760;
          context.lineWidth = 1;
          context.stroke();
        }
      }
    });
    context.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  resize();
  requestAnimationFrame(draw);
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (event) => {
    mouse = { x: event.clientX, y: event.clientY };
  });
}

function setText(field, value) {
  const node = document.querySelector(`[data-field="${field}"]`);
  if (node) node.textContent = value;
}

function setAnchor(field, value) {
  document.querySelectorAll(`[data-field="${field}"]`).forEach((node) => {
    node.href = value || "#";
    node.classList.toggle("disabled-link", !value || value === "#");
  });
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function hashPassword(value) {
  if (!window.crypto?.subtle) return "";
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function escapeHtml(value) {
  const span = document.createElement("span");
  span.textContent = value;
  return span.innerHTML;
}

function escapeAttr(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function pulseButton(button) {
  const original = button.textContent;
  button.textContent = translate("saved");
  button.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.04)" },
      { transform: "scale(1)" },
    ],
    { duration: 320, easing: "ease-out" },
  );
  window.setTimeout(() => {
    button.textContent = original;
  }, 950);
}

const yearNode = document.querySelector("#year");
if (yearNode) yearNode.textContent = new Date().getFullYear();
bindDashboard();
bindDrawer();
bindLanguage();
bindTheme();
setupReveal();
applyLanguage();
