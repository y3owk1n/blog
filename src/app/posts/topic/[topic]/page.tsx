import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { Marker } from "@/components/marker";
import { PostRow } from "@/components/post-row";
import { Trail } from "@/components/trail";
import { getPosts, getProjects, topicSlug } from "@/lib/content";
import { pageMetadata, personId, site } from "@/lib/site";

export const dynamicParams = false;

export async function generateStaticParams() {
	const posts = await getPosts();
	return [...new Set(posts.map((p) => topicSlug(p.topic)))].map((topic) => ({
		topic,
	}));
}

/**
 * The posts on one topic, its name as written in the frontmatter, and the
 * project it's named after, if any.
 */
async function getTopic(slug: string) {
	const posts = (await getPosts()).filter((p) => topicSlug(p.topic) === slug);
	const first = posts[0];
	if (!first) return undefined;
	// A topic named after a tool shows what the tool is.
	const project = (await getProjects()).find(
		(p) => topicSlug(p.name) === slug
	);
	return { name: first.topic, posts, project };
}

export async function generateMetadata({
	params,
}: PageProps<"/posts/topic/[topic]">): Promise<Metadata> {
	const { topic } = await params;
	const found = await getTopic(topic);
	if (!found) return {};
	return pageMetadata({
		title: `Writing on ${found.name}`,
		// The tool's own description, or the latest post, so the line says more
		// than the topic's name.
		description: found.project
			? `Posts by ${site.name} on ${found.name}. ${found.project.body.trim().split(". ")[0]?.replace(/\.?$/, ".")}`
			: `Posts by ${site.name} on ${found.name}, the latest "${found.posts[0]?.title}".`,
		path: `/posts/topic/${topic}`,
	});
}

export default async function Topic({
	params,
}: PageProps<"/posts/topic/[topic]">) {
	const { topic } = await params;
	const found = await getTopic(topic);
	if (!found) notFound();
	const { project } = found;

	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "CollectionPage",
					url: `${site.url}/posts/topic/${topic}`,
					name: `Writing on ${found.name}`,
					inLanguage: "en",
					isPartOf: { "@type": "Blog", url: `${site.url}/posts` },
					author: {
						"@type": "Person",
						"@id": personId,
						name: site.name,
					},
					hasPart: found.posts.map((post) => ({
						"@type": "BlogPosting",
						headline: post.title,
						url: `${site.url}/posts/${post.slug}`,
						datePublished: post.date.toISOString(),
					})),
				}}
			/>
			<Trail items={[{ label: "Writing", href: "/posts" }]} />
			<h1 className="display mt-10 text-[clamp(3rem,11vw,6rem)]">
				<Marker play="load" text={found.name} />
			</h1>
			{project ? (
				<p className="mt-6 max-w-[36rem]">
					{project.body}{" "}
					<a className="link whitespace-nowrap" href={project.url}>
						{project.repo ? "Source on GitHub" : "Website"}
					</a>
				</p>
			) : null}
			<div className="mt-12" />
			<ol className="space-y-3">
				{found.posts.map((post) => (
					<PostRow key={post.slug} post={post} showTopic={false} />
				))}
			</ol>
		</>
	);
}
