// All copy for the v2 design. Facts come from the existing portfolio content
// (Career, Metrics, Education, WhatIDo, projectData); nothing here is new data.

export const BASE = import.meta.env.BASE_URL;

export const person = {
  name: "Prateek Verma",
  role: "AI engineer",
  now: "Research Engineer at Acephale Trading",
  research: "PACT, under review at PAKDD 2027",
  location: "Chicago, IL",
  email: "vermaprateek1109@gmail.com",
  phone: "+1 (217) 480-2642",
  phoneHref: "tel:+12174802642",
  github: "https://github.com/prattkk",
  linkedin: "https://www.linkedin.com/in/prateek-verma11/",
  resume: `${BASE}Prateek_Verma_Resume.pdf`,
};

export const about =
  "AI Engineer with 3+ years of experience building agentic AI systems, LLM-powered data products, and financial data pipelines. Founding engineer on an agent-native investment research platform at Acephale Trading in Chicago. First author of PACT, a multi-agent LLM trading study under review at PAKDD 2027. Previously built RAG systems at Wolters Kluwer and Upsleek Apparels. MS Business Analytics, UIUC (GPA 3.96).";

export const metrics = [
  { value: "25%", label: "Advisory turnaround reduced", detail: "Wolters Kluwer" },
  { value: "32%", label: "Retrieval precision gain", detail: "RAG Semantic Search" },
  { value: "150K+", label: "Records indexed", detail: "Vector Search, Upsleek" },
  { value: "1M+", label: "Records governed", detail: "WNS Global Services" },
  { value: "36", label: "Evaluation checks", detail: "SEC 13F Analysis System" },
  { value: "2x", label: "1st place wins", detail: "Gies Competitions 2026" },
];

export const skills = [
  {
    key: "AI",
    sub: "GenAI · LLM · Agentic Systems",
    text: "Building production AI systems: multi-agent orchestration, RAG pipelines, LLM integrations, evaluation harnesses, and agentic workflows from prototype to deployment.",
    tags: [
      "Agentic AI",
      "Multi-Agent Systems",
      "LangChain",
      "LangGraph",
      "RAG Pipelines",
      "Vector Search",
      "Embeddings",
      "LLM Evaluation",
      "MCP",
      "Claude API",
      "OpenAI API",
      "Prompt Engineering",
    ],
  },
  {
    key: "BUILD",
    sub: "Engineering · Cloud · Analytics",
    text: "Full-stack engineering and data infrastructure: Python, FastAPI, React, financial data pipelines, and cloud pipelines on AWS and Azure.",
    tags: [
      "Python (FastAPI, Pandas, Polars)",
      "React + TypeScript",
      "SQL (PostgreSQL, SQLite)",
      "DuckDB",
      "Dagster",
      "dbt",
      "Docker",
      "AWS (Kinesis, Lambda, S3, Glue)",
      "Azure",
      "Power BI",
      "Tableau",
    ],
  },
];

