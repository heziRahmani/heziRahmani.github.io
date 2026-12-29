import Box from "@mui/material/Box";
import { homePageTools } from "../assets/Text";
import "../css/toolIcons.css";

export function ToolIcons() {
  return (
    <Box component='span' className='toolIcons' dir='ltr'>
      {homePageTools.map((tool) => (
        <Box
          component='img'
          key={tool.name}
          src={tool.icon}
          alt={tool.name}
          title={tool.name}
        />
      ))}
    </Box>
  );
}
