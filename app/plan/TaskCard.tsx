import { useEffect, useRef, useState } from "react";
import styles from "./plan.module.css";
import type { TrackerTask } from "./types";
import { CheckIcon, CloseIcon, CopyIcon, ExternalLinkIcon } from "./icons";
import { formatDate } from "./dates";
import { tagClassName } from "./tags";

type Props = { task: TrackerTask; onClose: () => void };

export default function TaskCard({ task, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState<number | null>(null);
  const prompts = task.resources.filter((r) => r.type === "prompt");
  const links = task.resources.filter((r) => r.type === "link");

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  async function copy(text: string, index: number) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(index);
      setTimeout(() => setCopied(null), 1500);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.card}
      aria-labelledby="task-card-title"
      onClose={onClose}
      // Clicking the gray backdrop closes the card
      onClick={(e) => {
        if (e.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      <div className={styles.cardTop}>
        <span className={tagClassName(task.label)}>{task.label}</span>
        {task.date && <span className={styles.muted}>{formatDate(task.date)}</span>}
        <button
          type="button"
          className={`${styles.iconButton} ${styles.cardClose}`}
          aria-label="Close"
          onClick={() => dialogRef.current?.close()}
        >
          <CloseIcon />
        </button>
      </div>

      <h2 id="task-card-title" className={styles.cardTitle}>{task.title}</h2>

      {task.hint && (
        <section>
          <h3 className={styles.cardHeading}>Hint</h3>
          <p className={styles.cardText}>{task.hint}</p>
        </section>
      )}

      {prompts.map((resource, i) => (
        <section key={i}>
          <h3 className={styles.cardHeading}>Prompt</h3>
          <div className={styles.promptBox}>
            <p className={styles.promptText}>{resource.content}</p>
            <button
              type="button"
              className={styles.iconButton}
              aria-label={copied === i ? "Copied" : "Copy prompt"}
              onClick={() => copy(resource.content, i)}
            >
              {copied === i ? <CheckIcon size={18} /> : <CopyIcon size={18} />}
            </button>
          </div>
        </section>
      ))}

      {links.length > 0 && (
        <section>
          <h3 className={styles.cardHeading}>Links</h3>
          <ul className={styles.linkList}>
            {links.map((resource, i) => (
              <li key={i}>
                <a href={resource.content} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  {resource.title}
                  <ExternalLinkIcon size={14} />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </dialog>
  );
}
