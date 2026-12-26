import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  LiveKitRoom,
  RoomAudioRenderer,
  StartAudio,
  useConnectionState,
  useLocalParticipant,
  useRoomContext,
} from "@livekit/components-react";

import {
  ConnectionState,
  RoomEvent,
  type Participant,
} from "livekit-client";

import "@livekit/components-styles";
import { Mic, X, ArrowRight, Loader2 } from "lucide-react";

import VoiceAgentPanel from "./VoiceAgentPanel";
import "./VoiceAgent.css";
import BASE_URL from "@/ApiUrls/api";

type VoiceConnection = {
  token: string;
  serverUrl: string;
  roomName: string;
};

type VoiceTokenResponse = {
  success: boolean;
  token?: string;
  serverUrl?: string;
  url?: string;
  roomName?: string;
  message?: string;
};

// Backend token TTL is 15 minutes; reuse a prefetched token for 8 minutes max.
const TOKEN_MAX_AGE_MS = 8 * 60 * 1000;


/**
 * Keep the conversation UI hidden until the LiveKit agent has started
 * its session, registered its data listener, and acknowledged the frontend.
 */
function AgentConnectionGate({
  onClose,
  onEnd,
  error,
}: {
  onClose: () => void;
  onEnd: () => void;
  error: string;
}) {
  const room = useRoomContext();
  const connectionState = useConnectionState();
  const { localParticipant } = useLocalParticipant();

  const [agentReady, setAgentReady] = useState(false);
  const [startupError, setStartupError] = useState("");
  const readyRef = useRef(false);

  useEffect(() => {
    if (connectionState !== ConnectionState.Connected) return;

    let active = true;
    let retryTimer: number | undefined;
    let startupTimer: number | undefined;

    const handleAgentData = (
      payload: Uint8Array,
      _participant?: Participant,
      _kind?: unknown,
      topic?: string
    ) => {
      if (topic !== "terra") return;

      try {
        const message = JSON.parse(
          new TextDecoder().decode(payload)
        );

        if (message.type === "agent_ready") {
          readyRef.current = true;
          setAgentReady(true);
          setStartupError("");
          console.log("[TERRA] Agent readiness confirmed.");
        }
      } catch (readError) {
        console.error("[TERRA] Readiness message error:", readError);
      }
    };

    room.on(RoomEvent.DataReceived, handleAgentData);

    const sendFrontendReady = async () => {
      if (!active || readyRef.current) return;

      try {
        const payload = new TextEncoder().encode(
          JSON.stringify({ type: "frontend_ready" })
        );

        await localParticipant.publishData(payload, {
          reliable: true,
          topic: "terra-ui",
        });
      } catch (sendError) {
        console.warn("[TERRA] Readiness handshake retry:", sendError);
      }
    };

    // The agent listener is registered after session.start().
    // Retry until the agent acknowledges, so the first packet cannot be lost.
    void sendFrontendReady();

    retryTimer = window.setInterval(() => {
      if (!readyRef.current) void sendFrontendReady();
    }, 1000);

    startupTimer = window.setTimeout(() => {
      if (!readyRef.current && active) {
        setStartupError(
          "Terra AI is taking longer than expected to start. Please close this window and try again."
        );
      }
    }, 30000);

    return () => {
      active = false;
      room.off(RoomEvent.DataReceived, handleAgentData);

      if (retryTimer !== undefined) {
        window.clearInterval(retryTimer);
      }

      if (startupTimer !== undefined) {
        window.clearTimeout(startupTimer);
      }
    };
  }, [connectionState, room, localParticipant]);

  if (!agentReady) {
    return (
      <div className="terra-ai-welcome">
        <button
          type="button"
          className="terra-ai-close"
          onClick={onClose}
          aria-label="Close Terra AI"
        >
          <X size={20} />
        </button>

        <div className="terra-ai-avatar">
          <Mic size={37} strokeWidth={1.8} />
          <span className="terra-ai-avatar-pulse" />
        </div>

        <h2>{startupError ? "Terra AI is not ready yet" : "Preparing Terra AI..."}</h2>

        <p>
          {startupError ||
            "Connecting the voice assistant and preparing the conversation."}
        </p>

        {error && (
          <div className="terra-ai-error" role="alert">
            {error}
          </div>
        )}

        {!startupError && (
          <Loader2 className="terra-ai-spinner" size={22} />
        )}

        {startupError && (
          <button
            type="button"
            className="terra-ai-start"
            onClick={onEnd}
          >
            Close assistant
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <StartAudio label="Enable audio" />
      <VoiceAgentPanel
        onClose={onClose}
        onEnd={onEnd}
        error={error}
      />
    </>
  );
}

export default function VoiceAgent() {
  const [open, setOpen] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [connection, setConnection] = useState<VoiceConnection | null>(null);
  const [error, setError] = useState("");

  const cacheRef = useRef<{ conn: VoiceConnection; at: number } | null>(null);
  const inflightRef = useRef<Promise<VoiceConnection> | null>(null);

  const fetchConnection = useCallback(async (): Promise<VoiceConnection> => {
    const apiUrl = BASE_URL.replace(/\/+$/, "");

    const response = await fetch(`${apiUrl}/api/voice/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
    });

    const data: VoiceTokenResponse = await response.json();

    if (!response.ok || !data.success || !data.token) {
      throw new Error(
        data.message || "Unable to start the Terra AI voice session."
      );
    }

    const serverUrl = data.serverUrl || data.url;

    if (!serverUrl) {
      throw new Error("LiveKit server URL is missing.");
    }

    return {
      token: data.token,
      serverUrl,
      roomName: data.roomName || `terra-${Date.now()}`,
    };
  }, []);

  // Warm the token in the background. Errors are ignored here;
  // pressing Start will retry and show a real error if needed.
  const prefetchToken = useCallback(() => {
    const cached = cacheRef.current;
    if (cached && Date.now() - cached.at < TOKEN_MAX_AGE_MS) return;
    if (inflightRef.current) return;

    const promise = fetchConnection()
      .then((conn) => {
        cacheRef.current = { conn, at: Date.now() };
        return conn;
      })
      .finally(() => {
        inflightRef.current = null;
      });

    inflightRef.current = promise;
    promise.catch(() => {});
  }, [fetchConnection]);

  const startConversation = useCallback(async () => {
    if (connecting) return;

    try {
      setConnecting(true);
      setError("");

      let conn: VoiceConnection;

      const cached = cacheRef.current;
      if (cached && Date.now() - cached.at < TOKEN_MAX_AGE_MS) {
        conn = cached.conn;
      } else if (inflightRef.current) {
        conn = await inflightRef.current;
      } else {
        conn = await fetchConnection();
      }

      // One token per session.
      cacheRef.current = null;
      setConnection(conn);
    } catch (err) {
      console.error("[TERRA] Voice connection error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to Terra AI. Please try again."
      );
    } finally {
      setConnecting(false);
    }
  }, [connecting, fetchConnection]);

  const closeConversation = useCallback(() => {
    setConnection(null);
    setOpen(false);
    setConnecting(false);
    setError("");
  }, []);

  const handleLiveKitError = useCallback((err: Error) => {
    console.error("[TERRA] LiveKit error:", err);
    setError(err.message || "LiveKit connection error.");
  }, []);

  return (
    <>
      {/* Floating microphone launcher */}
      {!open && (
        <button
          type="button"
          className="terra-ai-launcher"
          onMouseEnter={prefetchToken}
          onFocus={prefetchToken}
          onTouchStart={prefetchToken}
          onClick={() => {
            setOpen(true);
            setError("");
            prefetchToken();
          }}
          aria-label="Open Terra AI voice assistant"
        >
          <span className="terra-ai-launcher-orb">
            <Mic size={25} strokeWidth={2.3} />
          </span>

          <span className="terra-ai-launcher-label">Ask Terra AI</span>
        </button>
      )}

      {/* Voice assistant window */}
      {open && (
        <div
          className="terra-ai-window"
          role="dialog"
          aria-label="Terra AI voice assistant"
          aria-modal="false"
        >
          {connection ? (
            <LiveKitRoom
              key={connection.roomName}
              token={connection.token}
              serverUrl={connection.serverUrl}
              connect={true}
              audio={true}
              video={false}
              onDisconnected={closeConversation}
              onError={handleLiveKitError}
            >
              {/* Keep audio rendering mounted while the agent initializes. */}
              <RoomAudioRenderer />

              <AgentConnectionGate
                onClose={closeConversation}
                onEnd={closeConversation}
                error={error}
              />
            </LiveKitRoom>
          ) : (
            <div className="terra-ai-welcome">
              <button
                type="button"
                className="terra-ai-close"
                onClick={closeConversation}
                aria-label="Close Terra AI"
              >
                <X size={20} />
              </button>

              <div className="terra-ai-avatar">
                <Mic size={37} strokeWidth={1.8} />
                <span className="terra-ai-avatar-pulse" />
              </div>

                            <h2>How can I help you today?</h2>

              <p>
                Talk with Terra AI to explore our solutions, understand our
                services, discuss partnerships, or book a consultation.
              </p>

              {error && (
                <div className="terra-ai-error" role="alert">
                  {error}
                </div>
              )}

              <button
                type="button"
                className="terra-ai-start"
                onClick={startConversation}
                disabled={connecting}
              >
                {connecting ? (
                  <>
                    <Loader2 className="terra-ai-spinner" size={19} />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Mic size={19} />
                    Start Voice Conversation
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

            </div>
          )}
        </div>
      )}
    </>
  );
}
