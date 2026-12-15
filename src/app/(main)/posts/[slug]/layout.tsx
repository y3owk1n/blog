import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/config";
import { getPost } from "@/lib/content";
import { generateCustomMetadata } from "@/utils/generate-custom-metadata";

export async function generateMetadata({
	params,
}: LayoutProps<"/posts/[slug]">): Promise<Metadata> {
	const { slug: postSlug } = await params;
	const post = await getPost(postSlug);
	//
	if (!post) return notFound();

	const title = post.title;
	const description = post.description;
	const slug = `/posts/${postSlug}`;
	const image = encodeURI(`${siteConfig.url}/api/og-image/${post.title}`);
	return generateCustomMetadata({
		mainTitle: title,
		maybeSeoTitle: title,
		maybeSeoDescription: description,
		ogImage: image,
		slug,
	});
}

interface PostLayoutProps {
	children: React.ReactNode;
}

export default function PostLayout({ children }: PostLayoutProps) {
	return (
		<div className="">
			<article className="space-y-6">{children}</article>
		</div>
	);
}
