import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/content";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const posts = await getPosts();
	return [
		{ url: site.url, lastModified: new Date() },
		{ url: `${site.url}/posts`, lastModified: posts[0]?.date },
		{ url: `${site.url}/colophon` },
		...posts.map((post) => ({
			url: `${site.url}/posts/${post.slug}`,
			lastModified: post.date,
		})),
	];
}
