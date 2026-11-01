"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import { planKey, trackerKey } from "../plan/types";
import { ArrowLeftIcon } from "../plan/icons";

type Message = { role: "user" | "assistant"; text: string };

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Saved when the intake is complete, for the plan step to use
  const [intakeConversation, setIntakeConversation] = useState<Message[] | null>(null);
  const [planStatus, setPlanStatus] = useState<"idle" | "creating" | "failed">("idle");
  const router = useRouter();
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const started = messages.length > 0;
  const done = intakeConversation !== null;

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, loading, error]);

  // Grow the input with its text; min and max height are set in the CSS
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [draft]);

  // Turns the finished intake into a plan, saves it as a new project, and opens its tracker
  async function createPlan(conversation: Message[]) {
    setPlanStatus("creating");
    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation, today: new Date().toLocaleDateString("en-CA") }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      const projectId = Date.now().toString(36);
      localStorage.setItem(planKey(projectId), JSON.stringify(data.plan));
      localStorage.removeItem(trackerKey(projectId));
      router.push(`/plan/${projectId}`);
    } catch (err) {
      console.error(err);
      setPlanStatus("failed");
    }
  }

  async function send() {
    const text = draft.trim();
    if (!text || loading || done) return;
    const next: Message[] = [...messages, { role: "user", text }];
    setMessages(next);
    setDraft("");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, today: new Date().toLocaleDateString("en-CA") }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      const ready = data.reply.includes("[READY_FOR_PLAN]");
      const reply = data.reply.replace("[READY_FOR_PLAN]", "").trim();
      const updated: Message[] = [...next, { role: "assistant", text: reply }];
      setMessages(updated);
      if (ready) {
        setIntakeConversation(updated);
        void createPlan(updated);
      }
    } catch (err) {
      console.error(err);
      setError("Couldn't get a reply. Please try sending again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={started ? styles.chat : styles.screen}>
      {!started && (
        <Link href="/" className={styles.backLink} aria-label="Back to home">
          <ArrowLeftIcon size={24} />
        </Link>
      )}

      {!started && (
        <header className={styles.header}>
          <div className={styles.titleRow}>
            <div className={styles.iconPlaceholder} aria-hidden="true" />
            <h1 className={styles.title}>Design Planner</h1>
          </div>
          <p className={styles.instructions}>
            Paste your project brief to get started. I’ll ask a few questions, then build your plan.
          </p>
        </header>
      )}

      {started && (
        <header className={styles.chatHeader}>
          <Link href="/" className={styles.homeLink}>
            <div className={styles.chatIconPlaceholder} aria-hidden="true" />
            <h1 className={styles.chatTitle}>Design Planner</h1>
          </Link>
        </header>
      )}

      {started && (
        <div className={styles.messages}>
          {messages.map((message, i) => (
            <div
              key={i}
              className={message.role === "user" ? styles.userMessage : styles.assistantMessage}
            >
              {message.text}
            </div>
          ))}
          {(loading || planStatus === "creating") && <div className={styles.assistantMessage}>...</div>}
          {error && <div className={styles.assistantMessage}>{error}</div>}
          {planStatus === "failed" && (
            <div className={styles.assistantMessage}>
              Couldn&apos;t create your plan. Please try again.
              <button
                type="button"
                className={styles.retryButton}
                onClick={() => intakeConversation && createPlan(intakeConversation)}
              >
                Retry
              </button>
            </div>
          )}
          <div ref={endRef} />
        </div>
      )}

      <div className={`${styles.inputBar} ${started ? styles.inputBarDocked : ""}`}>
        <textarea
          ref={inputRef}
          className={styles.input}
          rows={3}
          placeholder={started ? "Reply..." : "Type your project brief here..."}
          aria-label="Project brief"
          value={draft}
          disabled={done}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            // Enter sends; Shift+Enter adds a new line
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send();
            }
          }}
        />
        <div className={styles.inputActions}>
          {/* Placeholder only: does nothing yet */}
          <button type="button" className={styles.micButton} aria-label="Microphone">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0" />
              <path d="M12 18v3M8 21h8" />
            </svg>
          </button>
          <button type="button" className={styles.sendButton} aria-label="Send" onClick={send} disabled={done}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </button>
        </div>
      </div>
    </main>
  );
}
