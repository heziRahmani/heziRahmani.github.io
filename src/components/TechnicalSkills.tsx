import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { technicalSkills, technicalSkillsTitle } from "../assets/Text";
import "../css/experience.css";

// הכישורים הטכנולוגיים, מתחת לציר הזמן בדף יצירת הקשר.
// המטרה: להראות את כל הכלים לפי קטגוריות, כמו בקורות החיים.
// הנתונים מגיעים מ-technicalSkills ב-Text.ts, ולכן כלי חדש לא דורש שינוי בקובץ הזה.
// dl (רשימת הגדרות) מתאימה כאן, כי כל שורה היא שם (הקטגוריה) והפירוט שלו (הכלים).
export function TechnicalSkills() {
  return (
    <Box component='section' aria-labelledby='skillsTitle'>
      <Typography variant='h2' id='skillsTitle' className='resumeTitle'>
        {technicalSkillsTitle}
      </Typography>

      <Box component='dl' id='skillsList'>
        {/* key={group.category} כי כל קטגוריה מופיעה פעם אחת */}
        {technicalSkills.map((group) => (
          <Box className='skillsRow' key={group.category}>
            <Box component='dt' className='skillsCategory'>
              {group.category}
            </Box>
            <Box component='dd' sx={{ margin: 0 }}>
              {/* dir='ltr' על כל תגית, כדי שסימנים כמו # ב-C# או הסוגריים ב-(ES6+) לא יזוזו */}
              <Box component='ul' className='skillsItems'>
                {group.items.map((item) => (
                  <Box component='li' key={item} dir='ltr'>
                    {item}
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
