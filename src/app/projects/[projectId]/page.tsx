"use client";

import { useParams } from "next/navigation";

import { ProjectDetailsView } from "@/components/pages/ProjectDetailsView";

export default function ProjectDetailsPage() {
  const params = useParams<{ projectId: string }>();
  const projectId = params?.projectId ?? "project-001";

  return <ProjectDetailsView projectId={projectId} />;
}
