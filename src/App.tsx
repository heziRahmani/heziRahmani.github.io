import { Routes, Route } from "react-router";
import Box from "@mui/material/Box";
import "./css/site.css";

import HomePage from "./pages/HomePage";
import Portfolio from "./pages/Portfolio";
import ProjectPage from "./pages/ProjectPage";
import NotFound from "./pages/NotFound";
import { NavBar } from "./components/NavBar";
import ContactMe from "./pages/ContactMe";

function App() {
  return (
    <Box id='siteContainer'>
      <NavBar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/portfolio' element={<Portfolio />} />
        <Route path='/portfolio/:slug' element={<ProjectPage />} />
        <Route path='/connect' element={<ContactMe />} />
        {/* path='*' תופס כל כתובת שלא הוגדרה למעלה */}
        <Route path='*' element={<NotFound />} />

        {/* <HomePage />; */}
      </Routes>
    </Box>
  );
}

export default App;
