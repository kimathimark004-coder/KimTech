import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const metricSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});

const projectSchema = z.object({
  title: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  summary: z.string().min(1),
  role: z.string().min(1),
  client: z.string().min(1),
  year: z.union([z.string(), z.number()]),
  status: z.enum(["live", "in-progress", "concept"]),
  category: z.enum(["websites", "bots", "web3", "ecommerce"]),
  tech: z.array(z.string()),
  liveUrl: z.string().url().or(z.literal("")),
  repoUrl: z.string().url().or(z.literal("")),
  coverImage: z.string().startsWith("/"),
  gallery: z.array(z.string().startsWith("/")),
  metrics: z.array(metricSchema),
  featured: z.boolean(),
  problem: z.string().min(1),
  solution: z.string().min(1),
});

export type Project = z.infer<typeof projectSchema> & { content: string };

const projectsDirectory = path.join(process.cwd(), "content", "projects");

export async function getProjects(): Promise<Project[]> {
  let files: string[];

  try {
    files = await readdir(projectsDirectory);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }

  const markdownFiles = files.filter(
    (file) => file.endsWith(".mdx") && !file.startsWith("_"),
  );
  const projects = await Promise.all(
    markdownFiles.map(async (file) => {
      const source = await readFile(path.join(projectsDirectory, file), "utf8");
      const parsed = matter(source);
      const metadata = projectSchema.parse(parsed.data);

      if (metadata.slug !== file.slice(0, -4)) {
        throw new Error(
          `Project slug "${metadata.slug}" must match its filename "${file}".`,
        );
      }

      return { ...metadata, content: parsed.content };
    }),
  );

  return projects.sort((a, b) => Number(b.year) - Number(a.year));
}

export async function getProject(slug: string) {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug);
}
