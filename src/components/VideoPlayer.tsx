import { useState } from "react";

import {
  ButtonBase,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  CardMedia,
  Box,
} from "@mui/material";
import "../css/videoPlayer.css";

interface VideoPlayerProps {
  videoUrl: string;
  title: string;
  poster?: string;
}

function VideoPlayer({ videoUrl, title, poster }: VideoPlayerProps) {
  const [open, setOpen] = useState<boolean>(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <ButtonBase
        className='videoPlayerTrigger'
        onClick={handleOpen}
        aria-label={`צפייה בסרטון ההדגמה של ${title}`}>
        {poster ? (
          <Box component='img' src={poster} alt='' />
        ) : (
          <CardMedia
            component='video'
            src={`${videoUrl}#t=1`}
            preload='metadata'
            muted
            playsInline
            tabIndex={-1}
            aria-hidden='true'
          />
        )}
        <Box component='span' className='videoPlayerAction'>
          <Box
            component='span'
            className='videoPlayerPlay'
            aria-hidden='true'
          />
          צפייה בהדגמה
        </Box>
      </ButtonBase>

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth='lg'
        fullWidth
        slotProps={{
          paper: { className: "videoDialogPaper" },
          backdrop: { className: "videoDialogBackdrop" },
        }}>
        <DialogTitle component='div' className='videoDialogTitle'>
          {title}

          <IconButton
            onClick={handleClose}
            aria-label='סגירה'
            className='videoDialogClose'>
            ✕
          </IconButton>
        </DialogTitle>

        <DialogContent className='videoDialogContent'>
          {open && (
            <CardMedia
              component='video'
              src={videoUrl}
              poster={poster}
              controls
              autoPlay
              playsInline
              preload='metadata'
              className='videoDialogVideo'
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export default VideoPlayer;