export const experience = [
  {
    dates: "Aug 2026 – Present",
    company: "Acephale Trading LLC",
    place: "Chicago, IL",
    role: "Research Engineer",
    text: "Founding engineer on an agent-native investment research platform at a Chicago principal investment firm. Design and build standalone data products shipped as versioned Python packages, LLM-based document extraction that converts unstructured financial documents into structured JSON validated through blind holdout evaluations and accuracy gates, and automated research and alerting workflows that connect third-party data providers through MCP.",
  },
  {
    dates: "Jan 2026 – May 2026",
    company: "Bosch Power Tools",
    place: "Champaign, IL",
    role: "AI Engineer (Client Practicum)",
    text: "Built an AI-enabled B2B customer validation system with Python FastAPI, React, and TypeScript that automates registration approvals through a multi-gate verification engine. Added human-in-the-loop admin review and automated email notifications, replacing a manual email-based approval process. Delivered end to end as a two-person team, from requirements to a live client demo.",
  },
  {
    dates: "Aug 2025 – Dec 2025",
    company: "Wolters Kluwer",
    place: "Champaign, IL",
    role: "AI Engineer (Client Practicum)",
    text: "Architected a Proactive AI Advisory System using GenAI, LLM pipelines, and prompt orchestration to shift tax/audit workflows from reactive Q&A to real-time strategic guidance. Designed AI advisory workflows mapping user intents, document triggers, and risk signals across 500+ client accounts, reducing advisory turnaround by 25%. Benchmarked Harvey AI, CoCounsel, and MindBridge to define explainability requirements and responsible AI adoption standards.",
  },
  {
    dates: "Oct 2024 – Jun 2025",
    company: "Upsleek Apparels Pvt Ltd",
    place: "Noida, India",
    role: "AI/ML Engineer",
    text: "Engineered GenAI and RAG search workflows using LangChain, Hugging Face Sentence-BERT embeddings, and Pinecone vector indexes, enabling semantic search across 150K+ product, customer, inventory, and merchandising records. Improved product search and retrieval precision by 32% with hybrid keyword and dense-vector search, and integrated semantic search endpoints with Salesforce CRM REST APIs to speed up product, customer, and order lookups.",
  },
  {
    dates: "May 2022 – Oct 2024",
    company: "WNS Global Services",
    place: "Bengaluru, India",
    role: "Senior Associate",
    text: "Promoted twice in 2.5 years; engineered Python and SQL predictive pipelines to identify data quality issues, SLA exceptions, and exception patterns. Applied statistical anomaly detection and root-cause analysis, reducing manual reporting workload by 30% across 10+ departments. Implemented enterprise data governance in Collibra across 1M+ records ensuring regulatory compliance and audit-readiness.",
  },
];

export const education = [
  {
    dates: "2025 – 2026 · STEM",
    school: "University of Illinois Urbana-Champaign",
    college: "Gies College of Business",
    degree: "M.S. in Business Analytics",
    score: "GPA: 3.96 / 4.0",
    tags: [
      "Data Engineering (AWS)",
      "Supply Chain Analytics",
      "Marketing Analytics",
      "Business Strategy",
    ],
  },
  {
    dates: "2019 – 2023",
    school: "Chitkara University",
    college: "India",
    degree: "B.E. in Computer Science Engineering",
    score: "CGPA: 9.91 / 10.0",
    tags: [
      "Data Structures & Algorithms",
      "Database Management",
      "Object-Oriented Programming",
      "Software Engineering",
      "Machine Learning",
      "Computer Networks",
    ],
  },
];

export type NodeKind = "in" | "core" | "check" | "out";
export interface PipeNode {
  t: string; // title
  s?: string; // subtitle
  k?: NodeKind;
}
export interface CardInfo {
  id: string; // matches projectData id
  kicker: string;
  title: string;
  blurb: string;
  color: string;
  nodes: PipeNode[];
  stats: { label: string; value: string }[];
}

