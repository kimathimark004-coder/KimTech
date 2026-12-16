import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | KimTech`,
      description: project.summary,
      images: [project.coverImage],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([getProject(slug), getProjects()]);
  if (!project) notFound();

  const nextProject = projects.find((candidate) => candidate.slug !== project.slug);
  const { content } = await compileMDX({ source: project.content });
  const gallery = project.gallery;
  const liveLink = project.liveUrl && (
    <a href={project.liveUrl} target="_blank" rel="noreferrer">
      Visit live site <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
  const repoLink = project.repoUrl && (
    <a href={project.repoUrl} target="_blank" rel="noreferrer">
      View source <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );

  return (
    <article className="project-detail-page">
      <header className="project-detail-hero">
        <div className="container">
          <Link className="back-link" href="/projects">
            <ArrowLeft size={16} aria-hidden="true" /> All projects
          </Link>
          <div className="project-detail-heading">
            <div>
              <div className="project-meta">
                <span>{project.category.replace("-", " ")}</span>
                <span>{project.year}</span>
                <span>{project.status.replace("-", " ")}</span>
              </div>
              <h1>{project.title}</h1>
              <p>{project.summary}</p>
            </div>
            <div className="project-detail-links">
              {liveLink}
              {repoLink}
            </div>
          </div>
          <div className="project-detail-cover">
            <Image
              src={project.coverImage}
              alt={`${project.title} project cover`}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 1180px"
            />
          </div>
        </div>
      </header>

      <div className="container project-detail-body">
        <aside className="project-facts">
          <div>
            <span>Role</span>
            <strong>{project.role}</strong>
          </div>
          <div>
            <span>Client</span>
            <strong>{project.client}</strong>
          </div>
          <div>
            <span>Year</span>
            <strong>{project.year}</strong>
          </div>
          <div>
            <span>Tools</span>
            <div className="chip-row">
              {project.tech.map((tool) => (
                <span className="tech-chip" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </aside>

        <div className="project-story">
          <section>
            <h2>The challenge</h2>
            <p>{project.problem}</p>
          </section>
          <section>
            <h2>The approach</h2>
            <p>{project.solution}</p>
          </section>
          {project.metrics.length > 0 && (
            <section>
              <h2>Results</h2>
              <div className="metric-list">
                {project.metrics.map((metric) => (
                  <div className="metric-item" key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
          {gallery.length > 0 && (
            <section className="project-gallery-section">
              <h2>Project gallery</h2>
              <div className="project-gallery">
                {gallery.map((image, index) => (
                  <div className="gallery-image" key={image}>
                    <Image
                      src={image}
                      alt={`${project.title} project screenshot ${index + 1}`}
                      fill
                      sizes="(max-width: 700px) 100vw, 50vw"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
          {content && <div className="mdx-content">{content}</div>}
        </div>
      </div>

      <nav
        className="container project-next-navigation"
        aria-label="Project navigation"
      >
        {nextProject ? (
          <Link className="next-project-link" href={`/projects/${nextProject.slug}`}>
            <span>Next case study</span>
            <strong>{nextProject.title}</strong>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        ) : (
          <Link className="next-project-link" href="/projects">
            <span>Back to the portfolio</span>
            <strong>Explore all projects</strong>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        )}
      </nav>
    </article>
  );
}
