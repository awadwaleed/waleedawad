import { readFile } from "node:fs/promises";
import { join } from "node:path";
import Image from "next/image";
import { Container } from "@/components/container";
import { StructuredData } from "@/components/structured-data";
import { Mdx } from "@/lib/mdx";
import { pageMetadata, pages } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata(pages.about);

export default async function AboutPage() {
  const story = await readFile(join(process.cwd(), "content/about.mdx"), "utf8");

  return (
    <Container className="py-10 sm:py-16">
      <StructuredData page={pages.about} />
      <article className="mx-auto max-w-2xl text-pretty sm:text-lg">
        <header className="mb-7 flex items-center gap-4 sm:mb-9 sm:gap-5">
          <div className="relative size-14 shrink-0 overflow-hidden rounded-sm sm:size-20">
            <Image
              src="/images/avatar.jpg"
              alt={`Pixel-art portrait of ${siteConfig.name}`}
              fill
              sizes="(min-width: 640px) 144px, 101px"
              loading="eager"
              className="origin-[50%_30%] scale-[1.8] object-cover"
            />
          </div>
          <div>
            <p className="font-pixel text-base font-medium tracking-wide text-dim">About Me</p>
            <h1 className="font-pixel text-3xl font-semibold tracking-tight text-text sm:text-4xl">
              Hey, I&rsquo;m Waleed.
            </h1>
          </div>
        </header>
        <Mdx source={story} />
      </article>
    </Container>
  );
}
