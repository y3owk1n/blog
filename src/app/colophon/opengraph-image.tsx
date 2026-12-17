import { getPage } from "@/lib/content";
import { card, cardSize } from "@/lib/og-card";

const { title } = await getPage("colophon");

export const alt = title;
export const size = cardSize;
export const contentType = "image/png";

export default function Image() {
	return card(title);
}
