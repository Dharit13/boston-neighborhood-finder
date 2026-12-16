"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAiErrorState, formatResetAt } from "./useAiErrorState";
import type { ChatMessage, ScoredNeighborhood, UserInput } from "@/lib/types";

interface Props {
  userInput: UserInput | null;
  recommendations: Array<{
    neighborhood: ScoredNeighborhood;
    label: string;
    color: string;
  }>;
}

const STORAGE_KEY = "bnh:chat";
const MAX_MESSAGES = 10;
const MAX_CONTENT_CHARS = 2000;

interface PersistedState {
  messages: ChatMessage[];
}

function loadPersisted(): ChatMessage[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as PersistedState;
    if (!Array.isArray(parsed.messages)) return [];
    return parsed.messages.slice(-MAX_MESSAGES);
  } catch {
    return [];
  }
}

function persist(messages: ChatMessage[]) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ messages } satisfies PersistedState)
    );
  } catch {
    /* ignore */
  }
}

function stripMarkdown(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}

export default function ChatPanel({ userInput, recommendations }: Props) {
  const { error, setError, handleResponse, reauth } = useAiErrorState();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) textareaRef.current?.focus();
    else if (hasLoaded) launcherRef.current?.focus({ preventScroll: true });
  }, [open, hasLoaded]);

  useEffect(() => {
    if (hasLoaded) persist(messages);
  }, [messages, hasLoaded]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streaming]);

  const handleOpen = useCallback(() => {
    if (!hasLoaded) {
      setMessages(loadPersisted());
      setHasLoaded(true);
    }
    setOpen(true);
  }, [hasLoaded]);

  const topPick = recommendations[0]?.neighborhood.neighborhood.name ?? null;

  const suggestions = topPick
    ? [
        `Why does ${topPick} rank #1 for me?`,
        "Compare my top 3 on T commute & rent",
        `Walkable groceries & studios in ${topPick}?`,
      ]
    : [
        "Best value spots on the Red Line?",
        "Walkable areas under $2,600/mo?",
        "Davis Sq vs. Jamaica Plain feel?",
      ];

  const handleClose = useCallback(() => {
    setOpen(false);
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
      setStreaming(false);
    }
  }, []);

  const handleClear = useCallback(() => {
    setMessages([]);
    setErrorMsg(null);
    setError(null);
    setDraft("");
  }, [setError]);

  const send = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || streaming) return;
      if (content.length > MAX_CONTENT_CHARS) {
        setErrorMsg(`Message too long (max ${MAX_CONTENT_CHARS} chars).`);
        return;
      }
      setErrorMsg(null);

      const userMsg: ChatMessage = { role: "user", content };
      const history = [...messages, userMsg].slice(-MAX_MESSAGES);
      setMessages([...history, { role: "assistant", content: "" }]);
      setDraft("");
      setStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      const recSummary =
        recommendations.slice(0, 3).map((r) => ({
          id: r.neighborhood.neighborhood.id,
          name: r.neighborhood.neighborhood.name,
          label: r.label,
          matchScore: r.neighborhood.matchScore,
        })) || null;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history,
            userPrefs: userInput,
            recommendations: recSummary.length > 0 ? recSummary : null,
          }),
          signal: controller.signal,
        });

        const ok = await handleResponse(res);
        if (!ok) {
          setMessages((prev) => prev.slice(0, -1));
          if (res.status !== 401 && res.status !== 429) {
            setErrorMsg(
              "Neighborhood Q&A is unavailable right now. Try again later."
            );
          }
          return;
        }
        if (!res.body) {
          setErrorMsg("Chat unavailable right now.");
          setMessages((prev) => prev.slice(0, -1));
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split("\n\n");
          buffer = events.pop() ?? "";
          for (const evt of events) {
            if (!evt.startsWith("data: ")) continue;
            let parsed: { type: string; delta?: string; message?: string };
            try {
              parsed = JSON.parse(evt.slice(6));
            } catch {
              continue;
            }
            if (parsed.type === "text" && parsed.delta) {
              accumulated += parsed.delta;
              setMessages((prev) => {
                const copy = prev.slice();
                copy[copy.length - 1] = {
                  role: "assistant",
                  content: accumulated,
                };
                return copy;
              });
            } else if (parsed.type === "error") {
              setErrorMsg("Chat unavailable right now.");
              setMessages((prev) => prev.slice(0, -1));
              return;
            } else if (parsed.type === "done") {
              if (accumulated.trim().length === 0) {
                setMessages((prev) => {
                  const copy = prev.slice();
                  copy[copy.length - 1] = {
                    role: "assistant",
                    content: "Try rephrasing that question?",
                  };
                  return copy;
                });
              }
              return;
            }
          }
        }
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setErrorMsg("Chat unavailable right now.");
        setMessages((prev) => prev.slice(0, -1));
      } finally {
        setStreaming(false);
        abortRef.current = null;
        textareaRef.current?.focus();
      }
    },
    [messages, streaming, userInput, recommendations, handleResponse]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(draft);
    }
  };

  if (!open) {
    return (
      <button
        type="button"
        ref={launcherRef}
        onClick={handleOpen}
        aria-label="Ask Greater Boston Guide"
        aria-haspopup="dialog"
        className="lg:fixed lg:bottom-4 lg:left-4 lg:z-40 px-3 py-2 rounded-full bg-white text-[#1D1F21] text-sm font-semibold lg:shadow-md border border-[#D5D6D3] hover:border-[#1B4965] transition-colors flex items-center gap-2"
      >
        <span className="w-2 h-2 rounded-full bg-[#1B4965]" />
        <span>Ask<span className="hidden lg:inline"> Greater Boston Guide</span></span>
      </button>
    );
  }

  return (
    <div role="dialog" aria-label="Greater Boston Q&A"
      onKeyDown={(event) => { if (event.key === "Escape") handleClose(); }}
      className="fixed bottom-4 left-4 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[480px] max-h-[calc(100dvh-5rem)] flex flex-col rounded-2xl bg-white border border-[#E8E8E5] shadow-2xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-[#1B4965] text-white">
        <div>
          <h3 className="text-xs font-bold">Greater Boston Q&amp;A</h3>
          <p className="text-[11px] text-white/75">
            44 neighborhoods · rents · MBTA transfers
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              className="text-[11px] text-white/75 hover:text-white"
            >
              Reset
            </button>
          )}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close chat"
            className="text-lg leading-none text-white/80 hover:text-white"
          >
            &times;
          </button>
        </div>
      </div>

      <div
        role="log" aria-label="Conversation" aria-busy={streaming}
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-white"
      >
        {messages.length === 0 && (
          <div className="space-y-2.5">
            <p className="text-xs text-[#5C6166]">
              Ask about rent splits, T transfers, parking, or block feel.
            </p>
            <div className="flex flex-col gap-1.5">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="text-left text-xs font-medium px-3 py-2.5 rounded-lg bg-[#F7F7F5] border border-[#E8E8E5] hover:border-[#1B4965] text-[#1D1F21] transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${
              m.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] px-3.5 py-2.5 rounded-xl text-xs leading-relaxed whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-[#1B4965] text-white"
                  : "bg-[#F4F4F2] text-[#1D1F21]"
              }`}
            >
              {m.role === "assistant" ? stripMarkdown(m.content) : m.content}
            </div>
          </div>
        ))}

        {errorMsg && (
          <p className="text-xs text-[#1B4965] bg-[#EDF4F8] p-2.5 rounded-lg">
            {errorMsg}
          </p>
        )}
        {error?.kind === "unauthorized" && (
          <p role="alert" className="text-sm text-[#1B4965]">
            <button type="button" onClick={reauth} className="font-semibold underline">Sign in</button> to continue the conversation.
          </p>
        )}
        {error?.kind === "rateLimited" && (
          <p className="text-xs text-[#5C6166]">
            Hourly limit reached. {formatResetAt(error.resetAt)}
          </p>
        )}
      </div>

      <div className="p-3 border-t border-[#E8E8E5] bg-[#F7F7F5] flex items-end gap-2">
        <textarea
          ref={textareaRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Ask about a neighborhood"
          placeholder="Ask about a neighborhood…"
          rows={1}
          maxLength={MAX_CONTENT_CHARS}
          className="flex-1 min-w-0 resize-none bg-white border border-[#E8E8E5] rounded-lg px-3 py-2 text-xs text-[#1D1F21] focus:outline-none focus:border-[#1B4965]"
        />
        <button
          type="button"
          onClick={() => send(draft)}
          disabled={streaming || draft.trim().length === 0}
          className="px-3.5 py-2 rounded-lg bg-[#1B4965] text-white text-xs font-semibold disabled:opacity-35"
        >
          Send
        </button>
      </div>
    </div>
  );
}
