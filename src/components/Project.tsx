import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import type { Project as ProjectData } from "../types/interface";
import { toParagraphs } from "../helpers/textUtils";
import VideoPlayer from "./VideoPlayer";
import "../css/portfolio.css";
import Button from "@mui/material/Button";
import "../css/homePage.css";
import { downloadNotice } from "../assets/Text";

const categoryLabels: Record<ProjectData["category"], string> = {
  personal: "פרויקט אישי",
  professional: "פרויקט מקצועי",
};

type ProjectProps = {
  project: ProjectData;
};

export function Project({ project }: ProjectProps) {
  const demoVideo = project.links.demoVideo;

  return (
    <Box component='article' className='portfolioProject'>
      <Box
        className={
          demoVideo
            ? "portfolioProjectTop"
            : "portfolioProjectTop portfolioProjectTopNoVideo"
        }>
        <Box className='portfolioProjectName'>
          <Typography
            variant='h2'
            component='h1'
            className='portfolioProjectTitle'>
            {project.title}
          </Typography>
          <Typography variant='inherit' className='portfolioProjectSubtitle'>
            {project.subtitle}
          </Typography>
          <Box className='portfolioProjectMeta'>
            <Chip label={categoryLabels[project.category]} />
            <Chip label={project.projectType} />
            <Chip label={project.year} />
          </Box>
          {toParagraphs(project.shortDescription).map((paragraph) => (
            <Typography variant='inherit' key={paragraph}>
              {paragraph}
            </Typography>
          ))}
          <Box className='portfolioProjectTech' dir='ltr'>
            {project.technologies.map((technology) => (
              <Chip key={technology} label={technology} />
            ))}
          </Box>
        </Box>

        <Box className='portfolioProjectNeed'>
          <Typography variant='h3' className='portfolioSectionTitle'>
            הצורך
          </Typography>
          {toParagraphs(project.challenge).map((paragraph) => (
            <Typography variant='inherit' key={paragraph}>
              {paragraph}
            </Typography>
          ))}
        </Box>

        {demoVideo && (
          <Box className='portfolioProjectVideo'>
            <VideoPlayer
              videoUrl={demoVideo}
              title={project.title}
              poster={project.coverImage || undefined}
            />
            {project.links.download && (
              <Button
                variant='contained'
                disableElevation
                className='heroButton heroButtonPrimary'
                href={project.links.download}
                download
                sx={{ mt: 2 }}>
                הורדת התוכנה
              </Button>
            )}
            {project.links.downloadGuide && (
              <Button
                variant='contained'
                disableElevation
                className='heroButton heroButtonPrimary'
                href={project.links.downloadGuide}
                download
                sx={{ mt: 2, mr: 2 }}>
                הורדת מדריך
              </Button>
            )}
            {project.links.download && (
              <Box className='projectDownloadNotice'>
                <Typography variant='inherit' component='p'>
                  {downloadNotice.warning}
                </Typography>
                <Box component='details'>
                  <Box component='summary'>{downloadNotice.whyTitle}</Box>
                  <Typography variant='inherit' component='p'>
                    {downloadNotice.why}
                  </Typography>
                </Box>
              </Box>
            )}
          </Box>
        )}
      </Box>

      {project.features.length > 0 && (
        <Box className='portfolioProjectBottom'>
          <Typography variant='h3' className='portfolioSectionTitle'>
            מה המערכת עושה
          </Typography>
          <Box component='ul' className='portfolioFeatures'>
            {project.features.map((feature) => (
              <Box component='li' key={feature.title}>
                <Typography variant='inherit' component='strong'>
                  {feature.title}
                </Typography>
                <Typography variant='inherit'>
                  {toParagraphs(feature.description).join(" ")}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}
