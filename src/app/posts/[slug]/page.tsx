import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeadingLinks } from "@/components/heading-links";
import { JsonLd } from "@/components/json-ld";
import { Markdown } from "@/components/markdown";
import { TitleMorph } from "@/components/title-morph";
import { getPost, getPosts, topicSlug } from "@/lib/content";
import { formatDay } from "@/lib/format";
import { ogImage, pageMetadata, personId, site } from "@/lib/site";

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
	return pageMetadata({
		title: post.title,
		description: post.description,
		path: `/posts/${slug}`,
		openGraph: {
			type: "article",
			publishedTime: post.date.toISOString(),
			authors: [site.url],
		},
	});
}

export default async function Post({ params }: PageProps<"/posts/[slug]">) {
	const { slug } = await params;
	const post = await getPost(slug);
	if (!post) notFound();

	const url = `${site.url}/posts/${slug}`;

	return (
		<article className="read-scope">
			<div aria-hidden className="read-bar" />
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@graph": [
						{
							"@type": "BlogPosting",
							headline: post.title,
							description: post.description,
							url,
							mainEntityOfPage: url,
							datePublished: post.date.toISOString(),
							dateModified: post.date.toISOString(),
							image: `${site.url}${ogImage(post.title).url}`,
							inLanguage: "en",
							author: {
								"@type": "Person",
								"@id": personId,
								name: site.name,
								url: site.url,
							},
						},
						{
							"@type": "BreadcrumbList",
							itemListElement: [
								{
									"@type": "ListItem",
									position: 1,
									name: site.name,
									item: site.url,
								},
								{
									"@type": "ListItem",
									position: 2,
									name: "Writing",
									item: `${site.url}/posts`,
								},
								{
									"@type": "ListItem",
									position: 3,
									name: post.title,
									item: url,
								},
							],
						},
					],
				}}
			/>
			<Link className="link text-mute" href="/">
				{site.name}
			</Link>
			<header className="mt-10 mb-10 max-w-[36rem]">
				<TitleMorph slug={slug}>
					<h1 className="read-title display text-balance text-[clamp(2.5rem,7vw,3.75rem)]">
						<span className="read-mark">{post.title}</span>
					</h1>
				</TitleMorph>
				<p className="mt-5 text-mute text-sm">
					<time dateTime={post.date.toISOString()}>
						{formatDay(post.date)}
					</time>
					<span className="mx-2">·</span>
					<Link
						className="link"
						href={`/posts/topic/${topicSlug(post.topic)}`}
					>
						{post.topic}
					</Link>
				</p>
			</header>
			<Markdown anchors source={post.body} />
			<HeadingLinks />
			<p className="mt-16 text-[0.94rem]">
				<Link className="link" href="/posts">
					All posts
				</Link>
			</p>
		</article>
	);
}
