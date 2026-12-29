import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import { Link } from "react-router";
import type { Project as ProjectData } from "../types/interface";
import { toParagraphs } from "../helpers/textUtils";
import "../css/projectList.css";

const categoryLabels: Record<ProjectData["category"], string> = {
  personal: "פרויקט אישי",
  professional: "פרויקט מקצועי",
};

type ProjectListItemProps = {
  project: ProjectData;
};

export function ProjectListItem({ project }: ProjectListItemProps) {
  const [firstParagraph] = toParagraphs(project.shortDescription);

  return (
    <Box component='li' className='projectListItem'>
      <Link to={`/portfolio/${project.slug}`} className='projectListLink'>
        <Box className='projectListText'>
          <Typography variant='h2' className='projectListTitle'>
            {project.title}
          </Typography>
          <Typography variant='inherit' className='projectListSubtitle'>
            {project.subtitle}
          </Typography>
          <Box className='projectListMeta'>
            <Chip label={categoryLabels[project.category]} />
            <Chip label={project.projectType} />
            <Chip label={project.year} />
          </Box>
          {firstParagraph && (
            <Typography variant='inherit' className='projectListSummary'>
              {firstParagraph}
            </Typography>
          )}
          <Box className='projectListTech' dir='ltr'>
            {project.technologies.map((technology) => (
              <Chip key={technology} label={technology} />
            ))}
          </Box>
          <Box component='span' className='projectListMore'>
            לפרטי הפרויקט
          </Box>
        </Box>

        <Box className='projectListThumb' aria-hidden='true'>
          {project.coverImage ? (
            <Box component='img' src={project.coverImage} alt='' />
          ) : project.links.demoVideo ? (
            <Box
              component='video'
              src={`${project.links.demoVideo}#t=1`}
              preload='metadata'
              muted
              playsInline
            />
          ) : (
            <Box component='span'>{project.title.charAt(0)}</Box>
          )}
        </Box>
      </Link>
    </Box>
  );
}
