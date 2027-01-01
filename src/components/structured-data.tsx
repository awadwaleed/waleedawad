import { education } from "@content/resume";
import { pages, previewUrl, type PageInfo } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const { url, name, github, linkedin, navLinks } = siteConfig;
const person = {
  "@type": "Person",
  "@id": `${url}/#person`,
  name,
  url: `${url}/about`,
  image: `${url}/images/avatar.jpg`,
  jobTitle: "IT Support Manager",
  knowsAbout: ["Backend development", "Full-stack development", "Systems engineering"],
  sameAs: [github, linkedin],
  alumniOf: education.map(({ school }) => ({ "@type": "CollegeOrUniversity", name: school })),
};
const author = { "@id": person["@id"] };
const website = {
  "@type": "WebSite",
  "@id": `${url}/#website`,
  url: `${url}/`,
  name,
  author,
};

function breadcrumbs(page: PageInfo) {
  if (page.path === "/") return undefined;
  const trail = [{ name: "Home", path: "/" }];
  if (page.parent) {
    const parent = pages[page.parent];
    trail.push({ name: page.parent === "projects" ? "Projects" : "Blog", path: parent.path });
  }
  const label = navLinks.find(({ href }) => href === page.path)?.label;
  trail.push({ name: label ?? page.preview.heading, path: page.path });
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: new URL(path, url).href,
    })),
  };
}

function mainEntity(page: PageInfo) {
  if (page.parent === "projects") {
    return {
      "@type": "SoftwareSourceCode",
      name: page.preview.heading,
      author,
      description: page.description,
      codeRepository: page.repository,
      keywords: page.preview.tags,
      url: url + page.path,
    };
  }
  if (page.parent === "blog") {
    return {
      "@type": "BlogPosting",
      headline: page.preview.heading,
      author,
      datePublished: page.published,
      image: previewUrl(page),
      description: page.description,
    };
  }
  if (page.path === "/about" || page.path === "/resume" || page.path === "/") return author;
}

export function StructuredData({ page }: { page: PageInfo }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      website,
      person,
      {
        "@type": page.path === "/about" ? "ProfilePage" : "WebPage",
        url: new URL(page.path, url).href,
        name: page.title,
        description: page.description,
        isPartOf: { "@id": website["@id"] },
        mainEntity: mainEntity(page),
        breadcrumb: breadcrumbs(page),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
