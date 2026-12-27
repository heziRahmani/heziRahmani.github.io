import { useState, type ReactNode } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Typography from "@mui/material/Typography";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import DescriptionIcon from "@mui/icons-material/Description";
import GitHubIcon from "@mui/icons-material/GitHub";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { contactDetails, contactPageText } from "../assets/Text";
import { contactLinks } from "../assets/contactLinks";
import "../css/contactMe.css";

// כפתור יצירת קשר אחד: מה כתוב עליו, איזה אייקון יש לו ולאן הוא מוביל
type ContactAction = {
  key: string;
  label: string;
  icon: ReactNode;
  href: string; // ריק כשהפרט עוד לא מולא ב-Text.ts
  external?: boolean; // אתר חיצוני: נפתח בלשונית חדשה
  download?: boolean; // קובץ: הדפדפן מוריד אותו במקום לפתוח
};

// ההודעה שמופיעה בתחתית המסך.
// נוסף: copyValue. כשהוא קיים, מופיע בהודעה כפתור "העתקה" שמעתיק אותו (למשל כתובת המייל או מספר הטלפון).
type Notification = {
  message: ReactNode;
  copyValue?: string;
};

// הטקסטים של ההודעות נמצאים ב-Text.ts, כמו כל שאר הטקסטים באתר.
// שונה: קודם הם היו כאן (fallbackText), כי Text.ts היה פתוח בעורך עם שינויים שלא נשמרו.
const { notifications } = contactPageText;

// מציגה מספר ישראלי בצורה קריאה: 0542126125 הופך ל-054-212-6125.
// מספר שאינו באורך 10 ספרות מוצג כמו שהוא
function formatPhone(phone: string): string {
  return /^\d{10}$/.test(phone)
    ? `${phone.slice(0, 3)}-${phone.slice(3, 6)}-${phone.slice(6)}`
    : phone;
}

// מעתיקה טקסט ללוח, ומחזירה true אם זה הצליח.
// למה פונקציה נפרדת: קודם הקוד קרא ישר ל-navigator.clipboard.writeText. באתר שאינו מאובטח
// (למשל כשפותחים את שרת הפיתוח בטלפון דרך http://192.168...) navigator.clipboard הוא undefined,
// והקריאה זרקה שגיאה לפני שה-catch הספיק לתפוס אותה: הכפתור לא הגיב ולא הופיעה שום הודעה.
// עכשיו בודקים קודם אם clipboard קיים, ואם לא, משתמשים בדרך הישנה (execCommand), שעובדת גם ב-http.
async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // הדפדפן חסם את הגישה ללוח. ממשיכים לנסות בדרך הישנה
    }
  }
  // הדרך הישנה: שדה טקסט זמני ומוסתר, מסמנים בו את הטקסט ומעתיקים אותו
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  return copied;
}

const { buttons } = contactPageText;

// הרשימה לוקחת את הקישור של כל כפתור מ-contactLinks.ts.
// שונה: קודם הקישורים נבנו כאן, ועכשיו הם נבנים רק ב-contactLinks.ts, כדי שתהיה להם כתובת אחת.
// כשפרט ריק, גם ה-href ריק, וכך הקומפוננטה יודעת שהכפתור עוד לא מוכן.
const contactActions: ContactAction[] = [
  {
    key: "email",
    label: buttons.email,
    icon: <EmailIcon />,
    href: contactLinks.email,
  },
  {
    key: "phone",
    label: buttons.phone,
    icon: <PhoneIcon />,
    href: contactLinks.phone,
  },
  {
    key: "whatsapp",
    label: buttons.whatsapp,
    icon: <WhatsAppIcon />,
    // wa.me פותח שיחה ב-WhatsApp עם המספר, גם בטלפון וגם במחשב
    href: contactLinks.whatsapp,
    external: true,
  },
  {
    key: "resume",
    label: buttons.resume,
    icon: <DescriptionIcon />,
    href: contactLinks.resume,
    download: true,
  },
  {
    key: "github",
    label: buttons.github,
    icon: <GitHubIcon />,
    href: contactLinks.github,
    external: true,
  },
];

// import.meta.env.DEV הוא true רק בשרת הפיתוח (npm run dev), ו-false באתר שעולה לאוויר
const isDev = import.meta.env.DEV;

