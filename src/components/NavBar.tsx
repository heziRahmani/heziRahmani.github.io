import Box from "@mui/material/Box";
import "../css/navBar.css";
import { Link, NavLink } from "react-router";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { Button } from "@mui/material";
import { siteCodeUrl } from "../assets/Text";

export function NavBar() {
  return (
    // lang='en': העמוד מוגדר בעברית (lang="he" ב-index.html), אבל הנב-בר באנגלית,
    // ולכן מסמנים אותו כאנגלית כדי שקוראי מסך יקריאו אותו נכון
    <Box component='nav' id='navBarContainer' lang='en'>
      {/* שונה: הלוגו והשם הם עכשיו קישור לדף הבית, כי מבקרים מצפים ללחוץ עליהם כדי לחזור.
          alt ריק, כי השם שליד הלוגו כבר מסביר לאן הקישור מוביל */}
      <Link to='/' id='nameAndLogoBox'>
        <Box id='logoBox'>
          <Box component='img' src='/logo-light.png' alt='' />
        </Box>
        <Box id='nameBox'>HEZI RAHMANI</Box>
      </Link>
      <Box id='optionsBox'>
        <NavLink to='/' id='navBarOption1'>
          HOME PAGE
        </NavLink>
        <NavLink to='/portfolio' id='navBarOption2'>
          PORTFOLIO
        </NavLink>
        <Button
          component='a'
          href={siteCodeUrl}
          target='_blank'
          rel='noopener noreferrer'>
          CODE
          {/* שונה: אייקון קטן שמראה שהקישור יוצא מהאתר (GitHub) ונפתח בלשונית חדשה */}
          <OpenInNewIcon className='navBarExternalIcon' aria-hidden />
        </Button>
        <NavLink to='/connect' id='navBarOption4'>
          CONNECT
        </NavLink>
      </Box>
    </Box>
  );
}
