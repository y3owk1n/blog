import { notFound } from "next/navigation";
import { getPost, postParams } from "@/lib/content";
import { card, cardSize } from "@/lib/og-card";

// Drawn at build time, one per post. The alt can't vary per post here
// (generateImageMetadata would stop the build from drawing them).
export const dynamicParams = false;
export const generateStaticParams = postParams;
export const alt = "The post's title, with Kyle Wong's name and portrait";
export const size = cardSize;
export const contentType = "image/png";

export default async function Image({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const post = await getPost((await params).slug);
	if (!post) notFound();
	return card(post.title);
}
