import React from "react";
import type { Metadata } from "next";
import { ProjectsPortfolioView } from "@/components/projects/ProjectsPortfolioView";

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Our Projects | Vcube Infra Projects",
  description:
    "Explore real residential construction, interior fit-outs, and architectural branding projects executed by Vcube Infra Projects.",
};

export default function ProjectsPage() {
  return <ProjectsPortfolioView />;
}
