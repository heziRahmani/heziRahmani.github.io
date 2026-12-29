import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import { Link, useLocation } from "react-router";
import "../css/homePage.css";
import "../css/notFound.css";

const searchMessages = [
  "חיפשתי מתחת לשטיח. גם שם אין.",
  "עשיתי Ctrl+F על כל האתר. כלום.",
  "שאלתי את האריה. הוא שאג, אבל לא ידע.",
  "אולי הדף עבר ל-branch אחר?",
  "בדקתי ב-console. רק undefined.",
  "עשיתי git blame. יצא שזה לא אני.",
];

const floatingGlyphs = ["{ }", "</>", "?", "null", "404", "//", "=>"];

import { pageTitles } from "../assets/Text";

export default function NotFound() {
  const { pathname } = useLocation();

  const [tries, setTries] = useState(0);

  const handleSearchAgain = () => {
    setTries((current) => current + 1);
  };

  const message =
    tries > 0
      ? searchMessages[(tries - 1) % searchMessages.length]
      : "לחצו על ה-0, אולי הפעם נמצא אותו.";

  return (
    <Box component='main' id='notFoundPage' dir='rtl' lang='he'>
      <title>{pageTitles.notFound}</title>
      <Box id='notFoundGlyphs' aria-hidden='true'>
        {floatingGlyphs.map((glyph) => (
          <Box component='span' key={glyph}>
            {glyph}
          </Box>
        ))}
      </Box>

      <Box id='notFoundVisual'>
        <Box id='notFoundDigits' dir='ltr'>
          <Box component='span' className='notFoundFour' aria-hidden='true'>
            4
          </Box>

          <ButtonBase
            id='notFoundZero'
            onClick={handleSearchAgain}
            aria-label='לחפש את הדף שוב'>
            <Box id='notFoundRing' aria-hidden='true' />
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

        <Typography variant='inherit' id='notFoundMessage' aria-live='polite'>
          {message}
        </Typography>
      </Box>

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
              <Box component='span' id='notFoundCursor' />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
