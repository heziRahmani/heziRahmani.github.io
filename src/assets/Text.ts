import csharpIcon from "./icons/csharp.svg";
import dotnetIcon from "./icons/dotnet.svg";
import mysqlIcon from "./icons/mysql.svg";
import reactIcon from "./react.svg";

export const homePageIntroductionHeb1: string = "שמי חזי רחמני.";
export const homePageIntroductionHeb2: string =
  "אני מפתח פולסטאק עם 5.5 שנות ניסיון מעשי.";
export const homePageIntroductionHeb3: string =
  "עם התמחות מובהקת ביישומי B2B ופיתוח מערכות מורכבות";
export const homePageIntroductionHeb4: string = "ארגז הכלים המרכזי שלי כולל";
export const homePageIntroductionHeb5: string =
  "לאורך שנותיי כמפתח, הובלתי פיתוח פיצ'רים מקצה לקצה והתמחיתי בנושאים הבאים:";
export const homePageIntroductionHeb6: string =
  "בניית ארכיטקטורת " + "Frontend" + " מתקדמת";
export const homePageIntroductionHeb7: string =
  "בניית ממשקי משתמש מורכבים ב-" + "React";
export const homePageIntroductionHeb8: string =
  "תוך שימוש ב-" + "Context, Hooks" + " ו-" + "Custom Hooks";
export const homePageIntroductionHeb9: string =
  "במסגרת עבודתי פיתחתי מערכות ופיצ'רים מקצה לקצה עבור מערכת " +
  "CRM" +
  " בתחום הביטוח, המשרתת כ־15,000 משתמשים. בין היתר, הייתי אחראי על פיתוח מערכות חתימה דיגיטלית, ניהול מסמכים, התאמת נתונים ומילוי טפסים אוטומטי.";

export const homePageTools = [
  { name: "C#", icon: csharpIcon },
  { name: "ASP.NET", icon: dotnetIcon },
  { name: "React", icon: reactIcon },
  { name: "MySQL", icon: mysqlIcon },
];

export const homePageStats = [
  { value: "5.5", label: "שנות ניסיון מעשי" },
  { value: "B2B", label: "התמחות ביישומים עסקיים" },
  { value: "Full Stack", label: "פיתוח פיצ'רים מקצה לקצה" },
];

export const homePageChips = [
  "Full stack",
  "React",
  "C# & ASP.NET",
  "MySQL",
  "B2B systems",
];

// ציר הזמן של מקומות העבודה, בדף יצירת הקשר.
// כדי להוסיף מקום עבודה, מוסיפים אובייקט למערך. הראשון במערך מוצג ראשון, ולכן החדש ביותר נכתב למעלה.
// url ריק ("") אומר שאין לחברה אתר, ואז השם מוצג בלי קישור.
export const workExperienceTitle: string = "איפה עבדתי";
export const workExperience = [
  {
    years: "09/2022 – היום",
    company: "SMS",
    url: "https://www.smscrm.co.il/",
    role: "Full-Stack Developer",
    description:
      "פיתוח מערכת ה-" +
      "CRM" +
      " שמקשרת בין סוכני ביטוח לחברות הביטוח, ומשמשת כ-15,000 משתמשים. הובלתי פיצ'רים מקצה לקצה, כולל מערכת לניהול קבצים ומערכת טפסים דינמית עם חתימה דיגיטלית.",
  },
  {
    years: "02/2021 – 09/2022",
    company: "Poultrix",
    url: "https://poultrix.com/",
    role: "Full-Stack Web Developer",
    description:
      "פיתוח מערכת " +
      "Enterprise" +
      " גלובלית לניהול חוות ולחקלאות חכמה, והשתתפות במעבר לגרסה חדשה של הממשק, שמותאמת גם למובייל.",
  },
  {
    years: "09/2021 – 12/2021",
    company: "פאפא-דיגיטל",
    url: "",
    role: "Front-End Developer",
    description:
      "הקמת אתרי אינטרנט ודפי נחיתה לפי עיצובים מקצועיים, ופיתוח מותאם ב-" +
      "JavaScript" +
      " וב-" +
      "CSS3" +
      " על " +
      "WordPress" +
      ".",
  },
  {
    years: "01/2010 – 01/2021",
    company: "בזק",
    url: "https://www.bezeq.co.il/",
    role: "ניהול מערכות פנימיות ותמיכה טכנית",
    description:
      "ניהול, הגדרה ותמיכה טכנית מתקדמת במערכות תקשורת ללקוחות עסקיים, כולל ניהול " +
      "Check Point" +
      ", הגדרות " +
      "VPN" +
      " ופתרון תקלות רשת מורכבות.",
  },
];
// הטקסט שקוראי מסך מקריאים ליד שם החברה, כי הקישור נפתח בלשונית חדשה
export const workExperienceLinkHint: string =
  "האתר של החברה, נפתח בלשונית חדשה";

// הכישורים הטכנולוגיים, מתחת לציר הזמן בדף יצירת הקשר.
// כל שורה היא קטגוריה ורשימת הכלים שלה. כדי להוסיף כלי, מוסיפים אותו ל-items של הקטגוריה.
export const technicalSkillsTitle: string = "כישורים טכנולוגיים";
export const technicalSkills = [
  {
    category: "שפות פיתוח",
    items: ["C#", "JavaScript (ES6+)", "SQL", "HTML5", "CSS3"],
  },
  {
    category: "ספריות וסביבות עבודה",
    items: [
      "React",
      "ASP.NET",
      "Material-UI (MUI)",
      "Web API",
      "REST APIs",
      "WordPress",
    ],
  },
  {
    category: "בסיסי נתונים",
    items: ["MySQL", "SQL Server", "T-SQL", "MongoDB"],
  },
  {
    category: "כלים",
    items: ["Postman", "ABCpdf", "Chilkat"],
  },
  {
    category: "כלי " + "AI",
    items: ["Claude Code", "ChatGPT", "Gemini"],
  },
  {
    category: "רשתות ואבטחת מידע",
    items: [
      "Check Point Firewalls",
      "VPN Configuration",
      "Port Forwarding",
      "Cloud Backup Systems",
    ],
  },
];

