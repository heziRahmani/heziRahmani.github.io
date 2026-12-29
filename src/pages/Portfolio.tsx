import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { projects } from "../Data/projects";
import { ProjectListItem } from "../components/ProjectListItem";
import "../css/portfolio.css";

import { pageTitles } from "../assets/Text";

export default function Portfolio() {
  return (
    <Box component='main' id='portfolioPage' dir='rtl' lang='he'>
      <title>{pageTitles.portfolio}</title>
      <Box component='header' id='portfolioHeader'>
        <Typography variant='h1' id='portfolioTitle'>
          תיק עבודות
        </Typography>
        <Typography variant='inherit' id='portfolioLead'>
          בחרו פרויקט כדי לראות את הצורך שממנו התחיל, מה המערכת עושה וסרטון
          הדגמה.
        </Typography>
      </Box>

      <Box component='ul' id='projectList'>
        {projects.map((project) => (
          <ProjectListItem key={project.id} project={project} />
        ))}
      </Box>
    </Box>
  );
}
