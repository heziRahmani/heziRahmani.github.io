import Box from "@mui/material/Box";
import "../css/navBar.css";
import { Link, NavLink } from "react-router";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { Button } from "@mui/material";
import { navBarText, siteCodeUrl } from "../assets/Text";

export function NavBar() {
  return (
    <Box component='nav' id='navBarContainer' dir='rtl' lang='he'>
      <Link to='/' id='nameAndLogoBox'>
        <Box id='logoBox'>
          <Box component='img' src='/logo-light.png' alt='' />
        </Box>
        <Box id='nameBox'>{navBarText.name}</Box>
      </Link>
      <Box id='optionsBox'>
        <NavLink to='/' id='navBarOption1'>
          {navBarText.home}
        </NavLink>
        <NavLink to='/portfolio' id='navBarOption2'>
          {navBarText.portfolio}
        </NavLink>
        <NavLink to='/AboutMe' id='navBarOption3'>
          {navBarText.about}
        </NavLink>
        <Button
          component='a'
          href={siteCodeUrl}
          target='_blank'
          rel='noopener noreferrer'>
          {navBarText.code}
          <OpenInNewIcon className='navBarExternalIcon' aria-hidden />
        </Button>
        <NavLink to='/connect' id='navBarOption4'>
          {navBarText.connect}
        </NavLink>
      </Box>
    </Box>
  );
}
