import Box from "@mui/material/Box";
import "../css/navBar.css";
import { NavLink } from "react-router";
import { Button } from "@mui/material";
import { siteCodeUrl } from "../assets/Text";

export function NavBar() {
  return (
    <Box id='navBarContainer'>
      <Box id='nameAndLogoBox'>
        <Box id='logoBox'>
          <Box component='img' src='/logo-light.png' alt='HR logo' />
        </Box>
        <Box id='nameBox'>HEZI RAHMANI</Box>
      </Box>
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
        </Button>
        <NavLink to='/connect' id='navBarOption4'>
          CONNECT
        </NavLink>
      </Box>
    </Box>
  );
}
