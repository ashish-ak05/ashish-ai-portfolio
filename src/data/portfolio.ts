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
  currentFocus: string;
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
  detail: string;
}

export interface ArchitectureFlow {
  fromNodeId: string;
  toNodeId: string;
  from: string;
  to: string;
  protocol: string;
  transportTag?: string;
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
  imageUrl?: string;
  repoUrl: string;
  liveUrl?: string;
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

export interface EngineeringNote {
  id: string;
  logNumber: string;
  systemTag: string;
  title: string;
  problem: string;
  rootCause: string;
  fix: string;
  outcome: string;
  codeSnippet: {
    filename: string;
    language: "typescript" | "javascript";
    code: string;
  };
  relatedAnchorId: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  experience: ExperienceItem[];
  featuredSystems: FeaturedSystem[];
  engineeringNotes: EngineeringNote[];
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
    role: "Software Developer | Full-Stack Development & AI Applications",
    tagline:
      "I build full-stack web applications and practical AI tools using Next.js, React, Node.js, Convex, and MongoDB.",
    aboutSummary:
      "I completed my B.Tech in Computer Science Engineering from Bharati Vidyapeeth's College of Engineering (GGSIPU), New Delhi in May 2026. I focus on building practical full-stack web applications, clean database schemas, and reliable AI workflows—alongside revising Data Structures & Algorithms, Distributed Systems, and core CS subjects for GATE 2027. I'm looking for Software Developer roles where I can contribute to backend APIs, data modeling, and product engineering.",
    profileImagePath: "/ashish-profile.jpg",
    location: "New Delhi, India",
    currentFocus: "GATE 2027 CS & Distributed Systems",
    availability: "B.Tech CSE '26 Graduate • Open to Software Developer Roles",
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
        "Built the backend services, user authentication, and AI evaluation workflows for a mock interview prototype, and presented the working system to DRDO scientists.",
      highlights: [
        "Built authentication and interview session tracking using Next.js, Clerk, and Convex.",
        "Designed Convex database tables and integrated ImageKit for persistent resume PDF storage.",
        "Presented the end-to-end AI interview evaluation workflow to DRDO scientists.",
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
        "Worked on responsive web pages and UI components while collaborating in regular team reviews.",
      highlights: [
        "Updated and fixed responsive UI components using HTML, CSS, and JavaScript.",
        "Participated in agile sprint tasks and UI/UX code reviews with the engineering team.",
      ],
      stack: ["HTML", "CSS", "JavaScript"],
    },
  ],

