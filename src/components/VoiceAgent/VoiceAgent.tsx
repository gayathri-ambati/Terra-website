
import React, { useCallback, useState } from "react";
import {
  LiveKitRoom,
  RoomAudioRenderer,
  StartAudio,
} from "@livekit/components-react";

import "@livekit/components-styles";
import { Mic, X, Sparkles, ArrowRight, Loader2 } from "lucide-react";

import VoiceAgentPanel from "./VoiceAgentPanel";
import "./VoiceAgent.css";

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

export default function VoiceAgent() {
  const [open, setOpen] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [connection, setConnection] =
    useState<VoiceConnection | null>(null);
  const [error, setError] = useState("");

  const startConversation = useCallback(async () => {
    if (connecting) return;

    try {
      setConnecting(true);
      setError("");

      const apiUrl = (
        import.meta.env.VITE_API_URL || "http://localhost:5000"
      ).replace(/\/+$/, "");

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

      setConnection({
        token: data.token,
        serverUrl,
        roomName: data.roomName || `terra-${Date.now()}`,
      });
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
  }, [connecting]);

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
          onClick={() => {
            setOpen(true);
            setError("");
          }}
          aria-label="Open Terra AI voice assistant"
        >
          <span className="terra-ai-launcher-orb">
            <Mic size={25} strokeWidth={2.3} />
          </span>

          <span className="terra-ai-launcher-label">
            Ask Terra AI
          </span>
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
              <RoomAudioRenderer />
              <StartAudio label="Enable audio" />

              <VoiceAgentPanel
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

              <span className="terra-ai-eyebrow">
                TERRA INTELLIGENCE
              </span>

              <h2>How can I help you today?</h2>

              <p>
                Talk with Terra AI to explore our solutions,
                understand our services, discuss partnerships,
                or book a consultation.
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

              <span className="terra-ai-privacy">
                <Sparkles size={12} />
                Your AI assistant is ready to help
              </span>
            </div>
          )}
        </div>
      )}
    </>
  );
}
