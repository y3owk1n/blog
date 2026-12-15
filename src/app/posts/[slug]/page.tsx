import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/markdown";
import { getPost, getPosts } from "@/lib/content";
import { formatDay } from "@/lib/format";
import { pageMetadata, site } from "@/lib/site";

export const dynamicParams = false;

export async function generateStaticParams() {
	return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
	params,
}: PageProps<"/posts/[slug]">): Promise<Metadata> {
	const { slug } = await params;
	const post = await getPost(slug);
	if (!post) return {};
	return {
		...pageMetadata({
			title: post.title,
			description: post.description,
			path: `/posts/${slug}`,
		}),
		openGraph: {
			type: "article",
			publishedTime: post.date.toISOString(),
			title: post.title,
			description: post.description,
			url: `/posts/${slug}`,
			images: [`/api/og-image/${encodeURIComponent(post.title)}`],
		},
	};
}

export default async function Post({ params }: PageProps<"/posts/[slug]">) {
	const { slug } = await params;
	const post = await getPost(slug);
	if (!post) notFound();

	return (
		<article>
			<Link className="link text-mute" href="/">
				{site.name}
			</Link>
			<header className="mt-10 mb-10 max-w-[36rem]">
				<h1 className="text-balance font-semibold text-[2.1rem] leading-tight tracking-[-0.02em]">
					{post.title}
					<span aria-hidden className="cursor" />
				</h1>
				<p className="mt-3 text-mute text-sm">
					<time dateTime={post.date.toISOString()}>
						{formatDay(post.date)}
					</time>
				</p>
			</header>
			<Markdown source={post.body} />
			<p className="mt-16 text-[0.94rem]">
				<Link className="link" href="/posts">
					All posts
				</Link>
			</p>
		</article>
	);
}
