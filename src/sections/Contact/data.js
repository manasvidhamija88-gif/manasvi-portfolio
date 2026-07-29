import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaFileDownload,
} from "react-icons/fa";

import Resume from "../../assets/resume.pdf";

export const contactData = [
  {
    id: 1,
    title: "GitHub",
    subtitle: "Explore My Code",
    icon: FaGithub,
    link: "https://github.com/manasvidhamija88-gif",
  },
  {
    id: 2,
    title: "LinkedIn",
    subtitle: "Connect With Me",
    icon: FaLinkedin,
    link: "https://www.linkedin.com/in/manasvi-dhamija8-0b298931b",
  },
  {
    id: 3,
    title: "Email",
    subtitle: "Send a Message",
    icon: FaEnvelope,
    link: "mailto:manasvidhamija88@gmail.com",
  },
  {
    id: 4,
    title: "Resume",
    subtitle: "Download Resume",
    icon: FaFileDownload,
    link: Resume,
  },
];