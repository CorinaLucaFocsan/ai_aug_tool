import styles from "./page.module.css";
import { ProgressGradient, TRIANGLES, phaseFill } from "./plan/DoubleDiamond";

// Small, label-free double diamond: completed phases lavender, current phase filled to its progress, locked phases gray
export default function MiniDiamond({ id, unlocked, progress }: { id: string; unlocked: number; progress: number }) {
  const gradientId = `progress-${id}`;
  return (
    <svg className={styles.miniDiamond} viewBox="-4 -4 880 444" aria-hidden="true">
      <defs>
        <ProgressGradient id={gradientId} progress={progress} />
      </defs>
      {TRIANGLES.map((points, i) => (
        <polygon
          key={i}
          points={points}
          className={styles.miniTriangle}
          fill={phaseFill(i, unlocked, progress, gradientId)}
        />
      ))}
    </svg>
  );
}
