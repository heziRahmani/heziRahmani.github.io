import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import Box from "@mui/material/Box";
import "./css/site.css";

import HomePage from "./pages/HomePage";
import { NavBar } from "./components/NavBar";

const Portfolio = lazy(() => import("./pages/Portfolio"));
const ProjectPage = lazy(() => import("./pages/ProjectPage"));
const ContactMe = lazy(() => import("./pages/ContactMe"));
const AboutMe = lazy(() => import("./pages/AboutMe"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <Box id='siteContainer'>
      <NavBar />
      <Suspense fallback={null}>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/portfolio' element={<Portfolio />} />
          <Route path='/portfolio/:slug' element={<ProjectPage />} />
          <Route path='/connect' element={<ContactMe />} />
          <Route path='/AboutMe' element={<AboutMe />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </Suspense>
    </Box>
  );
}

export default App;
