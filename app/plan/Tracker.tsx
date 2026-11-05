"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./plan.module.css";
import DoubleDiamond from "./DoubleDiamond";
import TaskCard from "./TaskCard";
import Confetti from "./Confetti";
import { daysLeftText, formatDate } from "./dates";
import { samplePlan } from "./samplePlan";
import { tagClassName } from "./tags";
import Puff from "../Puff";
import { PHASES, planKey, trackerKey } from "./types";
import type { Plan, TrackerState, TrackerTask } from "./types";
import { ArrowLeftIcon, CheckIcon, EyeIcon, EyeOffIcon, LockIcon, PencilIcon, PlusIcon, TrashIcon } from "./icons";

function fromPlan(plan: Plan): TrackerState {
  return {
    title: plan.title,
    deadline: plan.deadline,
    phases: PHASES.map((name, p) => {
      const phase = plan.phases.find((ph) => ph.name === name) ?? plan.phases[p];
      return {
        name,
        tasks: (phase?.tasks ?? []).map((t, i) => ({
          id: `${p}-${i}`,
          title: t.title,
          date: t.date,
          label: t.label,
          hint: t.hint,
          resources: Array.isArray(t.resources) ? t.resources : [],
          checked: false,
        })),
      };
    }),
    unlocked: 0,
    viewing: 0,
  };
}

