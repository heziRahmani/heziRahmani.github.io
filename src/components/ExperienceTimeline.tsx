import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import {
  workExperience,
  workExperienceLinkHint,
  workExperienceTitle,
} from "../assets/Text";
import "../css/experience.css";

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
        {workExperience.map((job) => (
          <Box component='li' className='experienceItem' key={job.company}>
            <Box
              component='span'
              className='experienceDot'
              aria-hidden='true'
            />

            <Box component='span' className='experienceYears'>
              {job.years}
            </Box>

            <Typography variant='h3' className='experienceCompany'>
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
