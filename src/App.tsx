import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import Box from "@mui/material/Box";
import "./css/site.css";

import HomePage from "./pages/HomePage";
import { NavBar } from "./components/NavBar";

// שאר העמודים נטענים רק כשנכנסים אליהם (lazy loading).
// המטרה: בכניסה הראשונה לאתר הדפדפן מוריד רק את דף הבית, ולכן הוא נפתח מהר יותר.
// דף הבית נטען רגיל, כי רוב המבקרים מתחילים בו.
const Portfolio = lazy(() => import("./pages/Portfolio"));
const ProjectPage = lazy(() => import("./pages/ProjectPage"));
const ContactMe = lazy(() => import("./pages/ContactMe"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <Box id='siteContainer'>
      <NavBar />
      {/* Suspense מציג את fallback בזמן שעמוד נטען. null = לא מציגים כלום, כי הטעינה קצרה מאוד */}
      <Suspense fallback={null}>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/portfolio' element={<Portfolio />} />
          <Route path='/portfolio/:slug' element={<ProjectPage />} />
          <Route path='/connect' element={<ContactMe />} />
          {/* path='*' תופס כל כתובת שלא הוגדרה למעלה */}
          <Route path='*' element={<NotFound />} />
        </Routes>
      </Suspense>
    </Box>
  );
}

export default App;
