import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { ProjectGrid } from "@/components/project-grid";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore KimTech projects and case studies as they are published. No placeholder projects are shown.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="hero-eyebrow">Selected work</p>
          <h1>Built with a reason. Shared with the details.</h1>
          <p>
            A growing archive of real projects, the problems behind them, and what went
            into the work.
          </p>
        </div>
      </section>
      <section className="section-block projects-page-section">
        <div className="container">
          <SectionHeading
            title={projects.length ? "Explore the case studies." : "Work in progress."}
            description={
              projects.length
                ? "Search by project name, category, or technology."
                : "My first case studies are on the way. Want to be one of them? Start a project."
            }
          />
          <ProjectGrid projects={projects} />
        </div>
      </section>
    </div>
  );
}