  featuredSystems: [
    {
      id: "system-mock-interview",
      anchorId: "system-mock-interview",
      slug: "ai-mock-interview-platform",
      title: "AI-Powered Mock Interview Platform",
      classification: "DRDO Internship Prototype",
      tagline:
        "Lets candidates upload a resume and job description, answer tailored technical questions by voice, and receive structured AI feedback.",
      summary:
        "Candidates upload their resume and target job description, take a voice-based mock interview in the browser, and track scores and feedback on a dashboard. Under the hood, Next.js and Clerk manage auth, ImageKit stores resume files, n8n runs async Gemini AI prompts for question generation and grading, Web Speech API captures spoken answers, and Convex syncs live state to the UI.",
      imageUrl: "/projects/mock-interview.png",
      repoUrl: "https://github.com/ashish-ak05",
      liveUrl: "",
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
        "Parses uploaded candidate resumes (stored in ImageKit) alongside target job descriptions",
        "Generates custom interview questions and grades transcripts asynchronously via n8n + Gemini AI",
        "Captures spoken candidate answers directly in the browser using the Web Speech API",
        "Updates session progress and evaluation analytics automatically through Convex subscriptions",
      ],
      previewMetrics: [
        { label: "Data Sync", value: "Convex Subscriptions", accent: "emerald" },
        { label: "Async Jobs", value: "n8n + Gemini AI", accent: "cyan" },
        { label: "Voice Input", value: "Web Speech API", accent: "neutral" },
        { label: "Auth & Files", value: "Clerk + ImageKit", accent: "neutral" },
      ],
      previewSteps: [
        {
          step: "01",
          title: "Upload Resume & Authenticate",
          detail:
            "Clerk verifies the candidate session, ImageKit stores the resume PDF, and the job description is saved to Convex.",
        },
        {
          step: "02",
          title: "Generate Questions via n8n",
          detail:
            "Next.js triggers an async n8n webhook that calls Gemini AI, validates the JSON question list, and writes it to Convex.",
        },
        {
          step: "03",
          title: "Voice Capture & Feedback",
          detail:
            "The browser Web Speech API records spoken answers as text; n8n runs Gemini AI grading and pushes scores back through Convex.",
        },
      ],
      architecture: {
        overview:
          "Separates long-running Gemini AI calls from Next.js API routes using async n8n webhooks, while Convex subscriptions keep the interview screen and analytics dashboard updated without manual polling.",
        nodes: [
          {
            id: "client",
            label: "Client (Next.js + Web Speech)",
            layer: "client",
            tech: "Next.js, TypeScript, Web Speech API",
            protocolBadge: "Browser Audio Stream",
            detail:
              "Renders the interview flow, transcribes candidate speech in the browser, and listens to live Convex queries.",
          },
          {
            id: "auth-media",
            label: "Auth & Media (Clerk + ImageKit)",
            layer: "edge",
            tech: "Clerk + ImageKit",
            protocolBadge: "JWT Session Auth",
            detail:
              "Handles user sign-in via Clerk and stores uploaded resume PDFs on ImageKit with persistent URLs.",
          },
          {
            id: "n8n",
            label: "Workflow Runner (n8n Webhooks)",
            layer: "orchestration",
            tech: "n8n Webhooks & Retries",
            protocolBadge: "Async Webhook",
            detail:
              "Runs Gemini AI prompt workflows outside Next.js serverless routes and retries failed requests safely.",
          },
          {
            id: "gemini",
            label: "LLM Engine (Gemini AI)",
            layer: "ai",
            tech: "Gemini AI",
            protocolBadge: "JSON Validation",
            detail:
              "Creates tailored interview questions from resume/JD context and scores candidate transcripts against a rubric.",
          },
          {
            id: "convex",
            label: "Database (Convex)",
            layer: "data",
            tech: "Convex Tables & Mutations",
            protocolBadge: "Real-Time Subscription",
            detail:
              "Stores interviews, transcripts, and evaluations, automatically updating subscribed UI views when records change.",
          },
        ],
        flows: [
          {
            fromNodeId: "client",
            toNodeId: "auth-media",
            from: "Client (Next.js + Web Speech)",
            to: "Auth & Media (Clerk + ImageKit)",
            protocol: "JWT Session Auth",
            transportTag: "File Upload",
            description: "Verifies user session and uploads the candidate resume PDF to ImageKit.",
          },
          {
            fromNodeId: "auth-media",
            toNodeId: "n8n",
            from: "Auth & Media (Clerk + ImageKit)",
            to: "Workflow Runner (n8n Webhooks)",
            protocol: "Async Webhook",
            transportTag: "HTTPS POST",
            description: "Sends resume URL and job description to n8n without blocking the browser.",
          },
          {
            fromNodeId: "n8n",
            toNodeId: "gemini",
            from: "Workflow Runner (n8n Webhooks)",
            to: "LLM Engine (Gemini AI)",
            protocol: "JSON Validation",
            transportTag: "LLM Prompt",
            description: "Generates interview questions or grades transcripts and checks JSON output format.",
          },
          {
            fromNodeId: "gemini",
            toNodeId: "convex",
            from: "LLM Engine (Gemini AI)",
            to: "Database (Convex)",
            protocol: "Convex Mutation",
            transportTag: "DB Write",
            description: "Saves validated questions and rubric feedback into Convex tables.",
          },
          {
            fromNodeId: "convex",
            toNodeId: "client",
            from: "Database (Convex)",
            to: "Client (Next.js + Web Speech)",
            protocol: "Real-Time Subscription",
            transportTag: "Live Sync",
            description: "Pushes updated interview questions and evaluation results directly to the React UI.",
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
            "Convex tables linking candidate interview setups, voice session transcripts, and AI feedback.",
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
          purpose: "Uploads the candidate resume PDF to ImageKit and stores the returned URL.",
        },
        {
          method: "WEBHOOK",
          path: "n8n://interview/generate-questions",
          auth: "Webhook Secret",
          purpose: "Calls Gemini AI asynchronously to generate questions from resume and JD text.",
        },
        {
          method: "MUTATION",
          path: "convex.sessions.appendTranscript",
          auth: "Clerk Session",
          purpose: "Saves each spoken answer transcript from the Web Speech API.",
        },
        {
          method: "WEBHOOK",
          path: "n8n://interview/evaluate-session",
          auth: "Webhook Secret",
          purpose: "Runs Gemini AI grading on completed answers and writes scores to Convex.",
        },
        {
          method: "QUERY",
          path: "convex.evaluations.bySession",
          auth: "Clerk Session",
          purpose: "Subscribes to evaluation results and updates the dashboard automatically.",
        },
      ],
      tradeoffs: [
        {
          topic: "Avoiding HTTP Timeouts During Gemini Generation",
          decision: "Async n8n webhooks with retry logic",
          alternativeRejected: "Running Gemini SDK calls synchronously inside Next.js API routes",
          rationale:
            "Generating multi-question sets and grading full interview transcripts can exceed standard serverless HTTP request limits. Moving those calls to n8n keeps the web route fast and lets n8n retry transient model errors.",
        },
        {
          topic: "Live Interview & Evaluation Updates",
          decision: "Convex real-time subscriptions",
          alternativeRejected: "Manual client-side REST polling with setInterval",
          rationale:
            "Instead of repeatedly polling an API endpoint to check if Gemini finished generating questions or grades, Convex pushes updates straight to the UI as soon as n8n commits the mutation.",
        },
        {
          topic: "Speech-to-Text Capture",
          decision: "Browser-native Web Speech API",
          alternativeRejected: "Paid third-party transcription APIs and custom audio servers",
          rationale:
            "Transcribes candidate answers directly in the browser without recurring per-minute API fees or extra audio streaming infrastructure.",
        },
      ],
    },
    {
      id: "system-coinpath",
      anchorId: "system-coinpath",
      slug: "coinpath-finance-ledger",
      title: "CoinPath — Personal Finance & Ledger Engine",
      classification: "MERN Full-Stack App",
      tagline:
        "Helps users record daily income and expenses, filter transactions, and view monthly category spending breakdowns.",
      summary:
        "Users sign in, add income or expense entries, and inspect monthly category breakdowns without waiting on slow client calculations. Built with a React and Tailwind frontend, Node.js and Express REST APIs secured by JWT authentication, and MongoDB aggregation pipelines.",
      imageUrl: "/projects/coinpath.png",
      repoUrl: "https://github.com/ashish-ak05",
      liveUrl: "",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      pipelineHighlights: [
        "JWT-protected REST APIs for creating, filtering, and deleting income/expense entries",
        "MongoDB aggregation pipelines ($match, $group, $sort) for category and monthly totals",
        "Compound Mongoose indexes scoped by userId and transaction date",
        "Clean React + Tailwind dashboard for reviewing spending categories",
      ],
      previewMetrics: [
        { label: "Analytics", value: "MongoDB Aggregate", accent: "emerald" },
        { label: "API Layer", value: "Express REST", accent: "cyan" },
        { label: "Auth", value: "JWT Bearer", accent: "neutral" },
        { label: "Frontend", value: "React + Tailwind", accent: "neutral" },
      ],
      previewSteps: [
        {
          step: "01",
          title: "Sign In & Scope Requests",
          detail:
            "Express middleware verifies the user's JWT token so every query and write is restricted to that user's ledger.",
        },
        {
          step: "02",
          title: "Validate & Store Transactions",
          detail:
            "API controllers validate amount, type (income/expense), category, and date before saving through Mongoose.",
        },
        {
          step: "03",
          title: "Aggregate Category Totals",
          detail:
            "MongoDB computes category sums and counts inside the database using indexed $match, $group, and $sort stages.",
        },
      ],
      architecture: {
        overview:
          "Standard React and Express client-server setup where MongoDB aggregation pipelines compute category totals on the database side instead of pulling every raw transaction into JavaScript.",
        nodes: [
          {
            id: "react-ui",
            label: "Client (React + Tailwind)",
            layer: "client",
            tech: "React.js, Tailwind CSS",
            protocolBadge: "REST / JSON",
            detail:
              "Displays transaction lists, date/category filters, and monthly expense summaries.",
          },
          {
            id: "express-api",
            label: "API & Auth (Express + JWT)",
            layer: "edge",
            tech: "Node.js, Express.js, JWT",
            protocolBadge: "JWT Session Auth",
            detail:
              "Validates JWT bearer tokens, checks request payloads, and handles transaction CRUD endpoints.",
          },
          {
            id: "mongo-agg",
            label: "Database (MongoDB)",
            layer: "data",
            tech: "MongoDB, Mongoose",
            protocolBadge: "MongoDB Aggregate",
            detail:
              "Stores indexed transaction documents and runs aggregation pipelines for category analytics.",
          },
        ],
        flows: [
          {
            fromNodeId: "react-ui",
            toNodeId: "express-api",
            from: "Client (React + Tailwind)",
            to: "API & Auth (Express + JWT)",
            protocol: "REST / JSON",
            transportTag: "JWT Bearer",
            description: "Sends authenticated CRUD and analytics requests from the React app.",
          },
          {
            fromNodeId: "express-api",
            toNodeId: "mongo-agg",
            from: "API & Auth (Express + JWT)",
            to: "Database (MongoDB)",
            protocol: "Mongoose ODM",
            transportTag: "Indexed Query",
            description: "Executes indexed transaction writes and category aggregation pipelines.",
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
            "Compound-indexed Mongoose schema and aggregation query used to summarize monthly spending by category.",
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

// Category analytics aggregation pipeline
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
          auth: "Public -> Returns JWT",
          purpose: "Checks credentials and issues a signed JWT for API requests.",
        },
        {
          method: "GET",
          path: "/api/transactions",
          auth: "Bearer JWT",
          purpose: "Lists the user's transactions filtered by date range and category.",
        },
        {
          method: "POST",
          path: "/api/transactions",
          auth: "Bearer JWT",
          purpose: "Validates and saves a new income or expense record.",
        },
        {
          method: "GET",
          path: "/api/analytics/categories",
          auth: "Bearer JWT",
          purpose: "Returns category totals computed by the MongoDB aggregation pipeline.",
        },
      ],
      tradeoffs: [
        {
          topic: "Running Analytics Inside MongoDB",
          decision: "MongoDB aggregation pipelines ($match, $group, $sort)",
          alternativeRejected: "Fetching all raw transactions into Node.js or React to sum them in memory",
          rationale:
            "Summing inside MongoDB keeps response payloads small and uses the compound userId + occurredAt index instead of shipping full transaction history over the network.",
        },
        {
          topic: "Stateless API Authentication",
          decision: "JWT bearer token verification in Express middleware",
          alternativeRejected: "In-memory server session storage",
          rationale:
            "Keeps the Express backend stateless and simple to connect from a separate React frontend.",
        },
      ],
    },
    {
      id: "system-ai-content",
      anchorId: "system-ai-content",
      slug: "ai-content-workflow-platform",
      title: "AI-Integrated Blog Generation Platform",
      classification: "Next.js + MERN AI Tool",
      tagline:
        "Helps writers go from a topic idea to a structured outline, markdown draft, and published blog post.",
      summary:
        "Writers enter a topic and tone, review a generated outline, and edit a clean markdown draft before saving or publishing. Built with Next.js, Node.js, Express, MongoDB, and Gemini AI using two-step prompt chaining and strict JSON/markdown cleanup before saving to the database.",
      imageUrl: "/projects/ai-blog.png",
      repoUrl: "https://github.com/ashish-ak05",
      liveUrl: "",
      stack: ["Next.js", "MERN Stack", "Gemini AI", "REST APIs"],
      pipelineHighlights: [
        "Two-step Gemini prompt chain: generates an outline JSON first, then drafts markdown sections",
        "Strips accidental markdown code fences and checks required fields before database writes",
        "Full draft, edit, and publish workflow backed by MongoDB and REST APIs",
      ],
      previewMetrics: [
        { label: "Prompt Flow", value: "2-Step Chain", accent: "emerald" },
        { label: "Output Check", value: "JSON Validation", accent: "cyan" },
        { label: "Stack", value: "Next.js + MERN", accent: "neutral" },
        { label: "API", value: "REST Endpoints", accent: "neutral" },
      ],
      previewSteps: [
        {
          step: "01",
          title: "Generate Outline",
          detail:
            "User submits a topic brief; Stage 1 calls Gemini AI to produce a structured title, tags, and section outline.",
        },
        {
          step: "02",
          title: "Draft & Validate Output",
          detail:
            "Stage 2 drafts the markdown body, strips stray code fences or unsafe HTML, and validates the JSON payload.",
        },
        {
          step: "03",
          title: "Edit & Publish",
          detail:
            "Validated drafts are saved in MongoDB so the writer can review, edit, and publish through REST endpoints.",
        },
      ],
      architecture: {
        overview:
          "Splits blog generation into an outline stage and a drafting stage, validating and cleaning LLM JSON/markdown responses before storing posts in MongoDB.",
        nodes: [
          {
            id: "nextjs-studio",
            label: "Client (Next.js Editor)",
            layer: "client",
            tech: "Next.js, React",
            protocolBadge: "REST / JSON",
            detail:
              "Provides the topic form, live markdown preview, and draft-to-publish controls.",
          },
          {
            id: "workflow-api",
            label: "API & Validator (Express)",
            layer: "orchestration",
            tech: "Node.js, Express, REST APIs",
            protocolBadge: "JSON Validation",
            detail:
              "Runs the two-step prompt calls and cleans/validates returned JSON and markdown before saving.",
          },
          {
            id: "gemini-model",
            label: "LLM Engine (Gemini AI)",
            layer: "ai",
            tech: "Gemini AI",
            protocolBadge: "Chained Prompts",
            detail:
              "Produces the outline JSON first and then generates section-by-section markdown text.",
          },
          {
            id: "mongo-cms",
            label: "Database (MongoDB)",
            layer: "data",
            tech: "MongoDB",
            protocolBadge: "Validated Write",
            detail:
              "Stores validated drafts and published blog posts.",
          },
        ],
        flows: [
          {
            fromNodeId: "nextjs-studio",
            toNodeId: "workflow-api",
            from: "Client (Next.js Editor)",
            to: "API & Validator (Express)",
            protocol: "REST / JSON",
            transportTag: "HTTP POST",
            description: "Submits the topic brief, target audience, and publish actions.",
          },
          {
            fromNodeId: "workflow-api",
            toNodeId: "gemini-model",
            from: "API & Validator (Express)",
            to: "LLM Engine (Gemini AI)",
            protocol: "Chained Prompts",
            transportTag: "2-Step LLM",
            description: "Calls Gemini for outline JSON first, then drafts markdown sections.",
          },
          {
            fromNodeId: "gemini-model",
            toNodeId: "workflow-api",
            from: "LLM Engine (Gemini AI)",
            to: "API & Validator (Express)",
            protocol: "JSON Validation",
            transportTag: "Schema Check",
            description: "Cleans markdown fences and verifies fields before persistence.",
          },
          {
            fromNodeId: "workflow-api",
            toNodeId: "mongo-cms",
            from: "API & Validator (Express)",
            to: "Database (MongoDB)",
            protocol: "Validated Write",
            transportTag: "MongoDB Save",
            description: "Saves the checked draft and metadata into MongoDB.",
          },
        ],
      },
      schemas: [
        {
          id: "ai-content-contract",
          title: "Blog Pipeline Payload & Post Document",
          filename: "contracts/contentPipeline.ts",
          language: "typescript",
          description:
            "TypeScript contract separating the outline output, cleaned markdown body, and MongoDB post status.",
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
  markdownBody: string; // Cleaned markdown output
  status: PublishStatus;
  pipelineMetadata: {
    model: "gemini";
    stagesCompleted: ("outline" | "draft" | "validated")[];
  };
  updatedAt: string;
}`,
        },
      ],
      endpoints: [
        {
          method: "POST",
          path: "/api/pipeline/outline",
          auth: "Session Auth",
          purpose: "Runs Stage 1 Gemini prompt to return a structured post outline.",
        },
        {
          method: "POST",
          path: "/api/pipeline/generate",
          auth: "Session Auth",
          purpose: "Drafts sections from the outline and cleans markdown/JSON output.",
        },
        {
          method: "POST",
          path: "/api/posts",
          auth: "Session Auth",
          purpose: "Saves the validated draft document to MongoDB.",
        },
        {
          method: "PATCH",
          path: "/api/posts/:id/publish",
          auth: "Session Auth",
          purpose: "Marks an edited draft as published.",
        },
      ],
      tradeoffs: [
        {
          topic: "Validating LLM JSON Before Database Writes",
          decision: "Two-step prompt chain + cleanup & schema check before MongoDB save",
          alternativeRejected: "Single giant prompt saved directly to the database",
          rationale:
            "Breaking outline and drafting into two smaller prompts produces cleaner structure, and checking the JSON before writing prevents malformed LLM responses from breaking the editor UI.",
        },
      ],
    },
  ],

  skills: [
    {
      id: "skills-languages",
      category: "Languages",
      description: "Core languages used for web backends, scripting, queries, and DSA.",
      items: ["JavaScript", "Java", "C++", "SQL"],
    },
    {
      id: "skills-frontend",
      category: "Frontend",
      description: "UI components, routing, styling, and browser APIs.",
      items: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS"],
    },
    {
      id: "skills-backend",
      category: "Backend",
      description: "Server routes, REST API design, and middleware.",
      items: ["Node.js", "Express.js", "REST APIs"],
    },
    {
      id: "skills-databases",
      category: "Databases",
      description: "Document stores, relational SQL, and real-time sync.",
      items: ["MongoDB", "MySQL", "Convex"],
    },
    {
      id: "skills-tools",
      category: "Tools & Platforms",
      description: "Version control, hosting, auth, media, and automation.",
      items: ["Git", "GitHub", "VS Code", "Vercel", "n8n", "Clerk", "ImageKit"],
    },
  ],

  leadership: [
    {
      id: "lead-nss",
      title: "Head Boy, NSS BVCOE",
      organization: "National Service Scheme — BVCOE New Delhi",
      scope: "200+ Volunteers • 7-Day Special Camp",
      highlights: [
        "Led 200+ student volunteers across campus and community outreach programs.",
        "Organized and ran the 7-Day Special Camp.",
        "Received both the Best Leader and Best Volunteer awards.",
      ],
      metrics: ["200+ Volunteers", "7-Day Special Camp", "Best Leader Award", "Best Volunteer Award"],
    },
    {
      id: "lead-bvpcsi",
      title: "Event Management Head, BVPCSI",
      organization: "Bharati Vidyapeeth's Computer Society of India (BVPCSI)",
      scope: "BVEST Technical Fest • Alumni Meet",
      highlights: [
        "Coordinated event operations, schedules, and student teams for the BVEST Technical Fest.",
        "Managed logistics for the BVPCSI Alumni Meet.",
      ],
      metrics: ["BVPCSI Event Head", "BVEST Technical Fest", "Alumni Meet"],
    },
    {
      id: "lead-nyf",
      title: "Rajasthan Contingent Manager",
      organization: "National Youth Festival (NYF 2025)",
      scope: "NYF 2025 • Contingent Coordination",
      highlights: [
        "Served as Rajasthan Contingent Manager at NYF 2025, handling team coordination and event logistics.",
      ],
      metrics: ["NYF 2025", "Rajasthan Contingent Manager"],
    },
  ],

  engineeringNotes: [
    {
      id: "note-01",
      logNumber: "NOTE 01",
      systemTag: "DRDO Prototype • n8n + Gemini",
      title: "Parsing Unpredictable Gemini JSON in n8n",
      problem:
        "Interview question rendering broke intermittently when webhook responses came back from n8n.",
      rootCause:
        "Gemini frequently wrapped JSON arrays inside markdown code fences (```json ... ```) or nested them under keys like { output } or { questions } instead of returning a bare JSON array.",
      fix:
        "Added a multi-step extractor (parseN8nResponse + extractQuestionsArray) that strips markdown fences with regex, parses safely, unwraps nested objects, and falls back to an empty array guard.",
      outcome:
        "Frontend question loading stopped crashing on formatting drift and safely handles malformed webhook payloads.",
      codeSnippet: {
        filename: "lib/parseN8nResponse.ts",
        language: "typescript",
        code: `export interface InterviewQuestion {
  questionId: string;
  prompt: string;
  topic: string;
}

export function parseN8nResponse(raw: unknown): unknown {
  if (typeof raw !== "string") return raw;
  const cleaned = raw
    .trim()
    .replace(/^\`\`\`(?:json)?\\s*/i, "")
    .replace(/\\s*\`\`\`$/i, "");

  try {
    return JSON.parse(cleaned);
  } catch {
    return [];
  }
}

export function extractQuestionsArray(payload: unknown): InterviewQuestion[] {
  const parsed = parseN8nResponse(payload);
  if (Array.isArray(parsed)) return parsed;
  if (parsed && typeof parsed === "object") {
    const obj = parsed as Record<string, unknown>;
    const candidate = obj.questions ?? obj.output ?? obj.data;
    if (typeof candidate === "string") return extractQuestionsArray(candidate);
    if (Array.isArray(candidate)) return candidate as InterviewQuestion[];
  }
  return []; // Empty-array guard prevents UI crash
}`,
      },
      relatedAnchorId: "system-mock-interview",
    },
    {
      id: "note-02",
      logNumber: "NOTE 02",
      systemTag: "Web Speech API • Voice Capture",
      title: "Preventing Browser Web Speech API Microphone Abort Loops",
      problem:
        "Voice interviews spammed `aborted` errors and dropped microphone state whenever candidates paused or restarted speech capture.",
      rootCause:
        "Calling recognition.start() while a previous SpeechRecognition instance was still tearing down triggered browser InvalidStateError and abort loops.",
      fix:
        "Introduced a ref-based lifecycle guard (isListeningRef) checked before starting recognition, paired with explicit onend cleanup before re-arming.",
      outcome:
        "Stabilized live browser voice-to-text capture across candidate pauses and question transitions without aborted error spam.",
      codeSnippet: {
        filename: "hooks/useVoiceCapture.ts",
        language: "typescript",
        code: `const isListeningRef = useRef(false);
const recognitionRef = useRef<SpeechRecognition | null>(null);

function startListening() {
  const rec = recognitionRef.current;
  if (!rec || isListeningRef.current) return; // Prevent overlapping start()

  isListeningRef.current = true;
  rec.onend = () => {
    isListeningRef.current = false; // Release only after teardown completes
  };
  rec.onerror = (event) => {
    if (event.error === "aborted") {
      isListeningRef.current = false;
    }
  };

  try {
    rec.start();
  } catch {
    isListeningRef.current = false;
  }
}`,
      },
      relatedAnchorId: "system-mock-interview",
    },
    {
      id: "note-03",
      logNumber: "NOTE 03",
      systemTag: "CoinPath • MongoDB Aggregation",
      title: "Category Expense Analytics via MongoDB Aggregation (CoinPath)",
      problem:
        "Computing monthly expense breakdowns by reducing raw transaction arrays in client/Node code forced fetching full ledger history.",
      rootCause:
        "Client-side array loops transferred unnecessary documents over the network and re-computed sums on every dashboard render.",
      fix:
        "Moved category totals into a MongoDB $match + $group + $sort aggregation pipeline backed by compound indexes on userId and occurredAt.",
      outcome:
        "The dashboard fetches compact pre-grouped category totals in a single database query, keeping responses fast and clean.",
      codeSnippet: {
        filename: "services/analytics.js",
        language: "javascript",
        code: `export async function getMonthlyCategoryTotals(userId, startDate, endDate) {
  return Transaction.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        type: "expense",
        occurredAt: { $gte: startDate, $lte: endDate },
      },
    },
    {
      $group: {
        _id: "$category",
        totalSpent: { $sum: "$amount" },
        transactions: { $sum: 1 },
      },
    },
    { $sort: { totalSpent: -1 } },
  ]);
}`,
      },
      relatedAnchorId: "system-coinpath",
    },
  ],
};

/**
 * Generates deterministic, section-linked text chunks directly from PORTFOLIO_DATA
 * so the UI and /api/chat route share one verified source of truth.
 */
export function buildPortfolioRAGChunks(data: PortfolioData = PORTFOLIO_DATA): PortfolioRAGChunk[] {
  const chunks: PortfolioRAGChunk[] = [
    {
      id: "rag-personal",
      section: "Profile & Education",
      anchorId: "about",
      title: `${data.personal.name} — ${data.personal.role}`,
      content: [
        `Name: ${data.personal.name}`,
        `Role: ${data.personal.role}`,
        `Location: ${data.personal.location}`,
        `Current Focus: ${data.personal.currentFocus}`,
        `About: ${data.personal.aboutSummary}`,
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
      keywords: ["ashish kumar", "education", "bvcoe", "ggsipu", "cbse", "contact", "resume", "email", "github", "linkedin", "gate 2027"],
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
      title: "Technical Skills",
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
    ...data.engineeringNotes.map((note) => ({
      id: `rag-${note.id}`,
      section: "Engineering Notes",
      anchorId: "notes",
      title: `${note.logNumber} (${note.systemTag}): ${note.title}`,
      content: `Problem: ${note.problem}\nRoot Cause: ${note.rootCause}\nFix: ${note.fix}\nOutcome: ${note.outcome}`,
      keywords: [note.logNumber.toLowerCase(), note.systemTag.toLowerCase(), "bug fix", "debugging", "engineering notes"],
    })),
  ];

  return chunks;
}

export function buildPortfolioRAGContext(data: PortfolioData = PORTFOLIO_DATA): string {
  return buildPortfolioRAGChunks(data)
    .map((chunk) => `### [${chunk.section} | #${chunk.anchorId}] ${chunk.title}\n${chunk.content}`)
    .join("\n\n");
}
