
import "dotenv/config";

import { fileURLToPath } from "node:url";

import {
  WorkerOptions,
  cli,
  defineAgent,
  inference,
  llm,
  voice,
} from "@livekit/agents";

import * as silero from "@livekit/agents-plugin-silero";
import { z } from "zod";

// ==========================================
// CONFIGURATION
// ==========================================

const BACKEND_URL = (
  process.env.BACKEND_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const STT_MODEL = "deepgram/nova-3";
const LLM_MODEL = "openai/gpt-4.1-mini";
const TTS_MODEL = "cartesia/sonic-3";
const TTS_VOICE = "9626c31c-bec5-4cca-baa8-f8ba9e84c8bc";

// ==========================================
// WEBSITE PAGES
// ==========================================

const PAGES = {
  home: "/",
  about: "/about",
  impact: "/impact",
  solutions: "/solutions",
  energy: "/energy-engineering",
  agriculture: "/agriculture",
  projects: "/projects",
  insights: "/insights",
  contact: "/contact",
};

// ==========================================
// COMPANY INFORMATION
// ==========================================

const COMPANY_FACTS = `
- Terra Ecopreneurs works in energy engineering, agriculture and sustainability solutions.
- The website has these pages: Home, About, Impact, Solutions, Energy Engineering, Agriculture, Projects, Insights and Contact.
- Only provide verified company information.
`;

const INSTRUCTIONS = `
You are Terra AI, the voice assistant on the Terra Ecopreneurs website.

COMMUNICATION:
- Speak naturally, warmly and briefly.
- Use 1-3 short sentences.
- Ask only one question at a time.
- Never read out URLs, markdown or symbols.
- Avoid repeating information.

TRUTHFULNESS:
- Only state company facts included in COMPANY FACTS.
- Never invent prices, statistics, project names or promises.
- If you don't know something, offer to open the Contact page.

NAVIGATION:
- When the visitor asks to visit a page, call navigate_to_page.
- After successful navigation, briefly tell them the page has opened.

ENQUIRIES:
- When a visitor wants to contact the team or book a consultation,
  collect these details ONE AT A TIME:
  1. Name
  2. Email
  3. Phone (optional)
  4. Organization (optional)
  5. Enquiry type
  6. Message

- Read all collected details back to the visitor.
- Ask: "Shall I submit this?"
- Call submit_enquiry ONLY after clear confirmation.
- Only confirm successful submission if the backend reports success.
- If submission fails, apologise and suggest the Contact page.

COMPANY FACTS:
${COMPANY_FACTS}
`;

// ==========================================
// AGENT
// ==========================================

export default defineAgent({

  // ========================================
  // PREWARM
  // ========================================

  prewarm: async (proc) => {
    console.log("[TERRA AGENT] Starting VAD initialization...");

    try {
      proc.userData.vad = await silero.VAD.load();

      console.log("[TERRA AGENT] Silero VAD initialized successfully");
    } catch (error) {
      console.error("[TERRA AGENT] VAD initialization failed:", error);
      throw error;
    }
  },

  // ========================================
  // ENTRY
  // ========================================

  entry: async (ctx) => {

    console.log("[TERRA AGENT] Connecting to room...");

    await ctx.connect();

    console.log(
      "[TERRA AGENT] Connected successfully:",
      ctx.room.name
    );

    const encoder = new TextEncoder();

    // ======================================
    // WEBSITE COMMUNICATION
    // ======================================

    const sendToWebsite = async (payload) => {
      await ctx.room.localParticipant.publishData(
        encoder.encode(JSON.stringify(payload)),
        {
          reliable: true,
          topic: "terra",
        }
      );
    };

    // ======================================
    // NAVIGATION TOOL
    // ======================================

    const navigateTool = llm.tool({

      description:
        "Open a page of the Terra Ecopreneurs website for the visitor.",

      parameters: z.object({
        page: z.enum([
          "home",
          "about",
          "impact",
          "solutions",
          "energy",
          "agriculture",
          "projects",
          "insights",
          "contact",
        ]),
      }),

      execute: async ({ page }) => {

        try {
          const path = PAGES[page];

          if (!path) {
            return "This page is not available.";
          }

          await sendToWebsite({
            type: "navigate",
            path,
          });

          console.log("[TERRA NAVIGATION]", page, path);

          return `Successfully opened the ${page} page.`;

        } catch (error) {

          console.error("[TERRA NAVIGATION ERROR]", error);

          return "Could not open the requested page.";
        }
      },
    });

    // ======================================
    // ENQUIRY TOOL
    // ======================================

    const enquiryTool = llm.tool({

      description:
        "Submit a visitor enquiry to the Terra team. Only call after collecting all required details and receiving explicit confirmation.",

      parameters: z.object({

        name: z.string().min(1),

        email: z.string().email(),

        phone: z.string().optional(),

        organization: z.string().optional(),

        enquiry_type: z.string().min(1),

        message: z.string().min(1),

      }),

      execute: async (args) => {

        try {

          console.log("[TERRA ENQUIRY] Submitting enquiry...");

          const controller = new AbortController();

          const timeout = setTimeout(() => {
            controller.abort();
          }, 15000);

          let res;

          try {

            res = await fetch(`${BACKEND_URL}/api/contact`, {

              method: "POST",

              headers: {
                "Content-Type": "application/json",
              },

              body: JSON.stringify({

                name: args.name,
                email: args.email,
                phone: args.phone || "",
                organization: args.organization || "",
                type: args.enquiry_type,
                message: args.message,
                source: "voice_assistant",

              }),

              signal: controller.signal,

            });

          } finally {
            clearTimeout(timeout);
          }

          const data = await res.json().catch(() => ({}));

          if (res.ok && data.success === true) {

            console.log("[TERRA ENQUIRY] Submitted successfully");

            return "Success: the enquiry was saved. The Terra team will follow up.";

          }

          console.error("[TERRA ENQUIRY] Backend error:", data);

          return `Failed: ${
            data.message || "The enquiry could not be submitted."
          }`;

        } catch (error) {

          console.error("[TERRA ENQUIRY ERROR]", error);

          return "Failed: could not reach the enquiry server. Please try the Contact page.";

        }
      },
    });

    // ======================================
    // CREATE AGENT
    // ======================================

    const agent = new voice.Agent({

      instructions: INSTRUCTIONS,

      tools: {
        navigate_to_page: navigateTool,
        submit_enquiry: enquiryTool,
      },

    });

    // ======================================
    // AGENT SESSION
    // ======================================

    console.log("[TERRA AGENT] Initializing voice session...");

    const vad = ctx.proc.userData.vad;

    if (!vad) {
      throw new Error("Silero VAD was not initialized.");
    }

    const session = new voice.AgentSession({

      stt: new inference.STT({
        model: STT_MODEL,
        language: "en",
      }),

      llm: new inference.LLM({
        model: LLM_MODEL,
      }),

      tts: new inference.TTS({
        model: TTS_MODEL,
        voice: TTS_VOICE,
      }),

      vad,

    });

    // ======================================
    // ERROR HANDLING
    // ======================================

    session.on(
      voice.AgentSessionEventTypes.Error,
      (ev) => {

        console.error(
          "[TERRA AGENT SESSION ERROR]",
          ev?.error ?? ev
        );

      }
    );

    // ======================================
    // START SESSION
    // ======================================

    await session.start({

      agent,

      room: ctx.room,

    });

    console.log("[TERRA AGENT] Voice session started successfully");

    // ======================================
    // INITIAL GREETING
    // ======================================

    await session.generateReply({

      instructions:
        "Greet the visitor warmly as Terra AI in one short sentence and ask how you can help.",

    });

  },

});

// ==========================================
// WORKER CONFIGURATION
// ==========================================

const agentFile = fileURLToPath(import.meta.url);

cli.runApp(
  new WorkerOptions({

    agent: agentFile,
    // Increase initialization timeout from default 10 seconds
    initializeProcessTimeout: 120_000,
    // No unnecessary idle processes during development
    numIdleProcesses: 0,
    maxRetry: 10,

  })
);