// השם שמופיע בלשונית של הדפדפן בכל עמוד. כך אפשר להבחין בין לשוניות ובהיסטוריה
export const pageTitles = {
  home: "Hezi Rahmani | Full Stack Developer",
  portfolio: "תיק עבודות | " + "Hezi Rahmani",
  connect: "יצירת קשר | " + "Hezi Rahmani",
  notFound: "הדף לא נמצא | " + "Hezi Rahmani",
  projectNotFound: "הפרויקט לא נמצא | " + "Hezi Rahmani",
  // בעמוד של פרויקט: שם הפרויקט, ואחריו הטקסט הזה
  projectSuffix: " | Hezi Rahmani",
};

// ההסבר שמופיע מתחת לכפתור "הורדת התוכנה" בעמוד של פרויקט.
// \u00A0 הוא רווח שלא נשבר, כדי שהשם של האזהרה לא יתפצל בין שתי שורות.
// קובצי ההתקנה שלי לא חתומים דיגיטלית, ולכן Windows מציג אזהרה לפני ההתקנה. ההסבר מראה למבקר איך להמשיך, ולמה האזהרה מופיעה
export const downloadNotice = {
  warning:
    "ייתכן שתופיע אזהרה כחולה של " + "Windows" + " שכתוב בה " + "Windows\u00A0protected\u00A0your\u00A0PC" + ". כדי להמשיך, לוחצים על " + "More info" + " ואז על " + "Run anyway" + ".",
  whyTitle: "למה זה קורה?",
  why:
    "המסנן " + "SmartScreen" + " של " + "Windows" + " מציג את האזהרה הזאת לכל תוכנה שאין לה חתימה דיגיטלית, ושעוד לא הורידו אותה הרבה אנשים. חתימה דיגיטלית היא אישור בתשלום שנותנת חברה חיצונית, והוא מאמת מי פרסם את התוכנה. בדרך כלל רק חברות קונות אותו, ולכן תוכנות של מפתחים עצמאיים מקבלות את האזהרה הזאת. האזהרה לא אומרת שנמצאה בעיה בקובץ, אלא רק ש-" + "Windows" + " עוד לא מכיר אותו.",
};

export const profilePhoto: string = "/logo-light.png";

export const siteCodeUrl: string =
  "https://github.com/heziRahmani/heziRahmani.github.io";

export const contactPageText = {
  availability: "Available for work",

  title: "חיפשתם מפתח. אני פיתחתי אתר.",

  subtitle: "נראה ששנינו משקיעים בחיפוש הזה.",

  introduction:
    "יכולתי להסתפק בשליחת קורות חיים, אבל בתור מפתח החלטתי שאם כבר מחפשים עבודה, למה לא לבנות בשביל זה אתר שלם, להגדיר תהליך CI/CD ולמצוא עוד כמה באגים בדרך?",

  experience:
    "אחרי 5.5 שנות ניסיון בפיתוח Full Stack, בניית מערכות מורכבות והפיכת רעיונות לפתרונות שעובדים, אני מחפש את האתגר המקצועי הבא שלי.",

  motivation:
    "אני מחפש צוות שאוכל לתרום לו, מוצר שאוכל להיות גאה בו ואתגרים שיאפשרו לי להמשיך ללמוד, ליצור ולהתפתח.",

  invitation: "אם אהבתם את מה שראיתם, אשמח להכיר אתכם ולשמוע מה אתם בונים.",

  closing: "ואם מצאתם באג באתר, זו גם סיבה מצוינת ליצור קשר.",

  buttons: {
    email: "שליחת מייל",
    phone: "חיוג ישיר",
    whatsapp: "שליחת הודעה ב-WhatsApp",
    resume: "הורדת קורות חיים",
    HebrewResume: "הורדת קורות חיים בעברית",
    github: "פרופיל GitHub",
    copyEmail: "העתקת כתובת המייל",
  },

  notifications: {
    emailCopied: "כתובת המייל הועתקה בהצלחה!",
    copyError: "העתקת כתובת המייל נכשלה.",
    // ההודעות שמופיעות אחרי לחיצה על "שליחת מייל" ועל "חיוג ישיר" במחשב, עם כפתור העתקה
    emailHint: "לא נפתחה תוכנת מייל? זו הכתובת:",
    phoneHint: "אפשר להתקשר למספר:",
    copy: "העתקה",
    copied: "הועתק!",
    copyFailed: "ההעתקה נכשלה. אפשר לסמן את הטקסט ולהעתיק אותו ידנית.",
  },
} as const;

export const contactDetails = {
  email: "hezirahmani@gmail.com",
  phone: "0542126125",
  internationalPhone: "972542126125",
  github: "https://github.com/heziRahmani",
  resume: "/files/HeziRahmaniCV.pdf",
  HebrewResume: "/files/Hebrew_FullStack_Developer_CV.pdf",

  whatsappMessage:
    "היי חזי, הגעתי דרך האתר שלך ואשמח לדבר איתך לגבי הזדמנות מקצועית.",

  emailSubject: "יצירת קשר דרך אתר הפורטפוליו",

  emailBody: "היי חזי,\nהגעתי דרך האתר שלך ואשמח ליצור איתך קשר.",
} as const;
