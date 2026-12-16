import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeadingLinks } from "@/components/heading-links";
import { JsonLd } from "@/components/json-ld";
import { Markdown } from "@/components/markdown";
import { PostRow } from "@/components/post-row";
import { TitleMorph } from "@/components/title-morph";
import { Trail } from "@/components/trail";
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
	// Up to three more on the same topic, else the latest three.
	const others = (await getPosts()).filter((p) => p.slug !== slug);
	const same = others.filter((p) => p.topic === post.topic).slice(0, 3);
	const more = same.length ? same : others.slice(0, 3);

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
			<Trail
				items={[
					{ label: "Writing", href: "/posts" },
					{
						label: post.topic,
						href: `/posts/topic/${topicSlug(post.topic)}`,
					},
				]}
			/>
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
				</p>
			</header>
			<Markdown anchors source={post.body} />
			<HeadingLinks />
			{more.length ? (
				<section className="mt-16 print:hidden">
					<h2 className="mb-4 font-medium">
						{same.length ? `More on ${post.topic}` : "More writing"}
					</h2>
					<ol className="space-y-3">
						{more.map((p) => (
							<PostRow
								key={p.slug}
								post={p}
								showTopic={!same.length}
							/>
						))}
					</ol>
				</section>
			) : null}
			<p className="mt-6 text-[0.94rem] sm:pl-[8.5rem] print:hidden">
				<Link className="link" href="/posts">
					All posts
				</Link>
			</p>
		</article>
	);
}
