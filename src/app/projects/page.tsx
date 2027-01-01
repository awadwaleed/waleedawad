import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import { StatusBadge } from "@/components/status-badge";
import { StructuredData } from "@/components/structured-data";
import { getAllProjects, PROJECT_STATUSES, STATUS_DESCRIPTION } from "@/lib/projects";
import { pageMetadata, pages } from "@/lib/seo";

export const metadata = pageMetadata(pages.projects);

export default function ProjectsPage() {
  const projects = getAllProjects();
  const statuses = PROJECT_STATUSES.filter((status) => projects.some((p) => p.status === status));

  return (
    <Container size="wide" className="py-12 sm:py-16">
      <StructuredData page={pages.projects} />
      <PageHeader
        title="Projects"
        description={projects.length > 0 ? pages.projects.preview.detail : "No public projects yet."}
      />

      {statuses.length > 1 && (
        <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-dim">
          {statuses.map((status) => (
            <div key={status} className="flex items-center gap-2">
              <dt>
                <StatusBadge status={status} />
              </dt>
              <dd>{STATUS_DESCRIPTION[status]}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className={`mt-10 grid gap-6 ${projects.length > 1 ? "sm:grid-cols-2" : ""}`}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Container>
  );
}
