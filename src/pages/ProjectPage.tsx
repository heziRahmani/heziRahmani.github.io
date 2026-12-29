import { useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Link, useParams } from "react-router";
import { projects } from "../Data/projects";
import { pageTitles } from "../assets/Text";
import { Project } from "../components/Project";
import "../css/portfolio.css";

export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <Box component='main' id='portfolioPage' dir='rtl' lang='he'>
      <title>
        {project
          ? project.title + pageTitles.projectSuffix
          : pageTitles.projectNotFound}
      </title>
      <Link to='/portfolio' id='projectBackLink'>
        חזרה לתיק העבודות
      </Link>

      {project ? (
        <Project project={project} />
      ) : (
        <Box id='projectNotFound'>
          <Typography variant='h1' id='portfolioTitle'>
            הפרויקט לא נמצא
          </Typography>
          <Typography variant='inherit' id='portfolioLead'>
            אין פרויקט בכתובת הזאת. אפשר לבחור פרויקט מהרשימה בתיק העבודות.
          </Typography>
        </Box>
      )}
    </Box>
  );
}
