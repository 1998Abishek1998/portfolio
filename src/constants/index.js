import { nuxt, vue, nest, aws, sql, mavorion, upaya } from "../assets/images";
import { trelloclone, beachresort, winklemedia } from '../assets/images/projects';
import logo from "../assets/logo.svg";
import {
  antdesign,
  django,
  docker,
  express,
  firebase,
  git,
  github,
  go,
  googlecloud,
  javascript,
  kafka,
  linkedin,
  mariadb,
  mongodb,
  mui,
  nextjs,
  nodejs,
  postgresql,
  python,
  react,
  redux,
  sass,
  tailwindcss,
  typescript,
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
    title: "Languages",
    shipped: "From web interfaces to backend services.",
    skills: [
      { name: "TypeScript", imageUrl: typescript },
      { name: "JavaScript", imageUrl: javascript },
      { name: "Go", imageUrl: go },
      { name: "Python", imageUrl: python },
    ],
    more: [],
  },
  {
    title: "Frontend",
    shipped: "Client-facing logistics apps, responsive and cross-browser.",
    skills: [
      { name: "React", imageUrl: react },
      { name: "Next.js", imageUrl: nextjs },
      { name: "Vue.js", imageUrl: vue },
      { name: "Nuxt", imageUrl: nuxt },
      { name: "Redux", imageUrl: redux },
      { name: "Tailwind CSS", imageUrl: tailwindcss },
      { name: "Sass", imageUrl: sass },
      { name: "Material UI", imageUrl: mui },
      { name: "Ant Design", imageUrl: antdesign },
    ],
    more: ["Redux Toolkit", "Redux Thunk", "Redux-Saga"],
  },
  {
    title: "Backend & Architecture",
    shipped: "Event-driven microservices for a logistics platform, talking over gRPC and Kafka.",
    skills: [
      { name: "Node.js", imageUrl: nodejs },
      { name: "NestJS", imageUrl: nest },
      { name: "Express", imageUrl: express },
      { name: "Django", imageUrl: django },
      { name: "Kafka", imageUrl: kafka },
    ],
    more: ["gRPC", "Gin-Gonic", "Hono", "REST APIs", "WebSockets", "Caching", "Queuing", "Cron jobs"],
  },
  {
    title: "Data",
    shipped: "A change-data-capture pipeline that feeds near-real-time analytics.",
    skills: [
      { name: "PostgreSQL", imageUrl: postgresql },
      { name: "MySQL", imageUrl: sql },
      { name: "MariaDB", imageUrl: mariadb },
      { name: "MongoDB", imageUrl: mongodb },
    ],
    more: ["ClickHouse", "Debezium (CDC)", "Schema design", "Migrations", "Performance tuning"],
  },
  {
    title: "Cloud & DevOps",
    shipped: "Core infrastructure run on AWS in production.",
    skills: [
      { name: "Amazon Web Services", imageUrl: aws },
      { name: "Google Cloud", imageUrl: googlecloud },
      { name: "Firebase", imageUrl: firebase },
      { name: "Docker", imageUrl: docker },
      { name: "Git", imageUrl: git },
    ],
    more: ["S3", "EC2", "CloudWatch", "API Gateway", "CI/CD", "PM2"],
  },
  {
    title: "Payments, AI & Automation",
    shipped: "Wallet payments and billing, plus document processing with OCR and Claude.",
    skills: [
    ],
    more: ["eSewa", "Khalti", "Billing systems", "Reconciliation", "Claude Sonnet", "Tesseract OCR", "Amazon Textract", "LLM APIs", "n8n"],
  },
];

// Newest first. Keep in sync with resume.html.
export const experiences = [
  {
    title: "Principal Software Engineer",
    company_name: "Upaya City Cargo",
    icon: upaya,
    iconBg: "#b7e4c7",
    date: "Dec 2022 - Present",
    points: [
      "Promoted from Software Engineer to Principal Software Engineer in 2025.",
      "Design and maintain core logistics systems (client app, driver app, billing, reports, driver matching and sales analytics) with React, NestJS, Gin-Gonic and Hono.",
      "Built a change-data-capture pipeline (PostgreSQL WAL, Debezium, ClickHouse) that feeds near-real-time analytics without impacting the transactional database.",
      "Architected event-driven microservices with gRPC and Kafka for reliable, low-latency communication between servers.",
      "Integrated eSewa and Khalti wallet payments and automated billing data sync with cron jobs, reducing manual reconciliation work.",
      "Applied OCR (Tesseract, AWS Textract) and Claude Sonnet in document-processing workflows, and operate core infrastructure on AWS.",
      "Led schema refactoring, scaling strategy and data archiving to keep the platform fast as transaction volume grew.",
      "Mentor developers, lead code reviews and set quality standards across the engineering team.",
    ],
  },
  {
    title: "Web / React Developer",
    company_name: "Mavorion Systems",
    icon: mavorion,
    iconBg: "#fbc3bc",
    date: "Oct 2021 - Dec 2022",
    points: [
      "Developed and maintained a logistics web application with React, Redux-Saga, Sass and Ant Design.",
      "Led the deployment phase of the product, managing release cycles and production readiness checks.",
      "Built responsive, cross-browser UIs and worked with AWS (S3, EC2, CloudWatch) in production.",
    ],
  },
  {
    title: "Freelance Full Stack Developer",
    company_name: "Self-employed, Remote",
    icon: logo,
    iconBg: "#1D2235",
    date: "Apr 2021 - Present",
    points: [
      "Built a B2B e-commerce platform end to end with React, Redux, Node.js/Express, MongoDB and MySQL.",
      "Migrated legacy CSV and Excel data into relational database schemas, and built event-driven backend services for clients.",
    ],
  },
];

export const education = "B.E. in Software Engineering, Nepal College of Information and Technology, 2017 - 2022";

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
    title: "Real-time analytics pipeline",
    problem: "Analytics needed fresh data, without slowing down the database that runs the business.",
    flow: ["PostgreSQL WAL", "Debezium", "ClickHouse", "Analytics"],
    work: "Built a change-data-capture pipeline that replicates changes out of the transactional database.",
    result: "Near-real-time analytics with no impact on the transactional database.",
    tech: ["PostgreSQL", "Debezium", "ClickHouse"],
  },
  {
    title: "Driver matching engine",
    problem: "A delivery request is only useful once the right driver has it.",
    flow: ["Client app", "API", "Matching engine", "Driver app"],
    work: "Built the matching engine and the server side of the two apps it connects.",
    result: "Customers and drivers work through one connected system.",
    tech: ["Node.js", "NestJS"],
  },
  {
    title: "Billing and wallet payments",
    problem: "Customers need accurate bills on schedule, and a local way to pay.",
    flow: ["Client app", "Billing system", "eSewa / Khalti"],
    work: "Built the billing system, automated billing data sync with cron jobs and integrated both wallets.",
    result: "Less manual reconciliation work, and customers can pay with the wallets they already use.",
    tech: ["Node.js", "Cron", "eSewa", "Khalti"],
  },
  {
    title: "Database schema rewrite",
    problem: "Growing transaction volume puts pressure on the original data structure.",
    flow: ["Old schema", "Migration jobs", "New schema", "Client apps"],
    work: "Led the schema refactoring, scaling strategy and structured data archiving.",
    result: "The platform stayed fast as transaction volume grew.",
    tech: ["Schema design", "Migrations", "Data archiving"],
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
