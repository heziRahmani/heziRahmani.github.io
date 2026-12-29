import { useState, type ReactNode } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Typography from "@mui/material/Typography";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import DescriptionIcon from "@mui/icons-material/Description";
import GitHubIcon from "@mui/icons-material/GitHub";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { contactDetails, contactPageText, pageTitles } from "../assets/Text";
import { contactLinks } from "../assets/contactLinks";
import "../css/contactMe.css";

type ContactAction = {
  key: string;
  label: string;
  icon: ReactNode;
  href: string;
  external?: boolean;
  download?: boolean;
};

type Notification = {
  message: ReactNode;
  copyValue?: string;
};

const { notifications } = contactPageText;

function formatPhone(phone: string): string {
  return /^\d{10}$/.test(phone)
    ? `${phone.slice(0, 3)}-${phone.slice(3, 6)}-${phone.slice(6)}`
    : phone;
}

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    const copied = await navigator.clipboard.writeText(text).then(
      () => true,
      () => false,
    );
    if (copied) return true;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  return copied;
}

const { buttons } = contactPageText;

const contactActions: ContactAction[] = [
  {
    key: "email",
    label: buttons.email,
    icon: <EmailIcon />,
    href: contactLinks.email,
  },
  {
    key: "phone",
    label: buttons.phone,
    icon: <PhoneIcon />,
    href: contactLinks.phone,
  },
  {
    key: "whatsapp",
    label: buttons.whatsapp,
    icon: <WhatsAppIcon />,
    href: contactLinks.whatsapp,
    external: true,
  },
  {
    key: "resume",
    label: buttons.resume,
    icon: <DescriptionIcon />,
    href: contactLinks.resume,
    download: true,
  },
  {
    key: "Hebrew resume",
    label: buttons.HebrewResume,
    icon: <DescriptionIcon />,
    href: contactLinks.HebrewResume,
    download: true,
  },
  {
    key: "github",
    label: buttons.github,
    icon: <GitHubIcon />,
    href: contactLinks.github,
    external: true,
  },
];

const isDev = import.meta.env.DEV;

const visibleActions = contactActions.filter((action) => action.href || isDev);

const canCall = window.matchMedia("(pointer: coarse)").matches;

export default function ContactMe() {
  const [notification, setNotification] = useState<Notification | null>(null);

  const handleCopyEmail = async () => {
    const copied = await copyText(contactDetails.email);
    setNotification({
      message: copied ? notifications.emailCopied : notifications.copyError,
    });
  };

  const handleEmailClick = () => {
    setNotification({
      message: (
        <>
          {notifications.emailHint}{" "}
          <Box component='bdi' className='contactSnackbarValue'>
            {contactDetails.email}
          </Box>
        </>
      ),
      copyValue: contactDetails.email,
    });
  };

  const handlePhoneClick = () => {
    setNotification({
      message: (
        <>
          {notifications.phoneHint}{" "}
          <Box component='bdi' className='contactSnackbarValue'>
            {formatPhone(contactDetails.phone)}
          </Box>
        </>
      ),
      copyValue: contactDetails.phone,
    });
  };

  const handleCopyFromNotification = async (value: string) => {
    const copied = await copyText(value);
    setNotification({
      message: copied ? notifications.copied : notifications.copyFailed,
    });
  };

  const handleCloseNotification = () => {
    setNotification(null);
  };

  const clickHandlers: Record<string, (() => void) | undefined> = {
    email: handleEmailClick,
    phone: canCall ? undefined : handlePhoneClick,
  };

  return (
    <Box component='main' id='contactPage' dir='rtl' lang='he'>
      <title>{pageTitles.connect}</title>
      <Box component='section' id='contactText'>
        <Box component='span' id='contactAvailability' dir='ltr'>
          <Box
            component='span'
            id='contactAvailabilityDot'
            aria-hidden='true'
          />
          {contactPageText.availability}
        </Box>
        <Typography variant='h1' id='contactTitle'>
          {contactPageText.title}
        </Typography>
        <Typography variant='inherit' id='contactSubTitle'>
          {contactPageText.subtitle}
        </Typography>
        <Box id='contactBody'>
          <Typography variant='inherit'>
            {contactPageText.introduction}
          </Typography>
          <Typography variant='inherit'>
            {contactPageText.experience}
          </Typography>
          <Typography variant='inherit'>
            {contactPageText.motivation}
          </Typography>
        </Box>
      </Box>

      <Box
        component='section'
        id='contactCard'
        aria-labelledby='contactCardName'>
        <Box id='ContactMeNameAndLogo'>
          <Box id='ContactMeLogo'>
            <Box component='img' src='/logo-light.png' alt='' />
          </Box>
          <Box>
            <Typography variant='inherit' id='contactCardName' dir='ltr'>
              Hezi Rahmani
            </Typography>
            <Typography variant='inherit' id='contactCardRole' dir='ltr'>
              Full Stack Developer
            </Typography>
          </Box>
        </Box>

        <Typography variant='inherit' id='contactInvitation'>
          {contactPageText.invitation}
        </Typography>

        <Box id='contactButtons'>
          {visibleActions.map((action, index) => {
            const showsNumberInstead = action.key === "phone" && !canCall;
            const href = showsNumberInstead
              ? undefined
              : action.href || undefined;
            return (
              <Button
                key={action.key}
                variant={index === 0 ? "contained" : "outlined"}
                disableElevation
                className={
                  index === 0
                    ? "contactButton contactButtonPrimary"
                    : "contactButton"
                }
                startIcon={action.icon}
                component='a'
                href={href}
                onClick={action.href ? clickHandlers[action.key] : undefined}
                disabled={!action.href}
                target={action.external ? "_blank" : undefined}
                rel={action.external ? "noopener noreferrer" : undefined}
                download={action.download || undefined}
                title={
                  action.href
                    ? undefined
                    : "חסר פרט ב-" +
                      "contactDetails." +
                      action.key +
                      " (Text.ts)"
                }>
                {action.label}
              </Button>
            );
          })}
        </Box>

        {(contactDetails.email || isDev) && (
          <Button
            variant='text'
            id='contactCopyEmail'
            startIcon={<ContentCopyIcon />}
            onClick={handleCopyEmail}
            disabled={!contactDetails.email}>
            {contactPageText.buttons.copyEmail}
          </Button>
        )}

        <Typography variant='inherit' id='contactClosing'>
          <Box component='span' aria-hidden='true' dir='ltr'>
            {"// "}
          </Box>
          {contactPageText.closing}
        </Typography>
      </Box>

      <Snackbar
        open={notification !== null}
        autoHideDuration={notification?.copyValue ? 8000 : 3000}
        onClose={handleCloseNotification}
        message={notification?.message}
        action={
          notification?.copyValue && (
            <Button
              className='contactSnackbarCopy'
              startIcon={<ContentCopyIcon />}
              onClick={() =>
                handleCopyFromNotification(notification.copyValue!)
              }>
              {notifications.copy}
            </Button>
          )
        }
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        slotProps={{ content: { className: "contactSnackbar" } }}
      />
    </Box>
  );
}
