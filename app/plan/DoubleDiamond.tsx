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

type Props = {
  unlocked: number;
  viewing: number;
  onSelect: (phase: number) => void;
};

export default function DoubleDiamond({ unlocked, viewing, onSelect }: Props) {
  // Draw the viewed triangle last so its thick outline sits on top of shared edges
  const order = [0, 1, 2, 3].filter((i) => i !== viewing).concat(viewing);

  return (
    <svg className={styles.diamond} viewBox="-40 -60 952 516" role="group" aria-label="Project phases">
      <defs>
        <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0,10 L10,0 M-2,2 L2,-2 M8,12 L12,8" className={styles.hatchLine} />
        </pattern>
      </defs>

      {order.map((i) => {
        const isLocked = i > unlocked;
        return (
          <polygon
            key={i}
            points={TRIANGLES[i]}
            className={`${styles.triangle} ${i === viewing ? styles.triangleViewing : ""}`}
            fill={isLocked ? "url(#hatch)" : "var(--surface)"}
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
