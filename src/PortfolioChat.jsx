import { useState, useEffect, useRef } from "react";
import { answerPortfolioQuestion, SUGGESTED_QUESTIONS } from "./portfolioBot";
import { useDraggableSingle } from "./useDraggable";

const createWelcomeMessage = (name) => ({
  id: "welcome",
  sender: "bot",
  text: `Hi! I'm ${name.split(" ")[0]}'s portfolio assistant. Ask me about his skills, projects, education, achievements, or contact info.`,
});

function ChatBubbleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export default function PortfolioChat({ data, currentToken }) {
  const token = currentToken;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [copiedId, setCopiedId] = useState(null);
  const [messages, setMessages] = useState(() => [createWelcomeMessage(data.name)]);
  const chatDrag = useDraggableSingle();

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (open && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const sendQuestion = (rawText) => {
    const text = rawText.trim();
    if (!text) return;

    const userMsg = {
      id: `user-${nextIdRef.current++}`,
      sender: "user",
      text,
    };

    const reply = answerPortfolioQuestion(text, data);
    const botMsg = {
      id: `bot-${nextIdRef.current++}`,
      sender: "bot",
      text: reply.text,
      links: reply.links,
      showEmailOptions: reply.showEmailOptions,
      queryForEmail: reply.queryForEmail,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const handleCopyEmail = async (msgId) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(data.links.email);
        setCopiedId(msgId);
        setTimeout(() => setCopiedId((curr) => (curr === msgId ? null : curr)), 2200);
      }
    } catch {
      // Ignore clipboard permission errors cleanly
    }
  };

  const handleOpenContactForm = () => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      contactEl.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
    if (typeof window !== "undefined" && window.innerWidth <= 640) {
      setOpen(false);
    }
    setTimeout(() => {
      const nameInput = document.getElementById("name");
      if (nameInput) nameInput.focus();
    }, 350);
  };

  const handleReset = () => {
    setMessages([createWelcomeMessage(data.name)]);
    setInput("");
  };

  const shadow = token.isDark
    ? "drop-shadow(0 20px 38px rgba(0, 0, 0, 0.55))"
    : "drop-shadow(0 18px 34px rgba(15, 23, 42, 0.16))";

  return (
    <>
      {open && (
        <div
          id="portfolio-chat-panel"
          className={`pf-chat-panel pf-window-frame${chatDrag.isDragging ? " pf-is-dragging" : ""}${chatDrag.isMoved ? " pf-is-moved" : ""}`}
          role="dialog"
          aria-label="Ask questions about Mayur"
          style={{
            position: "fixed",
            bottom: 92,
            right: 24,
            width: "min(380px, calc(100vw - 32px))",
            height: "min(520px, calc(100dvh - 116px))",
            filter: shadow,
            zIndex: 120,
            fontFamily: token.fontSans,
            transform: `translate3d(${chatDrag.offset.x}px, ${chatDrag.offset.y}px, 0)`,
            transition: chatDrag.isDragging ? "none" : "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <div className="pf-window-body" style={{ overflow: "hidden" }}>
          {/* Header */}
          <div
            onPointerDown={chatDrag.handlePointerDown}
            className={`pf-drag-handle${chatDrag.isDragging ? " pf-is-dragging" : ""}`}
            title="Drag chat window anywhere"
            style={{
              padding: "14px 16px",
              background: `linear-gradient(90deg, ${token.surface} 0%, ${token.card} 100%)`,
              borderBottom: `1px solid ${token.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
              <span
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: token.accent,
                  color: token.onAccent,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: token.fontMono,
                  fontSize: 12,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
                aria-hidden="true"
              >
                MRB
              </span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: token.text }}>
                  Ask about Mayur
                </div>
                <div style={{ fontSize: 12, color: token.muted }}>
                  Answers from portfolio data
                </div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {chatDrag.isMoved && (
                <button
                  type="button"
                  onClick={chatDrag.resetOffset}
                  style={{
                    background: "transparent",
                    border: `1px solid ${token.border}`,
                    borderRadius: 6,
                    color: token.accent,
                    fontSize: 11,
                    fontFamily: token.fontMono,
                    padding: "4px 8px",
                    cursor: "pointer",
                  }}
                  aria-label="Reset chat window position"
                  title="Reset position"
                >
                  Reset
                </button>
              )}
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleReset}
                  style={{
                    background: "transparent",
                    border: `1px solid ${token.border}`,
                    borderRadius: 6,
                    color: token.muted,
                    fontSize: 11,
                    fontFamily: token.fontMono,
                    padding: "4px 8px",
                    cursor: "pointer",
                  }}
                  aria-label="Clear chat history"
                  title="Reset chat"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: token.muted,
                  padding: 4,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                aria-label="Close chat"
                title="Close"
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: 16,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
            aria-live="polite"
          >
            {messages.map((msg) => {
              const isUser = msg.sender === "user";
              const mailtoHref = `mailto:${data.links.email}?subject=${encodeURIComponent(
                "Question from Portfolio Visitor"
              )}&body=${encodeURIComponent(
                msg.queryForEmail
                  ? `Hi Mayur,\n\nI was visiting your portfolio and wanted to ask:\n"${msg.queryForEmail}"\n`
                  : "Hi Mayur,\n\n"
              )}`;

              return (
                <div
                  key={msg.id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: isUser ? "flex-end" : "flex-start",
                  }}
                >
                  <div
                    style={{
                      maxWidth: "88%",
                      padding: "10px 13px",
                      borderRadius: isUser ? "12px 12px 3px 12px" : "12px 12px 12px 3px",
                      background: isUser ? token.accent : token.surface,
                      color: isUser ? token.onAccent : token.text,
                      border: isUser ? "none" : `1px solid ${token.border}`,
                      fontSize: 13.5,
                      lineHeight: 1.55,
                      whiteSpace: "pre-line",
                      wordBreak: "break-word",
                    }}
                  >
                    {msg.text}

                    {msg.links && msg.links.length > 0 && !msg.showEmailOptions && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
                        {msg.links.map((lk) => {
                          const isMail = lk.href.startsWith("mailto:");
                          return (
                            <a
                              key={lk.label}
                              href={lk.href}
                              target={isMail ? undefined : "_blank"}
                              rel={isMail ? undefined : "noreferrer"}
                              style={{
                                fontSize: 12,
                                fontFamily: token.fontMono,
                                color: token.accent,
                                border: `1px solid ${token.accent}`,
                                borderRadius: 6,
                                padding: "4px 9px",
                                textDecoration: "none",
                                display: "inline-block",
                              }}
                            >
                              {lk.label}
                            </a>
                          );
                        })}
                      </div>
                    )}

                    {msg.showEmailOptions && (
                      <div
                        style={{
                          marginTop: 10,
                          paddingTop: 10,
                          borderTop: `1px solid ${token.border}`,
                          display: "flex",
                          flexDirection: "column",
                          gap: 6,
                        }}
                      >
                        <a
                          href={mailtoHref}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 6,
                            background: token.accent,
                            color: token.onAccent,
                            borderRadius: 6,
                            padding: "7px 10px",
                            fontSize: 12.5,
                            fontWeight: 600,
                            textDecoration: "none",
                          }}
                        >
                          <MailIcon />
                          Email {data.links.email}
                        </a>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button
                            type="button"
                            onClick={handleOpenContactForm}
                            style={{
                              flex: 1,
                              background: "transparent",
                              color: token.accent,
                              border: `1px solid ${token.accent}`,
                              borderRadius: 6,
                              padding: "6px 8px",
                              fontSize: 12,
                              fontWeight: 600,
                              fontFamily: "inherit",
                              cursor: "pointer",
                            }}
                          >
                            Contact Form
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopyEmail(msg.id)}
                            style={{
                              background: "transparent",
                              color: token.muted,
                              border: `1px solid ${token.border}`,
                              borderRadius: 6,
                              padding: "6px 8px",
                              fontSize: 12,
                              fontFamily: token.fontMono,
                              cursor: "pointer",
                            }}
                          >
                            {copiedId === msg.id ? "Copied" : "Copy email"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {messages.length === 1 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendQuestion(q)}
                    style={{
                      background: "transparent",
                      color: token.accent,
                      border: `1px solid ${token.border}`,
                      borderRadius: 999,
                      padding: "6px 11px",
                      fontSize: 12,
                      fontFamily: "inherit",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="pf-chat-form"
            style={{
              padding: "10px 12px",
              borderTop: `1px solid ${token.border}`,
              background: token.surface,
              display: "flex",
              gap: 8,
              alignItems: "center",
            }}
          >
            <label htmlFor="pf-chat-input" className="sr-only">
              Ask a question about Mayur
            </label>
            <input
              id="pf-chat-input"
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, projects..."
              style={{
                flex: 1,
                minWidth: 0,
                background: token.bg,
                color: token.text,
                border: `1px solid ${token.border}`,
                borderRadius: 8,
                padding: "9px 12px",
                fontSize: 13.5,
                fontFamily: token.fontSans,
              }}
            />
            <button
              type="submit"
              disabled={!input.trim()}
              style={{
                background: token.accent,
                color: token.onAccent,
                border: "none",
                borderRadius: 8,
                width: 38,
                height: 38,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: input.trim() ? "pointer" : "not-allowed",
                opacity: input.trim() ? 1 : 0.5,
                flexShrink: 0,
              }}
              aria-label="Send question"
              title="Send"
            >
              <SendIcon />
            </button>
          </form>
          </div>
        </div>
      )}

      {/* Floating Chat Icon Button */}
      <button
        type="button"
        className="pf-chat-toggle"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="portfolio-chat-panel"
        aria-label={open ? "Close chat assistant" : "Chat with Mayur's portfolio assistant"}
        title={open ? "Close chat" : "Ask about Mayur"}
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          width: 54,
          height: 54,
          borderRadius: "16px 4px 16px 4px",
          background: token.accent,
          color: token.onAccent,
          border: `1px solid ${token.border}`,
          boxShadow: token.isDark ? "0 14px 32px rgba(0,0,0,0.45)" : "0 14px 32px rgba(15,23,42,0.18)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 121,
        }}
      >
        {open ? <CloseIcon /> : <ChatBubbleIcon />}
      </button>
    </>
  );
}
