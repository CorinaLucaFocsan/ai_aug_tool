"use client";

import { use } from "react";
import dynamic from "next/dynamic";

// Tracker reads browser storage, so it renders only in the browser
const Tracker = dynamic(() => import("../Tracker"), { ssr: false });

export default function PlanPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = use(params);
  return <Tracker key={projectId} projectId={projectId} />;
}