// Featured cards. Diagram steps and stats are taken from each project's
// existing "What I did", "Key insights" and "Outcome" text.
export const featured: CardInfo[] = [
  {
    id: "pact",
    kicker: "First author, research",
    title: "PACT: Protocols for Agent Coordination in Trading",
    blurb:
      "A study of coordination protocols for teams of LLM trading agents, built in Python on the Claude API and evaluated through backtesting.",
    color: "coral",
    nodes: [
      { t: "LLM agents", s: "Claude API", k: "in" },
      { t: "Protocol", s: "how agents coordinate", k: "core" },
      { t: "Team trades", s: "multi-agent", k: "in" },
      { t: "Backtest", s: "evaluation", k: "check" },
      { t: "Findings", s: "which protocols work", k: "out" },
    ],
    stats: [
      { label: "under review at", value: "PAKDD 2027" },
      { label: "authorship", value: "1st author" },
    ],
  },
  {
    id: "13f-positioning-agent",
    kicker: "Financial data, LLM agents",
    title: "Institutional Positioning Agent: SEC 13F Analysis System",
    blurb:
      "An SEC 13F pipeline with EDGAR ingestion, OpenFIGI CUSIP-to-ticker resolution, and an evaluation harness that enforces point-in-time correctness.",
    color: "mint",
    nodes: [
      { t: "SEC EDGAR", s: "13F filings", k: "in" },
      { t: "Ingestion", s: "Python", k: "core" },
      { t: "OpenFIGI", s: "CUSIP to ticker", k: "in" },
      { t: "Eval harness", s: "36 checks", k: "check" },
      { t: "SQLite", s: "point-in-time", k: "in" },
      { t: "FastAPI + React", s: "served to the UI", k: "out" },
    ],
    stats: [
      { label: "evaluation checks", value: "36" },
      { label: "correctness", value: "Point-in-time" },
    ],
  },
  {
    id: "magelli-scout",
    kicker: "Agentic AI, 1st place",
    title: "Magelli Scout: a 6-agent hiring intelligence system",
    blurb:
      "Reads job postings as capability gap signals, scores prospects with a deterministic rubric, and delivers an automated weekly brief with no manual triggers.",
    color: "sky",
    nodes: [
      { t: "Job postings", s: "ingestion", k: "in" },
      { t: "Gap scoring", s: "capability gaps", k: "core" },
      { t: "Ranking", s: "64 prospects", k: "in" },
      { t: "Power BI", s: "dashboard update", k: "check" },
      { t: "Weekly brief", s: "Power Automate", k: "out" },
    ],
    stats: [
      { label: "Gies AI Buildathon 2026", value: "1st place" },
      { label: "weekly brief delivered in", value: "< 30 s" },
    ],
  },
  {
    id: "short-alpha",
    kicker: "Fintech, multi-agent AI",
    title: "Short-Alpha Intelligence Pod",
    blurb:
      "A 4-agent architecture that combines institutional news, retail sentiment, and short interest into a composite signal for short squeeze setups.",
    color: "lilac",
    nodes: [
      { t: "News", s: "NewsAPI", k: "in" },
      { t: "Sentiment", s: "VADER, retail", k: "core" },
      { t: "Short interest", s: "analytics", k: "in" },
      { t: "Noise score", s: "0.4 news + 0.6 retail", k: "check" },
      { t: "Alerts", s: "composite signal", k: "out" },
    ],
    stats: [
      { label: "fidelity score", value: "77.9 / 100" },
      { label: "tickers with significant signal", value: "3 of 5" },
    ],
  },
  {
    id: "hedge-fund-war-room",
    kicker: "Multi-agent investment intelligence",
    title: "Hedge Fund War Room",
    blurb:
      "Agents modeled on five hedge fund archetypes decode 13F filings and write positioning memos under a $120/bbl oil shock.",
    color: "butter",
    nodes: [
      { t: "13F + news", s: "public filings", k: "in" },
      { t: "5 fund agents", s: "one per archetype", k: "core" },
      { t: "Memos", s: "positioning", k: "in" },
      { t: "Overlap", s: "cross-fund positions", k: "check" },
      { t: "Signals", s: "crowded longs, divergence", k: "out" },
    ],
    stats: [
      { label: "fund archetypes simulated", value: "5" },
      { label: "oil shock scenario", value: "$120/bbl" },
    ],
  },
  {
    id: "urbanfleet",
    kicker: "Data engineering, cloud",
    title: "UrbanFleet AWS Pipeline",
    blurb:
      "A 4-phase real-time fleet tracking pipeline on AWS, from event ingestion to SQL analytics on an S3 data lake.",
    color: "pink",
    nodes: [
      { t: "Kinesis", s: "event ingestion", k: "in" },
      { t: "Lambda", s: "transform, route", k: "core" },
      { t: "S3 data lake", s: "raw + processed", k: "in" },
      { t: "Step Functions", s: "orchestration", k: "check" },
      { t: "Glue", s: "ETL", k: "in" },
      { t: "Athena", s: "SQL analytics", k: "out" },
    ],
    stats: [
      { label: "pipeline phases", value: "4" },
      { label: "estimated query cost cut", value: "60%" },
    ],
  },
];

// Remaining projects, shown as rows under the featured cards.
export const moreIds = [
  "second-opinion",
  "wolters-kluwer",
  "spotify-barcelona",
  "project-nexus",
];
