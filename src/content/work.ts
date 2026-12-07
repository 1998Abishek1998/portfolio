import { beachresort, trelloclone, winklemedia } from "../assets/images/projects";

// x and y are percentages of the diagram box.
const nodes = {
  client: {
    name: "Client app",
    x: 20,
    y: 7,
    detail:
      "Where customers use the platform. I design and maintain it as one of the core logistics systems.",
    tech: ["React"],
  },
  driver: {
    name: "Driver app",
    x: 80,
    y: 7,
    detail:
      "Where drivers work with deliveries. I design and maintain it as one of the core logistics systems.",
    tech: ["NestJS", "Hono"],
  },
  services: {
    name: "Core services",
    x: 50,
    y: 28,
    detail:
      "The server side of the platform, split into microservices. I architected them to be event-driven.",
    tech: ["NestJS", "Gin-Gonic", "Hono"],
  },
  documents: {
    name: "Document processing",
    x: 16,
    y: 28,
    detail: "I applied OCR and Claude Sonnet inside document-processing workflows.",
    tech: ["Tesseract", "AWS Textract", "Claude Sonnet"],
  },
  wallets: {
    name: "eSewa / Khalti",
    x: 84,
    y: 28,
    detail: "I integrated both digital wallets, so customers can pay with what they already use.",
    tech: ["eSewa", "Khalti"],
  },
  matching: {
    name: "Driver matching",
    x: 16,
    y: 50,
    detail: "The engine that connects delivery requests with drivers.",
    tech: ["Node.js", "NestJS"],
  },
  bus: {
    name: "Kafka + gRPC",
    x: 50,
    y: 50,
    detail:
      "How services talk to each other. I used both for reliable, low-latency server-to-server communication.",
    tech: ["Kafka", "gRPC"],
  },
  billing: {
    name: "Billing + cron jobs",
    x: 84,
    y: 50,
    detail:
      "I automated billing data sync with scheduled jobs, which reduced manual reconciliation work.",
    tech: ["Cron", "Billing"],
  },
  postgres: {
    name: "PostgreSQL",
    x: 50,
    y: 72,
    detail:
      "The transactional database. I led schema refactoring, scaling strategy and data archiving to keep it fast as volume grew.",
    tech: ["PostgreSQL", "Schema design", "Data archiving"],
  },
  debezium: {
    name: "Debezium (CDC)",
    x: 20,
    y: 93,
    detail:
      "Reads changes from the PostgreSQL write-ahead log, so analytics gets its data without impacting the transactional database.",
    tech: ["Debezium", "PostgreSQL WAL"],
  },
  clickhouse: {
    name: "ClickHouse analytics",
    x: 80,
    y: 93,
    detail: "Receives the replicated changes and serves near-real-time analytics.",
    tech: ["ClickHouse"],
  },
};

export type NodeId = keyof typeof nodes;

const edges: [NodeId, NodeId][] = [
  ["client", "services"],
  ["driver", "services"],
  ["services", "documents"],
  ["services", "bus"],
  ["bus", "matching"],
  ["bus", "billing"],
  ["billing", "wallets"],
  ["matching", "postgres"],
  ["billing", "postgres"],
  ["postgres", "debezium"],
  ["debezium", "clickhouse"],
];

export const architecture = { nodes, edges };

export const caseStudies = [
  {
    title: "Real-time analytics pipeline",
    problem:
      "Analytics needed fresh data, without slowing down the database that runs the business.",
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
    result:
      "Less manual reconciliation work, and customers can pay with the wallets they already use.",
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
