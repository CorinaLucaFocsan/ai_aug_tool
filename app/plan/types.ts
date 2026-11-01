// Shape of the plan JSON returned by prompts/plan.md
export type Resource = { type: string; title: string; content: string };

export type PlanTask = {
  title: string;
  date: string;
  label: string;
  hint: string;
  resources: Resource[];
  suggested?: boolean;
};

export type PlanPhase = {
  name: string;
  start: string;
  end: string;
  note: string | null;
  tasks: PlanTask[];
};

export type Plan = { title: string; deadline: string; phases: PlanPhase[] };

// Tracker state saved in browser storage
export type TrackerTask = {
  id: string;
  title: string;
  date: string;
  label: string;
  hint: string;
  resources: Resource[];
  checked: boolean;
};

export type TrackerState = {
  title: string;
  deadline: string;
  phases: { name: string; tasks: TrackerTask[] }[];
  unlocked: number; // index of the furthest unlocked phase
  viewing: number; // index of the phase shown in the panel
};

export const PHASES = ["Discover", "Define", "Develop", "Deliver"];
// Each project keeps its own plan and tracker state, keyed by project id
export const planKey = (projectId: string) => `designPlanner.plan.${projectId}`;
export const trackerKey = (projectId: string) => `designPlanner.tracker.${projectId}`;
