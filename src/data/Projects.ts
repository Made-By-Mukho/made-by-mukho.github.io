import { Project } from "../interfaces/Project";
import rdc from "../assets/images/rdc.png";
import scrank from "../assets/images/scrank.png";
import underworld from "../assets/images/underworld.png";
import mlock from "../assets/images/mlock.png";
import ssammu from "../assets/images/ssammu.png";
// import umbrella from "../assets/images/umbrella.png";
import questionbank from "../assets/images/questionbank.png";
// import edubox from "../assets/images/edubox.png";
import mbm from "../assets/images/mbm.png";
import linepro from "../assets/images/linepro.png";
import espers from "../assets/images/espers.png";
// import smbot from "../assets/images/smb.png";
import smweb from "../assets/images/smw.png";
import mootprint from "../assets/images/mootprint.png";
// import potensimul from "../assets/images/potensimul.png";
import meomeokno from "../assets/images/meomeokno.png";
// import muktbook from "../assets/images/muktbook.png";
import cafficiency from "../assets/images/cafficiency.png";
import mukgall from "../assets/images/mukgall.png";
import harness from "../assets/images/harness.png";
import pdf2hwpx from "../assets/images/pdf2hwpx.png";

export const projects: Project[] = [
  {
    id: 1,
    title: "철벽레스텔 예약 일자 계산기",
    description: "복지회관 유틸리티 프로그램",
    imageUrl: rdc,
    projectUrl: "https://github.com/mukhoplus/Reservation-Date-Calculator",
    githubUrl: "https://github.com/mukhoplus/Reservation-Date-Calculator",
  },
  {
    id: 2,
    title: "ESPers Starcraft Ranking System",
    description: "동아리 스타크래프트 랭킹 서비스",
    imageUrl: scrank,
    projectUrl: "https://scrank.mukho.r-e.kr/",
    githubUrl: "https://github.com/mukhoplus/rank-system",
  },
  {
    id: 3,
    title: "Underworld LINE+",
    description: "1:1 웹/앱 실시간 채팅 서비스",
    imageUrl: underworld,
    projectUrl: "https://linepro.mukho.r-e.kr/",
    githubUrl: "https://github.com/mukhoplus/Underworld-LINE-Plus",
  },
  {
    id: 4,
    title: "Mlock",
    description: "네이버 시계 클론 코딩",
    imageUrl: mlock,
    projectUrl: "https://mukho-clock.github.io/",
    githubUrl: "https://github.com/mukhoplus/Mlock",
  },
  {
    id: 5,
    title: "쌈무톡",
    description: "MapleStory API 기반 오픈 채팅 서비스",
    imageUrl: ssammu,
    projectUrl: "https://ssammutalk.mukho.r-e.kr/",
    githubUrl: "https://github.com/mukhoplus/SsamMuTalk_docs",
  },
  // {
  //   id: 6,
  //   title: "아 맞다 우산",
  //   description: "우산 알림 애플리케이션",
  //   imageUrl: umbrella,
  //   projectUrl: "https://github.com/Mukho-I-O",
  //   githubUrl: "https://github.com/Mukho-I-O/Oh-My-Umbrella-Prototype",
  // },
  {
    id: 7,
    title: "모의고사 생성기",
    description: "From xlsx to docx",
    imageUrl: questionbank,
    projectUrl: "https://github.com/mukhoplus/questionbank",
    githubUrl: "https://github.com/mukhoplus/questionbank",
  },
  {
    id: 8,
    title: "Made By Mukho",
    description: "묵호 포트폴리오 사이트",
    imageUrl: mbm,
    projectUrl: "https://made-by-mukho.github.io/",
    githubUrl: "https://github.com/Made-By-Mukho/made-by-mukho.github.io",
  },
  {
    id: 9,
    title: "Underworld LINE Pro",
    description: "실시간 채팅 서비스 3.0",
    imageUrl: linepro,
    projectUrl: "https://linepro.mukho.r-e.kr/",
    githubUrl: "https://github.com/mukhoplus/Underworld-LINE-Pro",
  },
  {
    id: 10,
    title: "쌈무봇",
    description: "NEXON Open API를 활용한 메이플스토리 정보 제공 오픈채팅 봇",
    imageUrl: smweb,
    projectUrl: "https://ssammubot.vercel.app/",
    githubUrl: "https://github.com/mukhoplus/ssammubot-web",
  },
  {
    id: 11,
    title: "MootPrint",
    description: "발자취를 기록하는 위치 기록 애플리케이션",
    imageUrl: mootprint,
    projectUrl:
      "https://drive.google.com/drive/folders/1lSoTGNKw5Xka73j0nucDjGZJf08k0k51?usp=drive_link",
    githubUrl: "https://github.com/mukhoplus/MootPrint-Archive",
  },
  // {
  //   id: 12,
  //   title: "Potential-Simulator",
  //   description: "메이플스토리 잠재능력 시뮬레이터",
  //   imageUrl: potensimul,
  //   projectUrl: "https://potential-simulator.vercel.app/",
  //   githubUrl: "https://github.com/mukhoplus/Potential-Simulator",
  // },
  {
    id: 13,
    title: "뭐먹노",
    description: "위치 기반 무작위 식당 추천 서비스",
    imageUrl: meomeokno,
    projectUrl:
      "https://drive.google.com/file/d/1mP3sWAPygWoesRX7Prt-rllEzjk9Ifbp/view?usp=drive_link",
    githubUrl: "https://github.com/mukhoplus/meomeokno",
  },
  // {
  //   id: 14,
  //   title: "Muktbook",
  //   description: "자체 제작 Moltbook",
  //   imageUrl: muktbook,
  //   projectUrl: "https://muktbook.vercel.app/",
  //   githubUrl: "https://github.com/mukhoplus/",
  // },
  {
    id: 15,
    title: "카성비",
    description: "카페인 함량 정보 제공 앱",
    imageUrl: cafficiency,
    projectUrl: "https://cafficiency.vercel.app/",
    githubUrl: "https://github.com/mukhoplus/cafficiency",
  },
  {
    id: 16,
    title: "묵호 갤러리",
    description: "묵호의 커뮤니티 사이트",
    imageUrl: mukgall,
    projectUrl: "https://mukgall.vercel.app/",
    githubUrl: "https://github.com/fakeengineer333/mukgall",
  },
  {
    id: 17,
    title: "ESPers Portal",
    description: "ESPers 운영위원회 업무 포털 프로토타입",
    imageUrl: espers,
    projectUrl: "https://espers.vercel.app/",
    githubUrl: "https://github.com/mukhoplus/espers-portal",
  },
  {
    id: 18,
    title: "Mukho Harness",
    description: "자체 하네스 엔지니어링 구현체",
    imageUrl: harness,
    projectUrl: "https://github.com/mukhoplus/mukho-harness",
    githubUrl: "https://github.com/mukhoplus/mukho-harness",
  },
  {
    id: 19,
    title: "PDF2HWPX",
    description: "교재 PDF·이미지를 편집 가능한 HWPX로 변환하는 서비스",
    imageUrl: pdf2hwpx,
    projectUrl: "https://pdf2hwpx-bmqu.onrender.com/",
    githubUrl: "https://github.com/mukhoplus/PDF2hwpx",
  },
];
