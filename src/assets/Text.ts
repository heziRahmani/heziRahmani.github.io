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
  "בניית ארכיטקטורת Frontend מתקדמת";
export const homePageIntroductionHeb7: string =
  "בניית ממשקי משתמש מורכבים ב-React";
export const homePageIntroductionHeb8: string =
  "תוך שימוש ב-Context, Hooks ו-Custom Hooks";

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

  whatsappMessage:
    "היי חזי, הגעתי דרך האתר שלך ואשמח לדבר איתך לגבי הזדמנות מקצועית.",

  emailSubject: "יצירת קשר דרך אתר הפורטפוליו",

  emailBody: "היי חזי,\nהגעתי דרך האתר שלך ואשמח ליצור איתך קשר.",
} as const;
