import Link from "next/link";
import styles from "./page.module.css";
import MiniDiamond from "./MiniDiamond";
import { ClockIcon, HomeIcon, PlusIcon, StarIcon, TrashIcon, UserIcon } from "./plan/icons";

// Placeholder projects; unlocked is the index of the furthest unlocked phase
const PROJECTS = [
  { id: "project-1", name: "Project 1", unlocked: 3 },
  { id: "project-2", name: "Project 2", unlocked: 1 },
  { id: "project-3", name: "Project 3", unlocked: 2 },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <Link href="/" className={styles.logo}>
          <div className={styles.iconPlaceholder} aria-hidden="true" />
          Design Planner
        </Link>
        {/* Placeholder only: there are no accounts yet */}
        <div className={styles.userPill}>
          User Name
          <UserIcon size={22} />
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
                  <MiniDiamond id={project.id} unlocked={project.unlocked} />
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