// באתר האמיתי מציגים רק כפתורים שיש להם פרט. בשרת הפיתוח מציגים את כולם, והחסרים אפורים
const visibleActions = contactActions.filter((action) => action.href || isDev);

// נוסף: האם המכשיר יכול לחייג. pointer: coarse אומר שהמסך נשלט באצבע, כלומר טלפון או טאבלט.
// במחשב tel: פותח בדרך כלל תוכנה לא מתאימה או לא עושה כלום, ולכן שם כפתור החיוג מציג את המספר במקום לחייג
const canCall = window.matchMedia("(pointer: coarse)").matches;

// עמוד יצירת הקשר.
// המטרה: להסביר בקצרה למה כדאי לדבר איתי, ולתת דרך מהירה ליצור קשר בכל ערוץ: מייל, טלפון, WhatsApp, קורות חיים ו-GitHub.
// כל הטקסטים נמצאים ב-Text.ts (contactPageText), וכל הפרטים ב-contactDetails.
export default function ContactMe() {
  // ההודעה שמוצגת בתחתית המסך. null אומר שאין הודעה.
  // שונה: קודם זו הייתה מחרוזת בלבד. עכשיו זה אובייקט, כדי שההודעה תוכל לכלול גם כפתור העתקה
  const [notification, setNotification] = useState<Notification | null>(null);

  // מעתיקה את כתובת המייל ללוח, למי שמעדיף להדביק אותה בתוכנת המייל שלו.
  // שונה: משתמשת ב-copyText, ולכן תמיד מופיעה הודעה, גם כשאין גישה ללוח
  const handleCopyEmail = async () => {
    const copied = await copyText(contactDetails.email);
    setNotification({
      message: copied ? notifications.emailCopied : notifications.copyError,
    });
  };

  // נוסף: נקראת בלחיצה על "שליחת מייל". הקישור mailto ממשיך לפעול כרגיל,
  // אבל אם אין במחשב תוכנת מייל, הדפדפן לא עושה כלום ולאתר אין דרך לדעת את זה.
  // לכן מציגים תמיד את הכתובת עם כפתור העתקה, כדי שלמבקר תהיה דרך להמשיך
  const handleEmailClick = () => {
    setNotification({
      message: (
        <>
          {notifications.emailHint}{" "}
          <Box component='bdi' className='contactSnackbarValue'>
            {contactDetails.email}
          </Box>
        </>
      ),
      copyValue: contactDetails.email,
    });
  };

  // נוסף: במחשב, כפתור החיוג מציג את המספר עם כפתור העתקה במקום לנסות לחייג
  const handlePhoneClick = () => {
    setNotification({
      message: (
        <>
          {notifications.phoneHint}{" "}
          {/* bdi: המספר נשאר בכיוון שלו, ולא מתהפך בתוך המשפט העברי */}
          <Box component='bdi' className='contactSnackbarValue'>
            {formatPhone(contactDetails.phone)}
          </Box>
        </>
      ),
      copyValue: contactDetails.phone,
    });
  };

  // נוסף: הכפתור "העתקה" שבתוך ההודעה. אחרי ההעתקה ההודעה מתחלפת ב"הועתק!" או בהודעת כישלון
  const handleCopyFromNotification = async (value: string) => {
    const copied = await copyText(value);
    setNotification({
      message: copied ? notifications.copied : notifications.copyFailed,
    });
  };

  // סוגרת את ההודעה. נקראת אוטומטית אחרי כמה שניות, או כשלוחצים מחוץ לה
  const handleCloseNotification = () => {
    setNotification(null);
  };

  // נוסף: מה קורה בלחיצה על כל כפתור, מעבר לקישור עצמו
  const clickHandlers: Record<string, (() => void) | undefined> = {
    email: handleEmailClick,
    phone: canCall ? undefined : handlePhoneClick,
  };

  return (
    <Box component='main' id='contactPage' dir='rtl' lang='he'>
      {/* צד ימין: הטקסט */}
      <Box component='section' id='contactText'>
        {/* dir='ltr' כי הטקסט באנגלית */}
        <Box component='span' id='contactAvailability' dir='ltr'>
          <Box
            component='span'
            id='contactAvailabilityDot'
            aria-hidden='true'
          />
          {contactPageText.availability}
        </Box>
        <Typography variant='h1' id='contactTitle'>
          {contactPageText.title}
        </Typography>
        <Typography variant='inherit' id='contactSubTitle'>
          {contactPageText.subtitle}
        </Typography>
        <Box id='contactBody'>
          <Typography variant='inherit'>
            {contactPageText.introduction}
          </Typography>
          <Typography variant='inherit'>
            {contactPageText.experience}
          </Typography>
          <Typography variant='inherit'>
            {contactPageText.motivation}
          </Typography>
        </Box>
      </Box>

      {/* צד שמאל: כרטיס עם הלוגו והכפתורים */}
      <Box
        component='section'
        id='contactCard'
        aria-labelledby='contactCardName'>
        <Box id='ContactMeNameAndLogo'>
          <Box id='ContactMeLogo'>
            <Box component='img' src='/logo-light.png' alt='' />
          </Box>
          <Box>
            <Typography variant='inherit' id='contactCardName' dir='ltr'>
              Hezi Rahmani
            </Typography>
            <Typography variant='inherit' id='contactCardRole' dir='ltr'>
              Full Stack Developer
            </Typography>
          </Box>
        </Box>

        <Typography variant='inherit' id='contactInvitation'>
          {contactPageText.invitation}
        </Typography>

        <Box id='contactButtons'>
          {visibleActions.map((action, index) => {
            // נוסף: במחשב כפתור החיוג הוא כפתור רגיל בלי קישור, שמציג את המספר בלחיצה
            const showsNumberInstead = action.key === "phone" && !canCall;
            const href = showsNumberInstead
              ? undefined
              : action.href || undefined;
            return (
              <Button
                key={action.key}
                // הכפתור הראשון (מייל) הוא הראשי, ולכן הוא לבן וברוחב מלא
                variant={index === 0 ? "contained" : "outlined"}
                disableElevation
                className={
                  index === 0
                    ? "contactButton contactButtonPrimary"
                    : "contactButton"
                }
                startIcon={action.icon}
                // component='a': כל כפתור הוא קישור. כשהפרט חסר, disabled הופך אותו לאפור ולא לחיץ
                component='a'
                href={href}
                onClick={action.href ? clickHandlers[action.key] : undefined}
                disabled={!action.href}
                target={action.external ? "_blank" : undefined}
                // noopener noreferrer: האתר שנפתח לא יכול לשלוט בלשונית של האתר שלנו
                rel={action.external ? "noopener noreferrer" : undefined}
                download={action.download || undefined}
                title={
                  action.href
                    ? undefined
                    : "חסר פרט ב-" +
                      "contactDetails." +
                      action.key +
                      " (Text.ts)"
                }>
                {action.label}
              </Button>
            );
          })}
        </Box>

        {(contactDetails.email || isDev) && (
          <Button
            variant='text'
            id='contactCopyEmail'
            startIcon={<ContentCopyIcon />}
            onClick={handleCopyEmail}
            disabled={!contactDetails.email}>
            {contactPageText.buttons.copyEmail}
          </Button>
        )}

        {/* ה-// הוא קישוט בסגנון הערה בקוד, ולכן aria-hidden */}
        <Typography variant='inherit' id='contactClosing'>
          <Box component='span' aria-hidden='true' dir='ltr'>
            {"// "}
          </Box>
          {contactPageText.closing}
        </Typography>
      </Box>

      {/* ההודעה הקטנה בתחתית המסך. open כשיש הודעה.
          שונה: הודעה עם כפתור העתקה נשארת 8 שניות במקום 3, כדי שיהיה זמן ללחוץ עליו */}
      <Snackbar
        open={notification !== null}
        autoHideDuration={notification?.copyValue ? 8000 : 3000}
        onClose={handleCloseNotification}
        message={notification?.message}
        action={
          notification?.copyValue && (
            <Button
              className='contactSnackbarCopy'
              startIcon={<ContentCopyIcon />}
              onClick={() =>
                handleCopyFromNotification(notification.copyValue!)
              }>
              {notifications.copy}
            </Button>
          )
        }
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        slotProps={{ content: { className: "contactSnackbar" } }}
      />
    </Box>
  );
}
