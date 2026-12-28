import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import { Link, useLocation } from "react-router";
import "../css/homePage.css"; // בשביל הכפתורים heroButton, כדי שייראו בדיוק כמו בדף הבית
import "../css/notFound.css";

// ההודעות שמתחלפות בכל לחיצה על ה-0. כדי להוסיף הודעה, מוסיפים שורה למערך
const searchMessages = [
  "חיפשתי מתחת לשטיח. גם שם אין.",
  "עשיתי Ctrl+F על כל האתר. כלום.",
  "שאלתי את האריה. הוא שאג, אבל לא ידע.",
  "אולי הדף עבר ל-branch אחר?",
  "בדקתי ב-console. רק undefined.",
  "עשיתי git blame. יצא שזה לא אני.",
];

// סימני הקוד שמרחפים ברקע. כל אחד מקבל מיקום ומהירות משלו ב-CSS
const floatingGlyphs = ["{ }", "</>", "?", "null", "404", "//", "=>"];

// עמוד 404: מוצג בכל כתובת שלא מוגדרת ב-App (path='*').
// המטרה: שמי שהגיע לכתובת שגויה יבין מיד מה קרה, יחייך, ויוכל לחזור לאתר בלחיצה אחת.
import { pageTitles } from "../assets/Text";

export default function NotFound() {
  // הכתובת שהמשתמש ניסה לפתוח, כדי להציג אותה בכרטיס הקוד
  const { pathname } = useLocation();

  // כמה פעמים לחצו על ה-0. המספר קובע איזו הודעה מוצגת, ומפעיל מחדש את אנימציית הקפיצה
  const [tries, setTries] = useState(0);

  // נקראת בלחיצה על ה-0: מעלה את המונה באחד, ו-React מצייר מחדש עם ההודעה הבאה
  const handleSearchAgain = () => {
    setTries((current) => current + 1);
  };

  // % מחזיר להתחלה של המערך אחרי ההודעה האחרונה, כך שאפשר ללחוץ בלי סוף
  const message =
    tries > 0
      ? searchMessages[(tries - 1) % searchMessages.length]
      : "לחצו על ה-0, אולי הפעם נמצא אותו.";

  return (
    <Box component='main' id='notFoundPage' dir='rtl' lang='he'>
      {/* השם של העמוד בלשונית של הדפדפן. ב-React 19 אפשר לכתוב <title> בתוך קומפוננטה, ו-React מעביר אותו ל-head */}
      <title>{pageTitles.notFound}</title>
      {/* קישוט בלבד, ולכן aria-hidden: קוראי מסך לא צריכים להקריא אותו */}
      <Box id='notFoundGlyphs' aria-hidden='true'>
        {floatingGlyphs.map((glyph) => (
          <Box component='span' key={glyph}>
            {glyph}
          </Box>
        ))}
      </Box>

      {/* צד שמאל: ה-404 הגדול */}
      <Box id='notFoundVisual'>
        {/* dir='ltr' כדי שהספרות יופיעו בסדר 4-0-4 ולא יתהפכו */}
        <Box id='notFoundDigits' dir='ltr'>
          <Box component='span' className='notFoundFour' aria-hidden='true'>
            4
          </Box>

          {/* ה-0 הוא כפתור: עיגול מסתובב, ובתוכו האריה מהלוגו שמחפש את הדף */}
          <ButtonBase
            id='notFoundZero'
            onClick={handleSearchAgain}
            aria-label='לחפש את הדף שוב'>
            <Box id='notFoundRing' aria-hidden='true' />
            {/* key משתנה בכל לחיצה, ולכן React יוצר את התמונה מחדש והאנימציה מתחילה שוב מההתחלה */}
            <Box
              component='img'
              key={tries}
              src='/logo-light.png'
              alt=''
              className={
                tries > 0 ? "notFoundLion notFoundLionJump" : "notFoundLion"
              }
            />
            <Box id='notFoundLens' aria-hidden='true' />
          </ButtonBase>

          <Box component='span' className='notFoundFour' aria-hidden='true'>
            4
          </Box>
        </Box>

        {/* aria-live: קוראי מסך מקריאים את ההודעה החדשה בכל פעם שהיא מתחלפת */}
        <Typography variant='inherit' id='notFoundMessage' aria-live='polite'>
          {message}
        </Typography>
      </Box>

      {/* צד ימין: ההסבר והכפתורים */}
      <Box id='notFoundText'>
        <Typography variant='h1' id='notFoundTitle'>
          הדף הזה לא נמצא
        </Typography>
        <Typography variant='inherit' id='notFoundLead'>
          חיפשתי בכל המערך ואין דף בכתובת הזאת. אולי יש טעות בקישור, ואולי הדף
          עוד בפיתוח.
        </Typography>

        <Box id='notFoundButtons'>
          <Button
            variant='contained'
            disableElevation
            className='heroButton heroButtonPrimary'
            component={Link}
            to='/'>
            חזרה לדף הבית
          </Button>
          <Button
            variant='outlined'
            className='heroButton'
            component={Link}
            to='/portfolio'>
            לתיק העבודות
          </Button>
        </Box>

        {/* כרטיס הקוד, כמו בדף הבית. השורות מופיעות אחת אחרי השנייה כאילו מישהו מקליד */}
        <Box id='notFoundCode' dir='ltr' aria-hidden='true'>
          <Box id='notFoundCodeBar'>
            <Box component='i' />
            <Box component='i' />
            <Box component='i' />
            <Box component='span'>router.ts</Box>
          </Box>
          <Box id='notFoundCodeBody'>
            <Box className='notFoundLine'>
              <Box component='b'>const</Box> page = routes.find(
            </Box>
            <Box className='notFoundLine notFoundIndent'>
              r =&gt; r.path === <Box component='em'>"{pathname}"</Box>
            </Box>
            <Box className='notFoundLine'>);</Box>
            <Box className='notFoundLine'>console.log(page);</Box>
            <Box className='notFoundLine notFoundOutput'>&gt; undefined</Box>
            <Box className='notFoundLine notFoundComment'>
              // the page went out for coffee
              <Box component='span' id='notFoundCursor' />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
