import styles from "./plan.module.css";

// Each playbook label has its own tag color; anything else (like "Added by you") is neutral
const TAG_CLASSES: Record<string, string> = {
  "Human only": styles.tagHumanOnly,
  "Human, then AI": styles.tagHumanThenAi,
  "AI can help": styles.tagAiCanHelp,
};

export function tagClassName(label: string) {
  return `${styles.chip} ${TAG_CLASSES[label] ?? styles.tagOther}`;
}
