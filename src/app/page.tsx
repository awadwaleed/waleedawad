import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { StructuredData } from "@/components/structured-data";
import { getAllProjects, getFeaturedProjects } from "@/lib/projects";
import { pageMetadata, pages } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata(pages.home);

export default function Home() {
  const projects = getAllProjects();
  const featuredProjects = getFeaturedProjects(projects);

  return (
    <>
      <StructuredData page={pages.home} />
      <Container size="wide" className="py-6 sm:py-8">
        {/* The hero is the SP's screen: bezel (panel) around an LCD. */}
        <div className="panel p-2.5 sm:p-4">
          <div className="lcd grid rounded-sm border-2 border-border md:grid-cols-[1fr_35%]">
            <div className="relative aspect-[2/1] overflow-hidden border-b-2 border-border md:order-last md:aspect-auto md:border-b-0 md:border-l-2">
              <Image
                src="/images/avatar.jpg"
                alt=""
                fill
                sizes="(min-width: 768px) 320px, 100vw"
                loading="eager"
                className="object-cover object-[center_12%]"
              />
            </div>
            <div className="px-4 py-5 sm:p-8 md:max-lg:px-6">
              <p className="font-pixel text-base font-medium tracking-wider text-dim uppercase">
                Software engineer
              </p>
              <h1 className="mt-1 font-pixel text-[clamp(2.25rem,10.5vw,4rem)] leading-none font-semibold tracking-tight text-text md:text-6xl lg:text-7xl">
                {siteConfig.name}
              </h1>
              <p className="mt-4 leading-7 text-pretty text-text lg:text-lg lg:leading-7">
                I&rsquo;m a computer science graduate from George Mason University. I love
                untangling complex problems, and I&rsquo;m looking for an entry-level role in
                backend, full-stack, or systems engineering.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 min-[32rem]:flex min-[32rem]:flex-wrap md:max-lg:gap-2 md:max-lg:[&_a]:px-3">
                <ButtonLink href="/projects" className="col-span-2">
                  <span aria-hidden>▶</span> View projects
                </ButtonLink>
                <ButtonLink href="/resume" variant="secondary">
                  Resume
                </ButtonLink>
                <ButtonLink href="/contact" variant="secondary">
                  Contact
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {featuredProjects.length > 0 && (
        <Container size="wide">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <SectionHeading>
              {featuredProjects.length === 1 ? "Featured project" : "Featured projects"}
            </SectionHeading>
            {projects.length > featuredProjects.length && (
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 font-pixel text-base font-medium tracking-wide text-accent transition hover:opacity-80"
              >
                All projects <span aria-hidden>▶</span>
              </Link>
            )}
          </div>
          <div className={`grid gap-6 ${featuredProjects.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} heading="h3" />
            ))}
          </div>
        </Container>
      )}
    </>
  );
}
