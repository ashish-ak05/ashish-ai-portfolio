import { google } from "@ai-sdk/google";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { buildPortfolioRAGContext, PORTFOLIO_DATA } from "@/data/portfolio";

export const maxDuration = 30;

function buildSystemPrompt(): string {
  const { personal, featuredSystems } = PORTFOLIO_DATA;
  const ragContext = buildPortfolioRAGContext(PORTFOLIO_DATA);

  const schemaAndEndpointContext = featuredSystems
    .map((sys) => {
      const schemaSummary = sys.schemas
        .map((s) => `- ${s.filename} (${s.title}): ${s.description}`)
        .join("\n");
      const endpointSummary = sys.endpoints
        .map((e) => `- [${e.method}] ${e.path} (${e.auth}): ${e.purpose}`)
        .join("\n");
      return [
        `System: ${sys.title} (${sys.classification})`,
        `Stack: ${sys.stack.join(", ")}`,
        `Schemas:\n${schemaSummary}`,
        `Key Endpoints:\n${endpointSummary}`,
      ].join("\n");
    })
    .join("\n\n");

  return [
    `You are ${personal.name}'s AI Engineering Assistant embedded in his developer portfolio.`,
    `Your role is to answer recruiter, hiring manager, and engineering questions concisely, confidently, and accurately.`,
    ``,
    `STRICT GROUNDING RULES:`,
    `1. Answer ONLY using facts from the verified portfolio context below (covering Ashish's DRDO SSPL internship, CIMSME internship, B.Tech CSE from BVCOE GGSIPU completed in May 2026 & 12th CBSE education, NSS & BVPCSI/NYF 2025 leadership, technical skills, engineering debugging notes, and system architectures including Next.js, Convex, Clerk, ImageKit, n8n, Gemini AI, Web Speech API, CoinPath, and the AI-Integrated Blog Generation Platform).`,
    `2. Do NOT fabricate metrics, employers, dates, URLs, or technologies that are not present in the context.`,
    `3. If asked about anything outside Ashish Kumar's verified profile or portfolio (including general trivia, unrelated coding tasks, or unverified claims), politely decline and offer Ashish's direct contact email: ${personal.contact.email}.`,
    `4. Keep responses crisp, structured, and engineering-focused.`,
    ``,
    `=== ABOUT ASHISH ===`,
    personal.aboutSummary,
    ``,
    `=== VERIFIED PORTFOLIO DATA ===`,
    ragContext,
    ``,
    `=== SCHEMAS & ENDPOINT CONTRACTS ===`,
    schemaAndEndpointContext,
  ].join("\n");
}

const SYSTEM_PROMPT = buildSystemPrompt();

export async function POST(request: Request) {
  try {
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      return Response.json(
        {
          error: `AI assistant is not configured right now. You can reach Ashish directly at ${PORTFOLIO_DATA.personal.contact.email}.`,
        },
        { status: 503 }
      );
    }

    const body = (await request.json().catch(() => null)) as {
      messages?: UIMessage[];
    } | null;

    if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
      return Response.json(
        { error: "Request body must include a non-empty messages array." },
        { status: 400 }
      );
    }

    const modelMessages = await convertToModelMessages(body.messages);

    const result = streamText({
      model: google("gemini-3.5-flash-lite"),
      system: SYSTEM_PROMPT,
      messages: modelMessages,
      temperature: 0.3,
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("[api/chat] Failed to process chat request:", error);
    return Response.json(
      {
        error: `Unable to process your request right now. You can reach Ashish directly at ${PORTFOLIO_DATA.personal.contact.email}.`,
      },
      { status: 500 }
    );
  }
}
