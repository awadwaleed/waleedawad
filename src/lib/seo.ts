import type { Metadata } from "next";
import type { Post } from "@/lib/blog";
import type { Project } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";

const { name, url } = siteConfig;
export const previewSize = { width: 1200, height: 630 };

export type PageInfo = {
  path: string;
  title: string;
  description: string;
  preview: {
    label: string;
    heading: string;
    detail: string;
    tags?: string[];
    portrait?: boolean;
  };
  parent?: "projects" | "blog";
  repository?: string;
  published?: string;
};

export const pages = {
  home: {
    path: "/",
    title: siteConfig.title,
    description: siteConfig.description,
    preview: {
      label: "Software engineer",
      heading: name,
      detail: "Backend, full-stack, and systems engineering",
      portrait: true,
    },
  },
  about: {
    path: "/about",
    title: `About ${name}`,
    description: `A little about ${name}, his unconventional path into computer science, and what he enjoys outside of tech.`,
    preview: {
      label: "About me",
      heading: name,
      detail: "Naturally curious, occasionally an overthinker.",
      portrait: true,
    },
  },
  projects: {
    path: "/projects",
    title: `Software Engineering Projects | ${name}`,
    description: `Explore ${name}’s independent software projects, the problems they solve, and the design and testing decisions behind them.`,
    preview: {
      label: "Software engineering",
      heading: "Projects",
      detail: "The problems I’ve worked on and how I approached them.",
    },
  },
  resume: {
    path: "/resume",
    title: `Software Engineer Resume | ${name}`,
    description: `Review ${name}’s computer science education at George Mason University, technical skills, IT support experience, and leadership at TUMI.`,
    preview: {
      label: "Resume",
      heading: name,
      detail: "Software engineer",
      tags: ["Education", "Skills", "Experience", "Speaking"],
    },
  },
  contact: {
    path: "/contact",
    title: `Contact ${name}`,
    description: `Contact ${name} about entry-level backend, full-stack, and systems engineering roles. Reach out by email or connect on LinkedIn and GitHub.`,
    preview: {
      label: "Contact",
      heading: "Get in touch",
      detail: "Open to entry-level software engineering roles.",
      tags: ["Email", "LinkedIn", "GitHub"],
    },
  },
  blog: {
    path: "/blog",
    title: `Software Engineering Blog | ${name}`,
    description: `Notes from ${name} on building, debugging, and testing software.`,
    preview: {
      label: "Blog",
      heading: "Engineering notes",
      detail: "What I’m building and learning along the way.",
    },
  },
} satisfies Record<string, PageInfo>;

export function projectInfo(project: Project): PageInfo {
  const { slug, title, subtitle, summary, stack, links } = project;
  return {
    path: `/projects/${slug}`,
    parent: "projects",
    title: `${title}${subtitle ? ` — ${subtitle}` : ""} | ${name}`,
    description: summary,
    repository: links.github,
    preview: { label: "Project", heading: title, detail: summary, tags: stack },
  };
}

export function postInfo(post: Post): PageInfo {
  return {
    path: `/blog/${post.slug}`,
    parent: "blog",
    title: `${post.title} | ${name}`,
    description: post.summary,
    published: post.date,
    preview: { label: "Blog", heading: post.title, detail: post.summary, tags: post.tags },
  };
}

export function previewUrl(page: PageInfo) {
  return page.path === "/" ? `${url}/opengraph-image` : `${url}/previews${page.path}.png`;
}

export function pageMetadata(page: PageInfo): Metadata {
  const { title, description, path, preview } = page;
  const canonical = new URL(path, url).href;
  const image = {
    url: previewUrl(page),
    ...previewSize,
    type: "image/png",
    alt: `${preview.heading} — ${preview.detail}`,
  };
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: name,
      images: [image],
      ...(page.published
        ? { type: "article", publishedTime: page.published, authors: [name] }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
