"use client";

import { useEffect, useState } from "react";
import { PixelIcon, type PixelIconName } from "@/components/pixel-icon";
import { pocketStyle, type Pocket } from "@/lib/pocket";

export type SectionNavItem = { id: string; label: string; pocket: Pocket; icon: PixelIconName };

/** Sticky jump menu for a long page. Highlights the section currently being read. */
export function SectionNav({ items, className = "" }: { items: SectionNavItem[]; className?: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map(({ id }) => document.getElementById(id))
      .filter((section) => section !== null);
    if (!sections.length) return;

    function updateActive() {
      // Use the same offset as anchor navigation, including the two-row mobile menu.
      const offset = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 1;
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= offset);
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      // On tall screens several anchors can land at the same final scroll position.
      if (atBottom) {
        const target = sections.find((section) => `#${section.id}` === window.location.hash);
        if (target && target.getBoundingClientRect().top >= offset - 2) {
          setActive(target.id);
          return;
        }
      }
      setActive(atBottom ? sections[sections.length - 1].id : (current ?? sections[0]).id);
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    window.addEventListener("hashchange", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      window.removeEventListener("hashchange", updateActive);
    };
  }, [items]);

  return (
    <nav
      aria-label="On this page"
      className={`sticky top-0 z-10 -mx-5 border-b-2 border-border bg-bg px-5 py-2 sm:-mx-8 sm:px-8 ${className}`}
    >
      <ul className="grid grid-cols-2 gap-2 min-[32rem]:flex min-[32rem]:flex-wrap">
        {items.map(({ id, label, pocket, icon }) => {
          const current = id === active;
          return (
            <li key={id} style={pocketStyle(pocket)}>
              <a
                href={`#${id}`}
                aria-current={current ? "location" : undefined}
                className={`flex min-h-11 items-center justify-center gap-2 rounded-md border-2 px-1 py-1 font-pixel text-base font-medium tracking-wide sm:px-3 ${
                  current
                    ? "border-(--pocket) bg-(--pocket) text-surface"
                    : "border-border text-dim hover:border-(--pocket) hover:text-(--pocket)"
                }`}
              >
                <PixelIcon name={icon} className="max-sm:hidden" />
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
