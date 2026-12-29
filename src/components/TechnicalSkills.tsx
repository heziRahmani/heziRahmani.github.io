import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import "../css/experience.css";

type SkillGroup = { category: string; items: string[] };

type TechnicalSkillsProps = {
  id: string;
  title: string;
  intro?: string;
  groups: SkillGroup[];
};

export function TechnicalSkills({
  id,
  title,
  intro,
  groups,
}: TechnicalSkillsProps) {
  return (
    <Box component='section' aria-labelledby={id}>
      <Typography variant='h2' id={id} className='resumeTitle'>
        {title}
      </Typography>
      {intro && (
        <Typography variant='inherit' component='p' className='skillsIntro'>
          {intro}
        </Typography>
      )}

      <Box component='dl' className='skillsList'>
        {groups.map((group) => (
          <Box className='skillsRow' key={group.category}>
            <Box component='dt' className='skillsCategory'>
              {group.category}
            </Box>
            <Box component='dd' sx={{ margin: 0 }}>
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
