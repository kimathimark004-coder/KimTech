"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Blocks,
  Bot,
  Globe,
  Layers,
  Search,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { Project } from "@/lib/projects";

const categories = [
  { value: "all", label: "All work" },
  { value: "websites", label: "Websites" },
  { value: "bots", label: "Bots & systems" },
  { value: "web3", label: "Web3" },
  { value: "ecommerce", label: "E-commerce" },
] as const;

const focusAreas = [
  {
    icon: Globe,
    title: "Website development",
    description:
      "Responsive business websites, landing pages, and e-commerce storefronts.",
  },
  {
    icon: Bot,
    title: "Business automation",
    description: "Workflow integrations, WhatsApp assistants, and n8n automations.",
  },
  {
    icon: Sparkles,
    title: "AI-powered applications",
    description: "Practical chat assistants, knowledge bases, and smart routing tools.",
  },
  {
    icon: Layers,
    title: "Digital business systems",
    description: "Dashboards, booking flows, and tailored web applications.",
  },
  {
    icon: Blocks,
    title: "Blockchain integrations",
    description:
      "Wallet experiences, smart-contract interfaces, and on-chain workflows.",
  },
] as const;

export function ProjectGrid({
  projects,
  featuredOnly = false,
  emptyTitle,
  emptyDescription,
}: {
  projects: Project[];
  featuredOnly?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [technology, setTechnology] = useState("all");

  const technologies = useMemo(
    () => [...new Set(projects.flatMap((project) => project.tech))].sort(),
    [projects],
  );

  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === "all" || project.category === category;
      const matchesTechnology =
        technology === "all" || project.tech.includes(technology);
      const searchableContent = [
        project.title,
        project.summary,
        project.category,
        ...project.tech,
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery =
        normalizedQuery.length === 0 || searchableContent.includes(normalizedQuery);

      return (
        (!featuredOnly || project.featured) &&
        matchesCategory &&
        matchesTechnology &&
        matchesQuery
      );
    });
  }, [category, featuredOnly, projects, query, technology]);

  if (projects.length === 0) {
    return (
      <div className={`empty-projects${featuredOnly ? " empty-projects-home" : ""}`}>
        <div className="empty-projects-lead">
          <p className="empty-kicker">Case study archive</p>
          <h3>
            {emptyTitle ??
              (featuredOnly
                ? "Verified case studies are being prepared."
                : "Real project write-ups are published here as work ships.")}
          </h3>
          <p>
            {emptyDescription ??
              "Only completed, approved builds appear in this archive—no placeholder clients or invented metrics. Explore the core areas below, or get in touch to discuss your own build."}
          </p>
          <div className="empty-projects-actions">
            <Link className="button button-primary button-small" href="/contact">
              Start a project <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <Link className="text-link" href="/services">
              Explore services <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <ul
          className="empty-focus-list"
          aria-label="Types of work featured in this portfolio"
        >
          {(featuredOnly ? focusAreas.slice(0, 3) : focusAreas).map(
            ({ icon: Icon, title, description }) => (
              <li key={title}>
                <span className="empty-focus-icon" aria-hidden="true">
                  <Icon size={16} />
                </span>
                <div>
                  <strong>{title}</strong>
                  <span>{description}</span>
                </div>
              </li>
            ),
          )}
        </ul>
      </div>
    );
  }

  return (
    <>
      {!featuredOnly && (
        <div className="project-filters" aria-label="Filter projects">
          <label className="search-field">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Search projects</span>
            <input
              type="search"
              placeholder="Search projects or tools"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <label>
            <span className="sr-only">Filter by category</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Filter by technology</span>
            <select
              value={technology}
              onChange={(event) => setTechnology(event.target.value)}
            >
              <option value="all">All technologies</option>
              {technologies.map((tool) => (
                <option key={tool} value={tool}>
                  {tool}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      {visibleProjects.length === 0 ? (
        <div className="filter-empty">
          <p>No projects match those filters yet.</p>
          <button
            className="text-link text-button"
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
              setTechnology("all");
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="project-cover"
                aria-label={`Read the ${project.title} case study`}
              >
                <Image
                  src={project.coverImage}
                  alt=""
                  fill
                  sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                />
                <span className="project-open" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
              <div className="project-card-content">
                <div className="project-meta">
                  <span>{project.category.replace("-", " ")}</span>
                  <span>{project.year}</span>
                </div>
                <h3>
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <p>{project.summary}</p>
                <div className="chip-row">
                  {project.tech.slice(0, 4).map((tool) => (
                    <span className="tech-chip" key={tool}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
