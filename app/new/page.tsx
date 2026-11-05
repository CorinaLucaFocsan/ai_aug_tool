"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import { planKey, trackerKey } from "../plan/types";
import { ArrowLeftIcon } from "../plan/icons";
import Puff from "../Puff";

type Message = { role: "user" | "assistant"; text: string };

// Splits off the last sentence when it's a question, so it can be shown in bold
function splitQuestion(text: string): [string, string] {
  const trimmed = text.trimEnd();
  if (!trimmed.endsWith("?")) return [trimmed, ""];
  const boundary = /[.!?\n]\s+/g;
  let cut = 0;
  for (let m = boundary.exec(trimmed); m; m = boundary.exec(trimmed)) cut = m.index + m[0].length;
  return [trimmed.slice(0, cut), trimmed.slice(cut)];
}

// Three dots in a wave; announced to screen readers by its label
function LoadingDots({ label }: { label: string }) {
  return (
    <div className={`${styles.assistantMessage} ${styles.loadingDots}`} role="status" aria-label={label}>
      <span />
      <span />
      <span />
    </div>
  );
}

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
            <Puff size={40} />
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
            <Puff size={28} />
            <h1 className={styles.chatTitle}>Design Planner</h1>
          </Link>
        </header>
      )}

      {started && (
        <div className={styles.messages}>
          {messages.map((message, i) => {
            if (message.role === "user") {
              return (
                <div key={i} className={styles.userMessage}>
                  {message.text}
                </div>
              );
            }
            const [rest, question] = splitQuestion(message.text);
            return (
              <div key={i} className={styles.assistantMessage}>
                {rest}
                {question && <strong className={styles.question}>{question}</strong>}
              </div>
            );
          })}
          {loading && <LoadingDots label="Loading" />}
          {planStatus === "creating" && <LoadingDots label="Creating your plan" />}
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
