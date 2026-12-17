import type { MetadataRoute } from "next";
import { getPosts, topicSlug } from "@/lib/content";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const posts = await getPosts();
	return [
		{ url: site.url, lastModified: new Date() },
		{ url: `${site.url}/posts`, lastModified: posts[0]?.date },
		{ url: `${site.url}/colophon` },
		{ url: `${site.url}/uses` },
		...posts.map((post) => ({
			url: `${site.url}/posts/${post.slug}`,
			lastModified: post.date,
		})),
		...[...new Set(posts.map((post) => topicSlug(post.topic)))].map(
			(topic) => ({ url: `${site.url}/posts/topic/${topic}` })
		),
	];
}
