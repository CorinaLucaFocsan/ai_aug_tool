import styles from "./plan.module.css";
import { PHASES } from "./types";

// Each diamond is 436 wide and 436 tall; the vertical line splits it into two triangles
export const TRIANGLES = [
  "0,218 218,0 218,436", // Discover
  "218,0 436,218 218,436", // Define
  "436,218 654,0 654,436", // Develop
  "654,0 872,218 654,436", // Deliver
];
const LABEL_X = [147, 290, 581, 725];

// Edge labels sit just outside the upper edges, rotated to follow them
const EDGE_LABELS = [
  { text: "Diverge", x: 96, y: 96, angle: -45 },
  { text: "Converge", x: 340, y: 96, angle: 45 },
  { text: "Diverge", x: 532, y: 96, angle: -45 },
  { text: "Converge", x: 776, y: 96, angle: 45 },
];

// Glow around the selected phase: wide faint strokes under narrower, stronger ones
const GLOW = [
  { width: 26, opacity: 0.14 },
  { width: 16, opacity: 0.24 },
  { width: 8, opacity: 0.45 },
];

// Completed phases are lavender, the current one fills with progress, later ones are locked gray
export function phaseFill(index: number, unlocked: number, progress: number, gradientId: string) {
  if (index < unlocked) return "var(--color-primary)";
  if (index > unlocked) return "var(--color-locked)";
  return progress > 0 ? `url(#${gradientId})` : "var(--color-surface)";
}

// Left-to-right fill with a sharp edge at the share of tasks done, white after it
export function ProgressGradient({ id, progress }: { id: string; progress: number }) {
  const edge = `${Math.min(Math.max(progress, 0), 1) * 100}%`;
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="var(--color-progress-start)" />
      <stop offset={edge} stopColor="var(--color-progress-end)" />
      <stop offset={edge} stopColor="var(--color-surface)" />
      <stop offset="100%" stopColor="var(--color-surface)" />
    </linearGradient>
  );
}

type Props = {
  unlocked: number;
  viewing: number;
  // Tasks done and total, per phase
  counts: { done: number; total: number }[];
  onSelect: (phase: number) => void;
};

export default function DoubleDiamond({ unlocked, viewing, counts, onSelect }: Props) {
  // Draw the viewed triangle last so its thick outline sits on top of shared edges
  const order = [0, 1, 2, 3].filter((i) => i !== viewing).concat(viewing);
  const current = counts[unlocked];
  const progress = current && current.total > 0 ? current.done / current.total : 0;

  return (
    <svg className={styles.diamond} viewBox="-40 -60 952 516" role="group" aria-label="Project phases">
      <defs>
        <ProgressGradient id="progress" progress={progress} />
      </defs>

      {/* Drawn behind every triangle, so only the outer edges show the glow */}
      {GLOW.map((layer) => (
        <polygon
          key={layer.width}
          points={TRIANGLES[viewing]}
          className={styles.glow}
          strokeWidth={layer.width}
          strokeOpacity={layer.opacity}
        />
      ))}

      {order.map((i) => {
        const isLocked = i > unlocked;
        return (
          <polygon
            key={i}
            points={TRIANGLES[i]}
            className={`${styles.triangle} ${i === viewing ? styles.triangleViewing : ""}`}
            fill={phaseFill(i, unlocked, progress, "progress")}
            role="button"
            tabIndex={0}
            aria-label={`${PHASES[i]}${isLocked ? " (locked)" : ""}`}
            aria-pressed={i === viewing}
            onClick={() => onSelect(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(i);
              }
            }}
          />
        );
      })}

      {PHASES.map((name, i) => (
        <text key={name} x={LABEL_X[i]} y={218} className={styles.phaseLabel}>
          {name}
          {i <= unlocked && (
            <tspan x={LABEL_X[i]} dy={28} className={styles.phaseCount}>
              {counts[i].done} of {counts[i].total} done
            </tspan>
          )}
        </text>
      ))}

      {EDGE_LABELS.map((label) => (
        <text
          key={label.x}
          x={label.x}
          y={label.y}
          transform={`rotate(${label.angle} ${label.x} ${label.y})`}
          className={styles.edgeLabel}
        >
          {label.text}
        </text>
      ))}
    </svg>
  );
}
