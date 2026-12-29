import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import DescriptionIcon from "@mui/icons-material/Description";
import {
  aboutMeIntro,
  aboutMeTitle,
  contactPageText,
  pageTitles,
  profilePhoto,
  siteTechnologies,
  siteTechnologiesIntro,
  siteTechnologiesTitle,
  technicalSkills,
  technicalSkillsTitle,
} from "../assets/Text";
import { contactLinks } from "../assets/contactLinks";
import { ExperienceTimeline } from "../components/ExperienceTimeline";
import { TechnicalSkills } from "../components/TechnicalSkills";
import "../css/experience.css";
import "../css/contactMe.css";

const resumeDownloads = [
  {
    key: "resume",
    label: contactPageText.buttons.resume,
    href: contactLinks.resume,
  },
  {
    key: "Hebrew resume",
    label: contactPageText.buttons.HebrewResume,
    href: contactLinks.HebrewResume,
  },
].filter((file) => file.href);

export default function AboutMe() {
  return (
    <Box component='main' id='aboutPage' dir='rtl' lang='he'>
      <title>{pageTitles.about}</title>
      <Box component='header' id='aboutIntro'>
        <Box id='aboutIntroText'>
          <Typography variant='h1' id='aboutTitle'>
            {aboutMeTitle}
          </Typography>
          <Typography variant='inherit' component='p' id='aboutSubtitle'>
            {aboutMeIntro.subtitle}{" "}
            <Box component='bdi' dir='ltr'>
              {aboutMeIntro.subtitleStack}
            </Box>
          </Typography>

          <Box id='aboutBody'>
            {aboutMeIntro.paragraphs.map((paragraph) => (
              <Typography variant='inherit' component='p' key={paragraph}>
                {paragraph}
              </Typography>
            ))}
            <Box component='ul' id='aboutFocusAreas'>
              {aboutMeIntro.focusAreas.map((area) => (
                <Box component='li' key={area.title}>
                  <Box component='strong'>{area.title}: </Box>
                  {area.text}
                </Box>
              ))}
            </Box>
            <Typography variant='inherit' component='p'>
              {aboutMeIntro.closing}
            </Typography>
          </Box>

          <Box id='aboutDownloads'>
            {resumeDownloads.map((file) => (
              <Button
                key={file.key}
                className='contactButton'
                href={file.href}
                download
                startIcon={<DescriptionIcon />}>
                {file.label}
              </Button>
            ))}
          </Box>
        </Box>

        <Box id='aboutVisual' aria-hidden='true'>
          <Box id='aboutOrbit'>
            <Box component='i' />
          </Box>
          <Box id='aboutPhoto'>
            <Box component='img' src={profilePhoto} alt='' />
          </Box>
        </Box>
      </Box>

      <ExperienceTimeline />
      <TechnicalSkills
        id='skillsTitle'
        title={technicalSkillsTitle}
        groups={technicalSkills}
      />
      <TechnicalSkills
        id='siteTechnologiesTitle'
        title={siteTechnologiesTitle}
        intro={siteTechnologiesIntro}
        groups={siteTechnologies}
      />
    </Box>
  );
}
