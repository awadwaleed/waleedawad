import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/projects";
import { getAllPosts } from "@/lib/blog";
import { pages } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getAllProjects();
  const posts = getAllPosts();

  // Static pages have no content date, so they omit lastModified rather than claim "now".
  const staticPages = Object.values(pages).filter((page) => page !== pages.blog || posts.length > 0);

  return [
    ...staticPages.map(({ path }) => ({ url: path === "/" ? siteConfig.url : siteConfig.url + path })),
    ...projects.map((project) => ({
      url: `${siteConfig.url}/projects/${project.slug}`,
      lastModified: project.date,
    })),
    ...posts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: post.date,
    })),
  ];
}
