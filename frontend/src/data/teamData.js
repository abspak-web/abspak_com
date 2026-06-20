import fawadImg from '../assets/imgs/team/fawad_kamal.png';
import sultanImg from '../assets/imgs/team/sultan_farooq.png';
import haneefImg from '../assets/imgs/team/muhammad_haneef.png';
import member4Img from '../assets/imgs/team/member_4.png';
import member5Img from '../assets/imgs/team/member_5.png';
import member6Img from '../assets/imgs/team/member_6.png';

export const teamData = [
  {
    id: 1,
    name: "Fawad Kamal",
    role: "CEO (CHIEF EXECUTIVE OFFICER)",
    image: fawadImg,
    isCEO: true,
    words: "Our mission is to empower students by bridging the gap between their aspirations and global opportunities. We believe in transparency, excellence, and personalized guidance for every student journey.",
  },
  {
    id: 2,
    name: "Sultan Farooq",
    role: "CTO (CHIEF TECHNICAL OFFICER)",
    image: sultanImg,
    isCEO: false,
  },
  {
    id: 3,
    name: "Muhammad Haneef",
    role: "COO (CHIEF OPERATING OFFICER)",
    image: haneefImg,
    isCEO: false,
  },
  {
    id: 4,
    name: "Sarah Ahmed",
    role: "HEAD OF ADMISSIONS",
    image: member4Img,
    isCEO: false,
  },
  {
    id: 5,
    name: "Zaid Khan",
    role: "SENIOR COUNSELOR",
    image: member5Img,
    isCEO: false,
  },
  {
    id: 6,
    name: "Ayesha Malik",
    role: "VISA SPECIALIST",
    image: member6Img,
    isCEO: false,
  },
  {
    id: 7,
    name: "Usman Ali",
    role: "MARKETING HEAD",
    image: member5Img, // Reusing member 5 since we hit the rate limit
    isCEO: false,
  },
];
