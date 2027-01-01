import Link from "next/link";
import type { Project } from "@/lib/projects";
import { StatusBadge } from "@/components/status-badge";
import { TagList } from "@/components/tag";

/** A project as a game cartridge: a label strip on top, the details below. */
export function ProjectCard({
  project,
  heading: Heading = "h2",
}: {
  project: Project;
  heading?: "h2" | "h3";
}) {
  return (
    <article className="panel relative flex flex-col transition focus-within:border-accent hover:border-accent motion-safe:hover:-translate-y-0.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-border px-4 py-3 sm:px-5">
        <Heading className="font-pixel text-xl font-medium text-accent">
          {/* Extend the hit area to the card while keeping the link name concise. */}
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
            <span aria-hidden className="ml-2 text-sm">▶</span>
          </Link>
        </Heading>
        <StatusBadge status={project.status} />
      </div>
      <div className="flex flex-1 flex-col px-4 py-4 sm:px-5">
        <p className="max-w-3xl leading-6 text-text">{project.summary}</p>
        <TagList items={project.stack} className="mt-auto pt-4" />
      </div>
    </article>
  );
}
