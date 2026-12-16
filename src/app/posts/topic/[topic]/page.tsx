import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Marker } from "@/components/marker";
import { PostRow } from "@/components/post-row";
import { getPosts, topicSlug } from "@/lib/content";
import { pageMetadata, site } from "@/lib/site";

export const dynamicParams = false;

export async function generateStaticParams() {
	const posts = await getPosts();
	return [...new Set(posts.map((p) => topicSlug(p.topic)))].map((topic) => ({
		topic,
	}));
}

/** The posts on one topic, and its name as written in the frontmatter. */
async function getTopic(slug: string) {
	const posts = (await getPosts()).filter((p) => topicSlug(p.topic) === slug);
	const first = posts[0];
	return first && { name: first.topic, posts };
}

export async function generateMetadata({
	params,
}: PageProps<"/posts/topic/[topic]">): Promise<Metadata> {
	const { topic } = await params;
	const found = await getTopic(topic);
	if (!found) return {};
	return pageMetadata({
		title: `Writing on ${found.name}`,
		description: `Posts by ${site.name} on ${found.name}.`,
		path: `/posts/topic/${topic}`,
	});
}

export default async function Topic({
	params,
}: PageProps<"/posts/topic/[topic]">) {
	const { topic } = await params;
	const found = await getTopic(topic);
	if (!found) notFound();

	return (
		<>
			<Link className="link text-mute" href="/posts">
				Writing
			</Link>
			<h1 className="display mt-10 mb-12 text-[clamp(3rem,11vw,6rem)]">
				<Marker play="load" text={found.name} />
			</h1>
			<ol className="space-y-3">
				{found.posts.map((post) => (
					<PostRow key={post.slug} post={post} showTopic={false} />
				))}
			</ol>
		</>
	);
}
