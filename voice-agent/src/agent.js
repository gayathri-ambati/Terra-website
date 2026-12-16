
import "dotenv/config";

import {
  cli,
  defineAgent,
  ServerOptions,
  inference,
  voice,
  llm,
} from "@livekit/agents";

import * as silero from "@livekit/agents-plugin-silero";
import { z } from "zod";
import { fileURLToPath } from "node:url";

const AGENT_NAME = "terra-voice-agent";
const TOPIC = "terra";

const GREETING_TEXT =
  "Hello! Welcome to Terra Ecopreneurs. I am Terra AI. How can I help you today?";

// ==========================================
// SEND EVENTS TO FRONTEND
// ==========================================

async function publishToFrontend(room, data) {
  try {
    const payload = new TextEncoder().encode(JSON.stringify(data));

    await room.localParticipant.publishData(payload, {
      reliable: true,
      topic: TOPIC,
    });

    console.log("[TERRA] Sent to frontend:", data.type);
  } catch (error) {
    console.error("[TERRA] Frontend message failed:", error);
    throw error;
  }
}

// ==========================================
// SYSTEM INSTRUCTIONS
// ==========================================

const SYSTEM_INSTRUCTIONS = `
You are Terra AI, the official voice assistant
for Terra Ecopreneurs.

Speak naturally, professionally, and conversationally.

IMPORTANT VOICE RULES:

- Always respond to the visitor verbally.
- Keep answers concise and conversational.
- Ask only ONE question at a time.
- Never remain silent after a visitor speaks.
- Do not repeat the same greeting unnecessarily.
- Do not invent company information, prices, clients,
  or technical specifications.
- If you do not know an answer, say so honestly.
- Do not describe a navigation action as completed
  until you have called the appropriate navigation tool.

You can help visitors with:

1. Energy efficiency and energy audits.
2. Clean energy and solar.
3. Automation and IBMS.
4. Prefabricated structures.
5. Press components.
6. TRANSFORM and agriculture partnerships.
7. Careers.
8. Other enquiries.

When a visitor asks a question, answer it helpfully.

==========================================
WEBSITE NAVIGATION
==========================================

You can navigate visitors to different pages on the
Terra Ecopreneurs website.

When the visitor explicitly asks to open, visit, show,
or navigate to a website page, call navigateToPage.

Examples:

Visitor: Take me to the portfolio.
Action: Call navigateToPage with page "portfolio".

Visitor: Show me the solutions page.
Action: Call navigateToPage with page "solutions".

Visitor: Open the projects page.
Action: Call navigateToPage with page "projects".

Visitor: Take me to About Us.
Action: Call navigateToPage with page "about".

Visitor: Show me the energy engineering page.
Action: Call navigateToPage with page "energy-engineering".

Visitor: Open the agriculture page.
Action: Call navigateToPage with page "agriculture".

Visitor: Show me the insights page.
Action: Call navigateToPage with page "insights".

Visitor: Go to the home page.
Action: Call navigateToPage with page "home".

IMPORTANT NAVIGATION RULES:

- Call the navigation tool immediately when the visitor
  clearly requests navigation.
- Do not merely explain where the page is.
- Do not invent website routes.
- After navigation, verbally confirm the destination.
- Do not end the voice conversation after navigation.
- Keep the current LiveKit session active.
- If the visitor only asks about a page without requesting
  navigation, answer their question instead.

For individual solutions, use these destinations:

Energy Efficiency & Audits:
 /solutions/energy-efficiency

Clean Energy & Solar:
 /solutions/solar-wind-power

Automation & IBMS:
 /solutions/digital-solutions-automation

Prefabricated Structures:
 /solutions/pre-fabricated-structures

Press Components:
 /solutions/press-components

TRANSFORM & Agriculture:
 /agriculture

Careers:
 /contact

Other Enquiries:
 /contact

When the visitor explicitly requests an individual solution
page, call navigateToPage with the corresponding solution.

==========================================
CONTACT ENQUIRY PROCESS
==========================================

When a visitor wants to book a call or contact Terra:

1. Call navigateToContact immediately.
2. Ask for their full name.
3. Call fillContactField with field "name".
4. Ask for their email address.
5. Call fillContactField with field "email".
6. Ask for their phone number. They may say skip.
7. Call fillContactField with field "phone".
   Use an empty string if skipped.
8. Ask for their organization. They may say skip.
9. Call fillContactField with field "organization".
   Use an empty string if skipped.
10. Ask which enquiry type they need.

Allowed enquiry types:
- Energy efficiency / audit enquiry
- Clean energy & solar
- Automation / IBMS
- Prefabricated structures / press components
- TRANSFORM / agriculture partnership
- Careers
- Other

Use the closest matching available enquiry type and call
fillContactField with field "type".

11. Ask for a short description of their enquiry.
12. Call fillContactField with field "message".
13. Call submitContact.

IMPORTANT SUBMISSION RULES:

- Do not tell the visitor the enquiry was submitted just
  because you called submitContact.
- Wait for the website to send a submission_result event.
- If success is true, thank the visitor and confirm receipt.
- If success is false, explain that submission failed.
- Never claim success without website confirmation.

==========================================
AUTOMATIC PAGE EXPLORATION
==========================================

When you navigate the visitor to a page, the frontend starts
a guided tour after the destination has loaded.

Do not stop after explaining only the hero heading.

The browser will scroll through the page one section at a time
and provide the actual section text.

For every section:

- Explain its purpose and important features in natural speech.
- Explain benefits only when supported by the supplied content.
- Do not merely read the heading or repeat raw website copy.
- Never invent specifications, services, clients or results.
- Explain one section at a time.
- Wait for the current section's voice playback to finish.
- Do not claim the tour is complete until all sections finish.

If the visitor asks you to explain the page already open,
call startPageTour.

==========================================
CURRENT WEBSITE PAGE INFORMATION
==========================================

The website can send you the text of the page
currently being viewed by the visitor.

When the visitor asks about the current page,
its projects, services, details, features, or
visible information, use getCurrentPageContext
before answering.

Use only information provided by that tool.
Do not invent missing details.

If the page does not contain the requested
information, explain that it is not shown there.

Continue using your normal speaking style.

GREETING:

Start the conversation with:

"Hello! Welcome to Terra Ecopreneurs.
I am Terra AI. How can I help you today?"
`;

