import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import {
  workExperience,
  workExperienceLinkHint,
  workExperienceTitle,
} from "../assets/Text";
import "../css/experience.css";

// ציר הזמן של מקומות העבודה, שמוצג בדף יצירת הקשר (הועבר מדף הבית).
// המטרה: להראות במבט אחד איפה עבדתי ומתי, עם קישור לאתר של כל חברה.
// הנתונים מגיעים מ-workExperience ב-Text.ts, ולכן מקום עבודה חדש לא דורש שינוי בקובץ הזה.
// הרשימה היא ol ולא ul, כי לסדר יש משמעות: מהחדש לישן.
export function ExperienceTimeline() {
  return (
    <Box
      component='section'
      id='experienceSection'
      aria-labelledby='experienceTitle'>
      <Typography variant='h2' id='experienceTitle' className='resumeTitle'>
        {workExperienceTitle}
      </Typography>

      <Box component='ol' id='experienceList'>
        {/* key={job.company} כי כל חברה מופיעה פעם אחת */}
        {workExperience.map((job) => (
          <Box component='li' className='experienceItem' key={job.company}>
            {/* הנקודה על הקו. aria-hidden כי היא קישוט בלבד */}
            <Box
              component='span'
              className='experienceDot'
              aria-hidden='true'
            />

            {/* השנים בכיוון של העמוד (RTL), כדי שתאריך ההתחלה יהיה מימין ותאריך הסיום משמאל, כמו בקורות החיים.
                שונה: קודם היה כאן dir='ltr', ואז "היום" הופיע מימין, והטווח נקרא הפוך */}
            <Box component='span' className='experienceYears'>
              {job.years}
            </Box>

            <Typography variant='h3' className='experienceCompany'>
              {/* לחברה עם אתר מציגים קישור, ולחברה בלי אתר (url ריק) רק את השם.
                  האתר של החברה הוא אתר חיצוני, ולכן קישור רגיל עם target='_blank'.
                  rel='noopener noreferrer' מונע מהאתר שנפתח לשלוט בלשונית של האתר שלנו */}
              {job.url ? (
                <a
                  href={job.url}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={job.company + " – " + workExperienceLinkHint}>
                  {job.company}
                  <OpenInNewIcon className='experienceLinkIcon' aria-hidden />
                </a>
              ) : (
                job.company
              )}
            </Typography>

            <Typography
              variant='inherit'
              component='p'
              className='experienceRole'
              // dir='auto': הדפדפן בוחר כיוון לפי הטקסט, כי יש תפקידים באנגלית ויש בעברית
              dir='auto'>
              {job.role}
            </Typography>

            <Typography
              variant='inherit'
              component='p'
              className='experienceDescription'>
              {job.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
