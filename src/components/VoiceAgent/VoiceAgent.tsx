
import React, {
  useCallback,
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";
import { ConnectionState, Track } from "livekit-client";

import {
  LiveKitRoom,
  RoomAudioRenderer,
  StartAudio,
  useConnectionState,
  useDataChannel,
  useLocalParticipant,
  useTrackToggle,
  useVoiceAssistant,
} from "@livekit/components-react";

import {
  Mic,
  MicOff,
  X,
  PhoneOff,
  LoaderCircle,
  Sparkles,
} from "lucide-react";

import "./VoiceAgent.css";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const STATE_LABEL: Record<string, string> = {
  disconnected: "Disconnected",
  connecting: "Connecting...",
  initializing: "Terra AI is joining...",
  "pre-connect-buffering": "Getting ready...",
  listening: "Listening to you...",
  thinking: "Preparing your answer...",
  speaking: "Terra AI is speaking...",
};

const TERRA_SOLUTIONS = [
  "Energy Efficiency & Audit",
  "Clean Energy",
  "IBMS",
  "Digital Solutions",
  "Industrial Automation",
  "Pre-fab Structures",
  "Press Components",
  "Sustainable Management",
];

type VoiceSession = {
  token: string;
  url: string;
  roomName: string;
};

type TokenResponse = {
  success: boolean;
  token?: string;
  url?: string;
  serverUrl?: string;
  roomName?: string;
  participantName?: string;
  dispatchId?: string;
  message?: string;
};

type VoiceAction =
  | {
      type: "solution";
      value: string;
    }
  | {
      type: "book_call";
    }
  | null;

type VoiceDataMessage = {
  payload: Uint8Array;
};

type ContactResultEvent = CustomEvent<{
  success: boolean;
  message?: string;
}>;

function ActiveSession({
  onEnd,
  pendingAction,
  onActionSent,
}: {
  onEnd: () => void;
  pendingAction: VoiceAction;
  onActionSent: () => void;
}) {
  const navigate = useNavigate();

  const roomState = useConnectionState();
  const { state, audioTrack } = useVoiceAssistant();
  const { localParticipant } = useLocalParticipant();

  const { toggle, enabled } = useTrackToggle({
    source: Track.Source.Microphone,
  });

  // Send a selected solution or booking request to the existing agent.
  useEffect(() => {
    if (
      !pendingAction ||
      roomState !== ConnectionState.Connected
    ) {
      return;
    }

    let cancelled = false;

    const sendAction = async () => {
      try {
        const payload = new TextEncoder().encode(
          JSON.stringify(pendingAction)
        );

        await localParticipant.publishData(payload, {
          reliable: true,
          topic: "terra-ui",
        });

        console.log("[VOICE] Action sent to agent:", pendingAction);

        if (!cancelled) {
          onActionSent();
        }
      } catch (error) {
        console.error("[VOICE] Unable to send action:", error);

        if (!cancelled) {
          onActionSent();
        }
      }
    };

    void sendAction();

    return () => {
      cancelled = true;
    };
  }, [
    pendingAction,
    roomState,
    localParticipant,
    onActionSent,
  ]);

  // Receive navigation, form-fill and submission requests from the agent.
  const onMessage = useCallback(
    (msg: VoiceDataMessage) => {
      try {
        const data = JSON.parse(
          new TextDecoder().decode(msg.payload)
        );

        console.log("[VOICE] Received from agent:", data);

        if (
          data.type === "navigate" &&
          typeof data.path === "string" &&
          data.path.startsWith("/")
        ) {
          navigate(data.path);
        }

        if (data.type === "fill_field") {
          window.dispatchEvent(
            new CustomEvent("terra-voice-fill", {
              detail: {
                field: data.field,
                value: data.value,
              },
            })
          );
        }

        if (data.type === "submit_contact") {
          window.dispatchEvent(
            new CustomEvent("terra-voice-submit")
          );
        }
      } catch (error) {
        console.error("[VOICE] Data message error:", error);
      }
    },
    [navigate]
  );

  useDataChannel("terra", onMessage);

  // Send the real contact API result back to the existing AI agent.
  useEffect(() => {
    const handleContactResult = async (event: Event) => {
      const customEvent = event as ContactResultEvent;
      const result = customEvent.detail;

      if (!result) return;

      const payload = new TextEncoder().encode(
        JSON.stringify({
          type: "submission_result",
          success: result.success,
          message: result.message || "",
        })
      );

      try {
        await localParticipant.publishData(payload, {
          reliable: true,
          topic: "terra-ui",
        });

        console.log(
          "[VOICE] Contact result sent to agent:",
          result.success
        );
      } catch (error) {
        console.error(
          "[VOICE] Could not send contact result:",
          error
        );
      }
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
  }, [localParticipant]);

  useEffect(() => {
    console.log("[VOICE] Assistant state:", state);
    console.log(
      "[VOICE] Agent audio track available:",
      !!audioTrack
    );
  }, [state, audioTrack]);

  return (
    <div className="terra-voice-active">
      <div className={`terra-voice-orb terra-state-${state}`}>
        {state === "speaking" ? (
          <Sparkles size={34} />
        ) : enabled ? (
          <Mic size={34} />
        ) : (
          <MicOff size={34} />
        )}
      </div>

      <h3>{STATE_LABEL[state] || "Connected"}</h3>

      <p>
        {state === "listening"
          ? "Go ahead. I'm listening."
          : state === "thinking"
          ? "Let me find the right answer for you."
          : state === "speaking"
          ? "You can interrupt me anytime."
          : enabled
          ? "Your microphone is ready."
          : "Your microphone is muted."}
      </p>

      <RoomAudioRenderer />

      <StartAudio
        label="Enable speaker audio"
        className="terra-start-audio"
      />

      <div className="terra-voice-actions">
        <button
          type="button"
          className="terra-voice-mute"
          onClick={() => toggle()}
        >
          {enabled ? (
            <MicOff size={18} />
          ) : (
            <Mic size={18} />
          )}

          {enabled ? "Mute" : "Unmute"}
        </button>

        <button
          type="button"
          className="terra-voice-end"
          onClick={onEnd}
        >
          <PhoneOff size={18} />
          End
        </button>
      </div>
    </div>
  );
}

export default function VoiceAgent() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [session, setSession] =
    useState<VoiceSession | null>(null);

  const [error, setError] = useState("");

  const [pendingAction, setPendingAction] =
    useState<VoiceAction>(null);

  // Existing LiveKit token/session creation logic.
  const start = async () => {
    if (loading || session) return;

    setLoading(true);
    setError("");

    try {
      console.log("[VOICE] Requesting LiveKit token...");

      const response = await fetch(
        `${API_URL}/api/voice/token`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      let data: TokenResponse;

      try {
        data = await response.json();
      } catch {
        throw new Error(
          `Backend returned an invalid response. HTTP ${response.status}`
        );
      }

      // Never print the access token.
      console.log("[VOICE] Token response:", {
        status: response.status,
        success: data.success,
        serverUrl: data.serverUrl,
        url: data.url,
        roomName: data.roomName,
        participantName: data.participantName,
        dispatchId: data.dispatchId,
        message: data.message,
      });

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            `Unable to create voice session. HTTP ${response.status}`
        );
      }

      const liveKitUrl = data.serverUrl || data.url;

      if (!data.token) {
        throw new Error(
          "LiveKit access token is missing from backend response."
        );
      }

      if (!liveKitUrl) {
        throw new Error(
          "LiveKit server URL is missing from backend response."
        );
      }

      console.log("[VOICE] Connecting to LiveKit:", {
        serverUrl: liveKitUrl,
        roomName: data.roomName,
      });

      setSession({
        token: data.token,
        url: liveKitUrl,
        roomName: data.roomName || "",
      });
    } catch (err) {
      console.error("[VOICE] START ERROR:", err);

      if (err instanceof Error) {
        console.error("[VOICE] ERROR MESSAGE:", err.message);
        console.error("[VOICE] ERROR STACK:", err.stack);
      }

      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to Terra AI"
      );
    } finally {
      setLoading(false);
    }
  };

  const end = () => {
    console.log("[VOICE] Ending conversation");

    setSession(null);
    setPendingAction(null);
  };

  const handleSolutionClick = (solution: string) => {
    setError("");

    setPendingAction({
      type: "solution",
      value: solution,
    });

    // Start the existing voice session if it is not active.
    if (!session) {
      setOpen(true);
      void start();
    }
  };

  const handleBookNow = () => {
    setError("");

    setPendingAction({
      type: "book_call",
    });

    // Start the existing voice session if it is not active.
    if (!session) {
      setOpen(true);
      void start();
    }
  };

  const clearPendingAction = useCallback(() => {
    setPendingAction(null);
  }, []);

  return (
    <>
      <button
        type="button"
        className="terra-voice-float"
        onClick={() => setOpen((value) => !value)}
        aria-label="Open Terra AI"
      >
        {open ? <X size={25} /> : <Mic size={25} />}
      </button>

      {open && (
        <div className="terra-voice-panel">
          <div className="terra-voice-header">
            <div className="terra-voice-avatar">
              <Sparkles size={22} />
            </div>

            <div className="terra-voice-heading">
              <h3>Terra AI Assistant</h3>
              <span>Your intelligent voice assistant</span>
            </div>

            <button
              type="button"
              className="terra-voice-close"
              onClick={() => setOpen(false)}
              aria-label="Close voice assistant"
            >
              <X size={20} />
            </button>
          </div>

          <div className="terra-voice-content">
            {!session && (
              <>
                <div className="terra-voice-orb">
                  <Mic size={34} />
                </div>

                <h3>How can I help you?</h3>

                <p>
                  Explore Terra's solutions, ask questions
                  or book a consultation using your voice.
                </p>

                {error && (
                  <div className="terra-voice-error">
                    {error}
                  </div>
                )}

                <button
                  type="button"
                  className="terra-voice-start"
                  onClick={start}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <LoaderCircle
                        size={18}
                        className="terra-spin"
                      />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Mic size={18} />
                      Start Conversation
                    </>
                  )}
                </button>
              </>
            )}

            {session && (
              <LiveKitRoom
                serverUrl={session.url}
                token={session.token}
                connect={true}
                audio={true}
                video={false}
                onDisconnected={() => {
                  console.log(
                    "[VOICE] LiveKit disconnected"
                  );
                  setSession(null);
                }}
                onError={(err) => {
                  console.error("[LIVEKIT ERROR]", err);

                  setError(
                    err.message ||
                      "LiveKit connection failed"
                  );

                  setSession(null);
                }}
                onMediaDeviceFailure={(failure) => {
                  console.error("[MIC ERROR]", failure);

                  setError(
                    "Microphone access failed. Allow microphone access in your browser."
                  );

                  setSession(null);
                }}
                className="terra-livekit-session"
              >
                <ActiveSession
                  onEnd={end}
                  pendingAction={pendingAction}
                  onActionSent={clearPendingAction}
                />
              </LiveKitRoom>
            )}

            {/* Eight solution cards and booking action */}
            <div className="terra-voice-quick-actions">
              <div className="terra-voice-solutions-heading">
                <h4>Explore Terra's Solutions</h4>
                <p>
                  Select a solution to learn more from Terra AI.
                </p>
              </div>

              <div className="terra-voice-solution-grid">
                {TERRA_SOLUTIONS.map((solution, index) => (
                  <button
                    key={solution}
                    type="button"
                    className="terra-voice-solution-btn"
                    onClick={() =>
                      handleSolutionClick(solution)
                    }
                    disabled={loading || !!pendingAction}
                  >
                    <span className="terra-voice-solution-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="terra-voice-solution-name">
                      {solution}
                    </span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="terra-voice-book-now"
                onClick={handleBookNow}
                disabled={loading || !!pendingAction}
              >
                Book Now
              </button>
            </div>
          </div>

          <div className="terra-voice-footer">
            Powered by Terra AI
          </div>
        </div>
      )}
    </>
  );
}
