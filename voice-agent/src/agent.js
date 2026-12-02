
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
  } catch (error) {
    console.error(
      "[TERRA] Frontend message failed:",
      error
    );

    throw error;
  }
}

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

CONTACT ENQUIRY PROCESS:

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

GREETING:
Start the conversation with:

"Hello! Welcome to Terra Ecopreneurs.
I am Terra AI. How can I help you today?"
`;

export default defineAgent({
  prewarm: async (proc) => {
    console.log("[TERRA] Loading Silero VAD...");

    proc.userData.vad = await silero.VAD.load();

    console.log("[TERRA] Silero VAD loaded successfully");
  },

  entry: async (ctx) => {
    console.log("[TERRA] Agent starting...");

    await ctx.connect();

    console.log("[TERRA] Connected to LiveKit room");

    const participant = await ctx.waitForParticipant();

    console.log(
      "[TERRA] Visitor connected:",
      participant.identity
    );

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

    const agent = new voice.Agent({
      instructions: SYSTEM_INSTRUCTIONS,
      tools: {
        navigateToContact,
        fillContactField,
        submitContact,
      },
    });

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

    session.on("error", (event) => {
      console.error(
        "[TERRA] SESSION ERROR:",
        event.error
      );
    });

    console.log("[TERRA] Starting voice session...");

    await session.start({
      agent,
      room: ctx.room,
    });

    console.log("[TERRA] Voice session started successfully");

    // Receive actions and submission results from the website.
    ctx.room.on(
      "dataReceived",
      async (payload, remoteParticipant, kind, topic) => {
        if (topic !== "terra-ui") return;

        try {
          const message = JSON.parse(
            new TextDecoder().decode(payload)
          );

          console.log(
            "[TERRA] Website event:",
            message.type
          );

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
          }

          if (message.type === "book_call") {
            await session.generateReply({
              instructions: `
The visitor clicked Book a Call.

Call navigateToContact immediately.

Then collect the visitor's contact details,
asking only one question at a time.
`,
            });
          }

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
details and try again. Do not claim success.
`,
            });
          }
        } catch (error) {
          console.error(
            "[TERRA] Website event error:",
            error
          );
        }
      }
    );

    console.log("[TERRA] Generating initial greeting...");

    try {
      await session.generateReply({
        instructions: `
Speak this exact greeting:

Hello! Welcome to Terra Ecopreneurs.
I am Terra AI. How can I help you today?
`,
      });

      console.log("[TERRA] Initial greeting generated");
    } catch (error) {
      console.error(
        "[TERRA] GREETING ERROR:",
        error
      );
    }
  },
});

cli.runApp(
  new ServerOptions({
    agent: fileURLToPath(import.meta.url),
    agentName: AGENT_NAME,
    initializeProcessTimeout: 120_000,
    numIdleProcesses: 0,
    maxRetry: 10,
  })
);
