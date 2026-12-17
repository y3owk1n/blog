import { notFound } from "next/navigation";
import { getPosts, topicParams, topicSlug } from "@/lib/content";
import { card, cardSize } from "@/lib/og-card";

// Drawn at build time, one per topic, like the post cards.
export const dynamicParams = false;
export const generateStaticParams = topicParams;
export const alt = "The topic's name, with Kyle Wong's name and portrait";
export const size = cardSize;
export const contentType = "image/png";

export default async function Image({
	params,
}: {
	params: Promise<{ topic: string }>;
}) {
	const { topic } = await params;
	const post = (await getPosts()).find((p) => topicSlug(p.topic) === topic);
	if (!post) notFound();
	return card(`Writing on ${post.topic}`);
}
