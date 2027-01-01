import { pages, previewSize } from "@/lib/seo";
import { renderPreview } from "@/lib/social-preview";

export const alt = pages.home.title;
export const size = previewSize;
export const contentType = "image/png";

export default function Image() {
  return renderPreview(pages.home);
}
