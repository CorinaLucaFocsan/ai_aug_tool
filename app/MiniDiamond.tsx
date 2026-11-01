import styles from "./page.module.css";
import { TRIANGLES } from "./plan/DoubleDiamond";

// Small, label-free double diamond: unlocked phases white, locked phases hatched
export default function MiniDiamond({ id, unlocked }: { id: string; unlocked: number }) {
  const hatchId = `hatch-${id}`;
  return (
    <svg className={styles.miniDiamond} viewBox="-4 -4 880 444" aria-hidden="true">
      <defs>
        <pattern id={hatchId} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M0,24 L24,0 M-4,4 L4,-4 M20,28 L28,20" className={styles.miniHatch} />
        </pattern>
      </defs>
      {TRIANGLES.map((points, i) => (
        <polygon
          key={i}
          points={points}
          className={styles.miniTriangle}
          fill={i > unlocked ? `url(#${hatchId})` : "var(--surface)"}
        />
      ))}
    </svg>
  );
}
