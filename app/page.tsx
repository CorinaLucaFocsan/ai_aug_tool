import Link from "next/link";
import styles from "./page.module.css";
import MiniDiamond from "./MiniDiamond";
import Puff from "./Puff";
import { ClockIcon, HomeIcon, PlusIcon, StarIcon, TrashIcon } from "./plan/icons";

// Placeholder projects; unlocked is the index of the current phase, progress is its share of tasks done
const PROJECTS = [
  { id: "project-1", name: "Hinge Redesign", unlocked: 3, progress: 0.7 },
  { id: "project-2", name: "Learning Management System", unlocked: 0, progress: 0 },
  { id: "project-3", name: "AI Project Planner", unlocked: 2, progress: 0.4 },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <Link href="/" className={styles.logo}>
          <Puff size={30} />
          Design Planner
        </Link>
        {/* Placeholder only: there are no accounts yet */}
        <div className={styles.userPill}>
          Corina Luca Focsan
          <svg className={styles.avatar} width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="15.4" className={styles.avatarCircle} />
            <path
              d="M16 22.5C10.5 19 8.5 16 8.5 13.6 8.5 11.5 10.1 10 12 10c1.6 0 3.1 1 4 2.4.9-1.4 2.4-2.4 4-2.4 1.9 0 3.5 1.5 3.5 3.6 0 2.4-2 5.4-7.5 8.9z"
              className={styles.avatarHeart}
            />
          </svg>
        </div>
      </header>

      <div className={styles.body}>
        <nav className={styles.sidebar} aria-label="Main">
          <Link href="/new" className={styles.newButton}>
            <PlusIcon size={20} />
            New
          </Link>
          <Link href="/" className={`${styles.navItem} ${styles.navItemSelected}`} aria-current="page">
            <HomeIcon size={18} />
            Home
          </Link>
          {/* Placeholders only: these do nothing yet */}
          <button type="button" className={styles.navItem}>
            <ClockIcon size={18} />
            Recents
          </button>
          <button type="button" className={styles.navItem}>
            <StarIcon size={18} />
            Starred
          </button>
          <button type="button" className={styles.navItem}>
            <TrashIcon size={18} />
            Trash
          </button>
        </nav>

        <main className={styles.main}>
          <h1 className={styles.heading}>Projects</h1>
          <ul className={styles.grid}>
            {PROJECTS.map((project) => (
              <li key={project.id} className={styles.card}>
                <div className={styles.preview}>
                  <MiniDiamond id={project.id} unlocked={project.unlocked} progress={project.progress} />
                </div>
                <p className={styles.cardName}>{project.name}</p>
              </li>
            ))}
          </ul>
        </main>
      </div>
    </div>
  );
}
