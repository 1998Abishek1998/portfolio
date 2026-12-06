import { nuxt, vue, nest, aws, sql, mavorion, upaya } from "../assets/images";
import { trelloclone, beachresort, winklemedia } from '../assets/images/projects';
import {
  css,
  express,
  git,
  github,
  html,
  javascript,
  linkedin,
  mongodb,
  motion,
  mui,
  nextjs,
  nodejs,
  react,
  redux,
  sass,
  tailwindcss,
  typescript
} from "../assets/icons";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "project",
    title: "Project",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

export const email = "timabishek98@gmail.com";

export const skillGroups = [
  {
    title: "Frontend",
    shipped: "Logistics and MIS web apps in React, Redux-Saga and Ant Design, plus team projects in Vue 2 and Vue 3.",
    skills: [
      { name: "React", imageUrl: react },
      { name: "Redux", imageUrl: redux },
      { name: "Next.js", imageUrl: nextjs },
      { name: "Vue.js", imageUrl: vue },
      { name: "Nuxt", imageUrl: nuxt },
      { name: "TypeScript", imageUrl: typescript },
      { name: "JavaScript", imageUrl: javascript },
      { name: "HTML", imageUrl: html },
      { name: "CSS", imageUrl: css },
      { name: "Sass", imageUrl: sass },
      { name: "Tailwind CSS", imageUrl: tailwindcss },
      { name: "Material UI", imageUrl: mui },
      { name: "Framer Motion", imageUrl: motion },
    ],
  },
  {
    title: "Backend",
    shipped: "Four NestJS services, and the server side of client and driver apps, billing, reports and driver matching.",
    skills: [
      { name: "Node.js", imageUrl: nodejs },
      { name: "NestJS", imageUrl: nest },
      { name: "Express", imageUrl: express },
    ],
  },
  {
    title: "Cloud & DevOps",
    shipped: "EC2, ECS, S3, API Gateway, VPC, CloudWatch and Textract, with Docker and scheduled jobs.",
    skills: [
      { name: "Amazon Web Services", imageUrl: aws },
      { name: "Git", imageUrl: git },
    ],
  },
  {
    title: "Data",
    shipped: "A MySQL schema rewrite with scheduled data migrations, and seven MongoDB-backed applications.",
    skills: [
      { name: "MySQL", imageUrl: sql },
      { name: "MongoDB", imageUrl: mongodb },
    ],
  },
];

// Newest first.
export const experiences = [
  {
    title: "Principal Software Engineer",
    company_name: "Upaya",
    icon: upaya,
    iconBg: "#b7e4c7",
    date: "Jan 2023 - Present",
    points: [
      "Promoted from Full Stack Developer to Principal Software Engineer in 2025.",
      "Built the server side of a logistics platform: client app, driver app, billing, report generation and sales analysis.",
      "Built the driver matching engine that connects delivery requests with drivers.",
      "Integrated eSewa and Khalti wallet payments.",
      "Automated billing and data migrations with scheduled cron jobs.",
      "Rewrote database schemas and data structures to make client apps faster.",
      "Ship with React, Express, NestJS and Hono on AWS, using Docker, caching and Textract.",
      "Review code and work with design, product and operations teams.",
    ],
  },
  {
    title: "Web Developer",
    company_name: "Mavorion",
    icon: mavorion,
    iconBg: "#fbc3bc",
    date: "Jan 2022 - Dec 2022",
    points: [
      "Built and maintained web applications with React, Ant Design and Redux-Saga.",
      "Led the logistics app for a quarter, through its deployment.",
      "Delivered responsive, cross-browser interfaces.",
      "Worked with AWS S3, EC2, CloudWatch and CI/CD.",
    ],
  },
  {
    title: "Web Developer Intern",
    company_name: "Mavorion",
    icon: mavorion,
    iconBg: "#accbe1",
    date: "Aug 2021 - Dec 2021",
    points: [
      "Trained on an MIS system and a logistics system, applying prior MERN stack experience to React work.",
    ],
  },
];

export const currentlyExploring = "Kafka, Kubernetes, and deploying and scaling applications";

export const socialLinks = [
  {
    name: 'GitHub',
    iconUrl: github,
    link: 'https://github.com/1998Abishek1998',
  },
  {
    name: 'LinkedIn',
    iconUrl: linkedin,
    link: 'https://www.linkedin.com/in/abishek-timsina-795a89220/',
  }
];

export const caseStudies = [
  {
    title: "Driver matching engine",
    problem: "A delivery request is only useful once the right driver has it.",
    flow: ["Client app", "API", "Matching engine", "Driver app"],
    work: "Built the matching engine and the server side of the two apps it connects.",
    result: "Customers and drivers work through one connected system.",
    tech: ["Node.js", "NestJS", "MySQL"],
  },
  {
    title: "Billing and wallet payments",
    problem: "Customers need accurate bills on schedule, and a local way to pay.",
    flow: ["Client app", "Billing system", "eSewa / Khalti"],
    work: "Built the billing system, moved recurring billing into cron jobs and integrated both wallets.",
    result: "Billing runs on a schedule, and customers can pay with the wallets they already use.",
    tech: ["Node.js", "Cron", "eSewa", "Khalti"],
  },
  {
    title: "Database schema rewrite",
    problem: "The original data structure was slowing down the apps that read from it.",
    flow: ["Old schema", "Migration jobs", "New schema", "Client apps"],
    work: "Redesigned the schemas around what the apps read, and moved data across with scheduled jobs.",
    result: "A faster, smoother experience in the client apps.",
    tech: ["MySQL", "Cron", "Caching"],
  },
];

export const projects = [
  {
    id: 1,
    title: "WinkleMedia",
    img: winklemedia,
    desc: "Social platform for companies by Abishek Timsina: company registration, posts and comments, built on the open-source talkhouse chat and video call app.",
    tech: ["React", "TypeScript", "Node.js", "MongoDB", "Socket.io", "WebRTC"],
    gitUrl: "https://github.com/1998Abishek1998/Final",
    liveUrl: "",
  },
  {
    id: 2,
    title: "Trello Clone",
    img: trelloclone,
    desc: "Task boards with user accounts and dark mode.",
    tech: ["Nuxt", "Vue 3", "Tailwind CSS"],
    gitUrl: "",
    liveUrl: "https://trello-clone-1.vercel.app/",
  },
  {
    id: 3,
    title: "Beach Resort",
    img: beachresort,
    desc: "Room browser that filters by type, guests, price, size and extras.",
    tech: ["React", "React Router", "styled-components"],
    gitUrl: "https://github.com/1998Abishek1998/react-beach-resort-room",
    liveUrl: "https://react-beach-resort-room-3lni.vercel.app/",
  },
];
