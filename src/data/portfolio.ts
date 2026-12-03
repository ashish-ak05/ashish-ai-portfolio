export interface ContactLinks {
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  resumePath: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  boardOrUniversity?: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  aboutSummary: string;
  profileImagePath: string;
  location: string;
  availability: string;
  education: EducationItem[];
  contact: ContactLinks;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  shortName: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  relatedSystemId?: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: "client" | "edge" | "orchestration" | "data" | "ai";
  tech: string;
  protocolBadge?: string;
  latencyBadge?: string;
  detail: string;
}

export interface ArchitectureFlow {
  fromNodeId: string;
  toNodeId: string;
  from: string;
  to: string;
  protocol: string;
  latency?: string;
  description: string;
}

export interface SchemaSnippet {
  id: string;
  title: string;
  filename: string;
  language: "typescript" | "javascript" | "json";
  description: string;
  code: string;
}

export interface ArchitecturalTradeoff {
  topic: string;
  decision: string;
  alternativeRejected: string;
  rationale: string;
}

export interface SystemPreviewMetric {
  label: string;
  value: string;
  accent?: "emerald" | "cyan" | "neutral";
}

export interface SystemEndpoint {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "WEBHOOK" | "QUERY" | "MUTATION";
  path: string;
  auth: string;
  purpose: string;
}

