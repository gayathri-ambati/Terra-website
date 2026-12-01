import React, { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Track } from "livekit-client";
import {
  LiveKitRoom,
  RoomAudioRenderer,
  StartAudio,
  useDataChannel,
  useTrackToggle,
  useVoiceAssistant,
} from "@livekit/components-react";
import { Mic, MicOff, X, PhoneOff, LoaderCircle, Sparkles } from "lucide-react";

import "./VoiceAgent.css";

const API_URL: string =
  (import.meta.env.VITE_API_URL as string | undefined) || "http://localhost:5000";

const STATE_LABEL: Record<string, string> = {
  disconnected: "Disconnected",
  connecting: "Connecting…",
  initializing: "Terra AI is joining…",
  "pre-connect-buffering": "Getting ready…",
  listening: "Listening…",
  thinking: "Thinking…",
  speaking: "Speaking…",
};

type VoiceSession = {
  token: string;
  url: string;
};

type TokenResponse = {
  success: boolean;
  token?: string;
  url?: string;
  message?: string;
};

type ActiveSessionProps = {
  onEnd: () => void;
};

function ActiveSession({ onEnd }: ActiveSessionProps) {
  const navigate = useNavigate();
  const { state } = useVoiceAssistant();
  const { toggle, enabled } = useTrackToggle({ source: Track.Source.Microphone });

  const onMessage = useCallback(
    (msg: { payload: Uint8Array }) => {
      try {
        const data = JSON.parse(new TextDecoder().decode(msg.payload));
        if (
          data.type === "navigate" &&
          typeof data.path === "string" &&
          data.path.startsWith("/")
        ) {
          navigate(data.path);
        }
      } catch (e) {
        console.warn("[VOICE] Bad data message", e);
      }
    },
    [navigate]
  );
  useDataChannel("terra", onMessage);

  return (
    <div className="terra-voice-active">
      <div className={`terra-voice-orb terra-state-${state}`}>
        {enabled ? <Mic size={34} /> : <MicOff size={34} />}
      </div>

      <h3>{STATE_LABEL[state] || "Connected"}</h3>
      <p>
        {enabled
          ? "Just speak naturally. You can interrupt me any time."
          : "Your microphone is muted."}
      </p>

      <RoomAudioRenderer />
      <StartAudio label="Tap to enable audio" className="terra-start-audio" />

      <div className="terra-voice-actions">
        <button className="terra-voice-mute" onClick={() => toggle()}>
          {enabled ? <MicOff size={18} /> : <Mic size={18} />}
          {enabled ? "Mute" : "Unmute"}
        </button>
        <button className="terra-voice-end" onClick={onEnd}>
          <PhoneOff size={18} />
          End
        </button>
      </div>
    </div>
  );
}

export default function VoiceAgent() {
  const [open, setOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [session, setSession] = useState<VoiceSession | null>(null);
  const [error, setError] = useState<string>("");

  const start = async () => {
    if (loading || session) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/voice/token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data: TokenResponse = await res.json();

      if (!res.ok || !data.success || !data.token || !data.url) {
        throw new Error(data.message || "Unable to start voice session");
      }
      setSession({ token: data.token, url: data.url });
    } catch (err: unknown) {
      console.error("[VOICE] start failed", err);
      const message = err instanceof Error ? err.message : "";
      setError(
        message === "Failed to fetch"
          ? "Cannot reach the server. Is the backend running?"
          : message || "Connection failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const end = () => setSession(null);

  return (
    <>
      <button
        className="terra-voice-float"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open Terra AI voice assistant"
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
              <span>Talk to us — we'll answer by voice</span>
            </div>
            <button
              className="terra-voice-close"
              onClick={() => setOpen(false)}
              aria-label="Close"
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
                  Ask about our services and projects, open any page by voice,
                  or send an enquiry.
                </p>
                {error && <div className="terra-voice-error">{error}</div>}
                <button
                  className="terra-voice-start"
                  onClick={start}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <LoaderCircle size={18} className="terra-spin" /> Connecting…
                    </>
                  ) : (
                    <>
                      <Mic size={18} /> Start Conversation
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
                onDisconnected={end}
                onError={(err: Error) => {
                  console.error("[LIVEKIT ERROR]", err);
                  setError("Voice connection interrupted. Please try again.");
                  setSession(null);
                }}
                onMediaDeviceFailure={() => {
                  setError(
                    "Microphone blocked. Allow mic access in your browser and try again."
                  );
                  setSession(null);
                }}
                className="terra-livekit-session"
              >
                <ActiveSession onEnd={end} />
              </LiveKitRoom>
            )}
          </div>

          <div className="terra-voice-footer">Powered by Terra AI</div>
        </div>
      )}
    </>
  );
}