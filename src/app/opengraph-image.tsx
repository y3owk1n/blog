import { card, cardSize } from "@/lib/og-card";
import { site } from "@/lib/site";

// The share card for the home page, and for any page without its own.
export const alt = site.title;
export const size = cardSize;
export const contentType = "image/png";

export default function Image() {
	return card(site.title);
}