// Text field that wraps and grows to fit its text instead of cutting it off
function GrowingTextarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px`;
  }, [props.value]);
  return <textarea ref={ref} rows={1} {...props} />;
}

// Saved tracker state wins; otherwise start fresh from the saved plan
function loadTracker(projectId: string): TrackerState | null {
  try {
    const saved = localStorage.getItem(trackerKey(projectId));
    if (saved) return JSON.parse(saved);
    const plan = localStorage.getItem(planKey(projectId));
    if (plan) return fromPlan(JSON.parse(plan));
  } catch (err) {
    console.error(err);
  }
  return null;
}

export default function Tracker({ projectId }: { projectId: string }) {
  const [tracker, setTracker] = useState<TrackerState | null>(() => loadTracker(projectId));
  const [hideCompleted, setHideCompleted] = useState(false);
  const [editing, setEditing] = useState(false);
  const [openTaskId, setOpenTaskId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState("");
  // Id of a just-added task whose title field should get focus
  const newTaskIdRef = useRef<string | null>(null);
  // Id of the just-added task still being filled in, shown with its own fields
  const [draftTaskId, setDraftTaskId] = useState<string | null>(null);
  // True right after the last Deliver task is checked, while the confetti plays
  const [celebrating, setCelebrating] = useState(false);
  const endCelebration = useCallback(() => setCelebrating(false), []);

  useEffect(() => {
    if (!tracker) return;
    try {
      localStorage.setItem(trackerKey(projectId), JSON.stringify(tracker));
    } catch (err) {
      console.error(err);
    }
  }, [tracker, projectId]);

  useEffect(() => {
    const id = newTaskIdRef.current;
    if (!id) return;
    const input = document.querySelector<HTMLTextAreaElement>(`[data-task-title="${id}"]`);
    if (input) {
      input.focus();
      input.select();
      newTaskIdRef.current = null;
    }
  });

  // TEMPORARY: lets you see the tracker before plan generation exists
  function loadSample() {
    const plan = samplePlan();
    try {
      localStorage.setItem(planKey(projectId), JSON.stringify(plan));
    } catch (err) {
      console.error(err);
    }
    setTracker(fromPlan(plan));
  }

  if (!tracker) {
    return (
      <main className={styles.emptyPage}>
        <p>No plan saved yet.</p>
        <button type="button" className={styles.primaryButton} onClick={loadSample}>
          Load sample plan (temporary)
        </button>
      </main>
    );
  }

  const { viewing, unlocked } = tracker;
  const phase = tracker.phases[viewing];
  const visibleTasks = hideCompleted ? phase.tasks.filter((t) => !t.checked) : phase.tasks;
  const allChecked = phase.tasks.every((t) => t.checked);
  // Locked phases can be previewed and edited, but not checked off
  const locked = viewing > unlocked;
  const counts = tracker.phases.map((ph) => ({
    done: ph.tasks.filter((t) => t.checked).length,
    total: ph.tasks.length,
  }));
  const openTask = editing ? undefined : phase.tasks.find((t) => t.id === openTaskId);

  function updateTasks(change: (tasks: TrackerTask[]) => TrackerTask[]) {
    setTracker((t) =>
      t && {
        ...t,
        phases: t.phases.map((ph, i) => (i === t.viewing ? { ...ph, tasks: change(ph.tasks) } : ph)),
      }
    );
  }

  function updateTask(id: string, fields: Partial<TrackerTask>) {
    updateTasks((tasks) => tasks.map((t) => (t.id === id ? { ...t, ...fields } : t)));
  }

  // Saves the new task as a normal task, or removes it if its title is empty or discard is set
  function closeDraft(id: string, discard = false) {
    setTracker((t) =>
      t && {
        ...t,
        phases: t.phases.map((ph) => ({
          ...ph,
          tasks: ph.tasks.flatMap((task) => {
            if (task.id !== id) return [task];
            const title = task.title.trim();
            return discard || !title ? [] : [{ ...task, title }];
          }),
        })),
      }
    );
    setDraftTaskId((d) => (d === id ? null : d));
  }

  // Adds a blank task at the end with its own title and description fields, title focused
  function addTask() {
    if (draftTaskId) closeDraft(draftTaskId);
    const id = `added-${Date.now()}`;
    newTaskIdRef.current = id;
    setDraftTaskId(id);
    updateTasks((tasks) => [
      ...tasks,
      {
        id,
        title: "",
        date: "",
        label: "Added by you",
        hint: "",
        resources: [],
        checked: false,
      },
    ]);
  }

  function selectPhase(index: number) {
    setTracker((t) => t && { ...t, viewing: index });
    setOpenTaskId(null);
  }

  function moveOn() {
    setTracker((t) => t && { ...t, unlocked: t.unlocked + 1, viewing: t.unlocked + 1 });
  }

  function saveTitle() {
    const title = titleDraft.trim();
    if (title) setTracker((t) => t && { ...t, title });
    setEditingTitle(false);
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.topRow}>
          <Link href="/" className={styles.iconButton} aria-label="Back to home">
            <ArrowLeftIcon size={24} />
          </Link>
          <Link href="/" className={styles.puffLink}>
            <Puff size={36} label="Design Planner home" />
          </Link>
        </div>

        {editingTitle ? (
          <input
            className={styles.titleInput}
            aria-label="Project title"
            value={titleDraft}
            autoFocus
            onChange={(e) => setTitleDraft(e.target.value)}
            onBlur={saveTitle}
            onKeyDown={(e) => {
              if (e.key === "Enter") e.currentTarget.blur();
              if (e.key === "Escape") {
                setTitleDraft(tracker.title);
                setEditingTitle(false);
              }
            }}
          />
        ) : (
          <h1 className={styles.title}>
            <button
              type="button"
              className={styles.titleButton}
              onClick={() => {
                setTitleDraft(tracker.title);
                setEditingTitle(true);
              }}
            >
              {tracker.title}
            </button>
          </h1>
        )}
        <p className={styles.daysLeft}>
          {daysLeftText(tracker.deadline)}
          {/* Always on track for now; yellow and red states come later */}
          <span className={styles.status}>
            <span className={styles.statusDot} aria-hidden="true" />
            On track
          </span>
        </p>

        <div className={styles.diagram}>
          <DoubleDiamond unlocked={unlocked} viewing={viewing} counts={counts} onSelect={selectPhase} />
        </div>
      </main>

      <aside className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2 className={styles.panelTitle}>{phase.name} tasks</h2>
          <button
            type="button"
            className={styles.iconButton}
            aria-label={hideCompleted ? "Show completed tasks" : "Hide completed tasks"}
            aria-pressed={hideCompleted}
            onClick={() => setHideCompleted((h) => !h)}
          >
            {hideCompleted ? <EyeOffIcon /> : <EyeIcon />}
          </button>
          <button
            type="button"
            className={styles.iconButton}
            aria-label={editing ? "Done editing" : "Edit tasks"}
            aria-pressed={editing}
            onClick={() => setEditing((e) => !e)}
          >
            {editing ? <CheckIcon /> : <PencilIcon />}
          </button>
        </div>

        {locked && (
          <p className={styles.lockedNote}>
            <LockIcon size={14} />
            Finish {PHASES[viewing - 1]} to check off these tasks.
          </p>
        )}

        {phase.tasks.length === 0 ? (
          <p className={styles.emptyText}>No tasks in this phase yet.</p>
        ) : visibleTasks.length === 0 ? (
          <p className={styles.emptyText}>All tasks in this phase are complete.</p>
        ) : (
          <ul className={styles.taskList}>
            {visibleTasks.map((task) => (
              <li
                key={task.id}
                className={styles.taskRow}
                onBlur={(e) => {
                  // Leaving the new task (clicking anywhere outside it) saves it
                  if (task.id === draftTaskId && !e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    closeDraft(task.id);
                  }
                }}
                onKeyDown={(e) => {
                  if (task.id === draftTaskId && e.key === "Escape") closeDraft(task.id, true);
                }}
              >
                <span className={styles.checkboxWrap}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={task.checked}
                    disabled={locked}
                    aria-label={`Mark "${task.title}" complete`}
                    onChange={() => {
                      updateTask(task.id, { checked: !task.checked });
                      // Checking the last open task in Deliver completes the project
                      const completes =
                        !task.checked &&
                        viewing === PHASES.length - 1 &&
                        unlocked === PHASES.length - 1 &&
                        phase.tasks.every((t) => t.checked || t.id === task.id);
                      if (completes) setCelebrating(true);
                    }}
                  />
                  <CheckIcon size={14} />
                </span>
                {task.id === draftTaskId ? (
                  <div className={styles.taskEdit}>
                    <GrowingTextarea
                      className={styles.editTitle}
                      aria-label="Task title"
                      placeholder="Task title"
                      data-task-title={task.id}
                      value={task.title}
                      onChange={(e) => updateTask(task.id, { title: e.target.value })}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                          e.preventDefault();
                          closeDraft(task.id);
                        }
                      }}
                    />
                    <textarea
                      className={styles.editHint}
                      aria-label="Task description"
                      placeholder="Description (optional)"
                      rows={2}
                      value={task.hint}
                      onChange={(e) => updateTask(task.id, { hint: e.target.value })}
                    />
                  </div>
                ) : editing ? (
                  <>
                    <div className={styles.taskEdit}>
                      <GrowingTextarea
                        className={styles.editTitle}
                        aria-label="Task title"
                        data-task-title={task.id}
                        value={task.title}
                        onChange={(e) => updateTask(task.id, { title: e.target.value })}
                        onKeyDown={(e) => {
                          // Titles stay one line of text; Enter doesn't add a line break
                          if (e.key === "Enter") e.preventDefault();
                        }}
                      />
                      <textarea
                        className={styles.editHint}
                        aria-label="Task hint"
                        rows={2}
                        value={task.hint}
                        onChange={(e) => updateTask(task.id, { hint: e.target.value })}
                      />
                    </div>
                    <button
                      type="button"
                      className={styles.iconButton}
                      aria-label={`Delete "${task.title}"`}
                      onClick={() => updateTasks((tasks) => tasks.filter((t) => t.id !== task.id))}
                    >
                      <TrashIcon size={18} />
                    </button>
                  </>
                ) : (
                  <button type="button" className={styles.taskButton} onClick={() => setOpenTaskId(task.id)}>
                    <span className={task.checked ? styles.taskTitleDone : styles.taskTitle}>{task.title}</span>
                    <span className={styles.taskMeta}>
                      <span className={tagClassName(task.label)}>{task.label}</span>
                      {task.date && <span className={styles.muted}>{formatDate(task.date)}</span>}
                    </span>
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}

        <button type="button" className={styles.addTask} onClick={addTask}>
          <span className={styles.addCircle}>
            <PlusIcon size={22} />
          </span>
          Add task
        </button>

        {viewing === unlocked && allChecked && (
          <div className={styles.panelFooter}>
            {unlocked < PHASES.length - 1 ? (
              <button type="button" className={styles.primaryButton} onClick={moveOn}>
                Move on to {PHASES[unlocked + 1]}
              </button>
            ) : (
              <p className={styles.completeText}>This project is complete.</p>
            )}
          </div>
        )}
      </aside>

      {openTask && <TaskCard key={openTask.id} task={openTask} onClose={() => setOpenTaskId(null)} />}

      {celebrating && <Confetti onDone={endCelebration} />}
    </div>
  );
}