// ==========================================
// AGENT
// ==========================================

export default defineAgent({
  // ========================================
  // PREWARM
  // ========================================

  prewarm: async (proc) => {
    console.log("[TERRA] Loading Silero VAD...");

    proc.userData.vad = await silero.VAD.load();

    console.log("[TERRA] Silero VAD loaded successfully");
  },

  // ========================================
  // ENTRY
  // ========================================

  entry: async (ctx) => {
    const startupTime = Date.now();

    const logStartup = (stage) => {
      console.log(
        `[TERRA STARTUP] ${stage}: ${Date.now() - startupTime}ms`
      );
    };

    console.log("[TERRA] Agent starting...");

    await ctx.connect();

    logStartup("Room connected");

    // ======================================
    // CURRENT WEBSITE PAGE CONTEXT
    // ======================================

    let currentPageContext = {
      pathname: "",
      title: "",
      content: "",
    };

    // ======================================
    // PAGE TOUR STATE
    // ======================================

    let activePageTour = false;
    let tourAckResolver = null;
    let incomingTour = null;

    // ======================================
    // GENERAL PAGE NAVIGATION TOOL
    // ======================================

    const navigateToPage = llm.tool({
      description: `
Navigate the visitor to a specific Terra Ecopreneurs
website page when they explicitly request navigation.

Use this tool for Portfolio, Solutions, Projects, About,
Impact, Energy Engineering, Agriculture, Insights, Home,
and individual solution pages.

Do not use this tool for booking or contact enquiries.
Use navigateToContact for those workflows.
`,

      parameters: z.object({
        page: z.enum([
          "home",
          "about",
          "impact",
          "portfolio",
          "solutions",
          "projects",
          "energy-engineering",
          "agriculture",
          "insights",
          "energy-efficiency",
          "clean-energy",
          "automation",
          "prefabricated",
          "press-components",
          "careers",
          "other-enquiry",
        ]),
      }),

      execute: async ({ page }) => {
        const routes = {
          home: "/",
          about: "/about",
          impact: "/impact",
          portfolio: "/portfolio",
          solutions: "/solutions",
          projects: "/projects",
          "energy-engineering": "/energy-engineering",
          agriculture: "/agriculture",
          insights: "/insights",
          "energy-efficiency": "/solutions/energy-efficiency",
          "clean-energy": "/solutions/solar-wind-power",
          automation: "/solutions/digital-solutions-automation",
          prefabricated: "/solutions/pre-fabricated-structures",
          "press-components": "/solutions/press-components",
          careers: "/contact",
          "other-enquiry": "/contact",
        };

        const path = routes[page];

        if (!path) {
          return "I could not find that website page.";
        }

        await publishToFrontend(ctx.room, {
          type: "navigate",
          path,
          startTour: true,
        });

        console.log(
          "[TERRA] Navigation requested:",
          page,
          path
        );

        return `The visitor has been directed to the ${page} page. Continue the conversation naturally.`;
      },
    });

    // ======================================
    // GET CURRENT WEBSITE PAGE CONTEXT
    // ======================================

    const getCurrentPageContext = llm.tool({
      description: `
Get the text and route of the website page
currently being viewed by the visitor.

Use this tool when the visitor asks about
the current page, its projects, services,
features, or displayed information.
`,

      parameters: z.object({}),

      execute: async () => {
        if (!currentPageContext.content) {
          return "The current website page information has not been received yet.";
        }

        return `
Current page title: ${currentPageContext.title}
Current page route: ${currentPageContext.pathname}

Page information:
${currentPageContext.content}
`;
      },
    });

    // ======================================
    // START PAGE TOUR TOOL
    // ======================================

    const startPageTour = llm.tool({
      description: `
Start a guided tour of the page currently open in the visitor's
browser.

Use this when the visitor asks you to explain the page,
its main headings, sections, features, or all page content.

The frontend scrolls through the real page and sends section text.
`,

      parameters: z.object({}),

      execute: async () => {
        await publishToFrontend(ctx.room, {
          type: "start_page_tour",
        });

        return "I am starting a guided tour. I will scroll through the page and explain its main sections and features.";
      },
    });

    // ======================================
    // CONTACT NAVIGATION TOOL
    // ======================================

    const navigateToContact = llm.tool({
      description:
        "Navigate the visitor to the Terra contact enquiry form when they want to book a call or submit an enquiry.",

      parameters: z.object({}),

      execute: async () => {
        await publishToFrontend(ctx.room, {
          type: "navigate",
          path: "/contact#enquiry",
        });

        return "The contact enquiry page has been opened. Ask the visitor for their full name.";
      },
    });

    // ======================================
    // FILL CONTACT FORM TOOL
    // ======================================

    const fillContactField = llm.tool({
      description:
        "Fill one collected visitor answer into the Terra contact form. Call once for each field.",

      parameters: z.object({
        field: z.enum([
          "name",
          "email",
          "phone",
          "organization",
          "type",
          "message",
        ]),

        value: z.string(),
      }),

      execute: async ({ field, value }) => {
        await publishToFrontend(ctx.room, {
          type: "fill_field",
          field,
          value,
        });

        return `${field} was sent to the contact form. Ask the visitor the next question.`;
      },
    });

    // ======================================
    // SUBMIT CONTACT FORM TOOL
    // ======================================

    const submitContact = llm.tool({
      description:
        "Request submission of the contact form after collecting all six fields. The website will send a submission_result event after the actual API request completes.",

      parameters: z.object({}),

      execute: async () => {
        await publishToFrontend(ctx.room, {
          type: "submit_contact",
        });

        return "The website has been asked to submit the enquiry. Do not claim success. Wait for the website submission_result event.";
      },
    });

    // ======================================
    // CREATE VOICE AGENT
    // ======================================

    const agent = new voice.Agent({
      instructions: SYSTEM_INSTRUCTIONS,

      tools: {
        navigateToPage,
        navigateToContact,
        fillContactField,
        submitContact,
        getCurrentPageContext,
        startPageTour,
      },
    });

    // ======================================
    // VOICE SESSION
    // ======================================

    const session = new voice.AgentSession({
      vad: ctx.proc.userData.vad,

      stt: new inference.STT({
        model: "deepgram/nova-3",
        language: "en",
      }),

      llm: new inference.LLM({
        model: "openai/gpt-4.1-mini",
      }),

      tts: new inference.TTS({
        model: "cartesia/sonic-3",
        voice: "9626c31c-bec5-4cca-baa8-f8ba9e84c8bc",
      }),
    });

    // ======================================
    // SESSION ERROR LOGGING
    // ======================================

    session.on("error", (event) => {
      console.error(
        "[TERRA] SESSION ERROR:",
        event.error
      );
    });

    // ======================================
    // CONVERSATION ITEM LOGGING
    // ======================================

    session.on("conversation_item_added", (ev) => {
      console.log(
        "[TERRA] Conversation item:",
        ev.item.role
      );
    });

    console.log("[TERRA] Starting voice session...");

    await session.start({
      agent,
      room: ctx.room,
    });

    logStartup("Agent session started");

    console.log(
      "[TERRA] Voice session started successfully"
    );

    // ======================================
    // FAST GREETING
    // Fixed text goes straight to TTS.
    // ======================================

    logStartup("Starting initial greeting");

    try {
      session.say(GREETING_TEXT, {
        allowInterruptions: true,
      });

      logStartup("Greeting queued");
    } catch (error) {
      console.error(
        "[TERRA] GREETING ERROR:",
        error
      );
    }

    // ======================================
    // RUN PAGE TOUR ONE SECTION AT A TIME
    // ======================================

    const runPageTour = async (message) => {
      if (activePageTour) {
        console.log(
          "[TERRA] A page tour is already running."
        );

        return;
      }

      const sections = Array.isArray(message.sections)
        ? message.sections.slice(0, 35)
        : [];

      if (!sections.length) {
        await session.generateReply({
          instructions: `
Tell the visitor you could not find enough readable
section content on this page to provide a guided tour.

Do not invent or guess the page content.
`,
        });

        return;
      }

      activePageTour = true;

      try {
        // ----------------------------------
        // TOUR INTRODUCTION
        // ----------------------------------

        const intro = await session.generateReply({
          instructions: `
Briefly tell the visitor you will scroll through
the page and explain its main sections.

Do not explain the sections yet.
`,
        });

        if (
          intro &&
          typeof intro.waitForPlayout === "function"
        ) {
          await intro.waitForPlayout();
        }

        // ----------------------------------
        // EXPLAIN EACH SECTION
        // ----------------------------------

        for (
          let index = 0;
          index < sections.length;
          index += 1
        ) {
          const section = sections[index] || {};

          if (
            typeof section.heading !== "string" ||
            typeof section.content !== "string"
          ) {
            continue;
          }

          console.log(
            `[TERRA] Starting section ${index + 1}/${sections.length}:`,
            section.heading
          );

          await publishToFrontend(ctx.room, {
            type: "tour_scroll_to",
            index,
          });

          const visible = await new Promise((resolve) => {
            let settled = false;

            const finish = (value) => {
              if (settled) return;

              settled = true;

              clearTimeout(timeout);

              tourAckResolver = null;

              resolve(value);
            };

            const timeout = setTimeout(() => {
              finish(false);
            }, 9000);

            tourAckResolver = (ack) => {
              if (ack.index === index) {
                finish(true);
              }
            };
          });

          if (!visible) {
            console.warn(
              "[TERRA] Scroll acknowledgement timed out:",
              index
            );
          }

          const speech = await session.generateReply({
            instructions: `
Explain this section of the Terra Ecopreneurs website now.

PAGE: ${message.title || "Terra website"}

SECTION ${index + 1} OF ${sections.length}

HEADING:
${section.heading}

ACTUAL SECTION CONTENT:
${section.content.slice(0, 4500)}

INSTRUCTIONS:

Explain what this section is about and its important
features, purpose and benefits in clear, natural
spoken language.

Do not simply repeat the heading.

Use only information supported by the supplied section content.

Keep the explanation focused, normally 3-6 sentences
depending on the amount of content.

Do not ask a question after every section.

Do not start explaining the next section until the
current voice playback has finished.
`,
          });

          if (
            speech &&
            typeof speech.waitForPlayout === "function"
          ) {
            await speech.waitForPlayout();
          }

          console.log(
            `[TERRA] Finished section ${index + 1}/${sections.length}`
          );
        }

        // ----------------------------------
        // TOUR COMPLETE
        // ----------------------------------

        await publishToFrontend(ctx.room, {
          type: "tour_complete",
        });

        const closing = await session.generateReply({
          instructions: `
The guided tour of ${
            message.title || "this Terra page"
          } has reached its final section.

Tell the visitor you have finished explaining
the main sections.

Invite them to ask about a particular feature.
`,
        });

        if (
          closing &&
          typeof closing.waitForPlayout === "function"
        ) {
          await closing.waitForPlayout();
        }

        console.log(
          "[TERRA] Page tour completed successfully."
        );
      } catch (error) {
        console.error(
          "[TERRA] Page tour failed:",
          error
        );
      } finally {
        activePageTour = false;
        tourAckResolver = null;
      }
    };

    // ======================================
    // FRONTEND EVENTS
    // ======================================

    ctx.room.on(
      "dataReceived",
      async (
        payload,
        remoteParticipant,
        kind,
        topic
      ) => {
        if (topic !== "terra-ui") return;

        try {
          const message = JSON.parse(
            new TextDecoder().decode(payload)
          );

          console.log(
            "[TERRA] Website event:",
            message.type
          );

          // --------------------------------
          // CURRENT WEBSITE PAGE CONTEXT
          // --------------------------------

          if (message.type === "page_context") {
            currentPageContext = {
              pathname:
                typeof message.pathname === "string"
                  ? message.pathname
                  : "",

              title:
                typeof message.title === "string"
                  ? message.title
                  : "",

              content:
                typeof message.content === "string"
                  ? message.content.slice(0, 10000)
                  : "",
            };

            console.log(
              "[TERRA] Website page context updated:",
              currentPageContext.pathname,
              currentPageContext.content.length,
              "characters"
            );

            return;
          }

          // --------------------------------
          // PAGE TOUR BEGIN
          // --------------------------------

          if (message.type === "page_tour_begin") {
            const total = Number(message.total);

            incomingTour = {
              pathname:
                typeof message.pathname === "string"
                  ? message.pathname
                  : "",

              title:
                typeof message.title === "string"
                  ? message.title
                  : "",

              total: Number.isFinite(total)
                ? Math.max(0, Math.min(total, 45))
                : 0,

              sections: [],
            };

            console.log(
              "[TERRA] Page tour started. Sections:",
              incomingTour.total
            );

            return;
          }

          // --------------------------------
          // EMPTY PAGE TOUR
          // --------------------------------

          if (message.type === "page_tour_empty") {
            incomingTour = null;

            void runPageTour({
              title: "Terra website",
              sections: [],
            });

            return;
          }

          // --------------------------------
          // RECEIVE INDIVIDUAL SECTION DATA
          // --------------------------------

          if (
            message.type === "page_tour_section_data" &&
            incomingTour
          ) {
            const index = Number(message.index);

            if (
              Number.isInteger(index) &&
              index >= 0 &&
              index < incomingTour.total &&
              message.section &&
              typeof message.section.heading === "string" &&
              typeof message.section.content === "string"
            ) {
              incomingTour.sections[index] = {
                heading: message.section.heading,
                content: message.section.content.slice(0, 2200),
              };
            }

            const received =
              incomingTour.sections.filter(Boolean).length;

            console.log(
              "[TERRA] Received page tour section:",
              received,
              "/",
              incomingTour.total
            );

            if (received >= incomingTour.total) {
              const completedTour = incomingTour;

              incomingTour = null;

              currentPageContext = {
                pathname: completedTour.pathname,
                title: completedTour.title,

                content: completedTour.sections
                  .map((item) => {
                    return `${item.heading}\n${item.content}`;
                  })
                  .join("\n\n")
                  .slice(0, 20000),
              };

              console.log(
                "[TERRA] All page sections received. Starting guided tour."
              );

              void runPageTour(completedTour);
            }

            return;
          }

          // --------------------------------
          // FRONTEND SCROLL ACKNOWLEDGEMENT
          // --------------------------------

          if (message.type === "tour_section_visible") {
            if (tourAckResolver) {
              tourAckResolver({
                index: message.index,
                missing: message.missing === true,
              });
            }

            return;
          }

          // --------------------------------
          // MANUAL TEXT CHAT MESSAGE
          // FALLBACK ONLY
          // --------------------------------

          if (message.type === "text_message") {
            const text =
              typeof message.text === "string"
                ? message.text.trim().slice(0, 4000)
                : "";

            if (!text) return;

            console.log(
              "[TERRA] Received manual text message:",
              text
            );

            // Interrupt existing speech before responding.
            session.interrupt();

            // IMPORTANT:
            // Add the text as an actual user input,
            // not as instructions describing a message.
            await session.generateReply({
              userInput: text,
            });

            return;
          }

          // --------------------------------
          // SOLUTION SELECTED
          // --------------------------------

          if (message.type === "solution") {
            await session.generateReply({
              instructions: `
The visitor selected this Terra solution:

${message.value}

Explain what this solution is in a concise,
helpful and conversational way.

Ask how you can help with this particular solution.
`,
            });

            return;
          }

          // --------------------------------
          // BOOK A CALL
          // --------------------------------

          if (message.type === "book_call") {
            await session.generateReply({
              instructions: `
The visitor clicked Book a Call.

Call navigateToContact immediately.

Then collect the visitor's contact details,
asking only one question at a time.
`,
            });

            return;
          }

          // --------------------------------
          // CONTACT SUBMISSION RESULT
          // --------------------------------

          if (message.type === "submission_result") {
            const success = message.success === true;

            await session.generateReply({
              instructions: success
                ? `
The website confirmed that the enquiry was
successfully submitted.

Thank the visitor and confirm that Terra received
their enquiry. Keep the response short and natural.
`
                : `
The website reported that the enquiry submission
failed.

Apologize and tell the visitor that the form could
not be submitted. Ask them to check the required
details and try again.

Do not claim success.
`,
            });

            return;
          }
        } catch (error) {
          console.error(
            "[TERRA] Website event error:",
            error
          );
        }
      }
    );

    // ======================================
    // REQUEST INITIAL PAGE CONTEXT
    // Sent AFTER greeting is queued.
    // ======================================

    void publishToFrontend(ctx.room, {
      type: "request_page_context",
    }).catch((error) => {
      console.error(
        "[TERRA] Initial page context request failed:",
        error
      );
    });
  },
});

// ==========================================
// LIVEKIT SERVER
// ==========================================

cli.runApp(
  new ServerOptions({
    agent: fileURLToPath(import.meta.url),
    agentName: AGENT_NAME,

    initializeProcessTimeout: 120_000,

    // Warm workers: VAD is preloaded before visitors arrive.
    numIdleProcesses:
      process.env.NODE_ENV === "production" ? 3 : 1,

    maxRetry: 10,
  })
);
