import {
  antdesign,
  django,
  docker,
  express,
  firebase,
  git,
  go,
  googlecloud,
  javascript,
  kafka,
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
import { aws, nest, nuxt, sql, vue } from "../assets/images";

interface SkillGroup {
  title: string;
  shipped: string;
  skills: { name: string; imageUrl: string }[];
  more: string[];
}

export const skillGroups: SkillGroup[] = [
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
    more: [
      "gRPC",
      "Gin-Gonic",
      "Hono",
      "REST APIs",
      "WebSockets",
      "Caching",
      "Queuing",
      "Cron jobs",
    ],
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
    title: "Payments",
    shipped: "Digital wallet payments, billing and reconciliation for a logistics platform.",
    skills: [],
    more: ["eSewa", "Khalti", "Billing systems", "Financial reconciliation"],
  },
];

export const aiSkills = {
  title: "Agentic AI & AI Models",
  topics: [
    {
      name: "Agentic AI",
      info: "Multi-step workflows orchestrated with n8n, where AI models and tools each handle a step.",
      tools: ["Agentic workflows", "n8n"],
    },
    {
      name: "AI models",
      info: "Claude Sonnet inside document-processing workflows, and other models through third-party LLM APIs.",
      tools: ["Claude Sonnet", "LLM APIs"],
    },
    {
      name: "Document AI",
      info: "OCR that turns scanned documents into text the rest of the workflow can use.",
      tools: ["Tesseract", "Amazon Textract"],
    },
  ],
};
