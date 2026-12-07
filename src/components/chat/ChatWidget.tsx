import React, { useCallback, useEffect, useRef, useState } from "react";

import { navLinks } from "../../constants";
import { useLang } from "../../i18n/lang";
import { scrollToSection } from "../../utils/scrollToSection";

/* ------------------------------------------------------------------ */
/* Texts (only used by this lazy chunk)                                */
/* ------------------------------------------------------------------ */

const text = {
  open: { en: "Open the AI assistant", fr: "Ouvrir l'assistant IA" },
  close: { en: "Close the assistant", fr: "Fermer l'assistant" },
  title: { en: "Ask about Maher", fr: "Questions sur Maher" },
  subtitle: { en: "AI assistant", fr: "Assistant IA" },
  welcome: {
    en: "Hi! I'm the AI assistant of this portfolio. Ask me about Maher's studies, internships, projects, skills, activities or interests.",
    fr: "Bonjour ! Je suis l'assistant IA de ce portfolio. Posez-moi vos questions sur les études, les stages, les projets, les compétences, les activités ou les centres d'intérêt de Maher.",
  },
  suggestions: {
    en: [
      "What was his latest internship?",
      "What is MEMORIA?",
      "Which technologies does he use?",
    ],
    fr: [
      "Quel a été son dernier stage ?",
      "Qu'est-ce que MEMORIA ?",
      "Quelles technologies utilise-t-il ?",
    ],
  },
  suggestionsLabel: { en: "Suggested questions", fr: "Questions suggérées" },
  placeholder: { en: "Ask a question…", fr: "Posez une question…" },
  inputLabel: {
    en: "Your question about Maher",
    fr: "Votre question sur Maher",
  },
  send: { en: "Send", fr: "Envoyer" },
  thinking: { en: "The assistant is typing…", fr: "L'assistant écrit…" },
  disclaimer: {
    en: "AI assistant — answers may contain mistakes.",
    fr: "Assistant IA — les réponses peuvent contenir des erreurs.",
  },
  tooLong: {
    en: "Please keep your message under 500 characters.",
    fr: "Votre message doit faire moins de 500 caractères.",
  },
  rateLimited: {
    en: "You've sent a lot of messages. Please wait a few minutes and try again.",
    fr: "Vous avez envoyé beaucoup de messages. Patientez quelques minutes avant de réessayer.",
  },
  failed: {
    en: "Sorry, the assistant isn't available right now. You can still reach Maher through the contact form.",
    fr: "Désolé, l'assistant n'est pas disponible pour le moment. Vous pouvez toujours écrire à Maher avec le formulaire de contact.",
  },
  contactLink: { en: "Contact", fr: "Contact" },
};

const MAX_CHARS = 500;
const MAX_HISTORY = 8;

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  /** Error notice shown in the conversation, never sent back to the model. */
  error?: boolean;
};

/* ------------------------------------------------------------------ */
/* Plain-text rendering, with links to the site's sections only        */
/* ------------------------------------------------------------------ */

const LINK = /\[([^\]\n]{1,60})\]\(#([a-z-]{1,30})\)/g;

const RichText: React.FC<{ value: string; onNavigate: () => void }> = ({
  value,
  onNavigate,
}) => {
  const ids = new Set(navLinks.map((n) => n.id));
  // the model is told not to use Markdown: drop stray emphasis markers
  const clean = value.replace(/\*\*|__/g, "");
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of clean.matchAll(LINK)) {
    const [whole, label, id] = match;
    const start = match.index ?? 0;
    parts.push(clean.slice(last, start));
    parts.push(
      ids.has(id) ? (
        <a
          key={start}
          href={`#${id}`}
          onClick={(e) => {
            scrollToSection(e, id);
            onNavigate();
          }}
          className="font-semibold text-[#c4a8ff] underline underline-offset-2 hover:text-white"
        >
          {label}
        </a>
      ) : (
        label
      )
    );
    last = start + whole.length;
  }
  parts.push(clean.slice(last));
  return <>{parts}</>;
};

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

const ChatIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-7 w-7"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12Z" />
    <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" strokeWidth={2.6} />
  </svg>
);

const CloseIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

const SendIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h13M13 6l6 6-6 6" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Widget                                                              */
/* ------------------------------------------------------------------ */

const MOBILE_QUERY = "(max-width: 639px)";

const ChatWidget = () => {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const nextId = useRef(1);
  const wasOpen = useRef(false);

  const close = useCallback(() => setOpen(false), []);

  // focus goes into the panel on open, and back to the button on close
  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    } else if (wasOpen.current) {
      buttonRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  // full screen on mobile: the page behind must not scroll
  useEffect(() => {
    if (!open || !window.matchMedia(MOBILE_QUERY).matches) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // stop a running answer if the widget goes away
  useEffect(() => () => abortRef.current?.abort(), []);

  // keep the latest message in view
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, loading]);

  const onPanelKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      close();
      return;
    }
    // on mobile the panel covers the page: keep Tab inside it
    if (e.key === "Tab" && window.matchMedia(MOBILE_QUERY).matches) {
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        "button:not([disabled]), textarea:not([disabled]), a[href]"
      );
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const lastEl = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const send = async (question: string) => {
    const content = question.trim();
    if (!content || loading) return;
    if (content.length > MAX_CHARS) {
      setAnnouncement(t(text.tooLong));
      return;
    }

    const userMessage: Message = {
      id: nextId.current++,
      role: "user",
      content,
    };
    const history = [...messages, userMessage];
    setMessages(history);
    setInput("");
    setLoading(true);
    setAnnouncement("");

    const answerId = nextId.current++;
    const controller = new AbortController();
    abortRef.current = controller;

    const showError = (notice: string) => {
      setMessages((list) => [
        ...list.filter((m) => m.id !== answerId),
        { id: answerId, role: "assistant", content: notice, error: true },
      ]);
      setAnnouncement(notice);
    };

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history
            .filter((m) => !m.error)
            .slice(-MAX_HISTORY)
            .map(({ role, content }) => ({ role, content })),
        }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        showError(
          t(
            response.status === 429
              ? text.rateLimited
              : response.status === 400
                ? text.tooLong
                : text.failed
          )
        );
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        const shown = answer;
        setMessages((list) => [
          ...list.filter((m) => m.id !== answerId),
          { id: answerId, role: "assistant", content: shown },
        ]);
      }
      if (!answer.trim()) showError(t(text.failed));
      else setAnnouncement(answer.replace(LINK, "$1").replace(/\*\*|__/g, ""));
    } catch (err) {
      if ((err as Error)?.name !== "AbortError") showError(t(text.failed));
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void send(input);
    }
  };

  const closeOnMobile = () => {
    if (window.matchMedia(MOBILE_QUERY).matches) close();
  };

  const waiting = loading && messages[messages.length - 1]?.role === "user";
  const remaining = MAX_CHARS - input.length;

  return (
    <>
      {/* floating button (hidden behind the full-screen panel on mobile) */}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t(open ? text.close : text.open)}
        aria-expanded={open}
        aria-controls="chat-panel"
        className={`fixed bottom-5 right-5 z-40 h-14 w-14 items-center justify-center rounded-full bg-[#915EFF] text-white shadow-[0_8px_30px_-6px_rgba(145,94,255,0.9)] transition-transform hover:scale-105 hover:bg-[#804dee] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#915EFF] sm:bottom-6 sm:right-6 ${
          open ? "hidden sm:flex" : "flex"
        }`}
      >
        {open ? <CloseIcon /> : <ChatIcon />}
      </button>

      {open && (
        <div
          id="chat-panel"
          ref={panelRef}
          role="dialog"
          aria-labelledby="chat-title"
          onKeyDown={onPanelKeyDown}
          className="bg-tertiary fixed inset-0 z-40 flex flex-col overflow-hidden border-[#915EFF]/40 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.8)] sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(600px,calc(100dvh-8rem))] sm:w-[380px] sm:rounded-[20px] sm:border"
        >
          {/* header */}
          <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#915EFF] text-white"
            >
              <ChatIcon />
            </span>
            <div className="min-w-0 flex-1">
              <h2
                id="chat-title"
                className="truncate text-[16px] font-bold text-white"
              >
                {t(text.title)}
              </h2>
              <p className="text-secondary text-[12px]">{t(text.subtitle)}</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={t(text.close)}
              className="text-secondary rounded-full p-2 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF]"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          {/* conversation */}
          <div
            ref={logRef}
            className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
          >
            <div className="bg-black-100 text-white-100 max-w-[88%] rounded-2xl rounded-tl-md px-4 py-3 text-[14px] leading-[22px]">
              {t(text.welcome)}
            </div>

            {messages.length === 0 && (
              <div
                role="group"
                aria-label={t(text.suggestionsLabel)}
                className="flex flex-col items-start gap-2 pt-1"
              >
                {text.suggestions[lang].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void send(q)}
                    className="rounded-full border border-[#915EFF]/60 px-4 py-2 text-left text-[13px] font-medium text-[#dfd9ff] transition-colors hover:bg-[#915EFF] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m) =>
              m.role === "user" ? (
                <div
                  key={m.id}
                  className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-md bg-[#915EFF] px-4 py-3 text-[14px] leading-[22px] text-white"
                >
                  {m.content}
                </div>
              ) : (
                <div
                  key={m.id}
                  className={`max-w-[88%] whitespace-pre-wrap break-words rounded-2xl rounded-tl-md px-4 py-3 text-[14px] leading-[22px] ${
                    m.error
                      ? "border border-amber-400/40 bg-amber-400/10 text-amber-100"
                      : "bg-black-100 text-white-100"
                  }`}
                >
                  <RichText value={m.content} onNavigate={closeOnMobile} />
                  {m.error && (
                    <>
                      {" "}
                      <a
                        href="#contact"
                        onClick={(e) => {
                          scrollToSection(e, "contact");
                          closeOnMobile();
                        }}
                        className="font-semibold underline underline-offset-2"
                      >
                        {t(text.contactLink)}
                      </a>
                    </>
                  )}
                </div>
              )
            )}

            {waiting && (
              <div
                className="bg-black-100 flex w-fit items-center gap-1.5 rounded-2xl rounded-tl-md px-4 py-4"
                role="status"
              >
                <span className="sr-only">{t(text.thinking)}</span>
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    aria-hidden="true"
                    className="h-2 w-2 animate-bounce rounded-full bg-[#915EFF] motion-reduce:animate-none"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* finished answers and errors, read once by screen readers */}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {announcement}
          </div>

          {/* input */}
          <form
            onSubmit={onSubmit}
            className="border-t border-white/10 px-4 pb-3 pt-3"
          >
            <div className="bg-black-100 flex items-end gap-2 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-[#915EFF]">
              <label htmlFor="chat-input" className="sr-only">
                {t(text.inputLabel)}
              </label>
              <textarea
                id="chat-input"
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={MAX_CHARS}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder={t(text.placeholder)}
                className="placeholder:text-secondary max-h-28 min-h-[40px] flex-1 resize-none bg-transparent px-2 py-2 text-[14px] text-white outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label={t(text.send)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#915EFF] text-white transition-colors hover:bg-[#804dee] focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <SendIcon />
              </button>
            </div>
            <p className="text-secondary mt-2 flex justify-between gap-3 text-[11px]">
              <span>{t(text.disclaimer)}</span>
              {remaining <= 100 && <span aria-live="polite">{remaining}</span>}
            </p>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
