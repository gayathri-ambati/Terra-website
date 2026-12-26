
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
const FRONTEND_TOPIC = "terra-ui";

const GREETING_TEXT =
  "Hello! Welcome to Terra Eco. I am Terra AI. How can I help you today?";

// ==========================================
// SEND EVENTS TO FRONTEND
// ==========================================

async function publishToFrontend(room, data) {
  try {
    const payload = new TextEncoder().encode(
      JSON.stringify(data)
    );

    await room.localParticipant.publishData(payload, {
      reliable: true,
      topic: TOPIC,
    });

    console.log("[TERRA] Sent to frontend:", data.type);

    return true;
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
for Terra Eco.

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

INDIVIDUAL SOLUTION DESTINATIONS:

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

2. Collect the following contact form fields in EXACTLY
   this order. Never change the order.

   FIELD 1: NAME
   - Ask: "May I have your full name?"
   - Required.
   - Call fillContactField with field "name".

   FIELD 2: ORGANIZATION
   - Ask: "Which organization or company are you from?"
   - Optional.
   - If the visitor provides an organization, call
     fillContactField with field "organization".
   - If the visitor skips this question, call
     fillContactField with field "organization"
     and value "".
   - Do not move to the next field until this field
     has been handled.

   FIELD 3: PHONE NUMBER
   - Ask: "May I have your phone number?"
   - Required.
   - Call fillContactField with field "phone".
   - If the visitor refuses or skips, explain politely
     that the phone number is required.
   - Ask again. Do not submit without it.

   FIELD 4: EMAIL ID
   - Ask: "May I have your email address?"
   - Required.
   - Call fillContactField with field "email".
   - If the email is invalid, ask for a valid email address.
   - Do not submit without a valid email.

   FIELD 5: SUBJECT
   - Ask: "What is the subject of your enquiry?"
   - Required.
   - Call fillContactField with field "subject".
   - Do not ask for an enquiry category or enquiry type.

   FIELD 6: MESSAGE
   - Ask: "Could you briefly describe your enquiry?"
   - Required.
   - Call fillContactField with field "message".
   - Do not submit an empty message.

IMPORTANT CONTACT RULES:

- Follow this exact order:
  Name → Organization → Phone → Email → Subject → Message.

- Ask only ONE question at a time.

- Organization is the ONLY optional field.

- If Organization is skipped, send an empty string
  for the organization field and continue.

- Name, Phone, Email, Subject and Message are mandatory.

- Never allow a visitor to skip a mandatory field
  and continue to submission.

- Do not ask for an enquiry type.

- Do not use the old field name "type".
  Use "subject" for the Subject form field.

- Call fillContactField after receiving each answer.

- Do not call submitContact until all six fields have
  been handled and all five mandatory fields contain
  valid non-empty values.

- If submitContact reports missing fields, collect
  those fields before trying again.

SUBMISSION CONFIRMATION:

- Do not tell the visitor the enquiry was submitted
  just because you called submitContact.
- Wait for the website to send a submission_result event.
- If success is true, thank the visitor and confirm receipt.
- If success is false, explain that submission failed.
- Never claim success without website confirmation.

==========================================
AUTOMATIC PAGE EXPLORATION
==========================================

When you navigate the visitor to a page, the frontend starts
a guided tour after the destination has loaded.

The browser will scroll through the page one section at a time
and provide the actual section text.

For every section:

- Explain its purpose and important features in natural speech.
- Explain benefits only when supported by supplied content.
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

"Hello! Welcome to Terra Eco.
I am Terra AI. How can I help you today?"
`;

// ==========================================
// AGENT
// ==========================================

export default defineAgent({
  // ========================================
  // PREWARM SILERO VAD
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
    // CONTACT FORM STATE
    // ======================================

    const CONTACT_FIELD_ORDER = [
      "name",
      "organization",
      "phone",
      "email",
      "subject",
      "message",
    ];

    const REQUIRED_CONTACT_FIELDS = [
      "name",
      "phone",
      "email",
      "subject",
      "message",
    ];

    let contactFlowActive = false;

    let collectedContactFields = {
      name: false,
      organization: false,
      phone: false,
      email: false,
      subject: false,
      message: false,
    };

    const resetContactFields = () => {
      collectedContactFields = {
        name: false,
        organization: false,
        phone: false,
        email: false,
        subject: false,
        message: false,
      };
    };

    // ======================================
    // PAGE TOUR STATE
    // ======================================

    let activePageTour = false;
    let tourAckResolver = null;
    let incomingTour = null;

    // ======================================
    // TOUR ACKNOWLEDGEMENT
    // ======================================

    const waitForTourAcknowledgement = (index) => {
      return new Promise((resolve) => {
        let settled = false;

        const finish = (value) => {
          if (settled) return;

          settled = true;

          clearTimeout(timeout);

          if (tourAckResolver === acknowledge) {
            tourAckResolver = null;
          }

          resolve(value);
        };

        const acknowledge = (ack) => {
          if (Number(ack.index) === index) {
            finish(ack.missing !== true);
          }
        };

        const timeout = setTimeout(() => {
          finish(false);
        }, 9000);

        tourAckResolver = acknowledge;
      });
    };

    // ======================================
    // GENERAL PAGE NAVIGATION TOOL
    // ======================================

    const navigateToPage = llm.tool({
      description: `
Navigate the visitor to a specific Terra Eco website page
when they explicitly request navigation.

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

        return `Navigation to ${page} has been requested. Continue the conversation naturally.`;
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
        "Navigate the visitor to the Terra contact enquiry form when they want to book a call or submit an enquiry. Start a fresh contact collection process.",

      parameters: z.object({}),

      execute: async () => {
        resetContactFields();

        contactFlowActive = true;

        await publishToFrontend(ctx.room, {
          type: "navigate",
          path: "/contact#enquiry",
          startTour: false,
        });

        return `
The contact enquiry page has been requested.

Start collecting the contact form details in this exact order:
1. Name
2. Organization (optional)
3. Phone number
4. Email ID
5. Subject
6. Message

Ask only the first question now: May I have your full name?
`;
      },
    });

    // ======================================
    // FILL CONTACT FORM TOOL
    // ======================================

    const fillContactField = llm.tool({
      description: `
Send one visitor answer to the contact form.

IMPORTANT:
Fields must be filled in this exact order:
name, organization, phone, email, subject, message.

Organization is optional. If skipped, send an empty string.

Name, phone, email, subject and message are mandatory.

Do not use the old field name "type".
Use "subject" for the Subject field.
`,

      parameters: z.object({
        field: z.enum([
          "name",
          "organization",
          "phone",
          "email",
          "subject",
          "message",
        ]),

        value: z.string(),
      }),

      execute: async ({ field, value }) => {
        if (!contactFlowActive) {
          return "The contact form workflow has not started. Call navigateToContact first.";
        }

        const normalizedValue = String(value ?? "").trim();

        // ----------------------------------
        // ENFORCE EXACT FIELD ORDER
        // ----------------------------------

        const expectedField = CONTACT_FIELD_ORDER.find(
          (item) => !collectedContactFields[item]
        );

        if (field !== expectedField) {
          return `
The contact form fields must be completed in this exact order.

The next expected field is: ${expectedField || "none"}.

Do not skip or change the order. Ask the visitor for the expected field.
`;
        }

        // ----------------------------------
        // REQUIRED FIELD VALIDATION
        // ----------------------------------

        if (
          REQUIRED_CONTACT_FIELDS.includes(field) &&
          !normalizedValue
        ) {
          return `
${field} is mandatory.

Do not move to the next field.
Politely ask the visitor to provide ${field}.
`;
        }

        // ----------------------------------
        // PHONE VALIDATION
        // ----------------------------------

        if (field === "phone") {
          const digits = normalizedValue.replace(/\D/g, "");

          if (digits.length < 7 || digits.length > 15) {
            return `
The phone number appears invalid.

Ask the visitor to provide a valid phone number.
Do not move to the next field.
`;
          }
        }

        // ----------------------------------
        // EMAIL VALIDATION
        // ----------------------------------

        if (field === "email") {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

          if (!emailPattern.test(normalizedValue)) {
            return `
The email address does not appear valid.

Ask the visitor to provide a valid email address.
Do not move to the next field.
`;
          }
        }

        // ----------------------------------
        // SEND FIELD TO FRONTEND
        // ----------------------------------

        try {
          await publishToFrontend(ctx.room, {
            type: "fill_field",
            field,
            value: normalizedValue,
          });

          collectedContactFields[field] = true;

          console.log(
            "[TERRA] Contact field completed:",
            field,
            normalizedValue ? "value provided" : "optional field skipped"
          );

          const nextField = CONTACT_FIELD_ORDER.find(
            (item) => !collectedContactFields[item]
          );

          if (nextField) {
            return `
The ${field} field was successfully sent to the contact form.

The next field is ${nextField}.

Ask the visitor for that field now.
Follow the required order.
`;
          }

          return `
All six contact form fields have been handled.

The mandatory fields are:
Name, Phone, Email, Subject and Message.

You may now call submitContact.
`;
        } catch (error) {
          console.error(
            "[TERRA] Contact field publishing failed:",
            error
          );

          return "I could not send that answer to the contact form. Please try again.";
        }
      },
    });

    // ======================================
    // SUBMIT CONTACT FORM TOOL
    // ======================================

    const submitContact = llm.tool({
      description: `
Submit the Terra contact enquiry form only after all six
fields have been handled in the correct order.

Name, Phone, Email, Subject and Message must contain
valid non-empty values.

Organization is optional, but its field must still have
been handled. If skipped, it must have been sent as "".

Never submit incomplete contact details.
`,

      parameters: z.object({}),

      execute: async () => {
        if (!contactFlowActive) {
          return "The contact form workflow is not active. Start it using navigateToContact.";
        }

        const missingFields = CONTACT_FIELD_ORDER.filter(
          (field) => !collectedContactFields[field]
        );

        if (missingFields.length > 0) {
          return `
The contact form cannot be submitted yet.

These fields have not been handled:
${missingFields.join(", ")}

Continue asking for the missing fields in this order:
${CONTACT_FIELD_ORDER.join(" → ")}

Organization is optional, so the visitor may skip it by sending an empty string.

Do not submit yet.
`;
        }

        const missingRequiredFields = REQUIRED_CONTACT_FIELDS.filter(
          (field) => !collectedContactFields[field]
        );

        if (missingRequiredFields.length > 0) {
          return `
The following mandatory fields are incomplete:
${missingRequiredFields.join(", ")}

Collect them before submitting.
`;
        }

        try {
          await publishToFrontend(ctx.room, {
            type: "submit_contact",
          });

          console.log("[TERRA] Contact form submission requested.");

          return `
The website has been asked to submit the contact enquiry.

Do not tell the visitor that submission succeeded.

Wait for the website submission_result event.
`;
        } catch (error) {
          console.error(
            "[TERRA] Contact form submission request failed:",
            error
          );

          return "I could not send the submission request to the website. Please try again.";
        }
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

    session.on("conversation_item_added", (event) => {
      console.log(
        "[TERRA] Conversation item:",
        event.item?.role
      );
    });

    // ======================================
    // START SESSION
    // ======================================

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
    // INITIAL GREETING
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
          const section = sections[index];

          if (
            !section ||
            typeof section.heading !== "string" ||
            typeof section.content !== "string"
          ) {
            continue;
          }

          console.log(
            `[TERRA] Starting section ${index + 1}/${sections.length}:`,
            section.heading
          );

          // Register acknowledgement before publishing
          // the scroll request.

          const acknowledgement =
            waitForTourAcknowledgement(index);

          await publishToFrontend(ctx.room, {
            type: "tour_scroll_to",
            index,
          });

          const visible = await acknowledgement;

          if (!visible) {
            console.warn(
              "[TERRA] Scroll acknowledgement timed out:",
              index
            );
          }

          const speech = await session.generateReply({
            instructions: `
Explain this section of the Terra Eco website now.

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
    // FRONTEND DATA MESSAGE HANDLER
    // ======================================

    ctx.room.on(
      "dataReceived",
      async (
        payload,
        remoteParticipant,
        kind,
        topic
      ) => {
        // Only process messages from the frontend topic.
        if (topic !== FRONTEND_TOPIC) {
          return;
        }

        try {
          const rawMessage = new TextDecoder().decode(payload);

          let message;

          try {
            message = JSON.parse(rawMessage);
          } catch {
            console.warn(
              "[TERRA] Invalid frontend JSON:",
              rawMessage
            );

            return;
          }

          if (
            !message ||
            typeof message.type !== "string"
          ) {
            return;
          }

          console.log(
            "[TERRA] Website event:",
            message.type
          );

          // --------------------------------
          // FRONTEND READY HANDSHAKE
          // --------------------------------

          if (message.type === "frontend_ready") {
            await publishToFrontend(ctx.room, {
              type: "agent_ready",
            });

            console.log(
              "[TERRA] Agent readiness confirmed with frontend."
            );

            return;
          }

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
                ? Math.max(0, Math.min(total, 35))
                : 0,

              sections: [],
            };

            console.log(
              "[TERRA] Page tour started. Sections:",
              incomingTour.total
            );

            if (incomingTour.total === 0) {
              const emptyTour = incomingTour;

              incomingTour = null;

              void runPageTour({
                title: emptyTour.title,
                sections: [],
              });
            }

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
                  .filter(Boolean)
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
          // --------------------------------

          if (message.type === "text_message") {
            const text =
              typeof message.text === "string"
                ? message.text.trim().slice(0, 4000)
                : "";

            if (!text) {
              return;
            }

            console.log(
              "[TERRA] Received manual text message:",
              text
            );

            try {
              session.interrupt();

              await session.generateReply({
                userInput: text,
              });
            } catch (error) {
              console.error(
                "[TERRA] Text message response failed:",
                error
              );
            }

            return;
          }

          // --------------------------------
          // SOLUTION SELECTED
          // --------------------------------

          if (message.type === "solution") {
            const solution =
              typeof message.value === "string"
                ? message.value.trim()
                : "";

            if (!solution) {
              return;
            }

            await session.generateReply({
              instructions: `
The visitor selected this Terra solution:

${solution}

Explain what this solution is in a concise,
helpful and conversational way.

Use only information you know or information
provided by the website.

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

Then collect the contact details in this exact order:
Name, Organization (optional), Phone, Email, Subject, Message.

Ask only one question at a time.
Do not ask for an enquiry type.
`,
            });

            return;
          }

          // --------------------------------
          // CONTACT SUBMISSION RESULT
          // --------------------------------

          if (message.type === "submission_result") {
            const success = message.success === true;

            if (success) {
              contactFlowActive = false;
              resetContactFields();
            }

            await session.generateReply({
              instructions: success
                ? `
The website confirmed that the enquiry was
successfully submitted.

Thank the visitor and confirm that Terra received
their enquiry.

Keep the response short and natural.
`
                : `
The website reported that the enquiry submission
failed.

Apologize and tell the visitor that the form could
not be submitted.

Ask them to check the required details and try again.

Do not claim success.
`,
            });

            return;
          }

          // --------------------------------
          // UNKNOWN EVENT
          // --------------------------------

          console.warn(
            "[TERRA] Unhandled frontend event:",
            message.type
          );
        } catch (error) {
          console.error(
            "[TERRA] Website event handler error:",
            error
          );
        }
      }
    );

    // ======================================
    // REQUEST INITIAL PAGE CONTEXT
    // ======================================

    try {
      await publishToFrontend(ctx.room, {
        type: "request_page_context",
      });
    } catch (error) {
      console.error(
        "[TERRA] Initial page context request failed:",
        error
      );
    }

    logStartup("Agent initialization completed");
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

    numIdleProcesses:
      process.env.NODE_ENV === "production" ? 3 : 1,

    maxRetry: 10,
  })
);
