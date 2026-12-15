import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/content";


export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const dateNow = new Date();

	const postsData = await getPosts();

	const posts = postsData.map((post) => ({
		url: `https://www.kylewong.my/posts/${post.slug}`,
		lastModified: post.date,
	}));

	return [
		{
			url: "https://www.kylewong.my",
			lastModified: dateNow,
		},
		...posts,
	];
}
