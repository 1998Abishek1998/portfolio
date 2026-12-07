import { mavorion, upaya } from "../assets/images";
import logo from "../assets/logo.svg";

// Newest first. Keep in sync with resume.html.
export const experiences = [
  {
    title: "Principal Software Engineer",
    company: "Upaya City Cargo",
    icon: upaya,
    iconBg: "#b7e4c7",
    date: "2025 - Present",
    points: [
      "Architected event-driven microservices with gRPC and Kafka for reliable, low-latency communication between servers.",
      "Built a change-data-capture pipeline (PostgreSQL WAL, Debezium, ClickHouse) that feeds near-real-time analytics without impacting the transactional database.",
      "Applied OCR (Tesseract, AWS Textract) and Claude Sonnet in document-processing workflows.",
      "Lead scaling strategy and structured data archiving to keep the platform fast as transaction volume grows.",
      "Mentor developers, lead code reviews and set quality standards across the engineering team.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Upaya City Cargo",
    icon: upaya,
    iconBg: "#b7e4c7",
    date: "Dec 2022 - 2025",
    points: [
      "Built core logistics systems: client app, driver app, billing, report generation, driver matching and sales analytics.",
      "Integrated eSewa and Khalti wallet payments and automated billing data sync with cron jobs, reducing manual reconciliation work.",
      "Refactored database schemas and data structures to make the client apps faster.",
      "Shipped with React, NestJS, Express and Hono, and ran infrastructure on AWS (S3, EC2, CloudWatch, API Gateway).",
    ],
  },
  {
    title: "Web / React Developer",
    company: "Mavorion Systems",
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
    company: "Self-employed, Remote",
    icon: logo,
    iconBg: "#1D2235",
    date: "Apr 2021 - Present",
    points: [
      "Built a B2B e-commerce platform end to end with React, Redux, Node.js/Express, MongoDB and MySQL.",
      "Migrated legacy CSV and Excel data into relational database schemas, and built event-driven backend services for clients.",
    ],
  },
];

// Newest first.
export const education = [
  {
    title: "B.E. in Software Engineering",
    school: "Nepal College of Information and Technology, Lalitpur",
    date: "2017 - 2022",
    subjects: "Major: Web Development. Minor: Database Management Systems.",
  },
];
