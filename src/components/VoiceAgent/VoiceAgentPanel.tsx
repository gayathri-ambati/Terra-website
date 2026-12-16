
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  useConnectionState,
  useLocalParticipant,
  useRoomContext,
  useTranscriptions,
} from "@livekit/components-react";

import {
  ConnectionState,
  RoomEvent,
  type Participant,
} from "livekit-client";

import {
  Mic,
  MicOff,
  PhoneOff,
  CalendarDays,
  X,
  MessageCircle,
  Sparkles,
  Volume2,
  Loader2,
  ArrowUpRight,
  Send,
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";
import { terraSolutions } from "./solution";
import "./VoiceAgentPanel.css";

type VoiceAgentPanelProps = {
  onEnd?: () => void;
  onClose?: () => void;
  error?: string;
};

type TerraAgentMessage =
  | { type: "navigate"; path: string }
  | { type: "fill_field"; field: string; value: string }
  | { type: "submit_contact" }
  | { type: "request_page_context" }
  | { type: "start_page_tour" }
  | { type: "tour_scroll_to"; index: number }
  | { type: "tour_cancel" }
  | { type: "tour_complete" };

type ContactResultEvent = CustomEvent<{
  success: boolean;
  message?: string;
}>;

type ManualMessage = {
  id: string;
  text: string;
  isAgent: boolean;
  at: number;
};

/* Keep these routes aligned with the routes registered in App.tsx. */
const SOLUTION_ROUTES: Record<string, string> = {
  "energy-efficiency": "/solutions/energy-efficiency",
  "clean-energy": "/solutions/solar-wind-power",
  automation: "/solutions/integrated-building-management",
  prefabricated: "/solutions/pre-fabricated-structures",
  "press-components": "/solutions/press-components",
  agriculture: "/agriculture",
  careers: "/contact",
  "other-enquiry": "/contact",
};

const AGENT_TOPIC = "terra";
const WEBSITE_TOPIC = "terra-ui";
const CHAT_TOPIC = "lk.chat";

type TerraPageSection = {
  heading: string;
  content: string;
};

function collectTerraPageSections() {
  const main =
    document.querySelector<HTMLElement>("main") ||
    document.querySelector<HTMLElement>('[role="main"]') ||
    document.body;

  const sections: TerraPageSection[] = [];
  const targets: HTMLElement[] = [];
  const seen = new Set<string>();

  const headings = Array.from(
    main.querySelectorAll<HTMLElement>("h1, h2, h3, h4")
  );

  for (const headingElement of headings) {
    const heading = headingElement.innerText
      ?.replace(/\s+/g, " ")
      .trim();

    if (!heading) continue;

    let container = headingElement.parentElement;

    while (container && container !== main) {
      const text =
        container.innerText?.replace(/\s+/g, " ").trim() || "";

      if (text.length >= 45) break;

      container = container.parentElement;
    }

    if (!container || container === main) {
      container =
        (headingElement.closest("section, article") as HTMLElement | null) ||
        headingElement.parentElement;
    }

    const content =
      container?.innerText?.replace(/\s+/g, " ").trim() || "";

    if (!container || content.length < 35) continue;

    const key = `${heading.toLowerCase()}|${content
      .slice(0, 220)
      .toLowerCase()}`;

    if (seen.has(key)) continue;

    seen.add(key);
    targets.push(container);

    sections.push({
      heading,
      content: content.slice(0, 2200),
    });

    if (sections.length >= 45) break;
  }

  // Fallback for pages without semantic headings.
  if (!sections.length) {
    for (const element of Array.from(
      main.querySelectorAll<HTMLElement>("section, article")
    )) {
      const content =
        element.innerText?.replace(/\s+/g, " ").trim() || "";

      if (content.length < 80) continue;

      const heading =
        element
          .querySelector<HTMLElement>("h1, h2, h3, h4")
          ?.innerText?.trim() || "Page section";

      const key = `${heading.toLowerCase()}|${content
        .slice(0, 220)
        .toLowerCase()}`;

      if (seen.has(key)) continue;

      seen.add(key);
      targets.push(element);

      sections.push({
        heading,
        content: content.slice(0, 2200),
      });

      if (sections.length >= 45) break;
    }
  }

  return {
    title: document.title,
    pathname: window.location.pathname,
    sections,
    targets,
    content: (main.innerText || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 12000),
  };
}

const VoiceAgentPanel: React.FC<VoiceAgentPanelProps> = ({
  onEnd,
  onClose,
  error,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const room = useRoomContext();
  const connectionState = useConnectionState();

  const { localParticipant } = useLocalParticipant();
  const transcriptions = useTranscriptions();

  const [selectedSolution, setSelectedSolution] = useState<string | null>(
    null
  );

  const [sending, setSending] = useState(false);
  const [agentError, setAgentError] = useState("");
  const [chatInput, setChatInput] = useState("");

  const [manualMessages, setManualMessages] = useState<ManualMessage[]>(
    []
  );

  const tourTargetsRef = useRef<HTMLElement[]>([]);
  const startTourAfterNavigationRef = useRef(false);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);

  const isConnected = connectionState === ConnectionState.Connected;

  const isMicrophoneEnabled = localParticipant.isMicrophoneEnabled;

  // ==========================================
  // SEND FRONTEND EVENTS TO AGENT
  // Existing terra-ui topic is preserved.
  // ==========================================

  const sendToAgent = useCallback(
    async (message: Record<string, unknown>) => {
      if (!isConnected) {
        setAgentError("The voice assistant is not connected.");
        return false;
      }

      try {
        setSending(true);
        setAgentError("");

        const payload = new TextEncoder().encode(
          JSON.stringify(message)
        );

        await localParticipant.publishData(payload, {
          reliable: true,
          topic: WEBSITE_TOPIC,
        });

        return true;
      } catch (sendError) {
        console.error(
          "[TERRA] Failed to send event to agent:",
          sendError
        );

        setAgentError(
          "Unable to send your request. Please try again."
        );

        return false;
      } finally {
        setSending(false);
      }
    },
    [isConnected, localParticipant]
  );

  // ==========================================
  // SEND CURRENT PAGE CONTEXT
  // ==========================================

  const sendPageContext = useCallback(async () => {
    const page = collectTerraPageSections();

    await sendToAgent({
      type: "page_context",
      pathname: page.pathname,
      title: page.title,
      content: page.content.slice(0, 9000),
    });
  }, [sendToAgent]);

  // ==========================================
  // SEND PAGE TOUR SECTIONS
  // ==========================================

  const sendPageTourSections = useCallback(async () => {
    const page = collectTerraPageSections();

    tourTargetsRef.current = page.targets;

    await sendToAgent({
      type: "page_tour_begin",
      pathname: page.pathname,
      title: page.title,
      total: page.sections.length,
    });

    if (page.sections.length === 0) {
      await sendToAgent({
        type: "page_tour_empty",
      });

      return;
    }

    for (let index = 0; index < page.sections.length; index += 1) {
      await sendToAgent({
        type: "page_tour_section_data",
        index,
        section: page.sections[index],
      });
    }
  }, [sendToAgent]);

  // ==========================================
  // HANDLE AGENT EVENTS
  // ==========================================

  useEffect(() => {
    const handleAgentData = async (
      payload: Uint8Array,
      _participant?: Participant,
      _kind?: unknown,
      topic?: string
    ) => {
      if (topic !== AGENT_TOPIC) return;

      try {
        const message = JSON.parse(
          new TextDecoder().decode(payload)
        ) as TerraAgentMessage;

        console.log(
          "[TERRA] Agent event received:",
          message.type
        );

        switch (message.type) {
          case "navigate": {
            if (
              typeof message.path === "string" &&
              message.path.startsWith("/")
            ) {
              startTourAfterNavigationRef.current =
                !message.path.startsWith("/contact");

              navigate(message.path);
            }

            break;
          }

          case "start_page_tour": {
            window.setTimeout(() => {
              void sendPageTourSections();
            }, 500);

            break;
          }

          case "tour_scroll_to": {
            if (typeof message.index !== "number") break;

            const target = tourTargetsRef.current[message.index];

            if (!target) {
              await sendToAgent({
                type: "tour_section_visible",
                index: message.index,
                missing: true,
              });

              break;
            }

            target.style.scrollMarginTop = "110px";

            target.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });

            window.setTimeout(() => {
              void sendToAgent({
                type: "tour_section_visible",
                index: message.index,
                missing: false,
              });
            }, 900);

            break;
          }

          case "tour_cancel": {
            startTourAfterNavigationRef.current = false;
            break;
          }

          case "tour_complete": {
            console.log(
              "[TERRA] Guided page tour completed."
            );

            break;
          }

          case "fill_field": {
            if (
              typeof message.field === "string" &&
              typeof message.value === "string"
            ) {
              window.dispatchEvent(
                new CustomEvent("terra-voice-fill", {
                  detail: {
                    field: message.field,
                    value: message.value,
                  },
                })
              );
            }

            break;
          }

          case "submit_contact": {
            window.dispatchEvent(
              new CustomEvent("terra-voice-submit")
            );

            break;
          }

          case "request_page_context": {
            void sendPageContext();
            break;
          }

          default: {
            console.warn(
              "[TERRA] Unknown agent event:",
              message
            );
          }
        }
      } catch (parseError) {
        console.error(
          "[TERRA] Could not parse agent event:",
          parseError
        );
      }
    };

    room.on(RoomEvent.DataReceived, handleAgentData);

    return () => {
      room.off(RoomEvent.DataReceived, handleAgentData);
    };
  }, [
    room,
    navigate,
    sendPageContext,
    sendPageTourSections,
    sendToAgent,
  ]);

  // ==========================================
  // SEND PAGE CONTEXT AFTER NAVIGATION
  // ==========================================

  useEffect(() => {
    if (!isConnected) return;

    let tourTimer: number | undefined;

    const contextTimer = window.setTimeout(() => {
      void sendPageContext();

      if (startTourAfterNavigationRef.current) {
        startTourAfterNavigationRef.current = false;

        tourTimer = window.setTimeout(() => {
          void sendPageTourSections();
        }, 1100);
      }
    }, 1200);

    return () => {
      window.clearTimeout(contextTimer);

      if (tourTimer) {
        window.clearTimeout(tourTimer);
      }
    };
  }, [
    location.pathname,
    isConnected,
    sendPageContext,
    sendPageTourSections,
  ]);

  // ==========================================
  // CONTACT FORM RESULT
  // ==========================================

  useEffect(() => {
    const handleContactResult = async (event: Event) => {
      const customEvent = event as ContactResultEvent;

      const { success, message } = customEvent.detail || {};

      await sendToAgent({
        type: "submission_result",
        success: success === true,
        message: message || "",
      });
    };

    window.addEventListener(
      "terra-contact-result",
      handleContactResult
    );

    return () => {
      window.removeEventListener(
        "terra-contact-result",
        handleContactResult
      );
    };
  }, [sendToAgent]);

  // ==========================================
  // MICROPHONE
  // ==========================================

  const toggleMicrophone = useCallback(async () => {
    try {
      await localParticipant.setMicrophoneEnabled(
        !localParticipant.isMicrophoneEnabled
      );
    } catch (micError) {
      console.error(
        "[TERRA] Microphone toggle failed:",
        micError
      );

      setAgentError(
        "Unable to change microphone settings."
      );
    }
  }, [localParticipant]);

  // ==========================================
  // SOLUTION SELECTION
  // ==========================================

  const selectSolution = useCallback(
    async (solution: (typeof terraSolutions)[number]) => {
      setSelectedSolution(solution.id);
      setAgentError("");

      const targetPath = SOLUTION_ROUTES[solution.id];

      if (targetPath) {
        startTourAfterNavigationRef.current =
          !targetPath.startsWith("/contact");

        navigate(targetPath);
      } else {
        console.warn(
          `[TERRA] No page route configured for solution: ${solution.id}`
        );
      }

      await sendToAgent({
        type: "solution",
        value: solution.prompt,
      });
    },
    [navigate, sendToAgent]
  );

  // ==========================================
  // TYPED CHAT MESSAGE
  //
  // Primary: LiveKit lk.chat
  // Fallback: Existing terra-ui text_message
  // ==========================================

  const sendTextMessage = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const text = chatInput.trim();

      if (!text || !isConnected || sending) return;

      try {
        setSending(true);
        setAgentError("");

        console.log(
          "[TERRA] Sending typed chat message:",
          text
        );

        // ------------------------------------
        // PRIMARY: LIVEKIT BUILT-IN CHAT
        // ------------------------------------

        try {
          await localParticipant.sendText(text, {
            topic: CHAT_TOPIC,
          });

          console.log(
            "[TERRA] Message sent through lk.chat"
          );
        } catch (chatError) {
          // ----------------------------------
          // FALLBACK: EXISTING DATA PACKET
          // ----------------------------------

          console.warn(
            "[TERRA] lk.chat failed, using fallback:",
            chatError
          );

          const payload = new TextEncoder().encode(
            JSON.stringify({
              type: "text_message",
              text,
            })
          );

          await localParticipant.publishData(payload, {
            reliable: true,
            topic: WEBSITE_TOPIC,
          });

          console.log(
            "[TERRA] Message sent through terra-ui fallback"
          );
        }

        // ------------------------------------
        // ADD VISITOR MESSAGE TO UI
        // ------------------------------------

        setManualMessages((current) => [
          ...current,
          {
            id: `manual-${Date.now()}-${current.length}`,
            text,
            isAgent: false,
            at: Date.now(),
          },
        ]);

        setChatInput("");
      } catch (err) {
        console.error(
          "[TERRA] Text message failed:",
          err
        );

        setAgentError(
          "Unable to send your message. Please try again."
        );
      } finally {
        setSending(false);
      }
    },
    [
      chatInput,
      isConnected,
      sending,
      localParticipant,
    ]
  );

  // ==========================================
  // BOOKING
  // ==========================================

  const openBooking = useCallback(async () => {
    await sendToAgent({
      type: "book_call",
    });
  }, [sendToAgent]);

  // ==========================================
  // END CONVERSATION
  // ==========================================

  const endConversation = useCallback(() => {
    if (onEnd) {
      onEnd();
      return;
    }

    onClose?.();
  }, [onEnd, onClose]);

  // ==========================================
  // COMBINE SPOKEN AND TYPED MESSAGES
  // ==========================================

  const transcriptMessages = useMemo(() => {
    const liveKitMessages = transcriptions
      .filter((item) => Boolean(item.text?.trim()))
      .map((item, index) => ({
        id: `transcript-${index}`,
        text: item.text,
        isAgent:
          item.participantInfo?.identity !==
          localParticipant.identity,
        at: Number(item.streamInfo?.timestamp) || 0,
      }));

    return [...liveKitMessages, ...manualMessages].sort(
      (a, b) => a.at - b.at
    );
  }, [
    transcriptions,
    localParticipant.identity,
    manualMessages,
  ]);

  // ==========================================
  // AUTO-SCROLL CONVERSATION
  // ==========================================

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [transcriptMessages.length]);

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="terra-voice-panel">

      {/* HEADER */}

      <div className="terra-voice-header">
        <div className="terra-voice-brand">
          <div className="terra-voice-logo">
            <Sparkles size={20} />
          </div>

          <div>
            <h3>Terra AI</h3>

            <div className="terra-voice-status">
              <span
                className={`terra-status-dot ${
                  isConnected ? "is-connected" : ""
                }`}
              />

              {isConnected ? "Connected" : "Connecting..."}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="terra-icon-button"
          onClick={onClose}
          aria-label="Close voice assistant"
        >
          <X size={19} />
        </button>
      </div>

      {/* INTRODUCTION */}

      <div className="terra-voice-intro">
        <div className="terra-ai-avatar">
          <Sparkles size={26} />
        </div>

        <span className="terra-intro-eyebrow">
          YOUR DIGITAL ASSISTANT
        </span>

        <h2>How can I help you today?</h2>

        <p>
          Explore Terra's solutions, discover our projects,
          discuss partnerships, or book a consultation.
        </p>

        <div className="terra-voice-speaking">
          <Volume2 size={15} />
          <span>Your AI assistant is ready to help</span>
        </div>
      </div>

      {/* ERRORS */}

      {(error || agentError) && (
        <div className="terra-voice-error" role="alert">
          {agentError || error}
        </div>
      )}

      {/* SOLUTIONS */}

      <div className="terra-solutions-section">
        <div className="terra-section-heading">
          <div>
            <span className="terra-section-eyebrow">
              EXPLORE TERRA
            </span>

            <h3>Explore our solutions</h3>

            <p>
              Discover how we can help your business move forward.
            </p>
          </div>

          <span className="terra-solution-count">
            {terraSolutions.length} solutions
          </span>
        </div>

        <div className="terra-solutions-list">
          {terraSolutions.map((solution, index) => (
            <button
              type="button"
              key={solution.id}
              className={`terra-solution-item ${
                selectedSolution === solution.id
                  ? "is-selected"
                  : ""
              }`}
              onClick={() => void selectSolution(solution)}
              disabled={!isConnected || sending}
            >
              <span className="terra-solution-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="terra-solution-content">
                <strong>{solution.title}</strong>
                <small>{solution.description}</small>
              </span>

              <span className="terra-solution-arrow">
                <ArrowUpRight size={19} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* CONVERSATION */}

      <div className="terra-transcript-section">
        <div className="terra-section-heading">
          <div>
            <span className="terra-section-eyebrow">
              LIVE CONVERSATION
            </span>

            <h3>Conversation</h3>
          </div>

          <MessageCircle size={19} />
        </div>

        <div
          className="terra-transcript-list"
          aria-live="polite"
        >
          {transcriptMessages.length === 0 ? (
            <div className="terra-transcript-empty">
              <MessageCircle size={23} />

              <p>Your conversation will appear here.</p>

              <span>
                Speak or type a message to Terra AI.
              </span>
            </div>
          ) : (
            transcriptMessages.map((message) => (
              <div
                key={message.id}
                className={`terra-transcript-message ${
                  message.isAgent
                    ? "agent-message"
                    : "visitor-message"
                }`}
              >
                <span className="terra-transcript-speaker">
                  {message.isAgent ? "Terra AI" : "You"}
                </span>

                <p>{message.text}</p>
              </div>
            ))
          )}

          <div ref={transcriptEndRef} />
        </div>

        {/* TYPED CHAT */}

        <form
          className="terra-chat-composer"
          onSubmit={sendTextMessage}
        >
          <input
            type="text"
            value={chatInput}
            onChange={(event) =>
              setChatInput(event.target.value)
            }
            placeholder="Type your question here..."
            aria-label="Type a message to Terra AI"
            maxLength={4000}
            disabled={!isConnected || sending}
          />

          <button
            type="submit"
            className="terra-chat-send"
            disabled={
              !isConnected ||
              sending ||
              !chatInput.trim()
            }
            aria-label="Send message"
            title="Send message"
          >
            {sending ? (
              <Loader2
                size={18}
                className="terra-chat-spinner"
              />
            ) : (
              <Send size={18} />
            )}
          </button>
        </form>

        <p className="terra-chat-hint">
          You can type here or continue speaking with Terra AI.
        </p>
      </div>

      {/* BOOKING */}

      <button
        type="button"
        className="terra-booking-button"
        onClick={openBooking}
        disabled={!isConnected || sending}
      >
        <CalendarDays size={18} />

        <span>Book a Consultation</span>

        <span className="terra-booking-arrow">→</span>
      </button>

      {/* VOICE CONTROLS */}

      <div className="terra-voice-controls">
        <button
          type="button"
          className={`terra-mic-button ${
            isMicrophoneEnabled
              ? "mic-active"
              : "mic-muted"
          }`}
          onClick={toggleMicrophone}
          disabled={!isConnected}
          aria-label={
            isMicrophoneEnabled
              ? "Mute microphone"
              : "Unmute microphone"
          }
        >
          {isMicrophoneEnabled ? (
            <Mic size={20} />
          ) : (
            <MicOff size={20} />
          )}

          <span>
            {isMicrophoneEnabled ? "Mute" : "Unmute"}
          </span>
        </button>

        <button
          type="button"
          className="terra-end-button"
          onClick={endConversation}
        >
          <PhoneOff size={18} />
          <span>End conversation</span>
        </button>
      </div>

      {/* CONNECTION STATUS */}

      {!isConnected && (
        <div className="terra-voice-connecting">
          <Loader2 size={15} />
          Connecting to Terra AI...
        </div>
      )}
    </div>
  );
};

export default VoiceAgentPanel;
