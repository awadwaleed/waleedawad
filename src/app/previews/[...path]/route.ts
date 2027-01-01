import { getAllPosts } from "@/lib/blog";
import { getAllProjects } from "@/lib/projects";
import { renderPreview } from "@/lib/social-preview";
import { pages, postInfo, projectInfo } from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;

// Only render known public content. Never use request values as image text or file paths.
function previewPages() {
  return [
    ...Object.values(pages).filter((page) => page.path !== "/"),
    ...getAllProjects().map(projectInfo),
    ...getAllPosts().map(postInfo),
  ];
}

export function generateStaticParams() {
  return previewPages().map(({ path }) => ({ path: `${path.slice(1)}.png`.split("/") }));
}

export async function GET(_request: Request, { params }: RouteContext<"/previews/[...path]">) {
  const path = "/" + (await params).path.join("/");
  const page = previewPages().find((entry) => entry.path + ".png" === path);
  if (!page) return new Response(null, { status: 404 });
  return renderPreview(page);
}