export interface FeaturedSystem {
  id: string;
  anchorId: string;
  slug: string;
  title: string;
  classification: string;
  tagline: string;
  summary: string;
  githubUrl: string;
  stack: string[];
  pipelineHighlights: string[];
  previewMetrics: SystemPreviewMetric[];
  previewSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  architecture: {
    overview: string;
    nodes: ArchitectureNode[];
    flows: ArchitectureFlow[];
  };
  schemas: SchemaSnippet[];
  endpoints: SystemEndpoint[];
  tradeoffs: ArchitecturalTradeoff[];
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export interface LeadershipItem {
  id: string;
  title: string;
  organization: string;
  scope: string;
  highlights: string[];
  metrics: string[];
}

export interface PortfolioData {
  personal: PersonalInfo;
  experience: ExperienceItem[];
  featuredSystems: FeaturedSystem[];
  skills: SkillGroup[];
  leadership: LeadershipItem[];
}

export interface PortfolioRAGChunk {
  id: string;
  section: string;
  anchorId: string;
  title: string;
  content: string;
  keywords: string[];
}

export const PORTFOLIO_DATA: PortfolioData = {
  personal: {
    name: "Ashish Kumar",
    role: "Full-Stack Software Engineer & AI Systems Builder",
    tagline:
      "Designing real-time full-stack architectures, decoupled LLM orchestration pipelines, and resilient web systems.",
    aboutSummary:
      "I'm Ashish Kumar, a Computer Science Engineering graduate from Bharati Vidyapeeth's College of Engineering (GGSIPU), New Delhi, passionate about architecting resilient full-stack applications and AI-driven workflows. During my internship at DRDO's Solid State Physics Laboratory (SSPL), I designed and built an end-to-end AI Mock Interview Platform integrating Next.js, Convex, n8n, and Gemini AI. Beyond system design and DSA in Java/C++, I've led 200+ volunteers as NSS Head Boy and managed large-scale technical events—bringing both engineering rigor and ownership to every product I ship.",
    profileImagePath: "/ashish-profile.jpg",
    location: "New Delhi, India",
    availability: "B.Tech CSE '26 • Open to Full-Stack & AI Systems Roles",
    education: [
      {
        id: "edu-bvcoe",
        degree: "B.Tech in Computer Science Engineering",
        institution: "Bharati Vidyapeeth's College of Engineering",
        boardOrUniversity: "GGSIPU",
        location: "New Delhi",
        period: "Aug 2022 – May 2026",
      },
      {
        id: "edu-school",
        degree: "Senior Secondary (12th CBSE)",
        institution: "Govt. Boys Sr. Sec. School, East of Loni Road",
        boardOrUniversity: "CBSE",
        location: "New Delhi",
        period: "2020",
      },
    ],
    contact: {
      email: "6870ashishkumar@gmail.com",
      phone: "+91 9599867269",
      github: "https://github.com/ashish-ak05",
      linkedin: "https://linkedin.com/in/ashish-ak05/",
      resumePath: "/Ashish_Kumar_Resume.pdf",
    },
  },

  experience: [
    {
      id: "exp-drdo",
      organization: "Solid State Physics Laboratory (DRDO)",
      shortName: "DRDO — SSPL",
      role: "Web Development Intern",
      period: "Jan 2026 – Apr 2026",
      location: "New Delhi",
      summary:
        "Engineered backend and AI evaluation workflows for an interactive mock interview system, demonstrating end-to-end architecture to DRDO scientists.",
      highlights: [
        "Engineered backend architecture with Next.js, Clerk, and Convex for auth and interview session tracking.",
        "Designed Convex schemas and ImageKit pipelines for persistent resume storage.",
        "Presented the end-to-end AI evaluation architecture to DRDO scientists.",
      ],
      stack: ["Next.js", "TypeScript", "Clerk", "Convex", "ImageKit", "n8n", "Gemini AI"],
      relatedSystemId: "system-mock-interview",
    },
    {
      id: "exp-cimsme",
      organization: "Chamber of India MSME (CIMSME)",
      shortName: "CIMSME",
      role: "Frontend Development Intern",
      period: "Jun 2024 – Jul 2024",
      location: "New Delhi",
      summary:
        "Delivered responsive frontend interfaces and collaborated inside agile UI/UX review cycles.",
      highlights: [
        "Refined responsive UI components using HTML, CSS, and JavaScript.",
        "Collaborated in agile engineering workflows and UI/UX code reviews.",
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    },
  ],

  featuredSystems: [
    {
      id: "system-mock-interview",
      anchorId: "system-mock-interview",
      slug: "ai-mock-interview-platform",
      title: "AI-Powered Mock Interview Platform",
      classification: "Flagship / DRDO Prototype",
      tagline:
        "Event-driven AI interview engine combining real-time Convex sync, n8n async Gemini orchestration, and live voice capture.",
      summary:
        "Architected a full-stack interview preparation and evaluation platform featuring resume/JD parsing, decoupled n8n + Gemini AI question generation and grading, real-time Web Speech API voice-to-text capture, and an interactive analytics dashboard.",
      githubUrl: "https://github.com/ashish-ak05",
      stack: [
        "Next.js",
        "TypeScript",
        "Convex",
        "Clerk",
        "ImageKit",
        "n8n",
        "Gemini AI",
        "Web Speech API",
      ],
      pipelineHighlights: [
        "Resume & Job Description parsing pipeline backed by ImageKit persistent storage",
        "n8n webhook decoupling for asynchronous Gemini AI question generation & structured grading",
        "Web Speech API real-time voice-to-text transcript capture during live sessions",
        "Interactive analytics dashboard with live Convex query subscriptions",
      ],
      previewMetrics: [
        { label: "Sync Model", value: "Convex Reactive", accent: "emerald" },
        { label: "AI Orchestration", value: "n8n + Gemini", accent: "cyan" },
        { label: "Voice Capture", value: "Web Speech API", accent: "neutral" },
        { label: "Auth & Media", value: "Clerk + ImageKit", accent: "neutral" },
      ],
      previewSteps: [
        {
          step: "01",
          title: "Ingest & Authenticate",
          detail:
            "Clerk verifies candidate identity; resume PDF is persisted via ImageKit and parsed against target JD metadata.",
        },
        {
          step: "02",
          title: "Async Question Synthesis",
          detail:
            "Next.js dispatches a webhook to n8n, which runs Gemini AI prompt workflows and writes tailored questions into Convex.",
        },
        {
          step: "03",
          title: "Voice Capture & Grading",
          detail:
            "Browser Web Speech API streams live transcripts per turn; n8n scores responses via Gemini AI and updates evaluations in real time.",
        },
      ],
      architecture: {
        overview:
          "Decouples heavy LLM inference from Next.js request lifecycles using n8n webhooks while keeping the UI instantly reactive through Convex WebSocket subscriptions.",
        nodes: [
          {
            id: "client",
            label: "Client (Next.js + Web Speech)",
            layer: "client",
            tech: "Next.js, TypeScript, Web Speech API",
            protocolBadge: "Browser Audio Stream",
            latencyBadge: "< 30ms local STT",
            detail:
              "Captures candidate audio transcripts in real time via Web Speech API and subscribes to reactive Convex queries without manual polling.",
          },
          {
            id: "auth-media",
            label: "Auth & Media (Clerk + ImageKit)",
            layer: "edge",
            tech: "Clerk + ImageKit",
            protocolBadge: "JWT / CDN Upload",
            latencyBadge: "~90ms edge auth",
            detail:
              "Handles authenticated session boundaries via Clerk and persistent resume PDF storage with CDN-backed ImageKit URLs.",
          },
          {
            id: "n8n",
            label: "Orchestration (n8n Webhook + Retry)",
            layer: "orchestration",
            tech: "n8n Webhooks & Retries",
            protocolBadge: "HTTPS Async Webhook",
            latencyBadge: "Non-blocking ACK",
            detail:
              "Receives async triggers for question generation and answer grading, isolating LLM latency and retry logic outside Next.js.",
          },
          {
            id: "gemini",
            label: "LLM (Gemini 2.5 Flash)",
            layer: "ai",
            tech: "Gemini AI",
            protocolBadge: "Structured JSON Prompt",
            latencyBadge: "~1.2s–2.4s async",
            detail:
              "Parses resume/JD context, generates role-specific questions, and produces rubric-aligned scores and feedback.",
          },
          {
            id: "convex",
            label: "Reactive DB (Convex)",
            layer: "data",
            tech: "Convex Tables & Mutations",
            protocolBadge: "WebSocket Sync",
            latencyBadge: "< 50ms live push",
            detail:
              "Stores interviews, sessions, and AI evaluations; pushes real-time deltas directly to connected client analytics views.",
          },
        ],
        flows: [
          {
            fromNodeId: "client",
            toNodeId: "auth-media",
            from: "Client (Next.js + Web Speech)",
            to: "Auth & Media (Clerk + ImageKit)",
            protocol: "Browser Audio Stream / JWT",
            latency: "~90ms",
            description: "Authenticates candidate session and uploads resume PDF to ImageKit.",
          },
          {
            fromNodeId: "auth-media",
            toNodeId: "n8n",
            from: "Auth & Media (Clerk + ImageKit)",
            to: "Orchestration (n8n Webhook + Retry)",
            protocol: "HTTPS Async Webhook",
            latency: "< 120ms ACK",
            description: "Dispatches verified resume URL & JD payload for non-blocking orchestration.",
          },
          {
            fromNodeId: "n8n",
            toNodeId: "gemini",
            from: "Orchestration (n8n Webhook + Retry)",
            to: "LLM (Gemini 2.5 Flash)",
            protocol: "REST / JSON Prompt",
            latency: "~1.5s async",
            description: "Synthesizes tailored interview questions and evaluates transcript answers.",
          },
          {
            fromNodeId: "gemini",
            toNodeId: "convex",
            from: "LLM (Gemini 2.5 Flash)",
            to: "Reactive DB (Convex)",
            protocol: "Mutation Callback",
            latency: "~45ms commit",
            description: "Persists structured questions and rubric evaluations into Convex tables.",
          },
          {
            fromNodeId: "convex",
            toNodeId: "client",
            from: "Reactive DB (Convex)",
            to: "Client (Next.js + Web Speech)",
            protocol: "WebSocket Sync",
            latency: "< 50ms push",
            description: "Streams real-time interview state and analytics deltas back to the browser.",
          },
        ],
      },
      schemas: [
        {
          id: "convex-schema",
          title: "Convex Schema (interviews, sessions, evaluations)",
          filename: "convex/schema.ts",
          language: "typescript",
          description:
            "Normalized reactive tables linking candidate interview blueprints, live voice sessions, and Gemini AI evaluations.",
          code: `import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  interviews: defineTable({
    userId: v.string(), // Clerk user ID
    jobTitle: v.string(),
    jobDescription: v.string(),
    resumeUrl: v.string(), // ImageKit persistent URL
    parsedSkills: v.array(v.string()),
    questions: v.array(
      v.object({
        questionId: v.string(),
        prompt: v.string(),
        topic: v.string(),
        difficulty: v.union(
          v.literal("foundation"),
          v.literal("intermediate"),
          v.literal("advanced")
        ),
      })
    ),
    status: v.union(
      v.literal("generating"),
      v.literal("ready"),
      v.literal("failed")
    ),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_status", ["status"]),

  sessions: defineTable({
    interviewId: v.id("interviews"),
    userId: v.string(),
    currentQuestionIndex: v.number(),
    transcripts: v.array(
      v.object({
        questionId: v.string(),
        answerText: v.string(), // Captured via Web Speech API
        capturedAt: v.number(),
      })
    ),
    state: v.union(
      v.literal("in_progress"),
      v.literal("evaluating"),
      v.literal("completed")
    ),
    startedAt: v.number(),
    completedAt: v.optional(v.number()),
  })
    .index("by_interview", ["interviewId"])
    .index("by_user", ["userId"]),

  evaluations: defineTable({
    sessionId: v.id("sessions"),
    interviewId: v.id("interviews"),
    userId: v.string(),
    overallScore: v.number(),
    dimensionScores: v.object({
      technicalAccuracy: v.number(),
      communicationClarity: v.number(),
      problemSolving: v.number(),
    }),
    questionFeedback: v.array(
      v.object({
        questionId: v.string(),
        score: v.number(),
        strengths: v.array(v.string()),
        improvements: v.array(v.string()),
      })
    ),
    summary: v.string(),
    evaluatedAt: v.number(),
  })
    .index("by_session", ["sessionId"])
    .index("by_user", ["userId"]),
});`,
        },
      ],
      endpoints: [
        {
          method: "POST",
          path: "/api/resumes/upload",
          auth: "Clerk JWT",
          purpose: "Persists candidate resume PDF to ImageKit and stores metadata URL.",
        },
        {
          method: "WEBHOOK",
          path: "n8n://interview/generate-questions",
          auth: "HMAC / Webhook Secret",
          purpose: "Async Gemini AI pipeline parsing resume + JD into structured questions.",
        },
        {
          method: "MUTATION",
          path: "convex.sessions.appendTranscript",
          auth: "Clerk Session",
          purpose: "Commits real-time Web Speech API answer transcripts per question.",
        },
        {
          method: "WEBHOOK",
          path: "n8n://interview/evaluate-session",
          auth: "HMAC / Webhook Secret",
          purpose: "Grades transcripts with Gemini AI and writes rubric scores to Convex.",
        },
        {
          method: "QUERY",
          path: "convex.evaluations.bySession",
          auth: "Clerk Session",
          purpose: "Reactive WebSocket subscription powering the live analytics dashboard.",
        },
      ],
      tradeoffs: [
        {
          topic: "State Synchronization & Real-Time Session Tracking",
          decision: "Convex real-time reactive sync + n8n webhook orchestration",
          alternativeRejected: "Monolithic Next.js API routes + client-side REST polling",
          rationale:
            "Convex pushes live state transitions over WebSockets without wasted polling intervals, while n8n isolates variable-latency LLM generation and evaluation outside serverless HTTP timeout windows.",
        },
        {
          topic: "Voice-to-Text Capture",
          decision: "Free browser-native Web Speech API transcription",
          alternativeRejected: "Paid third-party speech-to-text APIs & raw audio streaming servers",
          rationale:
            "Captures spoken answers directly in the browser at zero per-minute transcription cost and low client latency, forwarding clean text transcripts into Convex and Gemini evaluation pipelines.",
        },
        {
          topic: "Async LLM Reliability",
          decision: "Decoupled Gemini AI prompts via n8n webhooks with retry logic",
          alternativeRejected: "Synchronous inline Gemini SDK calls inside frontend API handlers",
          rationale:
            "Enables automatic workflow retries, rate-limit backoff, and structured JSON validation without blocking the candidate interview UI.",
        },
      ],
    },
    {
      id: "system-coinpath",
      anchorId: "system-coinpath",
      slug: "coinpath-finance-ledger",
      title: "CoinPath — Personal Finance & Ledger Engine",
      classification: "Full-Stack Ledger & Analytics",
      tagline:
        "JWT-secured MERN financial ledger powered by MongoDB aggregation pipelines for real-time category analytics.",
      summary:
        "Built a full-stack personal finance tracker and ledger engine with RESTful transaction APIs, JWT authentication, Mongoose data modeling, and MongoDB aggregation pipelines for category-level cashflow analytics.",
      githubUrl: "https://github.com/ashish-ak05",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      pipelineHighlights: [
        "RESTful income & expense transaction APIs with server-side validation",
        "MongoDB aggregation pipelines for category breakdowns and time-series summaries",
        "Stateless JWT authentication with user-scoped ledger isolation",
        "Indexed Mongoose schema design for fast period and category filtering",
      ],
      previewMetrics: [
        { label: "Analytics Engine", value: "MongoDB Aggregate", accent: "emerald" },
        { label: "API Layer", value: "Express REST", accent: "cyan" },
        { label: "Security", value: "JWT Auth", accent: "neutral" },
        { label: "Frontend", value: "React + Tailwind", accent: "neutral" },
      ],
      previewSteps: [
        {
          step: "01",
          title: "Authenticated Ledger Scope",
          detail:
            "JWT middleware verifies bearer tokens and injects the authenticated userId into every ledger query and mutation.",
        },
        {
          step: "02",
          title: "Typed Transaction Ingestion",
          detail:
            "Express controllers validate amount, entry type (income/expense), category, and timestamp before writing via Mongoose.",
        },
        {
          step: "03",
          title: "Aggregation Pipeline Analytics",
          detail:
            "MongoDB $match -> $group -> $sort pipelines compute category totals and net balance directly inside the database engine.",
        },
      ],
      architecture: {
        overview:
          "Classic decoupled MERN client-server architecture where database-side MongoDB aggregation pipelines offload heavy grouping and summation from the Node.js event loop and React client.",
        nodes: [
          {
            id: "react-ui",
            label: "Client (React + Tailwind)",
            layer: "client",
            tech: "React.js, Tailwind CSS",
            protocolBadge: "REST / JSON",
            latencyBadge: "Optimistic UI",
            detail:
              "Renders transaction ledgers, filter controls, and category expenditure charts.",
          },
          {
            id: "express-api",
            label: "API & Auth (Express + JWT)",
            layer: "edge",
            tech: "Node.js, Express.js, JWT",
            protocolBadge: "Bearer JWT / REST",
            latencyBadge: "~25ms API gate",
            detail:
              "Enforces token verification, input validation, and clean REST resource routing.",
          },
          {
            id: "mongo-agg",
            label: "Database (MongoDB Aggregate)",
            layer: "data",
            tech: "MongoDB, Mongoose",
            protocolBadge: "Indexed Pipeline",
            latencyBadge: "~15ms $group",
            detail:
              "Stores indexed transaction documents and executes category/date aggregation pipelines.",
          },
        ],
        flows: [
          {
            fromNodeId: "react-ui",
            toNodeId: "express-api",
            from: "Client (React + Tailwind)",
            to: "API & Auth (Express + JWT)",
            protocol: "REST / JSON + Bearer JWT",
            latency: "~25ms",
            description: "Creates, updates, filters, or deletes user-scoped ledger transactions.",
          },
          {
            fromNodeId: "express-api",
            toNodeId: "mongo-agg",
            from: "API & Auth (Express + JWT)",
            to: "Database (MongoDB Aggregate)",
            protocol: "Mongoose ODM / Aggregate",
            latency: "~15ms",
            description: "Runs compound-indexed queries and $match -> $group -> $sort stages.",
          },
        ],
      },
      schemas: [
        {
          id: "coinpath-mongoose",
          title: "Mongoose Transaction Schema & Category Aggregation",
          filename: "models/Transaction.js",
          language: "javascript",
          description:
            "Compound-indexed transaction schema paired with a MongoDB aggregation pipeline for category analytics.",
          code: `import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ["income", "expense"],
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0.01,
    },
    note: {
      type: String,
      trim: true,
      default: "",
    },
    occurredAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Supports fast per-user time-range and category queries
transactionSchema.index({ userId: 1, occurredAt: -1 });
transactionSchema.index({ userId: 1, type: 1, category: 1 });

export const Transaction = mongoose.model("Transaction", transactionSchema);

// Example category analytics aggregation pipeline
export async function getCategoryAnalytics(userId, startDate, endDate) {
  return Transaction.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        occurredAt: { $gte: startDate, $lte: endDate },
      },
    },
    {
      $group: {
        _id: { type: "$type", category: "$category" },
        totalAmount: { $sum: "$amount" },
        count: { $sum: 1 },
      },
    },
    { $sort: { totalAmount: -1 } },
  ]);
}`,
        },
      ],
      endpoints: [
        {
          method: "POST",
          path: "/api/auth/login",
          auth: "Public -> Issues JWT",
          purpose: "Verifies credentials and returns a signed stateless JWT bearer token.",
        },
        {
          method: "GET",
          path: "/api/transactions",
          auth: "Bearer JWT",
          purpose: "Fetches user-scoped income and expense entries with date/category filters.",
        },
        {
          method: "POST",
          path: "/api/transactions",
          auth: "Bearer JWT",
          purpose: "Validates and writes a new Mongoose ledger transaction document.",
        },
        {
          method: "GET",
          path: "/api/analytics/categories",
          auth: "Bearer JWT",
          purpose: "Executes MongoDB $match -> $group -> $sort pipeline for category totals.",
        },
      ],
      tradeoffs: [
        {
          topic: "Analytics Computation Location",
          decision: "MongoDB native aggregation pipelines ($match, $group, $sort)",
          alternativeRejected: "Fetching all raw transactions into Node.js or React for client-side reduction",
          rationale:
            "Pushing grouping and summation into MongoDB reduces network payload size, avoids blocking the Node.js event loop on large ledgers, and leverages compound indexes on userId and occurredAt.",
        },
        {
          topic: "Authentication Mechanism",
          decision: "Stateless JWT verification middleware on REST endpoints",
          alternativeRejected: "Server-memory session stores",
          rationale:
            "Allows the Express API tier to remain stateless and cleanly separates frontend React state from backend API authorization.",
        },
      ],
    },
    {
      id: "system-ai-content",
      anchorId: "system-ai-content",
      slug: "ai-content-workflow-platform",
      title: "AI-Integrated Blog Generation Platform",
      classification: "AI Publishing & Prompt Pipeline",
      tagline:
        "Multi-stage Gemini prompt-chaining platform with structured markdown/JSON sanitization and full-stack publishing.",
      summary:
        "Engineered a full-stack Next.js and MERN content generation platform that chains Gemini AI prompts into sanitized markdown and JSON payloads ready for persistent editing and publishing.",
      githubUrl: "https://github.com/ashish-ak05",
      stack: ["Next.js", "MERN Stack", "Gemini AI", "REST APIs"],
      pipelineHighlights: [
        "Multi-step prompt-chaining pipeline (outline synthesis -> section drafting -> metadata extraction)",
        "Deterministic markdown and JSON output sanitization before persistence",
        "Full-stack draft, review, and publishing workflow over REST APIs",
      ],
      previewMetrics: [
        { label: "LLM Pattern", value: "Prompt Chaining", accent: "emerald" },
        { label: "Output Guard", value: "JSON + Markdown", accent: "cyan" },
        { label: "Core Stack", value: "Next.js + MERN", accent: "neutral" },
        { label: "Transport", value: "REST APIs", accent: "neutral" },
      ],
      previewSteps: [
        {
          step: "01",
          title: "Prompt-Chaining Pipeline",
          detail:
            "Breaks content generation into structured stages: topic framing, outline generation, and grounded body synthesis via Gemini AI.",
        },
        {
          step: "02",
          title: "Sanitization & Schema Validation",
          detail:
            "Strips malformed fences/unsafe HTML and normalizes structured JSON metadata (title, slug, tags, markdown body).",
        },
        {
          step: "03",
          title: "Persist & Publish",
          detail:
            "REST APIs save validated drafts into MongoDB and expose editorial publishing controls inside Next.js.",
        },
      ],
      architecture: {
        overview:
          "Separates multi-step Gemini prompt orchestration from editorial storage via a strict sanitization boundary so raw LLM variance never corrupts persisted documents.",
        nodes: [
          {
            id: "nextjs-studio",
            label: "Client (Next.js Editorial Studio)",
            layer: "client",
            tech: "Next.js, React",
            protocolBadge: "REST / JSON",
            latencyBadge: "SSR + Editor UI",
            detail:
              "Provides topic input, stage-by-stage generation controls, markdown preview, and publishing state toggles.",
          },
          {
            id: "workflow-api",
            label: "Orchestration (Prompt Chain & Sanitizer)",
            layer: "orchestration",
            tech: "Node.js, Express, REST APIs",
            protocolBadge: "HTTP POST + Guard",
            latencyBadge: "Schema Sanitizer",
            detail:
              "Executes sequential Gemini calls and enforces structured JSON + clean markdown sanitization.",
          },
          {
            id: "gemini-model",
            label: "LLM (Gemini AI Synthesizer)",
            layer: "ai",
            tech: "Gemini AI",
            protocolBadge: "Chained Prompts",
            latencyBadge: "2-stage pipeline",
            detail:
              "Produces structured outlines, SEO metadata JSON, and long-form technical markdown.",
          },
          {
            id: "mongo-cms",
            label: "Database (MongoDB Content Store)",
            layer: "data",
            tech: "MongoDB",
            protocolBadge: "Validated Write",
            latencyBadge: "~20ms persist",
            detail:
              "Persists versioned drafts, sanitized markdown bodies, and published article records.",
          },
        ],
        flows: [
          {
            fromNodeId: "nextjs-studio",
            toNodeId: "workflow-api",
            from: "Client (Next.js Editorial Studio)",
            to: "Orchestration (Prompt Chain & Sanitizer)",
            protocol: "REST / JSON",
            latency: "~30ms",
            description: "Submits topic brief, tone, and target structure to prompt pipeline.",
          },
          {
            fromNodeId: "workflow-api",
            toNodeId: "gemini-model",
            from: "Orchestration (Prompt Chain & Sanitizer)",
            to: "LLM (Gemini AI Synthesizer)",
            protocol: "Chained Prompts",
            latency: "~1.4s / stage",
            description: "Stage 1 generates outline JSON; Stage 2 drafts markdown sections.",
          },
          {
            fromNodeId: "gemini-model",
            toNodeId: "workflow-api",
            from: "LLM (Gemini AI Synthesizer)",
            to: "Orchestration (Prompt Chain & Sanitizer)",
            protocol: "Sanitized JSON + MD",
            latency: "< 10ms guard",
            description: "Strips malformed fences/HTML and validates against strict payload contract.",
          },
          {
            fromNodeId: "workflow-api",
            toNodeId: "mongo-cms",
            from: "Orchestration (Prompt Chain & Sanitizer)",
            to: "Database (MongoDB Content Store)",
            protocol: "Validated Write",
            latency: "~20ms",
            description: "Stores sanitized markdown & metadata for editorial publishing.",
          },
        ],
      },
      schemas: [
        {
          id: "ai-content-contract",
          title: "Sanitized Pipeline Payload & Post Document",
          filename: "contracts/contentPipeline.ts",
          language: "typescript",
          description:
            "Typed contract enforcing clean separation between chained Gemini JSON output, sanitized markdown, and MongoDB publishing state.",
          code: `export type PublishStatus = "draft" | "review" | "published";

export interface PromptChainOutline {
  title: string;
  slug: string;
  tags: string[];
  sections: {
    heading: string;
    keyPoints: string[];
  }[];
}

export interface SanitizedArticleDocument {
  _id: string;
  title: string;
  slug: string;
  tags: string[];
  markdownBody: string; // Sanitized markdown output
  status: PublishStatus;
  pipelineMetadata: {
    model: "gemini";
    stagesCompleted: ("outline" | "draft" | "sanitize")[];
  };
  updatedAt: string;
}`,
        },
      ],
      endpoints: [
        {
          method: "POST",
          path: "/api/pipeline/outline",
          auth: "Session / API Auth",
          purpose: "Stage 1 Gemini prompt generating structured JSON outline and tags.",
        },
        {
          method: "POST",
          path: "/api/pipeline/generate",
          auth: "Session / API Auth",
          purpose: "Stage 2 chained prompt drafting sections and running markdown/JSON sanitizer.",
        },
        {
          method: "POST",
          path: "/api/posts",
          auth: "Session / API Auth",
          purpose: "Persists validated draft or published article into MongoDB.",
        },
        {
          method: "PATCH",
          path: "/api/posts/:id/publish",
          auth: "Session / API Auth",
          purpose: "Transitions editorial status from draft/review to published.",
        },
      ],
      tradeoffs: [
        {
          topic: "Generation Reliability",
          decision: "Sequential prompt-chaining (Outline -> Draft -> Sanitize)",
          alternativeRejected: "Single monolithic zero-shot prompt for entire article + metadata",
          rationale:
            "Chaining smaller focused prompts dramatically improves structural adherence, keeps JSON metadata parseable, and makes individual stages easy to inspect or regenerate.",
        },
        {
          topic: "LLM Output Safety & Storage Integrity",
          decision: "Dedicated markdown/JSON sanitization layer prior to DB persistence",
          alternativeRejected: "Saving and rendering raw model responses directly",
          rationale:
            "Protects the publishing workflow against malformed JSON fences, inconsistent headings, and unsafe HTML markup.",
        },
      ],
    },
  ],

  skills: [
    {
      id: "skills-languages",
      category: "Languages",
      description: "Core programming languages for systems, DSA, and full-stack web engineering.",
      items: ["Java", "C/C++", "SQL", "JavaScript", "TypeScript", "Python"],
    },
    {
      id: "skills-frontend",
      category: "Frontend",
      description: "Component architecture, server/client rendering, and responsive styling.",
      items: ["React.js", "Next.js", "HTML5", "Tailwind CSS"],
    },
    {
      id: "skills-backend",
      category: "Backend & Databases",
      description: "Reactive real-time backends, relational/document stores, and API design.",
      items: ["Node.js", "Express.js", "MongoDB", "MySQL", "Convex", "RESTful APIs"],
    },
    {
      id: "skills-tools",
      category: "Tools & Cloud",
      description: "Workflow automation, authentication, media pipelines, and deployment.",
      items: [
        "Git",
        "GitHub",
        "VS Code",
        "n8n (Workflow Automation)",
        "Clerk",
        "ImageKit",
        "Vercel",
      ],
    },
    {
      id: "skills-core",
      category: "Core CS",
      description: "Computer science fundamentals applied to scalable software design.",
      items: ["Object-Oriented Programming (OOP)", "Data Structures & Algorithms (DSA)"],
    },
  ],

  leadership: [
    {
      id: "lead-nss",
      title: "Head Boy, NSS BVCOE",
      organization: "National Service Scheme — BVCOE New Delhi",
      scope: "200+ Volunteers Led • 7-Day Special Camp",
      highlights: [
        "Led a unit of 200+ student volunteers across community outreach and institutional initiatives.",
        "Organized and executed the flagship 7-Day Special Camp end-to-end.",
        "Awarded both Best Leader and Best Volunteer recognitions.",
      ],
      metrics: ["200+ Volunteers", "7-Day Special Camp", "Best Leader Award", "Best Volunteer Award"],
    },
    {
      id: "lead-bvpcsi",
      title: "Event Management Head, BVPCSI",
      organization: "Bharati Vidyapeeth's Computer Society of India (BVPCSI)",
      scope: "BVEST Technical Fest • Alumni Meet",
      highlights: [
        "Coordinated large-scale operations, scheduling, and execution for the BVEST Technical Fest.",
        "Planned and managed cross-team logistics for the BVPCSI Alumni Meet.",
      ],
      metrics: ["BVPCSI Event Head", "BVEST Technical Fest", "Alumni Meet"],
    },
    {
      id: "lead-nyf",
      title: "Rajasthan Contingent Manager",
      organization: "National Youth Festival (NYF 2025)",
      scope: "NYF 2025 • State Contingent Operations",
      highlights: [
        "Served as Rajasthan Contingent Manager at National Youth Festival (NYF 2025), overseeing contingent coordination and logistics.",
      ],
      metrics: ["NYF 2025", "Rajasthan Contingent Manager"],
    },
  ],
};

/**
 * Generates deterministic, section-linked text chunks directly from PORTFOLIO_DATA
 * so the UI and any AI RAG endpoint share one verified source of truth.
 */
export function buildPortfolioRAGChunks(data: PortfolioData = PORTFOLIO_DATA): PortfolioRAGChunk[] {
  const chunks: PortfolioRAGChunk[] = [
    {
      id: "rag-personal",
      section: "Profile & Education",
      anchorId: "hero",
      title: `${data.personal.name} — ${data.personal.role}`,
      content: [
        `Name: ${data.personal.name}`,
        `Role: ${data.personal.role}`,
        `Location: ${data.personal.location}`,
        `About Summary: ${data.personal.aboutSummary}`,
        `Email: ${data.personal.contact.email}`,
        `Phone: ${data.personal.contact.phone}`,
        `GitHub: ${data.personal.contact.github}`,
        `LinkedIn: ${data.personal.contact.linkedin}`,
        `Resume: ${data.personal.contact.resumePath}`,
        ...data.personal.education.map(
          (edu) =>
            `Education: ${edu.degree} at ${edu.institution}${edu.boardOrUniversity ? ` (${edu.boardOrUniversity})` : ""}, ${edu.location} (${edu.period})`
        ),
      ].join("\n"),
      keywords: ["ashish kumar", "education", "bvcoe", "ggsipu", "cbse", "contact", "resume", "email", "github", "linkedin"],
    },
    ...data.experience.map((exp) => ({
      id: `rag-${exp.id}`,
      section: "Work Experience",
      anchorId: "experience",
      title: `${exp.organization} — ${exp.role}`,
      content: [
        `${exp.organization} — ${exp.role} (${exp.period}, ${exp.location})`,
        exp.summary,
        ...exp.highlights.map((h) => `- ${h}`),
        `Tech Stack: ${exp.stack.join(", ")}`,
      ].join("\n"),
      keywords: [
        exp.organization.toLowerCase(),
        exp.shortName.toLowerCase(),
        exp.role.toLowerCase(),
        ...exp.stack.map((s) => s.toLowerCase()),
      ],
    })),
    ...data.featuredSystems.map((sys) => ({
      id: `rag-${sys.id}`,
      section: "Featured Systems",
      anchorId: sys.anchorId,
      title: `${sys.title} (${sys.classification})`,
      content: [
        `${sys.title} — ${sys.classification}`,
        sys.summary,
        `Stack: ${sys.stack.join(", ")}`,
        `Pipeline Details: ${sys.pipelineHighlights.join("; ")}`,
        `Architecture: ${sys.architecture.overview}`,
        ...sys.tradeoffs.map(
          (t) => `Trade-off (${t.topic}): Chose ${t.decision} over ${t.alternativeRejected}. Rationale: ${t.rationale}`
        ),
      ].join("\n"),
      keywords: [
        sys.title.toLowerCase(),
        sys.slug,
        ...sys.stack.map((s) => s.toLowerCase()),
      ],
    })),
    {
      id: "rag-skills",
      section: "Technical Skills",
      anchorId: "skills",
      title: "Grouped Technical Skills",
      content: data.skills
        .map((group) => `${group.category}: ${group.items.join(", ")}`)
        .join("\n"),
      keywords: data.skills.flatMap((g) => g.items.map((i) => i.toLowerCase())),
    },
    {
      id: "rag-leadership",
      section: "Leadership & Achievements",
      anchorId: "leadership",
      title: "Leadership & Achievements",
      content: data.leadership
        .map((item) => `${item.title} (${item.organization}): ${item.highlights.join(" ")}`)
        .join("\n"),
      keywords: ["nss", "head boy", "best leader", "best volunteer", "bvpcsi", "bvest", "nyf 2025", "leadership"],
    },
  ];

  return chunks;
}

export function buildPortfolioRAGContext(data: PortfolioData = PORTFOLIO_DATA): string {
  return buildPortfolioRAGChunks(data)
    .map((chunk) => `### [${chunk.section} | #${chunk.anchorId}] ${chunk.title}\n${chunk.content}`)
    .join("\n\n");
}
