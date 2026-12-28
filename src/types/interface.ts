//מידע כללי על הפרוייקט
export interface ProjectFeature {
  title: string;
  description: string;
}
//דברים הקשורים לפרוייקט
export interface ProjectLinks {
  demoVideo?: string;
  download?: string;
  documentation?: string;
  github?: string;
  liveWebsite?: string;
}
//כול המידע של פרוייקט
export interface Project {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  category: "personal" | "professional";
  projectType: string;
  year: number;
  shortDescription: string;
  description: string;
  challenge: string;
  solution: string;
  features: ProjectFeature[];
  developmentProcess: string;
  personalContribution: string;
  professionalValue: string;
  technologies: string[];
  skills: string[];
  logo?: string;
  coverImage?: string;
  gallery?: string[];
  links: ProjectLinks;
  // תיקון: הוסר Download: "./files/PhotoSorter.lnk".
  // בתוך interface כותבים רק טיפוסים, לא ערכים. מה שהיה כאן אומר "השדה חובה, והערך שלו חייב להיות בדיוק המחרוזת הזאת",
  // ולכן projects.ts נכשל (TS2741: Property 'Download' is missing), וגם ה-build נכשל.
  // לקישור ההורדה כבר יש מקום: links.download (ב-ProjectLinks למעלה), וממלאים אותו ב-projects.ts.
}
