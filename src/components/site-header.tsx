import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { getAllPosts } from "@/lib/blog";
import { Container } from "@/components/container";
import { NavLink } from "@/components/nav-link";

export function SiteHeader() {
  // Don't advertise an empty blog: the link appears once a post is published.
  const hasPosts = getAllPosts().length > 0;
  const links = siteConfig.navLinks.filter((link) => link.href !== "/blog" || hasPosts);

  return (
    <header className="border-b-2 border-border bg-surface">
      <Container
        size="wide"
        className="flex flex-col py-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6 sm:py-2"
      >
        <Link href="/" className="flex min-h-11 w-fit items-center gap-2 font-pixel text-lg text-text">
          <span
            aria-hidden
            className="size-2 rounded-full bg-live shadow-[0_0_6px_var(--color-live)]"
          />
          {siteConfig.name}
        </Link>
        <nav aria-label="Main" className="max-sm:-mx-1">
          <ul className="flex flex-wrap items-center justify-between gap-x-2 sm:gap-x-6">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href} label={link.label} />
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
